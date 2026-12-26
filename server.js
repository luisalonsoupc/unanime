const express = require("express");
const http = require("http");
const { randomUUID } = require("crypto");
const { Server } = require("socket.io");
const { TOPICS, validateWords, normalizeDraftWords, scoreRound, pickTopic } = require("./game");

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const rooms = new Map();
const ROOM_CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const MAX_ROUND_TIME_SECONDS = Math.floor(2147483647 / 1000);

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
    timeLimitSeconds: room.timeLimitSeconds,
    timeRemainingMs: room.timedRoundEndsAt ? Math.max(0, room.timedRoundEndsAt - Date.now()) : null,
    rewardSubmissionOrder: room.rewardSubmissionOrder,
    draftWords: room.drafts.get(playerId) || null,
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

function finishRound(room, includeDrafts = false) {
  if (room.roundTimer) {
    clearTimeout(room.roundTimer);
    room.roundTimer = null;
  }
  room.timedRoundEndsAt = null;
  const submittedPlayerIds = [...room.submissions.keys()];
  const deadlinePlayerIds = [];
  if (includeDrafts) {
    for (const [playerId, words] of room.drafts) {
      if (!room.submissions.has(playerId) && words.length > 0) {
        room.submissions.set(playerId, words);
        deadlinePlayerIds.push(playerId);
      }
    }
  }
  room.roundResults = scoreRound(
    room.submissions,
    room.rewardSubmissionOrder,
    submittedPlayerIds,
    deadlinePlayerIds
  );
  room.drafts.clear();
  for (const [playerId, result] of room.roundResults) {
    room.players.get(playerId).score += result.score;
  }
  room.status = room.roundNumber === room.totalRounds ? "finished" : "results";
  broadcastRoom(room);
}

function startRoundTimer(room) {
  if (!room.timeLimitSeconds) {
    room.timedRoundEndsAt = null;
    return;
  }
  room.timedRoundEndsAt = Date.now() + room.timeLimitSeconds * 1000;
  const roundNumber = room.roundNumber;
  room.roundTimer = setTimeout(() => {
    if (room.status === "playing" && room.roundNumber === roundNumber) {
      finishRound(room, true);
    }
  }, room.timeLimitSeconds * 1000);
  room.roundTimer.unref();
}

io.on("connection", (socket) => {
  socket.emit("available-rooms", getAvailableRooms());

  socket.on("create-room", (payload, acknowledge) => {
    const name = typeof payload?.name === "string" ? payload.name.trim() : "";
    const language = payload?.language;
    const rounds = Number(payload?.rounds);
    const timeLimitSeconds = payload?.timeLimitSeconds === 0 || payload?.timeLimitSeconds === null || payload?.timeLimitSeconds === undefined
      ? 0
      : Number(payload.timeLimitSeconds);
    const rewardSubmissionOrder = payload?.rewardSubmissionOrder === true;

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
    if (timeLimitSeconds !== 0 && (
      !Number.isInteger(timeLimitSeconds) ||
      timeLimitSeconds < 1 ||
      timeLimitSeconds > MAX_ROUND_TIME_SECONDS
    )) {
      sendError(acknowledge, "invalid_time_limit");
      return;
    }

    const code = createRoomCode();
    const playerId = randomUUID();
    const room = {
      code,
      language,
      totalRounds: rounds,
      timeLimitSeconds,
      rewardSubmissionOrder,
      hostId: playerId,
      players: new Map(),
      status: "waiting",
      roundNumber: 0,
      usedTopics: [],
      topic: null,
      submissions: new Map(),
      drafts: new Map(),
      roundResults: null,
      roundTimer: null,
      timedRoundEndsAt: null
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
    room.drafts.clear();
    startRoundTimer(room);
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
    if (room.timedRoundEndsAt && Date.now() >= room.timedRoundEndsAt) {
      finishRound(room, true);
      sendError(acknowledge, "time_expired");
      return;
    }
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
    room.drafts.delete(player.id);
    if ([...room.players.keys()].every((id) => room.submissions.has(id))) {
      finishRound(room);
    } else {
      broadcastRoom(room);
    }
    if (typeof acknowledge === "function") {
      acknowledge({ ok: true });
    }
  });

  socket.on("update-draft", (payload) => {
    const entry = getPlayer(socket);
    if (!entry || entry.room.status !== "playing" || !entry.room.timeLimitSeconds) {
      return;
    }
    const { room, player } = entry;
    if (room.timedRoundEndsAt && Date.now() >= room.timedRoundEndsAt) {
      return;
    }
    if (room.submissions.has(player.id)) {
      return;
    }
    const draft = normalizeDraftWords(payload?.words);
    if (draft.ok) {
      room.drafts.set(player.id, draft.words);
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
    room.drafts.clear();
    room.roundResults = null;
    room.status = "playing";
    startRoundTimer(room);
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
