// Kartan i Säkerhet (30 nov 2026): helhetsmodellen i fliken Karta
// (data/sakerhet/karta.js, components/karta/). Testet vaktar att modellen
// hänger ihop (stationer, begrepp, trådar, NIST, essäreceptet), att varje
// begrepp pekar på ett ställe som finns i kompendiet, att geometrin för
// zoom och layout räknar rätt, att det sparade läget följer med när
// layouten ändras, att flikknappen har kontrast i båda temana, och att de
// andra delkursernas menyer är som förut.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { courses, getCourse } from "../src/data/index.js";
import * as karta from "../src/data/sakerhet/karta.js";
import { CHECKLIST_HEADINGS, TEACHER_EXAMPLE } from "../src/data/sakerhet/essays.js";
import { anchorIdsIn } from "../src/lib/compendiumAnchor.js";
import { BASE_DETAIL_AT, DETAIL_AT, THREAD_STEPS, firstSentence, forwardArrows, layoutMap, loopPath, threadStitches } from "../src/lib/mapLayout.js";
import { centered, clampView, fitRect, fitView, scaleLimits, viewCenter, viewFromCenter, zoomAt } from "../src/lib/mapView.js";
import { LAYOUT_VERSION, conceptIdsOf, loadMapState, saveMapState, threadsOf } from "../src/lib/mapState.js";
import { searchKnowledge } from "../src/lib/knowledgeSearch.js";

const course = getCourse("sakerhet");
const { STATIONS, CONCEPTS, THREADS, NIST, RECIPE, LINK, CORE } = karta;
const conceptById = Object.fromEntries(CONCEPTS.map((concept) => [concept.id, concept]));
const stationById = Object.fromEntries(STATIONS.map((station) => [station.id, station]));
const chapterById = Object.fromEntries(course.chapters.map((chapter) => [chapter.id, chapter]));
const css = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");

test("delkursen har kartan som egen flik, mellan Tenta och Uppgifter", () => {
  assert.equal(course.map, karta);
  assert.deepEqual(course.views, ["las", "ova", "essa", "tenta", "karta", "uppgifter"]);
  // Läs har sina tre segment som förut (ingen begränsning i manifestet).
  assert.equal(course.readingSegments, undefined);
  assert.ok(CORE.length > 60, "kärnmeningen");
});

test("sju stationer: sex på banan och styrningen som grund, Skyddet med tre kolumner", () => {
  assert.deepEqual(STATIONS.map((station) => station.number), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(STATIONS.filter((station) => station.base).map((station) => station.number), [7]);
  const withColumns = STATIONS.filter((station) => station.columns);
  assert.deepEqual(withColumns.map((station) => station.number), [5]);
  assert.deepEqual(withColumns[0].columns.map((column) => column.en), ["management controls", "operational controls", "technical controls"]);
  for (const station of STATIONS) {
    for (const field of ["name", "question", "sources", "essay", "english", "example"]) {
      assert.ok(station[field]?.trim(), `${station.id}.${field}`);
    }
    // En kulör per station, i båda temana (index.css).
    assert.equal(css.split(`--st-${station.id}:`).length - 1, 2, `--st-${station.id} i ljust och mörkt`);
    // 4–8 begrepp per station; i Skyddet per kolumn.
    const groups = station.columns ? station.columns.map((column) => column.concepts) : [station.concepts];
    for (const ids of groups) assert.ok(ids.length >= 4 && ids.length <= 8, `${station.id}: ${ids.length} begrepp`);
  }
});

test("varje begrepp har text, en station och ett ställe som finns i kompendiet", () => {
  assert.equal(new Set(CONCEPTS.map((concept) => concept.id)).size, CONCEPTS.length, "unika id");
  const placed = STATIONS.flatMap((station) => conceptIdsOf(station).map((id) => [id, station.id]));
  assert.equal(new Set(placed.map(([id]) => id)).size, placed.length, "ett begrepp står på ett ställe");
  assert.deepEqual(placed.map(([id]) => id).sort(), CONCEPTS.map((concept) => concept.id).sort(), "alla begrepp står på kartan");
  const stationOf = Object.fromEntries(placed);
  for (const concept of CONCEPTS) {
    assert.ok(concept.term?.trim() && concept.text?.trim(), concept.id);
    // Enradsförklaringen ska rymmas på stationen.
    assert.ok(concept.short?.trim() && concept.short.length <= 90, `${concept.id}: short`);
    assert.equal(concept.station, stationOf[concept.id], `${concept.id}: station`);
    const chapter = chapterById[concept.chapter];
    assert.ok(chapter, `${concept.id}: kapitlet ${concept.chapter}`);
    assert.ok(anchorIdsIn(chapter.body).includes(concept.anchor), `${concept.id}: ${concept.chapter}#${concept.anchor} finns inte`);
  }
});

test("sambandet pekar på begrepp som finns", () => {
  const linked = LINK.filter((part) => part.concept);
  assert.ok(linked.length >= 4);
  for (const part of linked) assert.ok(conceptById[part.concept], part.concept);
  assert.ok(LINK.map((part) => part.text).join("").length > 60);
});

test("varje röd tråd är en berättelse i fyra steg, station 3 → 2 → 5 → 6, och tänder begrepp som finns", () => {
  assert.equal(THREADS.length, 8);
  assert.equal(new Set(THREADS.map((thread) => thread.id)).size, THREADS.length);
  // Stegen följer stationerna 3, 2, 5 och 6 i den ordningen, och varje steg
  // är en fråga. Stegen har inga egna nummer: stationens nummer gäller.
  assert.deepEqual(THREAD_STEPS.map((step) => stationById[step.station].number), [3, 2, 5, 6]);
  assert.deepEqual(THREAD_STEPS.map((step) => step.label), ["Vad händer?", "Vad står på spel?", "Hur skyddar vi oss?", "Om det ändå händer?"]);
  const columnNames = stationById.skydd.columns.map((column) => column.title.toLowerCase());
  for (const thread of THREADS) {
    assert.deepEqual(Object.keys(thread.cells).sort(), THREAD_STEPS.map((step) => step.station).sort(), thread.id);
    for (const step of THREAD_STEPS) {
      const text = thread.cells[step.station];
      // En hel mening som förklarar sambandet, inte bara ett begrepp.
      assert.ok(text?.trim().length >= 40 && /[.!?]$/.test(text.trim()), `${thread.id}: ${step.station}`);
      assert.doesNotMatch(text, /^\d|\bsteg \d/i, `${thread.id}: inga stegnummer i texten`);
    }
    // I skyddet står kolumnen på station 5 inom parentes, med kartans namn.
    const columns = [...thread.cells.skydd.matchAll(/\((organisation|människor och rutiner|teknik)(?::[^)]*)?\)/g)].map((match) => match[1]);
    assert.ok(columns.length >= 1, `${thread.id}: kolumnen i skyddet`);
    for (const column of columns) assert.ok(columnNames.includes(column), `${thread.id}: ${column}`);
    assert.ok(thread.essayFit?.trim().length > 15, `${thread.id}: Passar i en essä om`);
    // Listan visar första meningen ur "Vad händer?".
    assert.ok(firstSentence(thread.cells.hot).length >= 25 && firstSentence(thread.cells.hot).length <= thread.cells.hot.length, thread.id);
    assert.ok(thread.concepts.length >= 3, thread.id);
    for (const id of thread.concepts) assert.ok(conceptById[id], `${thread.id}: ${id}`);
    // Tråden tänder begrepp på hotet, målet och skyddet. Det fjärde steget
    // har alltid sin text, men inte alltid ett begrepp (avlyssning går
    // knappt att upptäcka: där ligger tyngden på att förebygga).
    const lit = new Set(thread.concepts.map((id) => conceptById[id].station));
    for (const step of THREAD_STEPS.slice(0, 3)) assert.ok(lit.has(step.station), `${thread.id}: inget begrepp på ${step.station}`);
  }
  assert.ok(threadsOf(karta, THREADS[0].concepts[0]).includes(THREADS[0]));
  assert.equal(firstSentence("Confidentiality. Angriparen kan läsa allt."), "Confidentiality.");
  assert.equal(firstSentence("Utan punkt"), "Utan punkt");
});

test("NIST-lagret täcker station 2–7", () => {
  const covered = NIST.flatMap((entry) => entry.stations);
  for (const id of covered) assert.ok(stationById[id], id);
  assert.deepEqual([...covered].sort(), STATIONS.filter((station) => station.number >= 2).map((station) => station.id).sort());
  assert.deepEqual(NIST.find((entry) => entry.stations.includes("styrning"))?.name, "Govern");
});

test("essäreceptet: lärarens sex krav, sex delar, fem frågor, spänningar med ställe i kompendiet", () => {
  assert.deepEqual(RECIPE.requirements.map((item) => item.heading), CHECKLIST_HEADINGS);
  assert.equal(RECIPE.outline.length, 6);
  for (const item of [...RECIPE.requirements, ...RECIPE.outline]) {
    assert.ok(item.stations.length > 0);
    for (const id of item.stations) assert.ok(stationById[id], id);
  }
  // Varje station används av någon del av essän.
  const used = new Set(RECIPE.outline.flatMap((part) => part.stations));
  for (const station of STATIONS) assert.ok(used.has(station.id), `${station.id} används inte i essäns delar`);
  // Ordförslaget summerar till tentans 700 ord, och sägs vara ett förslag.
  assert.equal(RECIPE.outline.reduce((sum, part) => sum + part.words, 0), course.essayWordLimit);
  assert.match(RECIPE.wordsNote, /förslag/);
  assert.equal(RECIPE.questions.length, 5);
  assert.ok(RECIPE.tensions.length >= 4);
  for (const tension of RECIPE.tensions) {
    assert.ok(tension.title?.trim() && tension.text?.trim(), tension.id);
    assert.ok(anchorIdsIn(chapterById[tension.chapter]?.body).includes(tension.anchor), `${tension.id}: ${tension.chapter}#${tension.anchor}`);
  }
  assert.equal(RECIPE.example.question, TEACHER_EXAMPLE);
});

test("klartext: inga interna id eller förkortningar i det som visas", () => {
  const visible = [
    CORE,
    ...LINK.map((part) => part.text),
    ...STATIONS.flatMap((station) => [station.name, station.question, station.sources, station.essay, station.example, ...(station.columns || []).map((column) => column.title)]),
    ...CONCEPTS.flatMap((concept) => [concept.term, concept.short, concept.text]),
    ...THREADS.flatMap((thread) => [thread.name, ...Object.values(thread.cells)]),
    ...RECIPE.outline.flatMap((part) => [part.part, part.write]),
    ...RECIPE.requirements.map((item) => item.how),
    ...RECIPE.tensions.flatMap((tension) => [tension.title, tension.text]),
    ...RECIPE.questions,
    RECIPE.wordsNote,
    RECIPE.conceptsNote,
  ].join("\n");
  assert.doesNotMatch(visible, /\bFö ?\d|HT ?25|\bUF\b|sak-\d|\bbok\d+\b|docx/);
});

test("layouten: sex stationer i rad utan att överlappa, grunden under alla, allt inom världen", () => {
  const layout = layoutMap(STATIONS);
  assert.deepEqual(layout.row, STATIONS.filter((station) => !station.base).map((station) => station.id));
  assert.equal(layout.base, "styrning");
  const row = layout.row.map((id) => layout.rects[id]);
  for (let i = 1; i < row.length; i++) assert.ok(row[i].x >= row[i - 1].x + row[i - 1].w + 8, "mellanrum mellan stationerna");
  const base = layout.rects[layout.base];
  assert.ok(base.y >= row[0].y + row[0].h + layout.band.h - 0.01);
  assert.ok(base.x <= row[0].x && base.x + base.w >= row[5].x + row[5].w, "grunden går under alla sex");
  for (const rect of [...Object.values(layout.rects), layout.link]) {
    assert.ok(rect.x >= 0 && rect.y >= 0 && rect.x + rect.w <= layout.world.width && rect.y + rect.h <= layout.world.height);
  }
  // Skyddet (tre kolumner) är bredare än de andra.
  assert.ok(layout.rects.skydd.w > 1.5 * layout.rects.hot.w);
  // Sambandet ligger över station 2–4.
  assert.equal(layout.link.x, layout.rects.mal.x);
  assert.ok(Math.abs(layout.link.x + layout.link.w - (layout.rects.risk.x + layout.rects.risk.w)) < 0.01);
  assert.equal(forwardArrows(layout).length, 5);
  assert.ok(loopPath(layout, "hantering", "risk").d.startsWith("M"));
  // Trådens linje går i samma ordning som berättelsen, med en pil mitt på varje stygn.
  const { nodes, stitches } = threadStitches(layout);
  assert.deepEqual(nodes.map((node) => node.station), ["hot", "mal", "skydd", "hantering"]);
  assert.equal(stitches.length, 3);
  assert.deepEqual(stitches.map((stitch) => stitch.mid.direction), [-1, 1, 1], "3 → 2 går åt vänster, sedan åt höger");
  for (const stitch of stitches) assert.ok(stitch.mid.y > layout.band.y && stitch.mid.y < layout.band.y + layout.band.h);
  assert.ok(BASE_DETAIL_AT < DETAIL_AT, "grundens detaljer visas före stationernas");
});

test("zoom och panorering: geometrin", () => {
  const world = layoutMap(STATIONS).world;
  const viewport = { width: 960, height: 540 };
  const fit = fitView(viewport, world);
  // "Visa allt": hela världen syns, centrerad, och den utzoomade nivån gäller.
  assert.ok(fit.x >= 0 && fit.y >= 0);
  assert.ok(world.width * fit.k <= viewport.width && world.height * fit.k <= viewport.height);
  assert.ok(fit.k < BASE_DETAIL_AT);
  // Mittpunkten överlever sparning och en annan fönsterstorlek.
  const center = viewCenter(fit, viewport);
  assert.ok(Math.abs(center.cx - world.width / 2) < 0.01 && Math.abs(center.cy - world.height / 2) < 0.01);
  const restored = viewFromCenter(center, { width: 1200, height: 700 });
  assert.deepEqual(viewCenter(restored, { width: 1200, height: 700 }), center);
  assert.equal(viewFromCenter(null, viewport), null);
  assert.equal(viewFromCenter({ k: 0, cx: 1, cy: 1 }, viewport), null);
  // Zoom mot pekaren: punkten under pekaren står still.
  const point = { x: 300, y: 200 };
  const before = { x: (point.x - fit.x) / fit.k, y: (point.y - fit.y) / fit.k };
  const limits = scaleLimits(viewport, world);
  const zoomed = zoomAt(fit, point, 2, limits);
  assert.ok(Math.abs(zoomed.k - fit.k * 2) < 1e-9);
  assert.ok(Math.abs((point.x - zoomed.x) / zoomed.k - before.x) < 1e-6 && Math.abs((point.y - zoomed.y) / zoomed.k - before.y) < 1e-6);
  // Skalan hålls inom gränserna.
  assert.equal(zoomAt(fit, point, 1000, limits).k, limits.max);
  assert.equal(zoomAt(fit, point, 0.001, limits).k, limits.min);
  // Världen går inte att dra ur bild.
  const lost = clampView({ k: 1, x: 5000, y: -5000 }, viewport, world);
  assert.ok(lost.x < viewport.width && lost.y + world.height > 0);
  // Zooma till en station: begreppen blir läsbara och stationens vänsterkant syns.
  const rect = layoutMap(STATIONS).rects.hot;
  const focused = fitRect(viewport, rect, { minScale: DETAIL_AT + 0.05, maxScale: 3.5 });
  assert.ok(focused.k >= DETAIL_AT);
  assert.ok(rect.x * focused.k + focused.x >= 0 && rect.y * focused.k + focused.y >= 0);
  assert.deepEqual(centered(viewport, 0, 0, 1), { k: 1, x: 480, y: 270 });
});

test("sökningen i Läs hittar kartans begrepp", () => {
  const results = searchKnowledge({ query: "residual risk", chapters: [], topics: [], glossary: [], map: karta });
  assert.ok(results.map.some((hit) => hit.id === "residual-risk" || /residual/i.test(hit.title)), "residual risk");
  assert.equal(results.total, results.map.length);
  assert.deepEqual(searchKnowledge({ query: "residual risk", chapters: [], topics: [], glossary: [] }).map, []);
});

// Det sparade läget (sysb23:karta) i en enkel låtsaslagring.
function withStorage(initial, run) {
  const store = new Map(Object.entries(initial));
  const previous = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
  };
  try {
    return run(store);
  } finally {
    if (previous === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = previous;
  }
}

test("det som sparats före flytten till en egen flik finns kvar", () => {
  const old = { mode: "karta", view: { k: 2.5, cx: 400, cy: 300 }, thread: "phishing", nist: true, concept: "residual-risk", recipe: true, essayRecipe: true };
  withStorage({ "sysb23:karta": JSON.stringify({ sakerhet: old }) }, (store) => {
    const state = loadMapState("sakerhet", karta);
    assert.equal(state.mode, "karta");
    assert.equal(state.thread, "phishing");
    assert.equal(state.nist, true);
    assert.equal(state.concept, "residual-risk");
    assert.equal(state.essayRecipe, true);
    // Kärnmeningen ligger inte längre på ytan: samma ställe står i mitten.
    assert.deepEqual(state.view, { k: 2.5, cx: 400, cy: 234 });
    // Receptet som stod öppet över kartan är nu panelens flik.
    assert.equal(state.panel, "recept");
    assert.equal(state.recipe, undefined);
    assert.equal(state.v, LAYOUT_VERSION);
    // Sparas läget skrivs den nya layouten, och vyn flyttas inte en gång till.
    saveMapState("sakerhet", { nist: false });
    const saved = JSON.parse(store.get("sysb23:karta")).sakerhet;
    assert.equal(saved.v, LAYOUT_VERSION);
    assert.equal(saved.nist, false);
    assert.deepEqual(loadMapState("sakerhet", karta).view, { k: 2.5, cx: 400, cy: 234 });
  });
  // Inget sparat: kartan visas hel, med panelen hopfälld.
  withStorage({}, () => {
    const state = loadMapState("sakerhet", karta);
    assert.equal(state.view, null);
    assert.equal(state.panel, null);
    assert.equal(state.touchTip, true);
  });
  // Id:n som inte finns längre faller bort.
  withStorage({ "sysb23:karta": JSON.stringify({ sakerhet: { thread: "finns-inte", concept: "nej", panel: "okänd", v: 2 } }) }, () => {
    const state = loadMapState("sakerhet", karta);
    assert.equal(state.thread, null);
    assert.equal(state.concept, null);
    assert.equal(state.panel, null);
  });
});

// Kontrast enligt WCAG mellan två färger [r, g, b].
function contrast(a, b) {
  const luminance = (color) => {
    const [r, g, bl] = color.map((value) => {
      const c = value / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}
const mix = (top, bottom, alpha) => top.map((value, i) => value * alpha + bottom[i] * (1 - alpha));

test("flikknappen Karta: svart och guld med god kontrast, vald och ovald, ljust och mörkt", () => {
  const [lightBlock, darkBlock] = css.split(':root[data-theme="dark"]');
  for (const [name, block] of [["ljust", lightBlock], ["mörkt", darkBlock]]) {
    const channel = (variable) => {
      const match = new RegExp(`--${variable}:\\s*(\\d+) (\\d+) (\\d+)`).exec(block);
      assert.ok(match, `${name}: --${variable}`);
      return match.slice(1).map(Number);
    };
    const paper = channel("paper-rgb");
    const brass = channel("brass-rgb");
    // Ovald: mässingsfärgad text på papper med en svag guldton (4–13 %), också under glansen vid hovring.
    for (const tint of [0.04, 0.13]) {
      assert.ok(contrast(channel("brass-text-rgb"), mix(brass, paper, tint)) >= 4.5, `${name}: ovald, toning ${tint}`);
    }
    const tinted = mix(brass, paper, 0.13);
    assert.ok(contrast(channel("brass-text-rgb"), mix(channel("karta-gold-hi-rgb"), tinted, 0.18)) >= 4.5, `${name}: ovald, under glansen`);
    // Vald: guldtext på den mörka plattan, i plattans ljusaste och mörkaste ände.
    for (const plate of ["karta-plate-a-rgb", "karta-plate-b-rgb"]) {
      assert.ok(contrast(channel("karta-on-rgb"), channel(plate)) >= 7, `${name}: vald, ${plate}`);
    }
    // Plattan är mörk i båda temana: fliken är inte en gul yta.
    assert.ok(Math.max(...channel("karta-plate-a-rgb")) < 80, `${name}: plattan är mörk`);
  }
  for (const rule of [".nav-karta {", ".nav-karta:hover {", ".nav-karta-on,"]) assert.ok(css.includes(rule), rule);
});

test("de andra delkursernas menyer, Läs och Essä är som förut", () => {
  for (const other of courses) {
    if (other.id === "sakerhet") continue;
    assert.equal(other.map, null, other.id);
    assert.ok(!(other.views || []).includes("karta"), other.id);
  }
});
