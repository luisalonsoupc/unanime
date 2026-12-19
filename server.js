const express = require("express");
const http = require("http");
const { randomUUID } = require("crypto");
const { Server } = require("socket.io");
const { TOPICS, validateWords, scoreRound, pickTopic } = require("./game");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const rooms = new Map();
const ROOM_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

app.use(express.static("public"));
app.get("/healthz", (_request, response) => response.status(200).send("ok"));

function createRoomCode() {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    let code = "";
    for (let index = 0; index < 6; index += 1) {
      code += ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)];
    }
    if (!rooms.has(code)) {
      return code;
    }
  }
  throw new Error("Unable to allocate a unique room code");
}

function getAvailableRooms() {
  return [...rooms.values()]
    .filter((room) => room.status === "waiting")
    .map((room) => ({
      code: room.code,
      language: room.language,
      playerCount: room.players.size
    }));
}

function broadcastAvailableRooms() {
  io.emit("available-rooms", getAvailableRooms());
}

function getPlayer(socket) {
  const room = rooms.get(socket.data.roomCode);
  const player = room && room.players.get(socket.data.playerId);
  if (!player || player.socketId !== socket.id) {
    return null;
  }
  return { room, player };
}

function makeSnapshot(room, playerId) {
  const results = room.roundResults
    ? [...room.roundResults.entries()].map(([id, result]) => ({
        id,
        name: room.players.get(id).name,
        words: result.words,
        roundScore: result.score,
        totalScore: room.players.get(id).score
      }))
    : null;

  return {
    roomCode: room.code,
    language: room.language,
    totalRounds: room.totalRounds,
    roundNumber: room.roundNumber,
    topic: room.topic,
    status: room.status,
    isHost: playerId === room.hostId,
    playerId,
    players: [...room.players.values()].map((player) => ({
      id: player.id,
      name: player.name,
      score: player.score,
      online: Boolean(player.socketId),
      submitted: room.submissions.has(player.id)
    })),
    results
  };
}

function broadcastRoom(room) {
  for (const player of room.players.values()) {
    if (player.socketId) {
      io.to(player.socketId).emit("room-state", makeSnapshot(room, player.id));
    }
  }
}

function sendError(acknowledge, error) {
  if (typeof acknowledge === "function") {
    acknowledge({ ok: false, error });
  }
}

function finishRound(room) {
  room.roundResults = scoreRound(room.submissions);
  for (const [playerId, result] of room.roundResults) {
    room.players.get(playerId).score += result.score;
  }
  room.status = room.roundNumber === room.totalRounds ? "finished" : "results";
  broadcastRoom(room);
}

io.on("connection", (socket) => {
  socket.emit("available-rooms", getAvailableRooms());

  socket.on("create-room", (payload, acknowledge) => {
    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    const language = payload?.language;
    const rounds = Number(payload?.rounds);

    if (!name || name.length > 24) {
      sendError(acknowledge, "invalid_name");
      return;
    }
    if (!Object.prototype.hasOwnProperty.call(TOPICS, language)) {
      sendError(acknowledge, "invalid_language");
      return;
    }
    if (!Number.isInteger(rounds) || rounds < 1 || rounds > 20) {
      sendError(acknowledge, "invalid_rounds");
      return;
    }

    const code = createRoomCode();
    const playerId = randomUUID();
    const room = {
      code,
      language,
      totalRounds: rounds,
      hostId: playerId,
      players: new Map(),
      status: "waiting",
      roundNumber: 0,
      usedTopics: [],
      topic: null,
      submissions: new Map(),
      roundResults: null
    };
    room.players.set(playerId, { id: playerId, name, score: 0, socketId: socket.id });
    rooms.set(code, room);
    socket.data.roomCode = code;
    socket.data.playerId = playerId;
    socket.join(code);
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true, roomCode: code, playerId });
    }
    broadcastAvailableRooms();
    broadcastRoom(room);
  });

  socket.on("join-room", (payload, acknowledge) => {
    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    const code = typeof payload?.roomCode === "string" ? payload.roomCode.trim().toUpperCase() : "";
    const room = rooms.get(code);

    if (!name || name.length > 24) {
      sendError(acknowledge, "invalid_name");
      return;
    }
    if (!room) {
      sendError(acknowledge, "room_not_found");
      return;
    }
    if (room.status !== "waiting") {
      sendError(acknowledge, "game_started");
      return;
    }

    const playerId = randomUUID();
    room.players.set(playerId, { id: playerId, name, score: 0, socketId: socket.id });
    socket.data.roomCode = code;
    socket.data.playerId = playerId;
    socket.join(code);
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true, roomCode: code, playerId });
    }
    broadcastAvailableRooms();
    broadcastRoom(room);
  });

  socket.on("rejoin-room", (payload, acknowledge) => {
    const code = typeof payload?.roomCode === "string" ? payload.roomCode : "";
    const playerId = typeof payload?.playerId === "string" ? payload.playerId : "";
    const room = rooms.get(code);
    const player = room && room.players.get(playerId);
    if (!room || !player) {
      sendError(acknowledge, "room_not_found");
      return;
    }

    player.socketId = socket.id;
    socket.data.roomCode = code;
    socket.data.playerId = playerId;
    socket.join(code);
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true, roomCode: code, playerId });
    }
    broadcastRoom(room);
  });

  socket.on("start-game", (_payload, acknowledge) => {
    const entry = getPlayer(socket);
    if (!entry || entry.room.hostId !== entry.player.id) {
      sendError(acknowledge, "not_host");
      return;
    }
    const { room } = entry;
    if (room.status !== "waiting") {
      sendError(acknowledge, "not_ready");
      return;
    }
    if (room.players.size < 2) {
      sendError(acknowledge, "need_two_players");
      return;
    }
    if ([...room.players.values()].some((player) => !player.socketId)) {
      sendError(acknowledge, "players_offline");
      return;
    }

    room.status = "playing";
    room.roundNumber = 1;
    room.topic = pickTopic(room.language, room.usedTopics);
    room.usedTopics.push(room.topic);
    room.submissions.clear();
    broadcastAvailableRooms();
    broadcastRoom(room);
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true });
    }
  });

  socket.on("submit-words", (payload, acknowledge) => {
    const entry = getPlayer(socket);
    if (!entry || entry.room.status !== "playing") {
      sendError(acknowledge, "not_playing");
      return;
    }
    const { room, player } = entry;
    if (room.submissions.has(player.id)) {
      sendError(acknowledge, "already_submitted");
      return;
    }
    const validation = validateWords(payload?.words);
    if (!validation.ok) {
      sendError(acknowledge, validation.error);
      return;
    }

    room.submissions.set(player.id, validation.words);
    if ([...room.players.keys()].every((id) => room.submissions.has(id))) {
      finishRound(room);
    } else {
      broadcastRoom(room);
    }
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true });
    }
  });

  socket.on("next-round", (_payload, acknowledge) => {
    const entry = getPlayer(socket);
    if (!entry || entry.room.hostId !== entry.player.id) {
      sendError(acknowledge, "not_host");
      return;
    }
    const { room } = entry;
    if (room.status !== "results" || room.roundNumber >= room.totalRounds) {
      sendError(acknowledge, "not_ready");
      return;
    }

    room.roundNumber += 1;
    room.topic = pickTopic(room.language, room.usedTopics);
    room.usedTopics.push(room.topic);
    room.submissions.clear();
    room.roundResults = null;
    room.status = "playing";
    broadcastRoom(room);
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true });
    }
  });

  socket.on("disconnect", () => {
    const room = rooms.get(socket.data.roomCode);
    const player = room && room.players.get(socket.data.playerId);
    if (player && player.socketId === socket.id) {
      player.socketId = null;
      broadcastRoom(room);
    }
  });
});

const port = Number(process.env.PORT) || 3000;
server.listen(port, "0.0.0.0", () => {
  console.log(`Unanime is listening on port ${port}`);
});
