const test = require("node:test");
const assert = require("node:assert/strict");
const { TOPICS, normalizeWord, validateWords, normalizeDraftWords, scoreRound } = require("../game");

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

test("normalizes written draft words and ignores blank or repeated entries", () => {
  assert.deepEqual(normalizeDraftWords(["árbol", "", "ARBOL", "mar"]), {
    ok: true,
    words: ["ARBOL", "MAR"]
  });
  assert.deepEqual(normalizeDraftWords(["a".repeat(33)]), {
    ok: false,
    error: "invalid_words"
  });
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

test("adds one order bonus per matching player who submitted later", () => {
  const results = scoreRound(new Map([
    ["ana", ["SOL"]],
    ["bea", ["SOL"]],
    ["cami", ["SOL"]]
  ]), true);

  assert.equal(results.get("ana").score, 4);
  assert.deepEqual(results.get("ana").words, [{ word: "SOL", points: 4, orderBonus: 2 }]);
  assert.equal(results.get("bea").score, 3);
  assert.deepEqual(results.get("bea").words, [{ word: "SOL", points: 3, orderBonus: 1 }]);
  assert.equal(results.get("cami").score, 2);
  assert.deepEqual(results.get("cami").words, [{ word: "SOL", points: 2, orderBonus: 0 }]);
});

test("counts submissions before the deadline as earlier than words saved at the deadline", () => {
  const results = scoreRound(new Map([
    ["ana", ["SOL"]],
    ["bea", ["SOL"]],
    ["cami", ["SOL"]]
  ]), true, ["ana", "bea"], ["cami"]);

  assert.equal(results.get("ana").score, 4);
  assert.equal(results.get("bea").score, 3);
  assert.equal(results.get("cami").score, 2);
});

test("does not award order bonuses between players whose drafts expire together", () => {
  const results = scoreRound(new Map([
    ["ana", ["SOL"]],
    ["bea", ["SOL"]],
    ["cami", ["SOL"]]
  ]), true, ["ana"], ["bea", "cami"]);

  assert.equal(results.get("ana").score, 4);
  assert.equal(results.get("bea").score, 2);
  assert.equal(results.get("cami").score, 2);
});
