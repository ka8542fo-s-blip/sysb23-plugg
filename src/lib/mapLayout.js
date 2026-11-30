// Kartan (Säkerhet): var allt ligger i världen. Ren geometri, utan DOM.
//
// Världen är ritad så att den utzoomade nivån går att läsa när hela kartan
// ryms på en skärm: en världsenhet är ungefär en pixel i "Visa allt" på en
// vanlig laptop. Stationernas detaljyta (begreppen) är ritad DETAIL gånger
// större och krympt till stationens ruta, så att den blir läsbar först när
// man zoomat in (semantisk zoom). Grunden (station 7) är bred och har en
// egen, lägre skala.
//
// Sex stationer på en bana, vänster till höger; stationen med `columns`
// (Skyddet) är bredare. Stationen med `base` ligger som en grund under alla.
// Ovanför banan: sambandet (över station 2–4) och raden för NIST-etiketterna.
// Mellan banan och grunden: bandet med loopen tillbaka och de röda trådarnas
// stygn. Kärnmeningen står i sidans huvud, inte på ytan (sedan 30 nov, när
// kartan fick en egen flik; lib/mapState.js flyttar äldre sparade vyer).

export const WORLD_WIDTH = 1000;
export const DETAIL = 3.2; // stationernas detaljyta är ritad i den skalan
export const BASE_DETAIL = 1.5; // grundens
export const DETAIL_AT = 2.25; // skalan där stationernas detaljyta visas
export const BASE_DETAIL_AT = 1.3;

const PAD = 10;
const GAP = 14;
const WIDE = 255;
const LINK = { y: 12, h: 38 };
const NIST = { y: 54, h: 26 };
const ROW = { y: 82, h: 238 };
const BAND = { h: 50 };
const BASE = { h: 120 };

// Trådens fyra steg, i ordning, och frågan varje steg svarar på. Stegen
// följer stationerna 3 → 2 → 5 → 6: först hotet, sedan vad det skadar.
// Stegen har inga egna nummer; det är stationens nummer som visas.
export const THREAD_STEPS = [
  { station: "hot", label: "Vad händer?" },
  { station: "mal", label: "Vad står på spel?" },
  { station: "skydd", label: "Hur skyddar vi oss?" },
  { station: "hantering", label: "Om det ändå händer?" },
];

// Första meningen i en text: det korta som ryms på kartan och i listan.
export function firstSentence(text) {
  const match = /^.*?[.!?](?=\s|$)/.exec(String(text ?? "").trim());
  return match ? match[0] : String(text ?? "").trim();
}

export function layoutMap(stations) {
  const row = stations.filter((station) => !station.base);
  const base = stations.find((station) => station.base) || null;
  const wideCount = row.filter((station) => station.columns).length;
  const normal = (WORLD_WIDTH - 2 * PAD - GAP * (row.length - 1) - WIDE * wideCount) / (row.length - wideCount);
  const rects = {};
  let x = PAD;
  for (const station of row) {
    const w = station.columns ? WIDE : normal;
    rects[station.id] = { x, y: ROW.y, w, h: ROW.h };
    x += w + GAP;
  }
  const band = { x: PAD, y: ROW.y + ROW.h, w: WORLD_WIDTH - 2 * PAD, h: BAND.h };
  if (base) rects[base.id] = { x: PAD, y: band.y + band.h, w: WORLD_WIDTH - 2 * PAD, h: BASE.h };
  const height = (base ? rects[base.id].y + BASE.h : band.y) + PAD;

  // Sambandet ligger över station 2–4 (tillgången, hotet, risken).
  const second = rects[row[1]?.id];
  const fourth = rects[row[3]?.id];
  const link = second && fourth ? { x: second.x, y: LINK.y, w: fourth.x + fourth.w - second.x, h: LINK.h } : null;

  return {
    world: { width: WORLD_WIDTH, height },
    link,
    nist: { y: NIST.y, h: NIST.h },
    band,
    rects,
    row: row.map((station) => station.id),
    base: base?.id ?? null,
  };
}

const centerX = (rect) => rect.x + rect.w / 2;
// Trådens nod på stationens underkant.
export const NODE_RADIUS = 5;

// Pilarna längs banan: en liten pil i varje mellanrum.
export function forwardArrows(layout) {
  const arrows = [];
  for (let i = 0; i < layout.row.length - 1; i++) {
    const from = layout.rects[layout.row[i]];
    const to = layout.rects[layout.row[i + 1]];
    arrows.push({ x1: from.x + from.w + 2, x2: to.x - 2, y: from.y + 22 });
  }
  return arrows;
}

// Loopen tillbaka, från station 6 till station 4 ("Lär av det och börja om").
export function loopPath(layout, fromId, toId) {
  const from = layout.rects[fromId];
  const to = layout.rects[toId];
  if (!from || !to) return null;
  const y0 = layout.band.y;
  const y1 = y0 + 20;
  const r = 8;
  const x1 = centerX(from);
  const x2 = centerX(to);
  return {
    d: `M ${x1} ${y0 + 1} V ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} H ${x2 + r} Q ${x2} ${y1} ${x2} ${y1 - r} V ${y0 + 5}`,
    arrow: { x: x2, y: y0 + 1 },
    label: { x: (x1 + x2) / 2, y: y1 + 15 },
  };
}

// De röda trådarnas stygn i bandet under banan: ett stygn mellan varje par
// av steg (station 3 → 2 → 5 → 6, samma ordning som trådens berättelse),
// grunt mellan grannar och djupare ju längre det är emellan, så att stygnen
// inte ligger på varandra. Varje stygn har en pil mitt på och en i änden.
export function threadStitches(layout) {
  const y = layout.band.y;
  const nodes = THREAD_STEPS.map((step, index) => {
    const rect = layout.rects[step.station];
    return rect ? { ...step, index, x: centerX(rect), y } : null;
  }).filter(Boolean);
  const stitches = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    const a = nodes[i];
    const b = nodes[i + 1];
    const direction = Math.sign(b.x - a.x) || 1;
    // Stygnet lämnar noden rakt ned och når nästa nod från den sida det kommer.
    const x1 = a.x;
    const x2 = b.x - direction * (NODE_RADIUS + 3);
    const depth = Math.min(layout.band.h - 6, 24 + Math.abs(x2 - x1) * 0.07);
    stitches.push({
      d: `M ${x1} ${y + NODE_RADIUS} C ${x1} ${y + depth * 1.33} ${x2} ${y + depth * 1.33} ${x2} ${y + 7}`,
      arrow: { x: x2, y: y + 2 },
      // Mitt på stygnet går linjen vågrätt: där sitter en pil som visar riktningen.
      mid: { x: (x1 + x2) / 2, y: y + (NODE_RADIUS + 7) / 8 + depth * 0.9975, direction },
    });
  }
  return { nodes, stitches };
}
