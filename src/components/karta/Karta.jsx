import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import SegmentedControl from "../SegmentedControl.jsx";
import { layoutMap } from "../../lib/mapLayout.js";
import { loadMapState, saveMapState } from "../../lib/mapState.js";
import ConceptPanel from "./ConceptPanel.jsx";
import MapCanvas from "./MapCanvas.jsx";
import MapSidePanel from "./MapSidePanel.jsx";
import MapText, { textId } from "./MapText.jsx";

// Kartan (Säkerhet, fliken Karta): en helhetsmodell över delkursen på en
// zoombar yta, och essäreceptet som visar hur modellen blir en essä.
// Innehållet är course.map (data/sakerhet/karta.js): kärnmeningen, sambandet,
// sju stationer med begrepp, röda trådar, NIST-lagret och receptet.
//
// Sidan är lugn, med ytan i centrum. Överst en rad: namnet, kärnmeningen och
// kontrollerna. Under den fyller ytan fönstret. Trådar, essärecept och
// NIST-lagret ligger i en panel vid sidan (MapSidePanel), hopfälld från
// början; begreppspanelen öppnas först när man klickar på ett begrepp.
//
// Två lägen: kartan (MapCanvas, semantisk zoom i tre nivåer: hela modellen,
// en station med sina begrepp, och ett begrepp i panelen) och "Som text"
// (MapText, samma innehåll som en läsbar sida). Allt man väljer sparas per
// delkurs (lib/mapState.js): läget, zoom och position, vald tråd,
// NIST-lagret, öppet begrepp och panelens flik. Helskärm lägger kartan över
// hela fönstret (Esc lämnar).
//
// `params` ({ concept } | { station } | { recipe: true }, med `nonce`)
// kommer från sökningen i Läs, Essä och Hem och öppnar rätt ställe.

const MODES = [
  { id: "karta", label: "Karta" },
  { id: "text", label: "Som text" },
];
const BACK = { view: "karta", title: "Tillbaka till kartan", floating: true };
const wide = () => typeof window !== "undefined" && window.matchMedia?.("(min-width: 1024px)").matches;

// Ytan fyller fönstret under sidans huvud: höjden är det som blir kvar från
// elementets överkant till fönstrets nederkant.
function useFillHeight(ref, active) {
  const [height, setHeight] = useState(null);
  useLayoutEffect(() => {
    if (!active) return undefined;
    const measure = () => {
      const element = ref.current;
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY;
      setHeight(Math.max(352, Math.round(window.innerHeight - top - 12)));
    };
    measure();
    window.addEventListener("resize", measure);
    // Sidhuvudet och raden ovanför kan byta höjd (radbrytning, notisen om en ny version).
    const observer = new ResizeObserver(measure);
    const header = document.querySelector("header");
    if (header) observer.observe(header);
    if (ref.current?.previousElementSibling) observer.observe(ref.current.previousElementSibling);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, [ref, active]);
  return height;
}

export default function Karta({ course, navigate, params = null }) {
  const map = course.map;
  const layout = useMemo(() => layoutMap(map.STATIONS), [map]);
  const [state, setState] = useState(() => {
    const saved = loadMapState(course.id, map);
    return { ...saved, mode: saved.mode ?? "karta" };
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
  // Textvyns ställe att rulla till: { concept | station | threads | recipe, key }.
  const [textFocus, setTextFocus] = useState(null);
  const canvasRef = useRef(null);
  const bodyRef = useRef(null);

  const { mode } = state;
  const thread = useMemo(() => map.THREADS.find((item) => item.id === state.thread) ?? null, [map, state.thread]);
  const concept = useMemo(() => map.CONCEPTS.find((item) => item.id === state.concept) ?? null, [map, state.concept]);
  const height = useFillHeight(bodyRef, mode === "karta" && !full);

  // Begreppspanelen ligger över kartans högra del på en bred skärm.
  const conceptInset = () => (typeof window !== "undefined" && window.innerWidth >= 640 ? { right: 352 } : {});

  const showStation = useCallback(
    (id, withConcept = false) => {
      if (mode !== "karta") {
        setTextFocus({ station: id, key: Date.now() });
        return;
      }
      // På en smal skärm ligger panelen över kartan: fäll ihop den först.
      if (!wide()) update({ panel: null });
      canvasRef.current?.focusStation(id, withConcept ? conceptInset() : {});
    },
    [mode, update],
  );
  const openConcept = useCallback(
    (id) => {
      update({ concept: id });
      // Stationen ska inte hamna under begreppspanelen.
      const station = map.CONCEPTS.find((item) => item.id === id)?.station;
      if (station) canvasRef.current?.revealStation(station, conceptInset());
    },
    [update, map],
  );
  const setThread = useCallback((id) => update({ thread: id }), [update]);
  const setPanel = useCallback((panel) => update({ panel }), [update]);
  const setNist = useCallback((nist) => update({ nist }), [update]);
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

  // Ingångar utifrån (sökningen i Läs, Essä, Hem).
  useEffect(() => {
    if (!params) return;
    if (params.recipe) {
      if (mode === "text") setTextFocus({ recipe: true, key: Date.now() });
      else update({ panel: "recept" });
    }
    const target = map.CONCEPTS.find((item) => item.id === params.concept);
    if (target) {
      update({ concept: target.id });
      if (mode === "karta") canvasRef.current?.focusStation(target.station, conceptInset());
      else setTextFocus({ concept: target.id, key: Date.now() });
    } else if (params.station && layout.rects[params.station]) {
      if (mode === "karta") canvasRef.current?.focusStation(params.station);
      else setTextFocus({ station: params.station, key: Date.now() });
    }
    // Bara när en ny ingång kommer, inte när läget byts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  // Esc stänger det översta: begreppet, panelen, helskärmen.
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      if (state.concept && mode === "karta") update({ concept: null });
      else if (state.panel && mode === "karta") update({ panel: null });
      else if (full) setFull(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [state.concept, state.panel, mode, full, update]);

  // I helskärm rullar inte sidan bakom.
  useEffect(() => {
    if (!full) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [full]);

  const control = "btn-secondary px-3 py-1.5 text-sm";
  const jump = (target) => setTextFocus({ ...target, key: Date.now() });
  return (
    // !mt-0: en sida kan lägga luft mellan sina delar, och den luften skulle
    // annars flytta ned helskärmsytan så att sidhuvudet syntes ovanför.
    <div className={full ? "fixed inset-0 z-50 !mt-0 flex flex-col gap-3 bg-paper p-3 sm:p-4" : "flex flex-col gap-3"}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <h1 className="font-display text-2xl leading-none">Karta</h1>
        {/* Kärnmeningen: alltid synlig, också när man zoomat in. På en bred skärm står allt på en rad. */}
        <p className="order-last basis-full font-display text-[14.5px] leading-snug text-pine sm:text-[16px] xl:order-none xl:flex-1 xl:basis-0">{map.CORE}</p>
        <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
          <div className="w-40 sm:w-44">
            <SegmentedControl compact label="Visa kartan som" segments={MODES} value={mode} onChange={(next) => update({ mode: next })} />
          </div>
          {mode === "karta" && (
            <>
              {/* På mobilen zoomar man med nyp; knapparna får plats från sm. */}
              <button type="button" className={`${control} max-sm:hidden`} onClick={() => canvasRef.current?.zoomBy(1 / 1.4)} aria-label="Zooma ut">
                −
              </button>
              <button type="button" className={`${control} max-sm:hidden`} onClick={() => canvasRef.current?.zoomBy(1.4)} aria-label="Zooma in">
                +
              </button>
              <button type="button" className={control} onClick={() => canvasRef.current?.fit()} disabled={fitted}>
                Visa allt
              </button>
              <button type="button" className={control} onClick={() => setFull(!full)} aria-pressed={full}>
                {full ? "Lämna helskärm" : "Helskärm"}
              </button>
            </>
          )}
        </div>
      </div>

      {mode === "karta" ? (
        <div
          ref={bodyRef}
          style={full || !height ? undefined : { height }}
          className={`flex min-h-[22rem] flex-col gap-2 lg:flex-row lg:gap-3 ${full ? "min-h-0 flex-1" : ""}`}
        >
          {/* På en smal skärm ligger panelens list under kartan. */}
          <div className="order-last flex shrink-0 lg:order-none lg:min-h-0">
            <MapSidePanel
              map={map}
              panel={state.panel}
              onPanel={setPanel}
              thread={thread}
              onThread={setThread}
              nist={state.nist}
              onNist={setNist}
              onStation={showStation}
              onRead={read}
            />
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
            className="min-h-0 min-w-0 flex-1"
          >
            {concept && (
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
            {/* Tipset för pekskärm: bara på pekskärm, och det går att stänga. */}
            {state.touchTip && !concept && (
              <p className="absolute bottom-2 left-2 z-10 hidden max-w-[calc(100%-1rem)] items-center gap-2 rounded-full border border-line bg-surface py-1 pl-3 pr-1 text-[13px] text-ink/75 shadow-sm [@media(pointer:coarse)]:flex">
                Nyp för att zooma, dra för att flytta.
                <button type="button" className="rounded-full px-2 py-0.5 text-ink/60 hover:text-pine" onClick={() => update({ touchTip: false })} aria-label="Stäng tipset">
                  ✕
                </button>
              </p>
            )}
          </MapCanvas>
        </div>
      ) : (
        <>
          <nav aria-label="Hoppa till" className="flex flex-wrap gap-2">
            <button type="button" className="chip chip-sm" onClick={() => jump({ station: map.STATIONS[0].id })}>
              Stationerna
            </button>
            <button type="button" className="chip chip-sm" onClick={() => jump({ threads: true })}>
              Röda trådar
            </button>
            <button type="button" className="chip chip-sm" onClick={() => jump({ recipe: true })}>
              Essäreceptet
            </button>
          </nav>
          <MapText map={map} focus={textFocus} onRead={read} onStation={(id) => jump({ station: id })} />
        </>
      )}
    </div>
  );
}

export { textId };
