// Språkmekanismen (lib/courseLanguage.js): engelskan läggs över delkursen på
// ett ställe, id:na är desamma, saknad engelska faller tillbaka på svenska,
// och bara Säkerhet har engelsk text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { courses, getCourse } from "../src/data/index.js";
import { hasEnglish, localizeCourse } from "../src/lib/courseLanguage.js";
import { anchorIdsIn, headingId } from "../src/lib/compendiumAnchor.js";
import { formatReadingTime, withReadingTime } from "../src/lib/readingTime.js";
import { uiText } from "../src/lib/uiText.js";

const base = {
  id: "test",
  chapters: [
    { id: "k1", title: "Kapitel ett", lead: "Ingress", body: "## Rubrik\n\nText", number: 1, topics: ["a"] },
    { id: "k2", title: "Kapitel två", lead: "Ingress två", body: "Text två", number: 2 },
  ],
  summary: { id: "sammanfattning", summary: true, title: "Sammanfattning", body: "Kort" },
  topics: [{ id: "a", name: "Ämne", keyPoints: ["Punkt"], pitfalls: ["Fälla"], chapter: "k1" }],
  glossary: [{ term: "Asset", definition: "Tillgång", chapter: "k1" }, { term: "Threat", definition: "Hot", chapter: "k2" }],
  questions: [{ id: "q1", topic: "a", question: "Q?", options: [{ text: "A", explain: "Rätt" }, { text: "B", explain: "Fel" }], correct: 0 }],
  examBank: [{ id: "t1", question: "T?", options: [{ text: "A", explain: "x" }], explanation: "Förklaring", note: "Notis" }],
  readingIntro: "Intro",
  examNote: { text: "Tentan" },
  en: {
    intro: "Intro in English",
    examNote: { text: "The exam" },
    chapters: {
      k1: { title: "Chapter one", lead: "Lead", body: "## Heading {#rubrik}\n\nText", label: "Lecture 1" },
      sammanfattning: { title: "Summary", body: "Short" },
    },
    topics: { a: { name: "Topic", keyPoints: ["Point"], pitfalls: ["Pitfall"] } },
    glossary: { Asset: "Something of value" },
    questions: { q1: ["Right", "Wrong"] },
    examBank: { t1: { options: ["y"], explanation: "Explanation" } },
  },
};

test("svenska: delkursen lämnas orörd", () => {
  assert.equal(localizeCourse(base, "sv"), base);
  const noEnglish = { ...base, en: undefined };
  assert.equal(localizeCourse(noEnglish, "en"), noEnglish);
});

test("engelska: texterna läggs över, id:na och resten står kvar", () => {
  const en = localizeCourse(base, "en");
  assert.equal(en.lang, "en");
  assert.equal(localizeCourse(base, "en"), en, "samma objekt varje gång (cache)");
  assert.deepEqual(en.chapters.map((c) => c.id), ["k1", "k2"]);
  assert.equal(en.chapters[0].title, "Chapter one");
  assert.equal(en.chapters[0].label, "Lecture 1");
  assert.equal(en.chapters[0].number, 1);
  assert.deepEqual(en.chapters[0].topics, ["a"]);
  assert.equal(en.chapters[0].lang, "en");
  assert.equal(en.chapters[1].title, "Kapitel två", "saknad engelska: svenska");
  assert.equal(en.chapters[1].untranslated, true);
  assert.equal(en.summary.title, "Summary");
  assert.equal(en.summary.summary, true);
  assert.equal(en.readingIntro, "Intro in English");
  assert.equal(en.examNote.text, "The exam");
  assert.deepEqual(en.topics[0], { ...base.topics[0], name: "Topic", keyPoints: ["Point"], pitfalls: ["Pitfall"] });
  assert.equal(en.glossary[0].definition, "Something of value");
  assert.equal(en.glossary[1].definition, "Hot");
  assert.deepEqual(en.questions[0].options, [{ text: "A", explain: "Right" }, { text: "B", explain: "Wrong" }]);
  assert.equal(en.questions[0].correct, 0);
  assert.equal(en.examBank[0].explanation, "Explanation");
  assert.equal(en.examBank[0].note, "Notis");
  assert.equal(en.examBank[0].options[0].explain, "y");
  assert.equal(base.chapters[0].title, "Kapitel ett", "originalet ändras inte");
});

test("bara Säkerhet har engelsk text", () => {
  assert.deepEqual(courses.filter(hasEnglish).map((c) => c.id), ["sakerhet"]);
});

test("Säkerhet på engelska: samma kapitel, frågor och ordlista, bara texten byts", () => {
  const sv = getCourse("sakerhet");
  const en = localizeCourse(sv, "en");
  assert.deepEqual(en.chapters.map((c) => c.id), sv.chapters.map((c) => c.id));
  assert.deepEqual(en.questions.map((q) => [q.id, q.correct, q.options.map((o) => o.text)]), sv.questions.map((q) => [q.id, q.correct, q.options.map((o) => o.text)]));
  assert.deepEqual(en.glossary.map((g) => g.term), sv.glossary.map((g) => g.term));
  assert.deepEqual(en.topics.map((t) => t.id), sv.topics.map((t) => t.id));
});

test("en rubrik med markör behåller markörens id", () => {
  assert.equal(headingId("Data center security model"), "data-center-security-model");
  assert.equal(headingId("The four steps {#riskbedömningens-fyra-steg}"), "riskbedömningens-fyra-steg");
  assert.deepEqual(anchorIdsIn("## The core {#kärnan}\n\nText {#ett}\n\n### Plain heading"), ["kärnan", "ett", "plain-heading"]);
});

test("lästiden på engelska", () => {
  assert.equal(formatReadingTime(130, "en"), "2 hours and 10 minutes");
  assert.equal(formatReadingTime(60, "en"), "1 hour");
  assert.equal(formatReadingTime(50, "en"), "50 minutes");
  assert.equal(formatReadingTime(130), "2 timmar och 10 minuter");
  assert.equal(withReadingTime("About {lästid}.", [{ readingMinutes: 125 }], "en"), "About 2 hours and 10 minutes.");
});

test("gränssnittets etiketter finns på båda språken", () => {
  const sv = uiText("sv");
  const en = uiText("en");
  for (const key of Object.keys(sv)) {
    assert.equal(typeof en[key], typeof sv[key], key);
    if (key !== "untranslated") assert.notEqual(String(en[key]), String(sv[key]), `${key} är inte översatt`);
  }
});
