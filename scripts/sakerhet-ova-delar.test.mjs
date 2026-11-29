// Öva efter tentans delar (Säkerhet): Gamla tentor, Föreläsningarna och
// Bokkapitlen (lib/practiceParts.js). Indelningen ska vara densamma som
// provtentans pooler (lib/yearExam.js), varje fråga ska ligga i exakt en
// del, och de andra delkursernas Öva ska inte påverkas.
import { test } from "node:test";
import assert from "node:assert/strict";
import { courses, getCourse } from "../src/data/index.js";
import { yearExamPools } from "../src/lib/yearExam.js";
import {
  PART_IDS,
  hasPracticeParts,
  partForChapters,
  partForScope,
  partLabel,
  partOfQuestion,
  partState,
  partTopics,
  practiceParts,
  questionsInPart,
  scopeForPart,
} from "../src/lib/practiceParts.js";
import { pastExamItems, pastExamsOf, uniqueItems } from "../src/lib/pastExams.js";

const course = getCourse("sakerhet");

test("varje Säkerhetsfråga ligger i exakt en del, och delarna summerar till totalen", () => {
  const seen = new Map();
  for (const part of PART_IDS) {
    for (const question of questionsInPart(course, part)) {
      assert.ok(!seen.has(question.id), `${question.id} ligger i både ${seen.get(question.id)} och ${part}`);
      seen.set(question.id, part);
    }
  }
  const missing = course.questions.filter((question) => !seen.has(question.id)).map((question) => question.id);
  assert.deepEqual(missing, [], "frågor utan del");
  const total = PART_IDS.reduce((sum, part) => sum + questionsInPart(course, part).length, 0);
  assert.equal(total, course.questions.length);
  assert.equal(questionsInPart(course, "blandat").length, course.questions.length);
  for (const question of course.questions) assert.equal(partOfQuestion(course, question), seen.get(question.id));
});

test("Öva-delarna och provtentans pooler ger samma indelning", () => {
  const pools = yearExamPools(course);
  for (const part of PART_IDS) {
    assert.deepEqual(
      questionsInPart(course, part).map((question) => question.id),
      pools[part].map((question) => question.id),
      part,
    );
  }
  // Rutornas antal och poäng är provtentans sektioner.
  for (const part of practiceParts(course)) {
    const section = course.yearExam.sections.find((item) => item.pool === part.id);
    assert.equal(part.count, section.count, part.id);
    assert.equal(part.points, section.points, part.id);
  }
  assert.deepEqual(practiceParts(course).map((part) => part.name), ["Gamla tentor", "Föreläsningarna", "Bokkapitlen"]);
});

test("varianterna är varianter, föreläsningarna och bokkapitlen kommer ur rätt sorts kapitel", () => {
  const kindOf = Object.fromEntries(course.chapters.map((chapter) => [chapter.id, chapter.kind]));
  const chapterOf = Object.fromEntries(course.topics.map((topic) => [topic.id, topic.chapter]));
  for (const question of questionsInPart(course, "variant")) assert.ok(question.variantOf, question.id);
  for (const part of ["forelasning", "bok"]) {
    for (const question of questionsInPart(course, part)) {
      assert.ok(!question.variantOf, question.id);
      assert.equal(kindOf[question.chapter ?? chapterOf[question.topic]], part, question.id);
    }
  }
  // Varje variant pekar på en fråga som finns bland förra årets.
  const bank = new Set((course.examBank || []).map((item) => item.id));
  for (const question of questionsInPart(course, "variant")) assert.ok(bank.has(question.variantOf), question.id);
  // Ordagranna är förra årets unika frågor.
  assert.ok(uniqueItems(pastExamItems(course, pastExamsOf(course))).length > 0);
});

test("bara Säkerhet har delarna; de andra delkursernas Öva är som förut", () => {
  for (const other of courses) {
    if (other.id === "sakerhet") continue;
    assert.equal(hasPracticeParts(other), false, other.id);
    assert.deepEqual(practiceParts(other), [], other.id);
    assert.equal(partState(other, { practiceScope: { [other.id]: "tenta" } }), null, other.id);
  }
  assert.equal(hasPracticeParts(course), true);
});

test("det gamla valet i Öva flyttas till rätt del", () => {
  assert.deepEqual(partState(course, {}), { part: "variant", oldMode: "varianter" });
  assert.deepEqual(partState(course, { practiceScope: { sakerhet: "tenta" } }), { part: "variant", oldMode: "ordagranna" });
  assert.deepEqual(partState(course, { practiceScope: { sakerhet: "alla" } }), { part: "blandat", oldMode: "varianter" });
  // Ett nytt val vinner över det gamla.
  assert.deepEqual(
    partState(course, { practiceScope: { sakerhet: "tenta" }, practicePart: { sakerhet: "bok" }, practiceOldMode: { sakerhet: "varianter" } }),
    { part: "bok", oldMode: "varianter" },
  );
  assert.deepEqual(partState(course, { practicePart: { sakerhet: "okänd" } }), { part: "variant", oldMode: "varianter" });
});

test("kapitelfiltret sparas per del och faller tillbaka på det gamla urvalet", () => {
  const ids = ["bok4", "bok9", "fo2"];
  assert.deepEqual(partTopics({ practiceTopics: ["bok4", "fo2"] }, course, "bok", ["bok4", "bok9"]), ["bok4"]);
  assert.deepEqual(
    partTopics({ practiceTopics: ["bok4"], practicePartTopics: { "sakerhet:bok": ["bok9"] } }, course, "bok", ids),
    ["bok9"],
  );
  assert.deepEqual(partTopics({ practicePartTopics: { "sakerhet:bok": [] } }, course, "bok", ids), []);
});

test("länkar in i Öva landar i rätt del, och tillbakalänkarna hittar tillbaka", () => {
  assert.equal(partForChapters(course, ["fo2"]), "forelasning");
  assert.equal(partForChapters(course, ["fo1", "fo4"]), "forelasning");
  assert.equal(partForChapters(course, ["bok4"]), "bok");
  assert.equal(partForChapters(course, ["fo2", "bok4"]), "blandat");
  assert.deepEqual(partForScope(scopeForPart("variant", true)), { part: "variant", oldMode: "ordagranna" });
  assert.deepEqual(partForScope(scopeForPart("variant", false)), { part: "variant", oldMode: "varianter" });
  for (const part of ["forelasning", "bok", "blandat"]) assert.deepEqual(partForScope(scopeForPart(part, false)), { part });
  assert.deepEqual(partForScope("alla"), { part: "blandat" });
  assert.equal(partForScope("något annat"), null);
});

test("kortets etikett visar del, kapitel och poäng", () => {
  const book = questionsInPart(course, "bok")[0];
  assert.match(partLabel(course, book), /^Bokfråga · Kapitel \d+ .+ · 5 p på tentan$/);
  const lecture = questionsInPart(course, "forelasning")[0];
  assert.match(partLabel(course, lecture), /^Föreläsningsfråga · .+ · 3 p på tentan$/);
  const variant = questionsInPart(course, "variant")[0];
  assert.equal(partLabel(course, variant).endsWith("3 p på tentan"), true);
  assert.match(partLabel(course, variant), /^Variant av förra årets fråga/);
});
