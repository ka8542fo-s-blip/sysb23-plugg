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

const EN_DIR = new URL("../src/data/sakerhet/en/", import.meta.url);

// Kapitlen som ska finnas på engelska. Utökas steg för steg; till sist alla.
const REQUIRED = ["summary", "fo1", "fo2", "alm", "bok2", "bok4", "bok6", "bok7", "bok9", "bok10", "bok14", "bok15", "bok16"];

// Tal som medvetet skiljer sig: { [fil]: { extra: [tal bara på engelska], missing: [tal bara på svenska] } }.
const NUMBER_EXCEPTIONS = {
  // Trillion-noten: på svenska "10.5 trillion" är 10,5 biljoner, alltså
  // 10 500 miljarder (10,5 två gånger); på engelska räcker "10.5 trillion is
  // 10,500 billion".
  fo1: { missing: ["10.5"] },
};

const files = readdirSync(EN_DIR)
  .filter((name) => name.endsWith(".js") && !["index.js", "ui.js"].includes(name))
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
