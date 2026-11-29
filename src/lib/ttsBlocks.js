// Vilka block uppläsningen läser och vad varje block heter. Samma kod körs i
// webbläsaren (useReadAloud.js) och i scripts/tts-extract.mjs, så att det
// förgenererade ljudet hittas med exakt den text som läses upp.
//
// Ett block är h1–h3, p, li, blockquote eller en tabellrad i läskolumnen.
// Allt inom data-tts-skip hoppas över (menyer, metarader, diagram,
// kodblock), och ett block som ligger i ett annat block läses inte dubbelt.
// Tabellens rubrikrad (thead) läses inte för sig: den läses i varje rad,
// framför cellen den hör till (se rowText).

export const BLOCK_SELECTOR = "h1, h2, h3, p, li, blockquote, tr";

// Texten i ett block, utan det som ligger inom data-tts-skip. En tabellrad
// läses med kolumnrubrikerna.
export function blockText(el) {
  return el.tagName === "TR" ? rowText(el) : plainText(el);
}

function plainText(el) {
  let text = "";
  for (const node of el.childNodes) {
    if (node.nodeType === 3) text += node.nodeValue;
    else if (node.nodeType === 1 && !node.hasAttribute("data-tts-skip")) text += plainText(node);
  }
  return text;
}

const SENTENCE_END = /[.!?…:]["”'»)]*$/;
const asSentence = (text) => (SENTENCE_END.test(text) ? text : `${text}.`);
const CELL_BREAKS = new Set(["P", "LI", "BR", "DIV", "UL", "OL", "BLOCKQUOTE"]);

// En cells text. Står det stycken eller en lista i cellen blir varje del
// en egen mening, så att punkterna inte flyter ihop.
function cellText(cell) {
  const pieces = [""];
  const walk = (el) => {
    for (const node of el.childNodes) {
      if (node.nodeType === 3) pieces[pieces.length - 1] += node.nodeValue;
      else if (node.nodeType === 1 && !node.hasAttribute("data-tts-skip")) {
        const breaks = CELL_BREAKS.has(node.tagName);
        if (breaks) pieces.push("");
        walk(node);
        if (breaks) pieces.push("");
      }
    }
  };
  walk(cell);
  const parts = pieces.map(normalizeText).filter(Boolean);
  return parts.length > 1 ? parts.map(asSentence).join(" ") : parts.join("");
}

// Cellerna i en rad, en per kolumn (colspan breds ut så att rubrikerna
// hamnar rätt).
function rowCells(tr) {
  const cells = [];
  for (const cell of tr.children) {
    if (cell.tagName !== "TD" && cell.tagName !== "TH") continue;
    const text = cell.hasAttribute("data-tts-skip") ? "" : cellText(cell);
    const span = Math.max(1, Number(cell.getAttribute("colspan")) || 1);
    cells.push(text);
    for (let i = 1; i < span; i++) cells.push("");
  }
  return cells;
}

// "Rubrik 1: cell 1. Rubrik 2: cell 2." Tomma celler hoppas över, och en
// tabell utan rubrikrad läses cell för cell. Första kolumnen läses utan
// rubrik när rubriken är tom eller ett nummertecken, eller när cellen
// börjar med ett nummer ("1. Asset identification", inte "Steg: 1. …").
export function rowText(tr) {
  const headRows = tr.closest("table")?.tHead?.rows;
  const head = headRows?.[headRows.length - 1];
  const headers = head && head !== tr ? rowCells(head).map((h) => h.replace(/:$/, "")) : [];
  const cells = rowCells(tr);
  const parts = [];
  cells.forEach((cell, index) => {
    if (!cell) return;
    let header = headers[index] ?? "";
    if (index === 0 && (/^[#\d\s.]*$/.test(header) || /^\d+\b/.test(cell))) header = "";
    if (header === cell) header = "";
    // Slutar cellen redan på skiljetecken (även före citattecken eller
    // parentes) läggs ingen punkt till.
    parts.push(header ? `${header}: ${asSentence(cell)}` : asSentence(cell));
  });
  return parts.join(" ");
}

// trim och kollapsade blanksteg — nyckeln och uppläsningen använder samma.
export function normalizeText(text) {
  return text.replace(/\s+/g, " ").trim();
}

// Blocken i läsordning: element som själva innehåller ett annat kandidat-
// element släpps inte dubbelt — förälderns text täcker barnen, så endast
// det yttersta läses (t.ex. li med nästlad lista, eller ett stycke eller
// en lista i en tabellcell, som raden täcker). Rubrikraden är kandidat så
// att det som står i den inte läses, men läses inte själv.
export function collectBlocks(container) {
  const all = [...container.querySelectorAll(BLOCK_SELECTOR)];
  const candidates = new Set(all);
  return all.filter((el) => {
    if (el.closest("[data-tts-skip]")) return false;
    if (el.tagName === "TR" && el.closest("thead")) return false;
    let parent = el.parentElement;
    while (parent && parent !== container) {
      if (candidates.has(parent)) return false;
      parent = parent.parentElement;
    }
    return normalizeText(blockText(el)).length > 0;
  });
}

// SHA-1 i ren JS (synkront, samma i webbläsare och Node). Synkront så att
// det första ljudet kan starta direkt i klickhändelsen — Safari spelar
// annars inte upp ljud som startas efter en await.
function sha1Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const bitLength = bytes.length * 8;
  const padded = new Uint8Array(((bytes.length + 9 + 63) >> 6) << 6);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padded.length - 8, Math.floor(bitLength / 2 ** 32));
  view.setUint32(padded.length - 4, bitLength >>> 0);

  let [h0, h1, h2, h3, h4] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0];
  const w = new Uint32Array(80);
  const rotl = (x, n) => (x << n) | (x >>> (32 - n));
  for (let offset = 0; offset < padded.length; offset += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4);
    for (let i = 16; i < 80; i++) w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    let [a, b, c, d, e] = [h0, h1, h2, h3, h4];
    for (let i = 0; i < 80; i++) {
      let f;
      let k;
      if (i < 20) [f, k] = [(b & c) | (~b & d), 0x5a827999];
      else if (i < 40) [f, k] = [b ^ c ^ d, 0x6ed9eba1];
      else if (i < 60) [f, k] = [(b & c) | (b & d) | (c & d), 0x8f1bbcdc];
      else [f, k] = [b ^ c ^ d, 0xca62c1d6];
      const temp = (rotl(a, 5) + f + e + k + w[i]) >>> 0;
      [e, d, c, b, a] = [d, c, rotl(b, 30) >>> 0, a, temp];
    }
    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
  }
  return [h0, h1, h2, h3, h4].map((h) => h.toString(16).padStart(8, "0")).join("");
}

// Blockets nyckel: de första 12 hextecknen av SHA-1 över den normaliserade
// texten. Ändras texten ändras nyckeln, och blocket läses med Web Speech
// tills ljudet har genererats om.
export function textHash(text) {
  return sha1Hex(normalizeText(text)).slice(0, 12);
}
