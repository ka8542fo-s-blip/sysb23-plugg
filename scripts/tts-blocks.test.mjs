// Uppläsningens block och nycklar: webbläsaren och scripts/tts-extract.mjs
// delar src/lib/ttsBlocks.js, så hashen måste vara riktig SHA-1 och urvalet
// detsamma som förut. Plus generatorns uppdelning och röstspärr.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { JSDOM } from "jsdom";
import { blockText, collectBlocks, normalizeText, textHash } from "../src/lib/ttsBlocks.js";
import { assertAudioCourse, assertChirp3HD, countChars, splitText } from "./tts-generate.mjs";
import { pickEnglishVoice, pickSwedishVoice } from "../src/lib/ttsVoices.js";
import { courses } from "../src/data/index.js";

const nodeSha = (text) => createHash("sha1").update(text, "utf8").digest("hex").slice(0, 12);

test("hashen är SHA-1 (12 tecken) av den normaliserade texten", () => {
  const samples = [
    "",
    "a",
    "Kapitel 8 av 11",
    "Räksmörgås – åäö ÅÄÖ é → ⊆ ≤",
    "x".repeat(55),
    "y".repeat(56),
    "z".repeat(64),
    "En relation är i andra normalformen ".repeat(40),
  ];
  for (const text of samples) assert.equal(textHash(text), nodeSha(normalizeText(text)), JSON.stringify(text.slice(0, 30)));
});

test("normaliseringen trimmar och kollapsar blanksteg", () => {
  assert.equal(normalizeText("  En\n  relation\t är  "), "En relation är");
  assert.equal(textHash(" En  relation\n"), textHash("En relation"));
});

test("urvalet: h1–h3, p, li, blockquote; inget inom data-tts-skip; nästlat läses en gång", () => {
  const { document } = new JSDOM(`<div id="root">
    <h1>Titel</h1>
    <p data-tts-skip>Metarad</p>
    <figure data-tts-skip><figcaption><p>Diagramtext</p></figcaption></figure>
    <p>Stycke <strong>med fetstil</strong></p>
    <ul><li>Punkt <ul><li>Underpunkt</li></ul></li></ul>
    <ul><li>Före koden <pre data-tts-skip>SELECT * FROM R;</pre> efter koden</li></ul>
    <blockquote><p>Definition</p></blockquote>
    <p>   </p>
  </div>`).window;
  const blocks = collectBlocks(document.getElementById("root")).map((el) => normalizeText(blockText(el)));
  assert.deepEqual(blocks, [
    "Titel",
    "Stycke med fetstil",
    "Punkt Underpunkt",
    "Före koden efter koden",
    "Definition",
  ]);
});

const blocksOf = (html) => {
  const { document } = new JSDOM(`<div id="root">${html}</div>`).window;
  return collectBlocks(document.getElementById("root")).map((el) => normalizeText(blockText(el)));
};

test("tabell med rubrikrad: en rad per block, läst som \"Rubrik: cell.\", i läsordning", () => {
  const blocks = blocksOf(`
    <h2>Data center security model</h2>
    <table>
      <thead><tr><th>Lager</th><th>Fokus</th><th>Kontroller</th></tr></thead>
      <tbody>
        <tr><td><strong>Data security</strong></td><td>skydda data</td><td>AES-256, <code>RBAC</code></td></tr>
        <tr><td>Site security</td><td>yttre gräns.</td><td>stängsel</td></tr>
      </tbody>
    </table>
    <p>Efter tabellen</p>`);
  assert.deepEqual(blocks, [
    "Data center security model",
    "Lager: Data security. Fokus: skydda data. Kontroller: AES-256, RBAC.",
    "Lager: Site security. Fokus: yttre gräns. Kontroller: stängsel.",
    "Efter tabellen",
  ]);
});

test("tabell: tom eller nummerrubrik och numrerad första cell läses utan rubrik", () => {
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th>Steg</th><th>Vad man gör</th></tr></thead>
      <tbody><tr><td>1. <strong>Asset identification</strong></td><td>Katalogiserar all data.</td></tr></tbody>
    </table>`),
    ["1. Asset identification. Vad man gör: Katalogiserar all data."],
  );
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th></th><th>Zachman</th><th>TOGAF</th></tr></thead>
      <tbody><tr><td>Vad det är</td><td>En ontologi</td><td>En metod</td></tr></tbody>
    </table>`),
    ["Vad det är. Zachman: En ontologi. TOGAF: En metod."],
  );
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th>#</th><th>Fas</th></tr></thead>
      <tbody><tr><td>A</td><td>Vision</td></tr></tbody>
    </table>`),
    ["A. Fas: Vision."],
  );
});

test("tabell utan rubrikrad läses cell för cell, åtskilda med punkt", () => {
  assert.deepEqual(
    blocksOf(`<table><tr><td>Confidentiality</td><td>Bara behöriga läser</td></tr><tr><td>Integrity</td><td>Inget ändras obemärkt!</td></tr></table>`),
    ["Confidentiality. Bara behöriga läser.", "Integrity. Inget ändras obemärkt!"],
  );
});

test("tabell: tomma celler hoppas över, tomma rader läses inte", () => {
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th>Hot</th><th>Exempel</th><th>Skydd</th></tr></thead>
      <tbody>
        <tr><td>Phishing</td><td>  </td><td>Awareness</td></tr>
        <tr><td></td><td></td><td></td></tr>
      </tbody>
    </table>`),
    ["Hot: Phishing. Skydd: Awareness."],
  );
});

test("tabell: stycken och listor i en cell läses en gång, i raden", () => {
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th><p>Begrepp</p></th><th>Delar</th></tr></thead>
      <tbody><tr><td><p>CIA</p></td><td><ul><li>Confidentiality</li><li>Integrity</li><li>Availability</li></ul></td></tr></tbody>
    </table>`),
    ["Begrepp: CIA. Delar: Confidentiality. Integrity. Availability."],
  );
});

test("tabell: inget inom data-tts-skip läses, inte heller en hel tabell", () => {
  assert.deepEqual(
    blocksOf(`<table>
      <thead><tr><th>Begrepp</th><th>Kod</th></tr></thead>
      <tbody><tr><td>SQL injection</td><td><pre data-tts-skip>' OR 1=1 --</pre></td></tr></tbody>
    </table>
    <div data-tts-skip><table><tbody><tr><td>Dold</td></tr></tbody></table></div>`),
    ["Begrepp: SQL injection."],
  );
});

test("rösterna: Edges neurala först, aldrig macOS skämtröster", () => {
  const v = (name, lang, localService = true) => ({ name, lang, localService });
  const edge = [
    v("Microsoft AvaMultilingual Online (Natural) - English (United States)", "en-US", false),
    v("Microsoft Aria Online (Natural) - English (United States)", "en-US", false),
    v("Microsoft Ava Online (Natural) - English (United States)", "en-US", false),
    v("Microsoft Sonia Online (Natural) - English (United Kingdom)", "en-GB", false),
    v("Microsoft David - English (United States)", "en-US"),
    v("Microsoft Sofie Online (Natural) - Swedish (Sweden)", "sv-SE", false),
    v("Microsoft Bengt - Swedish (Sweden)", "sv-SE"),
  ];
  assert.equal(pickEnglishVoice(edge).name, "Microsoft Ava Online (Natural) - English (United States)");
  assert.equal(pickSwedishVoice(edge).name, "Microsoft Sofie Online (Natural) - Swedish (Sweden)");
  // Chrome på macOS med svenskt system (röstlistan 29 nov 2026).
  const macChrome = [
    "Albert", "Bahh", "Bjällror", "Boing", "Bubblor", "Cellor", "Dåliga nyheter", "Eddy (engelska (USA))",
    "Fred", "Good News", "Grandma (engelska (USA))", "Junior", "Kathy", "Narr", "Orgel", "Ralph",
    "Reed (engelska (USA))", "Rocko (engelska (USA))", "Samantha", "Superstjärna", "Trinoids", "Viskning", "Wobble", "Zarvox",
  ].map((name) => v(name, "en-US"));
  macChrome.push(v("Daniel", "en-GB"), v("Google US English", "en-US", false), v("Alva", "sv-SE"));
  assert.equal(pickEnglishVoice(macChrome).name, "Samantha");
  assert.equal(pickSwedishVoice(macChrome).name, "Alva");
  const onlyNoveltyAndGoogle = [v("Albert", "en-US"), v("Zarvox", "en-US"), v("Google US English", "en-US", false)];
  assert.equal(pickEnglishVoice(onlyNoveltyAndGoogle).name, "Google US English");
  assert.equal(pickEnglishVoice([v("Albert", "en-US"), v("Bahh", "en-US"), v("Kate", "en-GB")]).name, "Kate");
  assert.equal(pickEnglishVoice([v("Alva", "sv-SE")]), null);
});

test("generatorn delar långa block på meningsgräns under 4 500 byte", () => {
  const sentence = "Åtta äldre öar ägde också ett ö-rike med många långa meningar. ";
  const text = sentence.repeat(120).trim();
  const pieces = splitText(text);
  assert.ok(pieces.length > 1);
  for (const piece of pieces) {
    assert.ok(Buffer.byteLength(piece, "utf8") <= 4500, `${Buffer.byteLength(piece)} byte`);
    assert.match(piece, /\.$/, "delarna slutar på meningsgräns");
  }
  assert.equal(pieces.join(" "), text);
  assert.deepEqual(splitText("Kort."), ["Kort."]);
  assert.equal(countChars("åäö"), 3);
});

test("bara svenska Chirp 3 HD-röster godtas", () => {
  assert.doesNotThrow(() => assertChirp3HD("sv-SE-Chirp3-HD-Kore"));
  for (const voice of ["sv-SE-Wavenet-A", "sv-SE-Neural2-C", "en-US-Chirp3-HD-Kore", "sv-SE-Chirp-HD-F", null]) {
    assert.throws(() => assertChirp3HD(voice), /Chirp 3 HD/, String(voice));
  }
});

test("bara Databaser och Processorienterad har förgenererat ljud; Strategi vägras", () => {
  assert.deepEqual(courses.filter((c) => c.ttsAudio).map((c) => c.id).sort(), ["databaser", "process"]);
  assert.doesNotThrow(() => assertAudioCourse("databaser"));
  assert.doesNotThrow(() => assertAudioCourse("process"));
  assert.throws(() => assertAudioCourse("strategi"), /ska inte ha förgenererat ljud/);
  assert.throws(() => assertAudioCourse("okand"), /Okänd delkurs/);
});
