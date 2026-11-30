// Kompendiet på engelska (Säkerhet): varje engelsk fil i
// src/data/sakerhet/en/ ska säga samma sak som det svenska kapitlet, med
// samma struktur. Testet kan inte läsa innehållet, men det fångar det som
// oftast faller bort eller ändras i en översättning: ankare, rubriker,
// stycken och punkter, tabellrader, tal och svenska rester. Bara kompendiet
// finns på engelska (titel, ingress, löptext, intro och tentainfo, och sedan
// 30 nov rutorna Kärnan i korthet och Se upp för under kapitlet, `boxes`).
//
// Medvetna avvikelser i tal (t.ex. en anpassad not om "trillion") står i
// NUMBER_EXCEPTIONS med en kommentar om varför.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import { anchorIdsIn, stripMarkers } from "../src/lib/compendiumAnchor.js";
import * as sv from "../src/data/sakerhet/reading.js";
import { topics as svTopics } from "../src/data/sakerhet/topics.js";

const EN_DIR = new URL("../src/data/sakerhet/en/", import.meta.url);

// Hela kompendiet: sammanfattningen och alla kapitel.
const REQUIRED = ["summary", ...sv.chapters.map((c) => c.id)];

// Tal som medvetet skiljer sig: { [fil]: { extra: [tal bara på engelska], missing: [tal bara på svenska] } }.
const NUMBER_EXCEPTIONS = {
  // Trillion-noten: på svenska "10.5 trillion" är 10,5 biljoner, alltså
  // 10 500 miljarder (10,5 två gånger); på engelska räcker "10.5 trillion is
  // 10,500 billion".
  fo1: { missing: ["10.5"] },
};

const files = readdirSync(EN_DIR)
  .filter((name) => name.endsWith(".js") && name !== "index.js")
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

// Ledordet före kolon som Kärnan i korthet fetar (components/knowledge/LeadIn.jsx).
function hasLeadIn(text) {
  const match = /^([^:]{2,48}):\s([\s\S]+)$/.exec(text);
  return Boolean(match && !match[1].includes(". "));
}

// ── Testerna ───────────────────────────────────────────────────────────────
test("hela kompendiet finns på engelska", () => {
  for (const id of REQUIRED) assert.ok(en[id], `en/${id}.js saknas`);
  assert.deepEqual(files.sort(), [...REQUIRED].sort(), "inga andra filer i en/");
});

for (const id of files) {
  const mod = en[id];
  const svCh = svChapter(id);

  test(`${id}: titel, ingress och text på engelska, inget annat`, () => {
    assert.ok(svCh, `inget svenskt kapitel med id ${id}`);
    const ch = mod.chapter;
    assert.equal(ch.id, svCh.id);
    // Kapitlen har också rutorna under kapitlet (`boxes`); sammanfattningen har inga.
    assert.deepEqual(Object.keys(ch).sort(), svCh.primaryTopics?.length ? ["body", "boxes", "id", "lead", "title"] : ["body", "id", "lead", "title"]);
    for (const field of ["title", "lead", "body"]) {
      assert.ok(typeof ch[field] === "string" && ch[field].trim(), `${id}.${field} saknas`);
      assertEnglish(ch[field], `${id}.${field}`);
    }
    const allowed = id === "summary" ? ["chapter", "examNote", "intro"] : ["chapter"];
    assert.deepEqual(Object.keys(mod).sort(), allowed, `${id}: bara kompendiets texter`);
  });

  test(`${id}: samma ankare, rubriker, block och tabeller som den svenska texten`, () => {
    assert.deepEqual(anchorIdsIn(mod.chapter.body), anchorIdsIn(svCh.body), `${id}: ankarna`);
    assert.deepEqual(blocks(mod.chapter.body), blocks(svCh.body), `${id}: rubriker, stycken, punkter och tabellrader`);
    assert.deepEqual(tables(mod.chapter.body), tables(svCh.body), `${id}: tabellerna (kolumner × rader)`);
  });

  // Rutorna Kärnan i korthet och Se upp för: samma ämnen, samma antal
  // punkter i samma ordning, ledordet före kolon kvar, samma tal, ingen svenska.
  if (svCh?.primaryTopics?.length) {
    test(`${id}: Kärnan i korthet och Se upp för på engelska`, () => {
      const boxes = mod.chapter.boxes;
      assert.deepEqual(Object.keys(boxes).sort(), [...svCh.primaryTopics].sort(), `${id}: rutornas ämnen`);
      for (const topicId of svCh.primaryTopics) {
        const topic = svTopics.find((t) => t.id === topicId);
        for (const field of ["keyPoints", "pitfalls"]) {
          const svItems = topic[field] || [];
          const enItems = boxes[topicId][field] || [];
          assert.equal(enItems.length, svItems.length, `${id} ${field}: antal punkter`);
          enItems.forEach((item, i) => {
            const where = `${id} ${field}[${i}]`;
            assert.ok(typeof item === "string" && item.trim(), where);
            assertEnglish(item, where);
            if (field === "keyPoints") assert.equal(hasLeadIn(item), hasLeadIn(svItems[i]), `${where}: ledordet före kolon`);
          });
          assertSameNumbers(svItems.join("\n"), enItems.join("\n"), `${id} ${field}`, {});
        }
      }
    });
  }

  test(`${id}: samma tal som den svenska texten`, () => {
    const svText = [svCh.title, svCh.lead, svCh.body].join("\n");
    const enText = [mod.chapter.title, mod.chapter.lead, mod.chapter.body].join("\n");
    assertSameNumbers(svText, enText, id, NUMBER_EXCEPTIONS[id] ?? {});
  });
}

test("kompendiets intro och tentainfo-rutan på engelska", () => {
  const mod = en.summary;
  assert.match(mod.intro, /\{lästid\}/, "introt behåller {lästid}");
  assertEnglish(mod.intro.replace("{lästid}", ""), "intro");
  assertEnglish(mod.examNote.text, "examNote");
  assertEnglish(mod.examNote.source, "examNote.source");
  assertSameNumbers(sv.examNote.text, mod.examNote.text, "examNote");
});
