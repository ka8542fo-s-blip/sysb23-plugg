// Säkerhet på engelska: varje engelsk fil i src/data/sakerhet/en/ ska säga
// samma sak som den svenska texten, med samma struktur. Testet kan inte läsa
// innehållet, men det fångar det som oftast faller bort eller ändras i en
// översättning: ankare, rubriker, stycken och punkter, tabellrader, tal,
// ordlistans termer och frågornas alternativ, och svenska rester.
//
// Medvetna avvikelser i tal (t.ex. en anpassad not om "trillion") står i
// NUMBER_EXCEPTIONS med en kommentar om varför.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { anchorIdsIn, stripMarkers } from "../src/lib/compendiumAnchor.js";
import * as sv from "../src/data/sakerhet/reading.js";
import { questions as svQuestions } from "../src/data/sakerhet/questions.js";
import { topics as svTopics } from "../src/data/sakerhet/topics.js";
import { examBank as svExamBank } from "../src/data/sakerhet/examBank.js";
import * as svEssays from "../src/data/sakerhet/essays.js";
import * as svPast from "../src/data/sakerhet/pastExams.js";
import { assignments as svAssignments } from "../src/data/sakerhet/assignments.js";
import { getCourse } from "../src/data/index.js";

const EN_DIR = new URL("../src/data/sakerhet/en/", import.meta.url);

// Kapitlen som ska finnas på engelska. Utökas steg för steg; till sist alla.
// Alla kapitel (steg 1–3, klart 29 nov).
const REQUIRED = ["summary", "fo1", "fo2", "alm", "bok1", "bok2", "bok3", "bok4", "bok5", "bok6", "bok7", "bok8", "bok9", "bok10", "bok13", "bok14", "bok15", "bok16", "bok17", "bok19"];

// Tal som medvetet skiljer sig: { [fil]: { extra: [tal bara på engelska], missing: [tal bara på svenska] } }.
const NUMBER_EXCEPTIONS = {
  // Trillion-noten: på svenska "10.5 trillion" är 10,5 biljoner, alltså
  // 10 500 miljarder (10,5 två gånger); på engelska räcker "10.5 trillion is
  // 10,500 billion".
  fo1: { missing: ["10.5"] },
};

const files = readdirSync(EN_DIR)
  .filter((name) => name.endsWith(".js") && !["index.js", "ui.js", "examBank.js", "essays.js", "extras.js"].includes(name))
  .map((name) => name.replace(/\.js$/, ""));
const en = Object.fromEntries(
  await Promise.all(files.map(async (id) => [id, await import(new URL(`${id}.js`, EN_DIR))])),
);
const svChapter = (id) => (id === "summary" ? sv.summary : sv.chapters.find((c) => c.id === id));

// ── Markdown i block ──────────────────────────────────────────────────────
function blocks(markdown) {
  const out = [];
  let paragraph = false;
  for (const raw of String(markdown).split("\n")) {
    const line = raw.trim();
    if (!line) {
      paragraph = false;
      continue;
    }
    let kind;
    if (/^#{2,3}\s/.test(line)) kind = `h${line.indexOf(" ")}`;
    else if (/^\|[\s:|-]+\|?$/.test(line)) kind = "sep";
    else if (line.startsWith("|")) kind = "row";
    else if (/^([-*+]|\d+\.)\s/.test(line)) kind = `li${raw.length - raw.trimStart().length > 0 ? "2" : ""}`;
    else if (line.startsWith(">")) kind = "quote";
    else kind = "p";
    if (kind === "p" && paragraph) continue;
    paragraph = kind === "p";
    out.push(kind);
  }
  return out;
}

// Tabellerna: [antal kolumner, antal rader] per tabell.
function tables(markdown) {
  const result = [];
  let current = null;
  for (const raw of String(markdown).split("\n")) {
    const line = raw.trim();
    if (line.startsWith("|")) {
      if (!current) {
        current = { cols: line.split("|").length - 2, rows: -1 };
        result.push(current);
      }
      if (!/^\|[\s:|-]+\|?$/.test(line)) current.rows += 1;
    } else current = null;
  }
  return result.map((t) => `${t.cols}×${t.rows}`);
}

// ── Tal ────────────────────────────────────────────────────────────────────
// Svenska: 6,64 och 10 500; engelska: 6.64 och 10,500. Båda blir "6.64" och "10500".
// Punkt mellan siffror i svensk text står bara i engelska citat och
// versionsnummer ("10.5 trillion", TLS 1.3, V2.0) och läses som decimal.
function svNumbers(text) {
  return [...stripMarkers(text).matchAll(/\d+(?:[  ]\d{3})*(?:[.,]\d+)?/g)].map((m) =>
    String(Number(m[0].replace(/[  ]/g, "").replace(",", "."))),
  );
}
function enNumbers(text) {
  return [...stripMarkers(text).matchAll(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g)].map((m) =>
    String(Number(m[0].replace(/,/g, ""))),
  );
}
function numberDiff(svText, enText) {
  const left = svNumbers(svText).sort();
  const right = enNumbers(enText).sort();
  const missing = [];
  const extra = [...right];
  for (const n of left) {
    const i = extra.indexOf(n);
    if (i === -1) missing.push(n);
    else extra.splice(i, 1);
  }
  return { missing, extra };
}
function assertSameNumbers(svText, enText, where, exceptions = {}) {
  const { missing, extra } = numberDiff(svText, enText);
  const left = missing.filter((n) => !(exceptions.missing || []).includes(n));
  const right = extra.filter((n) => !(exceptions.extra || []).includes(n));
  assert.deepEqual({ missing: left, extra: right }, { missing: [], extra: [] }, `${where}: talen skiljer sig`);
}

// ── Svenska rester ─────────────────────────────────────────────────────────
// Namn och citat med å, ä, ö som får stå kvar i den engelska texten.
const ALLOWED_SWEDISH = [];
const SWEDISH_WORDS = /\b(och|att|inte|för|med|som|det|eller|på|av|till|från|när|också)\b/i;
function assertEnglish(text, where) {
  let clean = stripMarkers(text);
  for (const word of ALLOWED_SWEDISH) clean = clean.split(word).join("");
  assert.doesNotMatch(clean, /[åäöÅÄÖ]/, `${where}: å, ä eller ö kvar`);
  assert.doesNotMatch(clean, SWEDISH_WORDS, `${where}: svenskt ord kvar`);
}

// ── Testerna ───────────────────────────────────────────────────────────────
test("kapitlen som ska vara klara finns på engelska", () => {
  for (const id of REQUIRED) assert.ok(en[id], `en/${id}.js saknas`);
});

for (const id of files) {
  const mod = en[id];
  const svCh = svChapter(id);

  test(`${id}: titel, ingress, etikett och text på engelska`, () => {
    assert.ok(svCh, `inget svenskt kapitel med id ${id}`);
    const ch = mod.chapter;
    assert.equal(ch.id, svCh.id);
    for (const field of ["title", "lead", "body"]) {
      assert.ok(typeof ch[field] === "string" && ch[field].trim(), `${id}.${field} saknas`);
      assertEnglish(ch[field], `${id}.${field}`);
    }
    if (svCh.label) assertEnglish(ch.label ?? "", `${id}.label`);
    if (svCh.examArea) assertEnglish(ch.examArea ?? "", `${id}.examArea`);
    assert.equal(ch.sources?.length, svCh.sources?.length, `${id}: lika många källor`);
    for (const source of ch.sources ?? []) assertEnglish(source, `${id}.sources`);
  });

  test(`${id}: samma ankare, rubriker, block och tabeller som den svenska texten`, () => {
    assert.deepEqual(anchorIdsIn(mod.chapter.body), anchorIdsIn(svCh.body), `${id}: ankarna`);
    assert.deepEqual(blocks(mod.chapter.body), blocks(svCh.body), `${id}: rubriker, stycken, punkter och tabellrader`);
    assert.deepEqual(tables(mod.chapter.body), tables(svCh.body), `${id}: tabellerna (kolumner × rader)`);
  });

  test(`${id}: samma tal som den svenska texten`, () => {
    const exceptions = NUMBER_EXCEPTIONS[id] ?? {};
    const svText = [svCh.title, svCh.lead, svCh.body].join("\n");
    const enText = [mod.chapter.title, mod.chapter.lead, mod.chapter.body].join("\n");
    assertSameNumbers(svText, enText, id, exceptions);
  });

  if (id === "summary") {
    test("summary: intro och tentainfo på engelska", () => {
      assert.match(mod.intro, /\{lästid\}/, "introt behåller {lästid}");
      assertEnglish(mod.intro.replace("{lästid}", ""), "intro");
      assertEnglish(mod.examNote.text, "examNote");
      assertSameNumbers(sv.examNote.text, mod.examNote.text, "examNote", NUMBER_EXCEPTIONS.examNote);
    });
    continue;
  }

  test(`${id}: ämnets punkter och fallgropar, lika många som på svenska`, () => {
    const svTopic = svTopics.find((t) => t.chapter === id);
    const topic = mod.topic;
    assert.equal(topic.id, svTopic.id);
    assertEnglish(topic.name, `${id}.topic.name`);
    assertEnglish(topic.summary, `${id}.topic.summary`);
    assert.equal(topic.keyPoints.length, svTopic.keyPoints.length, `${id}: keyPoints`);
    assert.equal(topic.pitfalls.length, svTopic.pitfalls.length, `${id}: pitfalls`);
    topic.keyPoints.forEach((p, i) => assertEnglish(p, `${id}.keyPoints[${i}]`));
    topic.pitfalls.forEach((p, i) => assertEnglish(p, `${id}.pitfalls[${i}]`));
    assertSameNumbers(
      [svTopic.summary, ...svTopic.keyPoints, ...svTopic.pitfalls].join("\n"),
      [topic.summary, ...topic.keyPoints, ...topic.pitfalls].join("\n"),
      `${id}.topic`,
      NUMBER_EXCEPTIONS[`${id}.topic`],
    );
  });

  test(`${id}: ordlistans definitioner för samma termer`, () => {
    const svEntries = sv.glossary.filter((g) => g.chapter === id);
    assert.deepEqual(Object.keys(mod.glossary).sort(), svEntries.map((g) => g.term).sort());
    for (const g of svEntries) {
      assertEnglish(mod.glossary[g.term], `${id}.glossary["${g.term}"]`);
      assertSameNumbers(g.definition, mod.glossary[g.term], `${id}.glossary["${g.term}"]`, NUMBER_EXCEPTIONS[`${id}.glossary`]);
    }
  });

  test(`${id}: en engelsk förklaring per alternativ i varje fråga`, () => {
    const topicId = svTopics.find((t) => t.chapter === id).id;
    const list = svQuestions.filter((q) => q.topic === topicId);
    assert.deepEqual(Object.keys(mod.questions).sort(), list.map((q) => q.id).sort());
    for (const q of list) {
      const explains = mod.questions[q.id];
      assert.equal(explains.length, q.options.length, `${q.id}: lika många förklaringar som alternativ`);
      q.options.forEach((option, i) => {
        assertEnglish(explains[i], `${q.id}[${i}]`);
        assertSameNumbers(option.explain, explains[i], `${q.id}[${i}]`, NUMBER_EXCEPTIONS[q.id]);
      });
    }
  });
}

// Förra årets tentafrågor (steg 4): förklaringen och anmärkningen per fråga.
const enBankFile = readdirSync(EN_DIR).includes("examBank.js");
if (enBankFile) {
  const { examBank: enBank } = await import(new URL("examBank.js", EN_DIR));
  test("tentafrågorna: en engelsk förklaring (och anmärkning) per fråga, samma tal", () => {
    assert.deepEqual(Object.keys(enBank).sort(), svExamBank.map((q) => q.id).sort());
    for (const q of svExamBank) {
      const text = enBank[q.id];
      assertEnglish(text.explanation, `${q.id}.explanation`);
      assertSameNumbers(q.explanation, text.explanation, `${q.id}.explanation`, NUMBER_EXCEPTIONS[`${q.id}.explanation`]);
      assert.equal(Boolean(text.note), Boolean(q.note), `${q.id}: anmärkning`);
      if (q.note) {
        assertEnglish(text.note, `${q.id}.note`);
        assertSameNumbers(q.note, text.note, `${q.id}.note`, NUMBER_EXCEPTIONS[`${q.id}.note`]);
      }
    }
  });
}

// Steg 5: essäerna. Bockarna i checklistan sparas per position, så varje
// essä måste ha samma antal punkter under samma rubriker.
if (readdirSync(EN_DIR).includes("essays.js")) {
  const en = await import(new URL("essays.js", EN_DIR));
  test("essäerna: samma essäer, rubriker och antal checklistpunkter, på engelska", () => {
    assert.equal(en.checklistHeadings.length, svEssays.CHECKLIST_HEADINGS.length);
    en.checklistHeadings.forEach((h, i) => assertEnglish(h, `checklistHeadings[${i}]`));
    assert.equal(en.essayIntro.length, svEssays.ESSAY_INTRO.length);
    en.essayIntro.forEach((p, i) => {
      assertEnglish(p, `essayIntro[${i}]`);
      assertSameNumbers(svEssays.ESSAY_INTRO[i], p, `essayIntro[${i}]`);
    });
    assertEnglish(en.essayClosing, "essayClosing");
    assertSameNumbers(getCourse("sakerhet").essayClosing, en.essayClosing, "essayClosing");
    assert.deepEqual(Object.keys(en.essays).sort(), svEssays.essays.map((e) => e.id).sort());
    for (const essay of svEssays.essays) {
      const t = en.essays[essay.id];
      for (const field of ["group", "context", "outline"]) {
        if (!essay[field]) continue;
        assertEnglish(t[field], `${essay.id}.${field}`);
        assertSameNumbers(essay[field], t[field], `${essay.id}.${field}`);
      }
      assert.deepEqual(t.checklist.map((g) => g.length), essay.checklist.map((g) => g.points.length), `${essay.id}: punkter per rubrik`);
      essay.checklist.forEach((group, g) =>
        group.points.forEach((point, p) => {
          assertEnglish(t.checklist[g][p], `${essay.id}.checklist[${g}][${p}]`);
          assertSameNumbers(point, t.checklist[g][p], `${essay.id}.checklist[${g}][${p}]`);
        }),
      );
    }
  });
}

// Steg 5: källraderna, provtentan, svarsregeln, tentornas namn, Uppgifter, Hem.
if (readdirSync(EN_DIR).includes("extras.js")) {
  const en = await import(new URL("extras.js", EN_DIR));
  const course = getCourse("sakerhet");
  // Samma form: samma nycklar och lika långa listor, rekursivt.
  const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v);
  const strings = (v, out = []) => {
    if (typeof v === "string") out.push(v);
    else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
    else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
    return out;
  };
  test("källraderna i Öva: en per fråga, på engelska", () => {
    assert.deepEqual(Object.keys(en.sources).sort(), svQuestions.map((q) => q.id).sort());
    for (const q of svQuestions) {
      assertEnglish(en.sources[q.id], `sources.${q.id}`);
      assertSameNumbers(q.source, en.sources[q.id], `sources.${q.id}`);
    }
  });
  test("provtentan, svarsregeln, tentornas namn och Hem på engelska, samma tal", () => {
    for (const field of ["intro", "rule", "gradeNote", "pastNote"]) {
      assertEnglish(en.yearExam[field], `yearExam.${field}`);
      assertSameNumbers(course.yearExam[field], en.yearExam[field], `yearExam.${field}`);
    }
    assert.equal(en.yearExam.sectionTitles.length, course.yearExam.sections.length);
    en.yearExam.sectionTitles.forEach((t, i) => assertEnglish(t, `sectionTitles[${i}]`));
    assertEnglish(en.answerRule, "answerRule");
    assertSameNumbers(svPast.ANSWER_RULE, en.answerRule, "answerRule");
    assert.equal(en.answerAdvice.length, svPast.ANSWER_TABLE.length);
    en.answerAdvice.forEach((a, i) => assertEnglish(a, `answerAdvice[${i}]`));
    for (const label of Object.values(en.answerLabels)) assertEnglish(label, "answerLabels");
    assertEnglish(en.pastExamNote, "pastExamNote");
    assertEnglish(en.homeIntro, "homeIntro");
    assertSameNumbers(course.homeIntro, en.homeIntro, "homeIntro");
    assert.deepEqual(Object.keys(en.pastExams).sort(), svPast.pastExams.map((e) => e.id).sort());
    for (const exam of svPast.pastExams) {
      const t = en.pastExams[exam.id];
      for (const field of ["term", "title", "dateLabel", "short"]) assertEnglish(t[field], `${exam.id}.${field}`);
      assertSameNumbers([exam.dateLabel, exam.short].join(" "), [t.dateLabel, t.short].join(" "), exam.id);
      assert.equal(t.sectionTitles.length, exam.sections.length);
    }
  });
  test("Uppgifter: samma form som på svenska, på engelska, samma tal", () => {
    assert.deepEqual(shape(en.assignments), shape(svAssignments));
    strings(en.assignments).forEach((text, i) => assertEnglish(text, `assignments[${i}]`));
    assertSameNumbers(strings(svAssignments).join("\n"), strings(en.assignments).join("\n"), "assignments");
  });
}
