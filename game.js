const TOPICS = {
  es: [
    "Animales", "Comida", "Ciudades", "Deportes", "Cosas de la playa",
    "Cosas que dan miedo", "Profesiones", "Objetos de una casa", "Medios de transporte",
    "Cosas que vuelan", "Personajes famosos", "Películas", "Música", "Naturaleza",
    "Cosas redondas", "Superpoderes", "Cosas que encontrarías en una escuela",
    "Cosas frías", "Vacaciones", "Emociones", "Inventos", "Colores", "Juegos",
    "Cosas que hacen ruido", "Cosas que llevarías a una isla desierta", "Espacio",
    "Cosas pequeñas", "Bebidas", "Fiestas", "Cosas que se pueden abrir",
    "Cosas que te hacen reír", "Monstruos", "Plantas", "Cosas que hay en el cielo",
    "Cosas caras", "Cosas que huelen bien", "Aventuras", "Cosas de invierno",
    "Herramientas", "Cosas que se encuentran en un parque", "Cosas pegajosas",
    "Personajes de cuentos", "Cosas que se rompen", "Cosas rápidas", "Desayunos",
    "Cosas que se llevan en un bolsillo", "Cosas mágicas", "Cosas transparentes",
    "Cosas que se pueden coleccionar", "Cosas que se encuentran bajo tierra"
  ],
  en: [
    "Animals", "Food", "Cities", "Sports", "Things at the beach",
    "Things that are scary", "Professions", "Household objects", "Transportation",
    "Things that fly", "Famous people", "Movies", "Music", "Nature",
    "Round things", "Superpowers", "Things you find at school", "Cold things",
    "Holidays", "Emotions", "Inventions", "Colors", "Games", "Noisy things",
    "Things to take to a desert island", "Space", "Small things", "Drinks",
    "Celebrations", "Things you can open", "Things that make you laugh", "Monsters",
    "Plants", "Things in the sky", "Expensive things", "Things that smell good",
    "Adventures", "Winter things", "Tools", "Things in a park", "Sticky things",
    "Storybook characters", "Things that break", "Fast things", "Breakfast foods",
    "Things in a pocket", "Magical things", "Transparent things",
    "Things people collect", "Things underground"
  ],
  ca: [
    "Animals", "Menjar", "Ciutats", "Esports", "Coses de la platja",
    "Coses que fan por", "Professions", "Objectes de casa", "Mitjans de transport",
    "Coses que volen", "Persones famoses", "Pel·lícules", "Música", "Natura",
    "Coses rodones", "Superpoders", "Coses que trobaries en una escola",
    "Coses fredes", "Vacances", "Emocions", "Invents", "Colors", "Jocs",
    "Coses que fan soroll", "Coses per endur-te a una illa deserta", "Espai",
    "Coses petites", "Begudes", "Festes", "Coses que es poden obrir",
    "Coses que et fan riure", "Monstres", "Plantes", "Coses que hi ha al cel",
    "Coses cares", "Coses que fan bona olor", "Aventures", "Coses d'hivern",
    "Eines", "Coses que es troben en un parc", "Coses enganxoses",
    "Personatges de contes", "Coses que es trenquen", "Coses ràpides", "Esmorzars",
    "Coses que es poden dur a la butxaca", "Coses màgiques", "Coses transparents",
    "Coses que es poden col·leccionar", "Coses que hi ha sota terra"
  ]
};

const EXTRA_TOPIC_SUBJECTS = {
  es: [
    "la astronomía", "la arquitectura", "la cocina", "la fotografía", "la jardinería",
    "la moda", "la medicina", "la robótica", "la literatura", "la pintura",
    "la tecnología", "la educación", "la ecología", "la historia", "la geología",
    "la navegación", "la música clásica", "el cine", "el teatro", "el diseño",
    "la ciencia", "la artesanía", "la meteorología", "la mitología", "la energía"
  ],
  en: [
    "astronomy", "architecture", "cooking", "photography", "gardening", "fashion",
    "medicine", "robotics", "literature", "painting", "technology", "education",
    "ecology", "history", "geology", "navigation", "classical music", "movies",
    "theater", "design", "science", "crafts", "weather", "mythology", "energy"
  ],
  ca: [
    "l'astronomia", "l'arquitectura", "la cuina", "la fotografia", "la jardineria",
    "la moda", "la medicina", "la robòtica", "la literatura", "la pintura",
    "la tecnologia", "l'educació", "l'ecologia", "la història", "la geologia",
    "la navegació", "la música clàssica", "el cinema", "el teatre", "el disseny",
    "la ciència", "l'artesania", "la meteorologia", "la mitologia", "l'energia"
  ]
};

const EXTRA_TOPIC_CONTEXTS = {
  es: [
    "un museo", "una estación espacial", "un mercado", "una biblioteca", "una granja",
    "un hospital", "una isla", "un castillo", "un aeropuerto", "un parque",
    "un laboratorio", "un festival", "una ciudad", "un pueblo", "una montaña",
    "un barco", "un tren", "una escuela", "un taller", "un jardín"
  ],
  en: [
    "a museum", "a space station", "a market", "a library", "a farm", "a hospital",
    "an island", "a castle", "an airport", "a park", "a laboratory", "a festival",
    "a city", "a village", "a mountain", "a ship", "a train", "a school",
    "a workshop", "a garden"
  ],
  ca: [
    "un museu", "una estació espacial", "un mercat", "una biblioteca", "una granja",
    "un hospital", "una illa", "un castell", "un aeroport", "un parc",
    "un laboratori", "un festival", "una ciutat", "un poble", "una muntanya",
    "un vaixell", "un tren", "una escola", "un taller", "un jardí"
  ]
};

for (const language of Object.keys(TOPICS)) {
  const topicPrefix = language === "es"
    ? "Cosas relacionadas con"
    : language === "ca"
      ? "Coses relacionades amb"
      : "Things related to";
  const preposition = language === "en" ? "in" : "en";
  const extraTopics = EXTRA_TOPIC_SUBJECTS[language].flatMap((subject) =>
    EXTRA_TOPIC_CONTEXTS[language].map(
      (context) => `${topicPrefix} ${subject} ${preposition} ${context}`
    )
  );
  TOPICS[language].push(...extraTopics);
}

function normalizeWord(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "");
}

function validateWords(values) {
  if (!Array.isArray(values) || values.length !== 8) {
    return { ok: false, error: "invalid_words" };
  }

  const words = values.map(normalizeWord);
  if (words.some((word) => word.length === 0 || word.length > 32)) {
    return { ok: false, error: "invalid_words" };
  }
  if (new Set(words).size !== words.length) {
    return { ok: false, error: "duplicate_words" };
  }

  return { ok: true, words };
}

function scoreRound(submissions) {
  const counts = new Map();
  for (const words of submissions.values()) {
    for (const word of words) {
      counts.set(word, (counts.get(word) || 0) + 1);
    }
  }

  const results = new Map();
  for (const [playerId, words] of submissions) {
    const wordScores = words.map((word) => ({
      word,
      points: (counts.get(word) || 0) - 1
    }));
    results.set(playerId, {
      words: wordScores,
      score: wordScores.reduce((total, entry) => total + entry.points, 0)
    });
  }

  return results;
}

function pickTopic(language, usedTopics = []) {
  const available = (TOPICS[language] || TOPICS.es).filter(
    (topic) => !usedTopics.includes(topic)
  );
  const choices = available.length ? available : TOPICS[language] || TOPICS.es;
  return choices[Math.floor(Math.random() * choices.length)];
}

module.exports = { TOPICS, normalizeWord, validateWords, scoreRound, pickTopic };
