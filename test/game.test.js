const test = require("node:test");
const assert = require("node:assert/strict");
const { TOPICS, normalizeWord, validateWords, scoreRound } = require("../game");

test("provides 500 unique topics for each language", () => {
  assert.deepEqual(Object.keys(TOPICS).sort(), ["ca", "en", "es"]);
  for (const topics of Object.values(TOPICS)) {
    assert.equal(topics.length, 500);
    assert.equal(new Set(topics).size, topics.length);
  }
});

test("uses broad animal groups instead of specific animal topics", () => {
  const examples = {
    es: ["salamandras", "tiburones", "loros"],
    en: ["salamanders", "sharks", "parrots"],
    ca: ["salamandres", "taurons", "lloros"]
  };

  for (const [language, topics] of Object.entries(examples)) {
    for (const topic of topics) {
      assert.equal(TOPICS[language].includes(topic), false);
    }
  }
});

test("normalizes words to uppercase ASCII letters", () => {
  assert.equal(normalizeWord("pingüíno-azúl!"), "PINGUINOAZUL");
  assert.equal(normalizeWord("ñandú"), "NANDU");
});

test("requires eight distinct, non-empty normalized words", () => {
  const valid = validateWords(["árbol", "casa", "sol", "mar", "luna", "flor", "nube", "pez"]);
  assert.equal(valid.ok, true);
  assert.deepEqual(valid.words, ["ARBOL", "CASA", "SOL", "MAR", "LUNA", "FLOR", "NUBE", "PEZ"]);

  assert.deepEqual(
    validateWords(["café", "CAFE", "uno", "dos", "tres", "cuatro", "cinco", "seis"]),
    { ok: false, error: "duplicate_words" }
  );
  assert.deepEqual(
    validateWords(["!!!", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho"]),
    { ok: false, error: "invalid_words" }
  );
});

test("scores a shared word once for each other player who wrote it", () => {
  const results = scoreRound(new Map([
    ["ana", ["SOL", "MAR"]],
    ["bea", ["SOL", "LUNA"]],
    ["cami", ["SOL", "MAR"]]
  ]));

  assert.equal(results.get("ana").score, 3);
  assert.deepEqual(results.get("ana").words, [
    { word: "SOL", points: 2 },
    { word: "MAR", points: 1 }
  ]);
  assert.equal(results.get("bea").score, 2);
});
