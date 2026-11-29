// "Visa i kompendiet": en fråga pekar på stället i Läs där svaret förklaras.
//
// En fråga har `anchor: "<kapitel-id>#<id>"`. Id:t är antingen en rubriks
// slug (`## Data center security model` → `data-center-security-model`)
// eller en markör `{#id}` i kapitlets markdown, sist i ett stycke, en punkt
// eller en tabellcell. Läs ritar markören som elementets id och visar den
// inte (ChapterView), sökningen tar bort den (knowledgeSearch).
//
// En tentafråga ur examBank har ingen egen anchor: den pekar på samma ställe
// som sin variant i Öva (`variantOf`), den första som har en anchor.
//
// Generellt: en annan delkurs får knappen genom att ge sina frågor `anchor`
// (och vid behov markörer i kapiteltexten). Test: scripts/kompendie-anchor.test.mjs.

// Ett id: små bokstäver, siffror, åäö och bindestreck.
export const MARKER_RE = /[ \t]*\{#([a-z0-9åäö-]+)\}/;
const MARKER_GLOBAL_RE = /[ \t]*\{#[a-z0-9åäö-]+\}/g;

export function stripMarkers(text) {
  return String(text ?? "").replace(MARKER_GLOBAL_RE, "");
}

// Samma slug som rubrikernas id i Läs.
export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^\wåäö\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// Rubrikernas text som Läs visar den: utan markdowns *, _ och `.
export function headingText(raw) {
  return stripMarkers(raw).replace(/[*_`]/g, "").trim();
}

// En rubriks id: markören sist i rubriken om den har en, annars sluggen.
// Den engelska texten (Säkerhet) sätter den svenska rubrikens id som markör,
// så att ankarna är desamma i båda språken: `## The four steps {#riskbedömningens-fyra-steg}`.
export function headingId(raw) {
  const marker = MARKER_RE.exec(raw);
  return marker ? marker[1] : slugify(headingText(raw));
}

// Alla id:n som Läs ritar i en kapiteltext: rubrikerna (## och ###) och
// markörerna, i textens ordning. Dubbletter står kvar (testet letar efter dem).
export function anchorIdsIn(markdown) {
  const ids = [];
  for (const line of String(markdown || "").split("\n")) {
    const heading = /^(#{2,3})\s+(.*)$/.exec(line.trim());
    if (heading) {
      ids.push(headingId(heading[2]));
      continue;
    }
    for (const match of line.matchAll(/\{#([a-z0-9åäö-]+)\}/g)) ids.push(match[1]);
  }
  return ids;
}

// "kapitel#id", eller bara "kapitel" när inget ställe i kapitlet förklarar
// svaret: då öppnas kapitlets början utan markering (frågorna listas i
// HANDOFF).
export function parseAnchor(anchor) {
  if (typeof anchor !== "string" || !anchor) return null;
  const at = anchor.indexOf("#");
  if (at === -1) return /^[\w-]+$/.test(anchor) ? { chapterId: anchor, id: null } : null;
  if (at === 0 || at === anchor.length - 1) return null;
  return { chapterId: anchor.slice(0, at), id: anchor.slice(at + 1) };
}

// Varianternas anchor per tentafråga, en gång per frågelista.
const variantAnchors = new WeakMap();
function anchorsByVariant(questions) {
  let map = variantAnchors.get(questions);
  if (!map) {
    map = new Map();
    for (const question of questions) {
      if (question.variantOf && question.anchor && !map.has(question.variantOf)) {
        map.set(question.variantOf, question.anchor);
      }
    }
    variantAnchors.set(questions, map);
  }
  return map;
}

// Stället i Läs för en fråga, eller null.
export function anchorFor(course, question) {
  if (!question) return null;
  const own = parseAnchor(question.anchor);
  if (own) return own;
  const questions = course?.questions;
  if (!Array.isArray(questions)) return null;
  return parseAnchor(anchorsByVariant(questions).get(question.id));
}

// Läsvyn i delkursen (Verksamhetsarkitektur har Moduler i stället för Läs;
// där finns inga anchors ännu).
export function compendiumTarget(course, question) {
  if (!course?.views?.includes("las")) return null;
  const anchor = anchorFor(course, question);
  if (!anchor) return null;
  if (!(course.chapters || []).some((chapter) => chapter.id === anchor.chapterId)) return null;
  return anchor;
}

// Navigeringen till stället, med tillbakalänk. `back` är { view, params }.
export function openInCompendium(navigate, anchor, back) {
  navigate(
    "las",
    { segment: "kompendium", chapterId: anchor.chapterId, anchor: anchor.id, nonce: Date.now() },
    { ...back, title: "Tillbaka till frågan", floating: true },
  );
}
