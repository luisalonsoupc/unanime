const socket = io();
const storedSessionKey = "unanime-session";
const translations = {
  es: {
    tagline: "La misma idea, ocho palabras.",
    headline: "Pensad igual.<br>Escribid diferente.",
    intro: "Reúne a tus amigos, descubre un tema y encuentra las palabras que tenéis en común.",
    createTitle: "Crear una partida",
    availableGames: "Partidas disponibles",
    roomsPlaceholder: "Selecciona una partida",
    noAvailableGames: "No hay partidas disponibles ahora.",
    roomPlayers: "{count} jugadores",
    nameLabel: "Tu nombre",
    namePlaceholder: "¿Cómo te llamas?",
    languageLabel: "Idioma de la partida",
    roundsLabel: "Número de rondas",
    timeLimitOption: "Limitar el tiempo para escribir",
    timeLimitLabel: "Tiempo por ronda (segundos)",
    submissionOrderOption: "Bonificar por enviar antes",
    submissionOrderDescription: "Gana puntos extra por cada jugador que coincida contigo y envíe después.",
    timerRemaining: "Tiempo restante",
    orderBonus: "por enviar antes",
    createButton: "Crear partida",
    joinTitle: "Unirse a una partida",
    codeLabel: "O introduce un código",
    codePlaceholder: "ABC123",
    joinButton: "Entrar en la partida",
    roomLabel: "CÓDIGO DE PARTIDA",
    copyCode: "Copiar código",
    lobbyEyebrow: "SALA DE ESPERA",
    waitingTitle: "¡Ya casi estamos!",
    waitingCopy: "Comparte el código con tus amigos. La partida empieza cuando todos estén conectados.",
    playersLabel: "Jugadores",
    online: "En línea",
    offline: "Desconectado",
    startButton: "Empezar partida",
    needMorePlayers: "Se necesitan al menos 2 jugadores para empezar.",
    waitingForPlayers: "Esperando a que todos los jugadores estén conectados.",
    round: "RONDA",
    of: "de",
    writePrompt: "Escribe 8 palabras que te sugiera este tema. Una por casilla, sin repetir.",
    submitButton: "Enviar mis palabras",
    submitted: "¡Palabras enviadas! Esperando al resto de jugadores…",
    waitingForSubmissions: "Esperando las palabras del resto…",
    resultsEyebrow: "RESULTADOS DE LA RONDA",
    resultsTitle: "Palabras en común",
    finalEyebrow: "PARTIDA TERMINADA",
    finalTitle: "¡Este es el ranking final!",
    wordPoints: "puntos",
    noPoints: "0 puntos",
    ranking: "Clasificación acumulada",
    roundScore: "Puntos de esta ronda",
    points: "puntos",
    continue: "Siguiente ronda",
    waitingHost: "Esperando a que quien creó la partida continúe…",
    finalScore: "Puntuación final",
    leaveButton: "Volver al inicio",
    footer: "Una partida para jugar en la misma onda.",
    copied: "¡Código copiado!",
    copyError: "No se ha podido copiar el código. Selecciónalo para compartirlo.",
    errors: {
      invalid_name: "Escribe un nombre de hasta 24 caracteres.",
      invalid_language: "Elige un idioma válido.",
      invalid_rounds: "El número de rondas debe estar entre 1 y 20.",
      invalid_time_limit: "El límite debe ser un número entero de segundos mayor que cero.",
      time_expired: "Se ha acabado el tiempo; tus palabras escritas se puntuarán.",
      room_not_found: "No se ha encontrado esa partida. Comprueba el código.",
      select_game: "Selecciona una partida o introduce su código.",
      game_started: "Esta partida ya ha empezado y no admite más jugadores.",
      not_host: "Solo quien creó la partida puede hacer eso.",
      not_ready: "La partida no está lista para esa acción.",
      need_two_players: "Se necesitan al menos 2 jugadores.",
      players_offline: "Todos los jugadores deben estar conectados para empezar.",
      not_playing: "No se pueden enviar palabras en este momento.",
      already_submitted: "Ya has enviado tus palabras en esta ronda.",
      invalid_words: "Escribe exactamente 8 palabras válidas, de hasta 32 letras.",
      duplicate_words: "Cada una de tus 8 palabras debe ser diferente.",
      connection: "Se ha perdido la conexión. Intentando reconectar…"
    }
  },
  en: {
    tagline: "One idea, eight words.",
    headline: "Think alike.<br>Write differently.",
    intro: "Gather your friends, discover a topic, and find the words you have in common.",
    createTitle: "Create a game",
    availableGames: "Available games",
    roomsPlaceholder: "Select a game",
    noAvailableGames: "No games are available right now.",
    roomPlayers: "{count} players",
    nameLabel: "Your name",
    namePlaceholder: "What should we call you?",
    languageLabel: "Game language",
    roundsLabel: "Number of rounds",
    timeLimitOption: "Set a writing time limit",
    timeLimitLabel: "Time per round (seconds)",
    submissionOrderOption: "Reward earlier submissions",
    submissionOrderDescription: "Earn extra points for each player who matches your word and submits later.",
    timerRemaining: "Time remaining",
    orderBonus: "for submitting earlier",
    createButton: "Create game",
    joinTitle: "Join a game",
    codeLabel: "Or enter a code",
    codePlaceholder: "ABC123",
    joinButton: "Join game",
    roomLabel: "GAME CODE",
    copyCode: "Copy code",
    lobbyEyebrow: "LOBBY",
    waitingTitle: "Almost ready!",
    waitingCopy: "Share the code with your friends. The game starts when everyone is connected.",
    playersLabel: "Players",
    online: "Online",
    offline: "Offline",
    startButton: "Start game",
    needMorePlayers: "At least 2 players are needed to start.",
    waitingForPlayers: "Waiting for all players to connect.",
    round: "ROUND",
    of: "of",
    writePrompt: "Write 8 words this topic brings to mind. One per box, no repeats.",
    submitButton: "Submit my words",
    submitted: "Words submitted! Waiting for the other players…",
    waitingForSubmissions: "Waiting for the other players' words…",
    resultsEyebrow: "ROUND RESULTS",
    resultsTitle: "Words in common",
    finalEyebrow: "GAME FINISHED",
    finalTitle: "Here is the final ranking!",
    wordPoints: "points",
    noPoints: "0 points",
    ranking: "Overall ranking",
    roundScore: "Points this round",
    points: "points",
    continue: "Next round",
    waitingHost: "Waiting for the game creator to continue…",
    finalScore: "Final score",
    leaveButton: "Back to home",
    footer: "A game for people on the same wavelength.",
    copied: "Code copied!",
    copyError: "Could not copy the code. Select it to share it.",
    errors: {
      invalid_name: "Enter a name of up to 24 characters.",
      invalid_language: "Choose a valid language.",
      invalid_rounds: "The number of rounds must be between 1 and 20.",
      invalid_time_limit: "The limit must be a positive whole number of seconds.",
      time_expired: "Time is up; your written words will be scored.",
      room_not_found: "Game not found. Check the code.",
      select_game: "Select a game or enter its code.",
      game_started: "This game has already started and cannot accept players.",
      not_host: "Only the game creator can do that.",
      not_ready: "The game is not ready for that action.",
      need_two_players: "At least 2 players are needed.",
      players_offline: "All players must be connected to start.",
      not_playing: "Words cannot be submitted right now.",
      already_submitted: "You already submitted your words this round.",
      invalid_words: "Enter exactly 8 valid words, up to 32 letters each.",
      duplicate_words: "All 8 of your words must be different.",
      connection: "Connection lost. Trying to reconnect…"
    }
  },
  ca: {
    tagline: "Una idea, vuit paraules.",
    headline: "Penseu igual.<br>Escriviu diferent.",
    intro: "Reuneix els amics, descobreix un tema i troba les paraules que teniu en comú.",
    createTitle: "Crear una partida",
    availableGames: "Partides disponibles",
    roomsPlaceholder: "Selecciona una partida",
    noAvailableGames: "Ara mateix no hi ha partides disponibles.",
    roomPlayers: "{count} jugadors",
    nameLabel: "El teu nom",
    namePlaceholder: "Com et dius?",
    languageLabel: "Idioma de la partida",
    roundsLabel: "Nombre de rondes",
    timeLimitOption: "Limitar el temps per escriure",
    timeLimitLabel: "Temps per ronda (segons)",
    submissionOrderOption: "Bonificar per enviar abans",
    submissionOrderDescription: "Guanya punts extra per cada jugador que coincideixi amb tu i enviï després.",
    timerRemaining: "Temps restant",
    orderBonus: "per enviar abans",
    createButton: "Crear partida",
    joinTitle: "Unir-se a una partida",
    codeLabel: "O introdueix un codi",
    codePlaceholder: "ABC123",
    joinButton: "Entrar a la partida",
    roomLabel: "CODI DE LA PARTIDA",
    copyCode: "Copiar el codi",
    lobbyEyebrow: "SALA D'ESPERA",
    waitingTitle: "Ja gairebé hi som!",
    waitingCopy: "Comparteix el codi amb els amics. La partida comença quan tothom estigui connectat.",
    playersLabel: "Jugadors",
    online: "En línia",
    offline: "Desconnectat",
    startButton: "Començar la partida",
    needMorePlayers: "Calen almenys 2 jugadors per començar.",
    waitingForPlayers: "Esperant que tots els jugadors estiguin connectats.",
    round: "RONDA",
    of: "de",
    writePrompt: "Escriu 8 paraules que et suggereixi aquest tema. Una per casella, sense repetir.",
    submitButton: "Enviar les meves paraules",
    submitted: "Paraules enviades! Esperant la resta de jugadors…",
    waitingForSubmissions: "Esperant les paraules de la resta…",
    resultsEyebrow: "RESULTATS DE LA RONDA",
    resultsTitle: "Paraules en comú",
    finalEyebrow: "PARTIDA ACABADA",
    finalTitle: "Aquesta és la classificació final!",
    wordPoints: "punts",
    noPoints: "0 punts",
    ranking: "Classificació acumulada",
    roundScore: "Punts d'aquesta ronda",
    points: "punts",
    continue: "Ronda següent",
    waitingHost: "Esperant que qui ha creat la partida continuï…",
    finalScore: "Puntuació final",
    leaveButton: "Tornar a l'inici",
    footer: "Una partida per jugar en la mateixa sintonia.",
    copied: "Codi copiat!",
    copyError: "No s'ha pogut copiar el codi. Selecciona'l per compartir-lo.",
    errors: {
      invalid_name: "Escriu un nom de fins a 24 caràcters.",
      invalid_language: "Tria un idioma vàlid.",
      invalid_rounds: "El nombre de rondes ha de ser entre 1 i 20.",
      invalid_time_limit: "El límit ha de ser un nombre enter de segons més gran que zero.",
      time_expired: "S'ha acabat el temps; es puntuaran les paraules escrites.",
      room_not_found: "No s'ha trobat la partida. Comprova el codi.",
      select_game: "Selecciona una partida o introdueix-ne el codi.",
      game_started: "Aquesta partida ja ha començat i no admet més jugadors.",
      not_host: "Només qui ha creat la partida pot fer-ho.",
      not_ready: "La partida no està preparada per a aquesta acció.",
      need_two_players: "Calen almenys 2 jugadors.",
      players_offline: "Tots els jugadors han d'estar connectats per començar.",
      not_playing: "Ara no es poden enviar paraules.",
      already_submitted: "Ja has enviat les paraules d'aquesta ronda.",
      invalid_words: "Escriu exactament 8 paraules vàlides, de fins a 32 lletres.",
      duplicate_words: "Les 8 paraules han de ser diferents.",
      connection: "S'ha perdut la connexió. S'està intentant reconnectar…"
    }
  }
};

const elements = {
  homeView: document.querySelector("#homeView"),
  gameView: document.querySelector("#gameView"),
  homeError: document.querySelector("#homeError"),
  gameError: document.querySelector("#gameError"),
  createForm: document.querySelector("#createForm"),
  joinForm: document.querySelector("#joinForm"),
  playerName: document.querySelector("#playerName"),
  joinName: document.querySelector("#joinName"),
  availableRooms: document.querySelector("#availableRooms"),
  language: document.querySelector("#language"),
  rounds: document.querySelector("#rounds"),
  timeLimitEnabled: document.querySelector("#timeLimitEnabled"),
  timeLimitSeconds: document.querySelector("#timeLimitSeconds"),
  rewardSubmissionOrder: document.querySelector("#rewardSubmissionOrder"),
  roomCodeInput: document.querySelector("#roomCodeInput"),
  roomCodeDisplay: document.querySelector("#roomCodeDisplay"),
  copyCodeButton: document.querySelector("#copyCodeButton"),
  waitingPanel: document.querySelector("#waitingPanel"),
  playPanel: document.querySelector("#playPanel"),
  resultsPanel: document.querySelector("#resultsPanel"),
  lobbyPlayers: document.querySelector("#lobbyPlayers"),
  playingPlayers: document.querySelector("#playingPlayers"),
  playerCount: document.querySelector("#playerCount"),
  startHint: document.querySelector("#startHint"),
  startButton: document.querySelector("#startButton"),
  roundLabel: document.querySelector("#roundLabel"),
  progressLabel: document.querySelector("#progressLabel"),
  roundTimer: document.querySelector("#roundTimer"),
  topicHeading: document.querySelector("#topicHeading"),
  wordsForm: document.querySelector("#wordsForm"),
  wordInputs: document.querySelector("#wordInputs"),
  submittedMessage: document.querySelector("#submittedMessage"),
  submitButton: document.querySelector("#submitButton"),
  resultsEyebrow: document.querySelector("#resultsEyebrow"),
  resultsHeading: document.querySelector("#resultsHeading"),
  wordResults: document.querySelector("#wordResults"),
  rankingHeading: document.querySelector("#rankingHeading"),
  roundScoreLabel: document.querySelector("#roundScoreLabel"),
  rankingList: document.querySelector("#rankingList"),
  hostNextHint: document.querySelector("#hostNextHint"),
  nextButton: document.querySelector("#nextButton"),
  leaveButton: document.querySelector("#leaveButton")
};

let language = "es";
let currentState = null;
let session = readSession();
let hasJoined = false;
let availableRooms = [];
let inputRoundNumber = null;
let currentStateReceivedAt = 0;

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(storedSessionKey) || "null");
  } catch {
    return null;
  }
}

function saveSession(roomCode, playerId) {
  session = { roomCode, playerId };
  localStorage.setItem(storedSessionKey, JSON.stringify(session));
}

function setLanguage(nextLanguage) {
  language = translations[nextLanguage] ? nextLanguage : "es";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = translations[language][element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = translations[language][element.dataset.i18nPlaceholder];
  });
  renderAvailableRooms();
}

function showError(element, error) {
  const message = translations[language].errors[error] || error;
  element.textContent = message;
  element.hidden = false;
}

function clearErrors() {
  elements.homeError.hidden = true;
  elements.gameError.hidden = true;
}

function emitWithAck(eventName, payload, errorElement) {
  clearErrors();
  socket.emit(eventName, payload, (response) => {
    if (!response?.ok) {
      showError(errorElement, response?.error || "not_ready");
      return;
    }
    if (response.roomCode && response.playerId) {
      saveSession(response.roomCode, response.playerId);
      hasJoined = true;
      elements.homeView.hidden = true;
      elements.gameView.hidden = false;
    }
  });
}

function buildRoundOptions() {
  for (let roundCount = 1; roundCount <= 20; roundCount += 1) {
    const option = document.createElement("option");
    option.value = String(roundCount);
    option.textContent = String(roundCount);
    if (roundCount === 5) {
      option.selected = true;
    }
    elements.rounds.append(option);
  }
}

function renderAvailableRooms() {
  const selectedRoom = elements.availableRooms.value;
  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = availableRooms.length
    ? translations[language].roomsPlaceholder
    : translations[language].noAvailableGames;
  elements.availableRooms.replaceChildren(placeholder);

  availableRooms.forEach((room) => {
    const option = document.createElement("option");
    const languageName = { es: "Español", en: "English", ca: "Català" }[room.language];
    option.value = room.code;
    option.textContent = `${room.code} · ${translations[language].roomPlayers.replace("{count}", room.playerCount)} · ${languageName}`;
    elements.availableRooms.append(option);
  });

  elements.availableRooms.value = availableRooms.some((room) => room.code === selectedRoom)
    ? selectedRoom
    : "";
  elements.availableRooms.disabled = availableRooms.length === 0;
}

function renderPlayerList(container, players, compact = false) {
  container.replaceChildren();
  players.forEach((player) => {
    const row = document.createElement("li");
    row.className = "player-row";
    const name = document.createElement("span");
    name.className = "player-name";
    name.textContent = `${player.name}${player.id === currentState.playerId && !compact ? " · " + (language === "en" ? "you" : language === "ca" ? "tu" : "tú") : ""}`;
    row.append(name);

    const meta = document.createElement("span");
    meta.className = "player-meta player-status";
    const dot = document.createElement("span");
    dot.className = `status-dot${player.online ? " online" : ""}`;
    meta.append(dot, document.createTextNode(player.online ? translations[language].online : translations[language].offline));
    if (compact) {
      meta.textContent = player.submitted
        ? translations[language].submitted
        : translations[language].waitingForSubmissions;
    }
    row.append(meta);
    container.append(row);
  });
}

function renderWaiting(state) {
  elements.waitingPanel.hidden = false;
  elements.playPanel.hidden = true;
  elements.resultsPanel.hidden = true;
  renderPlayerList(elements.lobbyPlayers, state.players);
  elements.playerCount.textContent = `${state.players.length}`;
  if (state.isHost) {
    elements.startButton.hidden = false;
    elements.startHint.textContent = state.players.length < 2
      ? translations[language].needMorePlayers
      : state.players.some((player) => !player.online)
        ? translations[language].waitingForPlayers
        : "";
    elements.startButton.disabled = state.players.length < 2 || state.players.some((player) => !player.online);
  } else {
    elements.startButton.hidden = true;
    elements.startHint.textContent = translations[language].waitingForPlayers;
  }
}

function renderPlaying(state) {
  elements.waitingPanel.hidden = true;
  elements.playPanel.hidden = false;
  elements.resultsPanel.hidden = true;
  elements.roundLabel.textContent = `${translations[language].round} ${state.roundNumber}`;
  elements.progressLabel.textContent = `${state.roundNumber} ${translations[language].of} ${state.totalRounds}`;
  elements.topicHeading.textContent = state.topic;
  const alreadySubmitted = state.players.find((player) => player.id === state.playerId)?.submitted;
  const previousWords = state.roundNumber === inputRoundNumber
    ? [...elements.wordInputs.querySelectorAll("input")].map((input) => input.value)
    : state.draftWords || [];
  inputRoundNumber = state.roundNumber;
  elements.wordInputs.replaceChildren();
  for (let index = 0; index < 8; index += 1) {
    const wrapper = document.createElement("label");
    wrapper.className = "word-field";
    const number = document.createElement("span");
    number.className = "word-number";
    number.textContent = `${index + 1}.`;
    const input = document.createElement("input");
    input.type = "text";
    input.name = `word${index + 1}`;
    input.maxLength = 32;
    input.autocomplete = "off";
    input.required = true;
    input.disabled = alreadySubmitted;
    input.value = alreadySubmitted ? "" : previousWords[index] || "";
    input.setAttribute("aria-label", `${translations[language].round} ${state.roundNumber}, ${index + 1}`);
    wrapper.append(number, input);
    elements.wordInputs.append(wrapper);
  }
  elements.submitButton.disabled = alreadySubmitted;
  elements.submittedMessage.hidden = !alreadySubmitted;
  elements.submittedMessage.textContent = translations[language].submitted;
  renderPlayerList(elements.playingPlayers, state.players, true);
  updateRoundTimer();
}

function updateRoundTimer() {
  const remainingMs = currentState?.status === "playing" ? currentState.timeRemainingMs : null;
  if (remainingMs === null || remainingMs === undefined) {
    elements.roundTimer.hidden = true;
    return;
  }
  const secondsRemaining = Math.max(0, Math.ceil((remainingMs - (performance.now() - currentStateReceivedAt)) / 1000));
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = String(secondsRemaining % 60).padStart(2, "0");
  elements.roundTimer.textContent = `${translations[language].timerRemaining}: ${minutes}:${seconds}`;
  elements.roundTimer.hidden = false;
  if (secondsRemaining === 0) {
    elements.wordInputs.querySelectorAll("input").forEach((input) => {
      input.disabled = true;
    });
    elements.submitButton.disabled = true;
  }
}

function renderResults(state) {
  elements.waitingPanel.hidden = true;
  elements.playPanel.hidden = true;
  elements.resultsPanel.hidden = false;
  const isFinal = state.status === "finished";
  elements.resultsEyebrow.textContent = isFinal
    ? translations[language].finalEyebrow
    : `${translations[language].resultsEyebrow} · ${state.roundNumber}`;
  elements.resultsHeading.textContent = isFinal
    ? translations[language].finalTitle
    : translations[language].resultsTitle;
  elements.wordResults.replaceChildren();

  state.results.forEach((playerResult) => {
    const card = document.createElement("section");
    card.className = "player-result";
    const title = document.createElement("h3");
    title.textContent = playerResult.name;
    const words = document.createElement("div");
    words.className = "result-words";
    playerResult.words.forEach((entry) => {
      const word = document.createElement("div");
      word.className = `result-word${entry.points > 0 ? " repeated" : ""}`;
      const text = document.createElement("span");
      text.textContent = entry.word;
      const score = document.createElement("span");
      score.className = "word-points";
      score.textContent = entry.points > 0
        ? `+${entry.points} ${translations[language].wordPoints}${entry.orderBonus ? ` (+${entry.orderBonus} ${translations[language].orderBonus})` : ""}`
        : translations[language].noPoints;
      word.append(text, score);
      words.append(word);
    });
    card.append(title, words);
    elements.wordResults.append(card);
  });

  elements.rankingHeading.textContent = translations[language].ranking;
  const myResult = state.results.find((result) => result.id === state.playerId);
  elements.roundScoreLabel.textContent = `${translations[language].roundScore}: +${myResult?.roundScore || 0}`;
  elements.rankingList.replaceChildren();
  [...state.players]
    .sort((left, right) => right.score - left.score || left.name.localeCompare(right.name))
    .forEach((player, index) => {
      const row = document.createElement("li");
      const podiumPlace = ["first", "second", "third"][index];
      row.className = `ranking-row${isFinal ? " ranking-row-final" : ""}${
        isFinal && podiumPlace
          ? ` ranking-row-podium ranking-row-${podiumPlace}`
          : isFinal
            ? " ranking-row-muted"
            : ""
      }`;
      const position = document.createElement("span");
      position.className = `ranking-position${isFinal && podiumPlace ? " ranking-medal" : ""}`;
      position.textContent = isFinal && podiumPlace
        ? ["🥇", "🥈", "🥉"][index]
        : `${index + 1}.`;
      position.setAttribute("aria-label", `${index + 1}`);
      const name = document.createElement("span");
      name.className = "ranking-name";
      name.textContent = player.name;
      const score = document.createElement("span");
      score.className = "ranking-score";
      score.textContent = `${player.score} ${translations[language].points}`;
      row.append(position, name, score);
      elements.rankingList.append(row);
    });

  if (isFinal) {
    elements.nextButton.hidden = true;
    elements.hostNextHint.textContent = "";
  } else if (state.isHost) {
    elements.nextButton.hidden = false;
    elements.nextButton.textContent = translations[language].continue;
    elements.hostNextHint.textContent = "";
  } else {
    elements.nextButton.hidden = true;
    elements.hostNextHint.textContent = translations[language].waitingHost;
  }
}

function renderState(state) {
  currentState = state;
  currentStateReceivedAt = performance.now();
  setLanguage(state.language);
  elements.homeView.hidden = true;
  elements.gameView.hidden = false;
  elements.roomCodeDisplay.textContent = state.roomCode;
  clearErrors();
  if (state.status === "waiting") {
    renderWaiting(state);
  } else if (state.status === "playing") {
    renderPlaying(state);
  } else {
    renderResults(state);
  }
}

function normalizeWord(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toUpperCase().replace(/[^A-Z]/g, "");
}

elements.createForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.playerName.value.trim();
  emitWithAck("create-room", {
    name,
    language: elements.language.value,
    rounds: Number(elements.rounds.value),
    timeLimitSeconds: elements.timeLimitEnabled.checked ? Number(elements.timeLimitSeconds.value) : 0,
    rewardSubmissionOrder: elements.rewardSubmissionOrder.checked
  }, elements.homeError);
});

elements.joinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.joinName.value.trim();
  const roomCode = elements.availableRooms.value || elements.roomCodeInput.value.trim().toUpperCase();
  if (!roomCode) {
    showError(elements.homeError, "select_game");
    return;
  }
  emitWithAck("join-room", { name, roomCode }, elements.homeError);
});

elements.startButton.addEventListener("click", () => {
  emitWithAck("start-game", {}, elements.gameError);
});

elements.wordsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const words = [...elements.wordInputs.querySelectorAll("input")].map((input) => normalizeWord(input.value));
  emitWithAck("submit-words", { words }, elements.gameError);
});

elements.wordInputs.addEventListener("input", () => {
  const myPlayer = currentState?.players.find((player) => player.id === currentState.playerId);
  if (currentState?.status === "playing" && currentState.timeLimitSeconds && !myPlayer?.submitted) {
    socket.emit("update-draft", {
      words: [...elements.wordInputs.querySelectorAll("input")].map((input) => input.value)
    });
  }
});

elements.timeLimitEnabled.addEventListener("change", () => {
  elements.timeLimitSeconds.disabled = !elements.timeLimitEnabled.checked;
});

elements.nextButton.addEventListener("click", () => {
  emitWithAck("next-round", {}, elements.gameError);
});

elements.copyCodeButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(elements.roomCodeDisplay.textContent);
    const originalText = translations[language].copyCode;
    elements.copyCodeButton.textContent = translations[language].copied;
    window.setTimeout(() => {
      elements.copyCodeButton.textContent = originalText;
    }, 1400);
  } catch {
    elements.gameError.textContent = translations[language].copyError;
    elements.gameError.hidden = false;
  }
});

elements.leaveButton.addEventListener("click", () => {
  localStorage.removeItem(storedSessionKey);
  session = null;
  hasJoined = false;
  currentState = null;
  socket.disconnect();
  elements.gameView.hidden = true;
  elements.homeView.hidden = false;
  clearErrors();
  socket.connect();
});

elements.roomCodeInput.addEventListener("input", () => {
  elements.roomCodeInput.value = elements.roomCodeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, "");
});

elements.language.addEventListener("change", () => setLanguage(elements.language.value));
window.setInterval(updateRoundTimer, 250);

socket.on("connect", () => {
  if (session?.roomCode && session?.playerId && !hasJoined) {
    socket.emit("rejoin-room", session, (response) => {
      if (response?.ok) {
        hasJoined = true;
      } else {
        localStorage.removeItem(storedSessionKey);
        session = null;
      }
    });
  }
});

socket.on("room-state", renderState);
socket.on("available-rooms", (rooms) => {
  availableRooms = Array.isArray(rooms) ? rooms : [];
  renderAvailableRooms();
});
socket.on("disconnect", () => {
  if (hasJoined) {
    showError(elements.gameError, "connection");
  }
  hasJoined = false;
});

buildRoundOptions();
setLanguage("es");
