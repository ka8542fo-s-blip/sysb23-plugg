// Kartan (Säkerhet): ren geometri för zoom och panorering, utan DOM.
//
// En vy är { k, x, y }: en punkt i världen (kartans egna koordinater) hamnar
// på skärmen vid värld · k + (x, y), i pixlar inom kartans yta. Ytan är
// { width, height } i pixlar, världen { width, height } i världsenheter.
// Vyn sparas som mittpunkt, { k, cx, cy }, så att samma ställe står i
// mitten också när fönstret har en annan storlek vid nästa besök.

export const MAX_SCALE = 6;
// Så långt under "Visa allt" går det att zooma ut.
export const MIN_FACTOR = 0.8;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// "Visa allt": hela världen i ytan, centrerad.
export function fitView(viewport, world, padding = 10) {
  const k = Math.min(
    (viewport.width - 2 * padding) / world.width,
    (viewport.height - 2 * padding) / world.height,
  );
  return centered(viewport, world.width / 2, world.height / 2, k);
}

// Vyn där världspunkten (cx, cy) står mitt i ytan.
export function centered(viewport, cx, cy, k) {
  return { k, x: viewport.width / 2 - cx * k, y: viewport.height / 2 - cy * k };
}

export const viewCenter = (view, viewport) => ({
  k: view.k,
  cx: (viewport.width / 2 - view.x) / view.k,
  cy: (viewport.height / 2 - view.y) / view.k,
});

export function viewFromCenter(saved, viewport) {
  if (!saved || !(saved.k > 0) || !Number.isFinite(saved.cx) || !Number.isFinite(saved.cy)) return null;
  return centered(viewport, saved.cx, saved.cy, saved.k);
}

// Minsta och största skala för en yta: lite under "Visa allt" och uppåt.
export function scaleLimits(viewport, world) {
  const fit = fitView(viewport, world).k;
  return { min: fit * MIN_FACTOR, max: Math.max(MAX_SCALE, fit) };
}

// Zooma med en faktor så att punkten under pekaren står still.
export function zoomAt(view, point, factor, limits) {
  const k = clamp(view.k * factor, limits.min, limits.max);
  const ratio = k / view.k;
  return { k, x: point.x - (point.x - view.x) * ratio, y: point.y - (point.y - view.y) * ratio };
}

export const panBy = (view, dx, dy) => ({ k: view.k, x: view.x + dx, y: view.y + dy });

// Håller världen i bild: minst `margin` pixlar av den syns alltid, och en
// värld som är mindre än ytan går inte att dra helt ur den.
export function clampView(view, viewport, world, margin = 80) {
  const width = world.width * view.k;
  const height = world.height * view.k;
  const mx = Math.min(margin, width / 2);
  const my = Math.min(margin, height / 2);
  return {
    k: view.k,
    x: clamp(view.x, mx - width, viewport.width - mx),
    y: clamp(view.y, my - height, viewport.height - my),
  };
}

// Zooma in på en rektangel i världen (en station). Skalan hålls mellan
// `minScale` och `maxScale`; ryms inte rektangeln på höjden står dess
// överkant överst, på bredden dess vänsterkant till vänster.
export function fitRect(viewport, rect, { padding = 12, minScale = 0, maxScale = MAX_SCALE } = {}) {
  const k = clamp(
    Math.min((viewport.width - 2 * padding) / rect.w, (viewport.height - 2 * padding) / rect.h),
    minScale,
    maxScale,
  );
  const width = rect.w * k;
  const height = rect.h * k;
  const x = width <= viewport.width - 2 * padding ? (viewport.width - width) / 2 - rect.x * k : padding - rect.x * k;
  const y = height <= viewport.height - 2 * padding ? (viewport.height - height) / 2 - rect.y * k : padding - rect.y * k;
  return { k, x, y };
}

// Avståndet och mittpunkten mellan två fingrar (nyp).
export function pinch(a, b) {
  return { distance: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
