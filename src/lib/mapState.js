// Kartan (Säkerhet): det som sparas, per delkurs, i sysb23:karta.
//   mode    "karta" | "text" (null = inget valt än: text på en smal skärm)
//   view    { k, cx, cy } (mittpunkt och skala) eller null = "Visa allt"
//   thread  vald röd tråd (id) eller null
//   nist    NIST-lagret av eller på
//   concept senast öppnade begrepp (id) eller null: panelen står öppen
//   recipe  essäreceptet öppet över kartan
//   essayRecipe  essäreceptet öppet bredvid svaret i Essä
// Skrivs vid varje ändring. Id:n som inte längre finns i kartan faller bort
// när läget läses.
import { KEYS, load, save } from "./storage.js";

export const MAP_DEFAULTS = { mode: null, view: null, thread: null, nist: false, concept: null, recipe: false, essayRecipe: false };

export function loadMapState(courseId, map = null) {
  const saved = load(KEYS.map, {})?.[courseId];
  const state = { ...MAP_DEFAULTS, ...(saved && typeof saved === "object" ? saved : {}) };
  if (state.mode !== "karta" && state.mode !== "text") state.mode = null;
  if (map) {
    if (!map.THREADS.some((thread) => thread.id === state.thread)) state.thread = null;
    if (!map.CONCEPTS.some((concept) => concept.id === state.concept)) state.concept = null;
  }
  const view = state.view;
  if (!view || !(view.k > 0) || !Number.isFinite(view.cx) || !Number.isFinite(view.cy)) state.view = null;
  return state;
}

export function saveMapState(courseId, patch) {
  const all = load(KEYS.map, {});
  const current = all && typeof all === "object" ? all : {};
  save(KEYS.map, { ...current, [courseId]: { ...MAP_DEFAULTS, ...(current[courseId] || {}), ...patch } });
}

// Trådarna ett begrepp hör till.
export const threadsOf = (map, conceptId) => map.THREADS.filter((thread) => (thread.concepts || []).includes(conceptId));

// Alla begrepp på en station, i visningsordning (Skyddets kolumner först).
export function conceptIdsOf(station) {
  return [...(station.columns || []).flatMap((column) => column.concepts), ...(station.concepts || [])];
}

// Läs-vyns segment för en delkurs: Karta först där delkursen har en karta.
// `course.readingSegments` begränsar som förut (Verksamhetsarkitektur).
export function readingSegments(course) {
  const base = course.readingSegments ?? ["kompendium", "begrepp", "ordlista"];
  return course.map ? ["karta", ...base.filter((id) => id !== "karta")] : base.filter((id) => id !== "karta");
}
