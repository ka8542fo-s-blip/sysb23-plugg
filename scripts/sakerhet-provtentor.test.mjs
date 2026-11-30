// Fliken Tenta i Säkerhet (30 nov 2026): fem fasta provtentor i årets
// format med nyskrivna frågor (data/sakerhet/provtentor/). Testet vaktar
// formatet (5/5/8 flerval och 2 essäer, 3/3/5/15 p, 100 totalt), att
// tentorna tillsammans täcker förra årets frågor och lärarens fokus, att
// inget upprepas eller är en kopia av Öva, och att de andra delkursernas
// Tenta-flik är som förut.
import { test } from "node:test";
import assert from "node:assert/strict";
import { courses, getCourse } from "../src/data/index.js";
import { provtentor, provtentaQuestions, BEDOMNING } from "../src/data/sakerhet/provtentor/index.js";
import { examResult, writtenParts } from "../src/lib/choiceExam.js";
import { yearExamResult } from "../src/lib/yearExam.js";
import { anchorIdsIn, compendiumTarget } from "../src/lib/compendiumAnchor.js";

const course = getCourse("sakerhet");
const config = course.yearExam;
const chapterById = Object.fromEntries(course.chapters.map((chapter) => [chapter.id, chapter]));
const focusOf = (formulation) => formulation.replace(/\s*\(.*\)\s*$/, "").trim();
const FOCUS = [...new Set(course.chapters.flatMap((chapter) => chapter.focus || []).map(focusOf))];
const essaysOf = (exam) => exam.sections.flatMap((section) => section.parts).filter((part) => part.essay);
const poolParts = (exam, pool) => exam.sections.find((section) => section.pool === pool)?.parts || [];
const questionOf = Object.fromEntries(provtentaQuestions.map((question) => [question.id, question]));

test("fliken Tenta har de fem provtentorna i ordning, Provtenta 1 mest sannolik", () => {
  assert.equal(course.choiceExams, provtentor);
  assert.deepEqual(provtentor.map((exam) => exam.title), ["Provtenta 1", "Provtenta 2", "Provtenta 3", "Provtenta 4", "Provtenta 5"]);
  assert.equal(provtentor[0].likely, "Mest sannolik");
  for (const exam of provtentor.slice(1)) assert.equal(exam.likely, null, exam.id);
  for (const exam of provtentor) {
    assert.ok(exam.fixed && exam.generated, exam.id);
    assert.ok(exam.covers?.length > 30, `${exam.id}: raden om vad tentan täcker`);
  }
  assert.equal(course.choiceExamQuestions, provtentaQuestions);
  assert.equal(course.choiceExamUnit, "provtentor");
  assert.ok(BEDOMNING.length > 500, "bedömningen står i datafilen");
});

test("varje provtenta: 5/5/8 flervalsfrågor och 2 essäer, 3/3/5/15 p och 100 totalt", () => {
  for (const exam of provtentor) {
    const counts = config.sections.map((section) => poolParts(exam, section.pool).length);
    assert.deepEqual(counts, config.sections.map((section) => section.count), exam.id);
    for (const section of config.sections) {
      for (const part of poolParts(exam, section.pool)) {
        assert.equal(part.points, section.points, `${exam.id} ${part.no}`);
        assert.equal(part.penalty, section.penalty, `${exam.id} ${part.no}`);
        assert.equal(questionOf[part.question]?.part, section.pool, `${exam.id} ${part.question}`);
      }
    }
    assert.equal(essaysOf(exam).length, config.essays, exam.id);
    // Numrering 1–20 i tentans ordning.
    const nos = exam.sections.flatMap((section) => section.parts).map((part) => part.no);
    assert.deepEqual(nos, Array.from({ length: 20 }, (_, i) => String(i + 1)), exam.id);
    // Allt rätt och full essäpoäng ger 100.
    const parts = writtenParts(course, exam);
    assert.equal(parts.length, 18, exam.id);
    const choices = Object.fromEntries(parts.map((part) => [part.no, [].concat(part.item.correct)[0]]));
    const essays = essaysOf(exam).map((part) => ({ ...part, essayItem: course.essays.find((essay) => essay.id === part.essay) }));
    const checks = Object.fromEntries(essays.map((part) => [part.no, Array(15).fill(true)]));
    const result = yearExamResult(config, parts, essays, { choices, checks });
    assert.equal(result.max, 100, exam.id);
    assert.equal(result.points, 100, exam.id);
    assert.equal(examResult(parts, {}).points, 0, exam.id);
  }
});

test("del 3: 7 frågor ur lärarens fokuskapitel och 1 ur ett övrigt, olika övriga i varje tenta", () => {
  const others = [];
  for (const exam of provtentor) {
    const book = poolParts(exam, "bok").map((part) => questionOf[part.question]);
    const inFocus = book.filter((question) => chapterById[question.chapter]?.focus?.length);
    assert.equal(inFocus.length, 7, exam.id);
    const rest = book.filter((question) => !chapterById[question.chapter]?.focus?.length);
    assert.equal(rest.length, 1, exam.id);
    others.push(rest[0].chapter);
    for (const question of book) assert.equal(chapterById[question.chapter]?.kind, "bok", question.id);
    // Fokusfrågorna anger lärarens formulering, och den hör till kapitlet.
    for (const question of inFocus) {
      assert.ok(FOCUS.includes(question.focus), `${question.id}: ${question.focus}`);
      assert.ok(chapterById[question.chapter].focus.map(focusOf).includes(question.focus), question.id);
    }
    // Sju olika formuleringar per tenta.
    assert.equal(new Set(inFocus.map((question) => question.focus)).size, 7, exam.id);
  }
  assert.equal(new Set(others).size, provtentor.length, "olika övriga kapitel");
});

test("ingen flervalsfråga och ingen essä förekommer i två tentor", () => {
  const seenQuestion = new Map();
  const seenEssay = new Map();
  for (const exam of provtentor) {
    for (const part of exam.sections.flatMap((section) => section.parts)) {
      const key = part.question || part.essay;
      const seen = part.question ? seenQuestion : seenEssay;
      assert.ok(!seen.has(key), `${key} i både ${seen.get(key)} och ${exam.id}`);
      seen.set(key, exam.id);
    }
  }
  assert.equal(seenQuestion.size, 90);
  assert.equal(seenEssay.size, 10);
  // Alla frågor i datafilen används, och id:t är tentans nummer och platsen.
  assert.equal(provtentaQuestions.length, 90);
  for (const exam of provtentor) {
    for (const part of exam.sections.flatMap((section) => section.parts).filter((p) => p.question)) {
      assert.equal(part.question, `sak-pt${exam.number}-${part.no.padStart(2, "0")}`);
      assert.equal(questionOf[part.question].exam, exam.number);
    }
  }
});

const normalize = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

test("ingen fråga är en kopia av en fråga i Öva eller förra årets tentor", () => {
  const existing = new Map([...course.questions, ...course.examBank].map((question) => [normalize(question.question), question.id]));
  for (const question of provtentaQuestions) {
    assert.ok(!existing.has(normalize(question.question)), `${question.id} har samma frågetext som ${existing.get(normalize(question.question))}`);
  }
  // Frågorna finns inte i Öva.
  const ova = new Set(course.questions.map((question) => question.id));
  for (const question of provtentaQuestions) assert.ok(!ova.has(question.id), question.id);
  // Inga två provtentefrågor har samma frågetext.
  assert.equal(new Set(provtentaQuestions.map((question) => normalize(question.question))).size, provtentaQuestions.length);
});

test("varianterna täcker förra årets frågor: alla utom högst en", () => {
  const bank = new Set(course.examBank.map((question) => question.id));
  const variants = provtentaQuestions.filter((question) => question.part === "variant");
  assert.equal(variants.length, 25);
  for (const question of variants) assert.ok(bank.has(question.variantOf), `${question.id}: ${question.variantOf}`);
  const covered = new Set(variants.map((question) => question.variantOf));
  const missing = [...bank].filter((id) => !covered.has(id));
  assert.ok(missing.length <= 1, `saknas: ${missing.join(", ")}`);
  // Bara varianterna har variantOf.
  for (const question of provtentaQuestions.filter((q) => q.part !== "variant")) assert.equal(question.variantOf, undefined, question.id);
});

test("varje fokusformulering prövas minst en gång", () => {
  assert.equal(FOCUS.length, 9, FOCUS.join(" | "));
  const tested = new Set(provtentaQuestions.map((question) => question.focus).filter(Boolean));
  for (const formulation of FOCUS) assert.ok(tested.has(formulation), formulation);
});

test("föreläsning 4: högst en fråga per tenta och ingen i Provtenta 1; essän bara i 4 eller 5", () => {
  for (const exam of provtentor) {
    const lectures = poolParts(exam, "forelasning").map((part) => questionOf[part.question]);
    for (const question of lectures) assert.equal(chapterById[question.chapter]?.kind, "forelasning", question.id);
    const fo4 = lectures.filter((question) => question.chapter === "fo4").length;
    assert.ok(fo4 <= 1, `${exam.id}: ${fo4} frågor ur föreläsning 4`);
    if (exam.number === 1) assert.equal(fo4, 0);
    const essayIds = essaysOf(exam).map((part) => part.essay);
    if (exam.number < 4) assert.ok(!essayIds.includes("sak-e13"), exam.id);
  }
  // Lärarens exempelessä ligger i Provtenta 1.
  assert.ok(essaysOf(provtentor[0]).some((part) => part.essay === "sak-e8"));
  // Alla essäer finns.
  for (const exam of provtentor) for (const part of essaysOf(exam)) assert.ok(course.essays.some((essay) => essay.id === part.essay), part.essay);
});

test("varje fråga har anchor och why, och ankaret finns i kompendiet", () => {
  for (const question of provtentaQuestions) {
    assert.ok(question.why?.length > 15, `${question.id}: why`);
    assert.doesNotMatch(question.why, /sak-\d|HT ?25|\bFö ?\d|\bUF\b/, `${question.id}: interna id i why`);
    const target = compendiumTarget(course, question);
    assert.ok(target, `${question.id}: ${question.anchor}`);
    assert.ok(target.id, `${question.id}: pekar bara på kapitlets början`);
    assert.ok(anchorIdsIn(chapterById[target.chapterId].body).includes(target.id), `${question.id}: ${question.anchor} finns inte`);
  }
});

test("frågornas form: fyra alternativ, ett rätt, förklaring till varje, ogranskade", () => {
  for (const question of provtentaQuestions) {
    assert.equal(question.options.length, 4, question.id);
    assert.ok(Number.isInteger(question.correct) && question.correct >= 0 && question.correct < 4, question.id);
    for (const option of question.options) {
      assert.ok(option.text?.trim() && option.explain?.trim(), question.id);
    }
    assert.equal(new Set(question.options.map((option) => normalize(option.text))).size, 4, `${question.id}: två lika alternativ`);
    assert.equal(question.reviewed, false, question.id);
    assert.ok(["variant", "forelasning", "bok"].includes(question.part), question.id);
    // Jämnlånga alternativ, utom där alternativen är namn som inte går att jämna ut.
    if (!question.lengthFlag) {
      const lengths = question.options.map((option) => option.text.length);
      const spread = Math.max(...lengths) / Math.min(...lengths);
      assert.ok(spread <= 1.5, `${question.id}: längdspridning ${spread.toFixed(2)}`);
    }
  }
});

test("rätt svar är spritt över positionerna och sällan ensamt längst", () => {
  for (const exam of provtentor) {
    const positions = [0, 0, 0, 0];
    for (const part of writtenParts(course, exam)) positions[part.order.indexOf(part.item.correct)] += 1;
    assert.ok(Math.max(...positions) <= 8, `${exam.id}: ${positions.join("/")}`);
    assert.ok(Math.min(...positions) >= 2, `${exam.id}: ${positions.join("/")}`);
  }
  const counted = provtentaQuestions.filter((question) => !question.lengthFlag);
  const uniqueLongest = counted.filter((question) => {
    const lengths = question.options.map((option) => option.text.length);
    const longest = Math.max(...lengths);
    return lengths[question.correct] === longest && lengths.filter((length) => length === longest).length === 1;
  }).length;
  assert.ok(uniqueLongest / counted.length <= 0.35, `rätt svar ensamt längst i ${uniqueLongest} av ${counted.length}`);
});

test("de andra delkursernas Tenta-flik är som förut", () => {
  for (const other of courses) {
    if (other.id === "sakerhet") continue;
    assert.deepEqual(other.choiceExams, [], other.id);
    assert.deepEqual(other.choiceExamQuestions, [], other.id);
    assert.equal(other.choiceExamUnit, "gamla tentor", other.id);
  }
});
