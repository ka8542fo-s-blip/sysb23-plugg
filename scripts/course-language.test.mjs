// Kompendiet på engelska (lib/courseLanguage.js): bara kompendiets texter
// byter språk (kapitlens titel, ingress och löptext, introt och tentainfon),
// id:na och allt annat står kvar, saknad engelska faller tillbaka på svenska,
// och bara Säkerhet har engelsk text.
import { test } from "node:test";
import assert from "node:assert/strict";
import { courses, getCourse } from "../src/data/index.js";
import { compendiumIn, hasEnglish } from "../src/lib/courseLanguage.js";
import { anchorIdsIn, headingId } from "../src/lib/compendiumAnchor.js";
import { formatReadingTime, withReadingTime } from "../src/lib/readingTime.js";

const base = {
  id: "test",
  chapters: [
    { id: "k1", label: "Föreläsning 1", title: "Kapitel ett", lead: "Ingress", body: "## Rubrik\n\nText", number: 1, topics: ["a"], readingMinutes: 5 },
    { id: "k2", title: "Kapitel två", lead: "Ingress två", body: "Text två", number: 2 },
  ],
  summary: { id: "sammanfattning", summary: true, title: "Sammanfattning", body: "Kort" },
  topics: [{ id: "a", name: "Ämne", keyPoints: ["Punkt"] }],
  glossary: [{ term: "Asset", definition: "Tillgång" }],
  readingIntro: "Intro",
  examNote: { text: "Tentan" },
  en: {
    intro: "Intro in English",
    examNote: { text: "The exam" },
    chapters: {
      k1: { title: "Chapter one", lead: "Lead", body: "## Heading {#rubrik}\n\nText" },
      sammanfattning: { title: "Summary", lead: "Short lead", body: "Short" },
    },
  },
};

test("svenska: kompendiet som det är", () => {
  const sv = compendiumIn(base, "sv");
  assert.equal(sv.chapters, base.chapters);
  assert.equal(sv.summary, base.summary);
  assert.equal(sv.intro, "Intro");
  assert.equal(sv.lang, "sv");
  assert.equal(compendiumIn({ ...base, en: undefined }, "en").lang, "sv", "utan engelsk text: svenska");
});

test("engelska: bara titel, ingress och löptext byts; id, etikett och resten står kvar", () => {
  const en = compendiumIn(base, "en");
  assert.equal(en.lang, "en");
  assert.equal(compendiumIn(base, "en"), en, "samma objekt varje gång (cache)");
  assert.deepEqual(en.chapters.map((c) => c.id), ["k1", "k2"]);
  assert.deepEqual(en.chapters[0], { ...base.chapters[0], title: "Chapter one", lead: "Lead", body: "## Heading {#rubrik}\n\nText", lang: "en" });
  assert.equal(en.chapters[0].label, "Föreläsning 1", "etiketten är svensk");
  assert.equal(en.chapters[1].title, "Kapitel två", "saknad engelska: svenska");
  assert.equal(en.chapters[1].lang, "sv");
  assert.equal(en.summary.title, "Summary");
  assert.equal(en.summary.summary, true);
  assert.equal(en.intro, "Intro in English");
  assert.equal(en.examNote.text, "The exam");
  assert.equal(base.chapters[0].title, "Kapitel ett", "originalet ändras inte");
  assert.equal(base.topics[0].name, "Ämne");
});

test("bara Säkerhet har engelsk text, och bara för kompendiet", () => {
  assert.deepEqual(courses.filter(hasEnglish).map((c) => c.id), ["sakerhet"]);
  const course = getCourse("sakerhet");
  assert.deepEqual(Object.keys(course.en).sort(), ["chapters", "examNote", "intro"]);
  const ids = [course.summary.id, ...course.chapters.map((c) => c.id)].sort();
  assert.deepEqual(Object.keys(course.en.chapters).sort(), ids, "hela kompendiet");
  const en = compendiumIn(course, "en");
  assert.deepEqual(en.chapters.map((c) => c.id), course.chapters.map((c) => c.id));
  assert.ok(en.chapters.every((c) => c.lang === "en"));
});

test("en rubrik med markör behåller markörens id", () => {
  assert.equal(headingId("Data center security model"), "data-center-security-model");
  assert.equal(headingId("The four steps {#riskbedömningens-fyra-steg}"), "riskbedömningens-fyra-steg");
  assert.deepEqual(anchorIdsIn("## The core {#kärnan}\n\nText {#ett}\n\n### Plain heading"), ["kärnan", "ett", "plain-heading"]);
});

test("lästiden på engelska i kompendiets intro", () => {
  assert.equal(formatReadingTime(130, "en"), "2 hours and 10 minutes");
  assert.equal(formatReadingTime(60, "en"), "1 hour");
  assert.equal(formatReadingTime(50, "en"), "50 minutes");
  assert.equal(formatReadingTime(130), "2 timmar och 10 minuter");
  assert.equal(withReadingTime("About {lästid}.", [{ readingMinutes: 125 }], "en"), "About 2 hours and 10 minutes.");
});
