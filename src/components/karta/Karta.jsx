import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SegmentedControl from "../SegmentedControl.jsx";
import { layoutMap } from "../../lib/mapLayout.js";
import { loadMapState, saveMapState } from "../../lib/mapState.js";
import ConceptPanel from "./ConceptPanel.jsx";
import EssayRecipe from "./EssayRecipe.jsx";
import MapCanvas from "./MapCanvas.jsx";
import MapText, { textId } from "./MapText.jsx";
import ThreadList from "./ThreadList.jsx";

// Kartan (Säkerhet, Läs › Karta): en helhetsmodell över delkursen på en
// zoombar yta, och essäreceptet som visar hur modellen blir en essä.
// Innehållet är course.map (data/sakerhet/karta.js): kärnmeningen, sambandet,
// sju stationer med begrepp, röda trådar, NIST-lagret och receptet.
//
// Två lägen: kartan (MapCanvas, semantisk zoom i tre nivåer: hela modellen,
// en station med sina begrepp, och ett begrepp i panelen vid sidan) och
// "Som text" (MapText, samma innehåll som en läsbar sida; förvalt på en smal
// skärm). Allt man väljer sparas per delkurs (lib/mapState.js): läget, zoom
// och position, vald tråd, NIST-lagret, öppet begrepp och om receptet står
// öppet. Helskärm lägger kartan över hela fönstret (Esc lämnar).
//
// `params` ({ concept } | { station } | { recipe: true }, med `nonce`)
// kommer från sökningen i Läs, Essä och Hem och öppnar rätt ställe.

const MODES = [
  { id: "karta", label: "Karta" },
  { id: "text", label: "Som text" },
];
const BACK = { view: "las", params: { segment: "karta" }, title: "Tillbaka till kartan", floating: true };
const narrowScreen = () => typeof window !== "undefined" && window.matchMedia?.("(max-width: 767px)").matches;

export default function Karta({ course, navigate, params = null }) {
  const map = course.map;
  const layout = useMemo(() => layoutMap(map.STATIONS), [map]);
  const [state, setState] = useState(() => {
    const saved = loadMapState(course.id, map);
    return { ...saved, mode: saved.mode ?? (narrowScreen() ? "text" : "karta") };
  });
  const update = useCallback(
    (patch) => {
      saveMapState(course.id, patch);
      setState((prev) => ({ ...prev, ...patch }));
    },
    [course.id],
  );
  const [full, setFull] = useState(false);
  const [fitted, setFitted] = useState(!state.view);
  // Textvyns ställe att rulla till: { concept | station | recipe, key }.
  const [textFocus, setTextFocus] = useState(null);
  const canvasRef = useRef(null);

  const { mode } = state;
  const thread = useMemo(() => map.THREADS.find((item) => item.id === state.thread) ?? null, [map, state.thread]);
  const concept = useMemo(() => map.CONCEPTS.find((item) => item.id === state.concept) ?? null, [map, state.concept]);

  // Panelen ligger över kartans högra del på en bred skärm.
  const panelInset = () => (typeof window !== "undefined" && window.innerWidth >= 640 ? { right: 352 } : {});

  const showStation = useCallback(
    (id, withPanel = false) => {
      if (mode === "karta") {
        update({ recipe: false });
        canvasRef.current?.focusStation(id, withPanel ? panelInset() : {});
      } else {
        setTextFocus({ station: id, key: Date.now() });
      }
    },
    [mode, update],
  );
  const openConcept = useCallback(
    (id) => {
      update({ concept: id });
      // Stationen ska inte hamna under panelen.
      const station = map.CONCEPTS.find((item) => item.id === id)?.station;
      if (station) canvasRef.current?.revealStation(station, panelInset());
    },
    [update, map],
  );
  const setThread = useCallback((id) => update({ thread: id }), [update]);
  const saveView = useCallback((view) => update({ view }), [update]);
  const onScale = useCallback((k, isFitted) => setFitted(isFitted), []);

  // "Läs i kompendiet": till stället i kapitlet, med väg tillbaka till kartan.
  const read = useCallback(
    (target) => {
      if (!navigate || !target?.chapter) return;
      navigate("las", { segment: "kompendium", chapterId: target.chapter, anchor: target.anchor ?? undefined, nonce: Date.now() }, BACK);
    },
    [navigate],
  );

  // Ingångar utifrån (sökningen, Essä, Hem).
  useEffect(() => {
    if (!params) return;
    if (params.recipe) {
      update({ recipe: true });
      if (mode === "text") setTextFocus({ recipe: true, key: Date.now() });
    }
    const target = map.CONCEPTS.find((item) => item.id === params.concept);
    if (target) {
      update({ concept: target.id, recipe: false });
      if (mode === "karta") canvasRef.current?.focusStation(target.station, panelInset());
      else setTextFocus({ concept: target.id, key: Date.now() });
    } else if (params.station && layout.rects[params.station]) {
      if (mode === "karta") canvasRef.current?.focusStation(params.station);
      else setTextFocus({ station: params.station, key: Date.now() });
    }
    // Bara när en ny ingång kommer, inte när läget byts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  // Esc stänger det översta: receptet, begreppet, helskärmen.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      if (state.recipe && mode === "karta") update({ recipe: false });
      else if (state.concept && mode === "karta") update({ concept: null });
      else if (full) setFull(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state.recipe, state.concept, mode, full, update]);

  // I helskärm rullar inte sidan bakom.
  useEffect(() => {
    if (!full) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [full]);

  function toggleRecipe() {
    if (mode === "text") {
      setTextFocus({ recipe: true, key: Date.now() });
      return;
    }
    update({ recipe: !state.recipe });
  }

  const zoomButton = "btn-secondary px-3 py-1.5 text-sm";
  return (
    // !mt-0: Läs lägger luft mellan sina delar (space-y), och den luften
    // skulle annars flytta ned helskärmsytan så att sidhuvudet syntes ovanför.
    <div className={full ? "fixed inset-0 z-50 !mt-0 flex flex-col gap-3 overflow-y-auto bg-paper p-3 sm:p-4" : "flex flex-col gap-3"}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <div className="w-56 max-w-full">
          <SegmentedControl compact label="Visa kartan som" segments={MODES} value={mode} onChange={(next) => update({ mode: next })} />
        </div>
        <button
          type="button"
          className={`${state.recipe && mode === "karta" ? "btn-primary" : "btn-emphasis"} px-3 py-1.5 text-sm`}
          aria-pressed={mode === "karta" ? state.recipe : undefined}
          onClick={toggleRecipe}
        >
          Essäreceptet
        </button>
        {mode === "karta" && (
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" role="switch" checked={state.nist} onChange={(event) => update({ nist: event.target.checked })} className="h-4 w-4 accent-pine" />
            NIST-lagret
          </label>
        )}
        {mode === "karta" && (
          <div className="ml-auto flex flex-wrap items-center gap-1.5">
            <button type="button" className={zoomButton} onClick={() => canvasRef.current?.zoomBy(1 / 1.4)} aria-label="Zooma ut">
              −
            </button>
            <button type="button" className={zoomButton} onClick={() => canvasRef.current?.zoomBy(1.4)} aria-label="Zooma in">
              +
            </button>
            <button type="button" className={zoomButton} onClick={() => canvasRef.current?.fit()} disabled={fitted}>
              Visa allt
            </button>
            <button type="button" className={zoomButton} onClick={() => setFull(!full)} aria-pressed={full}>
              {full ? "Lämna helskärm" : "Helskärm"}
            </button>
          </div>
        )}
      </div>

      {mode === "karta" ? (
        <>
          {/* Trådarna står vid sidan på en bred skärm, annars under kartan. */}
          <div className={`flex flex-col-reverse gap-3 lg:flex-row ${full ? "min-h-0 flex-1" : ""}`}>
            <div className="lg:w-72 lg:shrink-0 lg:overflow-y-auto">
              <ThreadList map={map} thread={thread} onThread={setThread} onStation={showStation} />
            </div>
            <MapCanvas
              ref={canvasRef}
              map={map}
              layout={layout}
              savedView={state.view}
              onViewChange={saveView}
              onScale={onScale}
              thread={thread}
              nist={state.nist}
              selected={state.concept}
              onConcept={openConcept}
              // Under lg står listan under kartan (kolumn): då bär höjden, inte flex.
              className={full ? "min-h-[22rem] min-w-0 flex-1" : "h-[clamp(24rem,calc(100vh-11.5rem),58rem)] w-full min-w-0 lg:flex-1"}
            >
              {concept && !state.recipe && (
                <ConceptPanel
                  map={map}
                  concept={concept}
                  thread={thread}
                  onClose={() => update({ concept: null })}
                  onStation={(id) => showStation(id, true)}
                  onThread={setThread}
                  onRead={read}
                />
              )}
              {state.recipe && (
                <aside
                  aria-label="Essäreceptet"
                  className="card absolute inset-y-0 right-0 z-20 flex w-full max-w-[38rem] flex-col overflow-hidden shadow-xl shadow-shade/15"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
                    <h2 className="font-display text-xl">Essäreceptet</h2>
                    <button type="button" className="btn-quiet px-2 py-1 text-sm" onClick={() => update({ recipe: false })}>
                      Stäng
                    </button>
                  </div>
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                    <EssayRecipe map={map} onRead={read} onStation={showStation} />
                  </div>
                </aside>
              )}
            </MapCanvas>
          </div>
          <p className="text-sm text-ink/60">
            <span className="[@media(pointer:coarse)]:hidden">Hjulet zoomar och du drar för att flytta kartan. Klicka</span>
            <span className="hidden [@media(pointer:coarse)]:inline">Nyp för att zooma och dra för att flytta kartan. Tryck</span> på en station för att zooma in, och på
            ett begrepp för att läsa förklaringen.
          </p>
        </>
      ) : (
        <MapText map={map} focus={textFocus} onRead={read} onStation={(id) => setTextFocus({ station: id, key: Date.now() })} />
      )}
    </div>
  );
}

export { textId };
