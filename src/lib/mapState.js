// Kartan (Säkerhet, fliken Karta): det som sparas, per delkurs, i sysb23:karta.
//   mode    "karta" | "text" (null = inget valt än: kartan)
//   view    { k, cx, cy } (mittpunkt och skala) eller null = "Visa allt"
//   thread  vald röd tråd (id) eller null
//   nist    NIST-lagret av eller på
//   concept senast öppnade begrepp (id) eller null: panelen står öppen
//   panel   sidopanelens flik, "tradar" | "recept", eller null = hopfälld
//   touchTip  false när tipset för pekskärm har stängts
//   essayRecipe  essäreceptet öppet bredvid svaret i Essä
//   v       layoutens version (se LAYOUT_VERSION)
// Skrivs vid varje ändring. Id:n som inte längre finns i kartan faller bort
// när läget läses.
import { KEYS, load, save } from "./storage.js";

// Version 2 (30 nov, när kartan fick en egen flik): kärnmeningen flyttade
// från ytan till sidans huvud, så allt på ytan ligger 66 enheter högre. En
// vy som sparats i den äldre layouten flyttas med, så att samma ställe
// står i mitten. Äldre lägen hade `recipe` (receptet öppet över kartan); det
// är nu panelens flik.
export const LAYOUT_VERSION = 2;
const CORE_SHIFT = 66;

export const MAP_DEFAULTS = {
  mode: null,
  view: null,
  thread: null,
  nist: false,
  concept: null,
  panel: null,
  touchTip: true,
  essayRecipe: false,
  v: LAYOUT_VERSION,
};
const PANELS = ["tradar", "recept"];

export function loadMapState(courseId, map = null) {
  const saved = load(KEYS.map, {})?.[courseId];
  const raw = saved && typeof saved === "object" ? saved : {};
  const state = { ...MAP_DEFAULTS, ...raw, v: raw.v ?? 1 };
  if (state.mode !== "karta" && state.mode !== "text") state.mode = null;
  if (map) {
    if (!map.THREADS.some((thread) => thread.id === state.thread)) state.thread = null;
    if (!map.CONCEPTS.some((concept) => concept.id === state.concept)) state.concept = null;
  }
  const view = state.view;
  if (!view || !(view.k > 0) || !Number.isFinite(view.cx) || !Number.isFinite(view.cy)) state.view = null;
  if (state.v < 2) {
    if (state.view) state.view = { ...state.view, cy: state.view.cy - CORE_SHIFT };
    if (raw.recipe && !PANELS.includes(raw.panel)) state.panel = "recept";
  }
  if (!PANELS.includes(state.panel)) state.panel = null;
  delete state.recipe;
  state.v = LAYOUT_VERSION;
  return state;
}

export function saveMapState(courseId, patch) {
  const all = load(KEYS.map, {});
  const current = all && typeof all === "object" ? all : {};
  // Läget läses genom loadMapState, så att en äldre layout först räknas om.
  const previous = current[courseId] ? loadMapState(courseId) : MAP_DEFAULTS;
  save(KEYS.map, { ...current, [courseId]: { ...previous, ...patch, v: LAYOUT_VERSION } });
}

// Trådarna ett begrepp hör till.
export const threadsOf = (map, conceptId) => map.THREADS.filter((thread) => (thread.concepts || []).includes(conceptId));

// Alla begrepp på en station, i visningsordning (Skyddets kolumner först).
export function conceptIdsOf(station) {
  return [...(station.columns || []).flatMap((column) => column.concepts), ...(station.concepts || [])];
}
