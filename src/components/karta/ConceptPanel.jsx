import { useEffect, useRef } from "react";
import StationTag, { stationStyle } from "./StationTag.jsx";
import { threadsOf } from "../../lib/mapState.js";

// Panelen vid sidan av kartan när man klickat på ett begrepp: förklaringen i
// klartext, stationen och trådarna begreppet hör till, och "Läs i
// kompendiet" (samma mekanism som "Visa i kompendiet", med väg tillbaka).
export default function ConceptPanel({ map, concept, thread, onClose, onStation, onThread, onRead }) {
  const station = map.STATIONS.find((item) => item.id === concept.station);
  const threads = threadsOf(map, concept.id);
  const headingRef = useRef(null);
  // Ett nytt begrepp: början av panelen, och fokus på rubriken för skärmläsare.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [concept.id]);

  return (
    <aside
      style={station ? stationStyle(station.id) : undefined}
      aria-label={`Begrepp: ${concept.term}`}
      className="card absolute inset-x-2 bottom-2 z-10 flex max-h-[62%] flex-col overflow-hidden border-[rgb(var(--st)/0.6)] shadow-lg shadow-shade/10 sm:inset-x-auto sm:bottom-3 sm:right-3 sm:top-3 sm:max-h-none sm:w-[21rem]"
    >
      <div className="h-1 shrink-0 bg-[rgb(var(--st))]" aria-hidden="true" />
      <div className="flex items-start justify-between gap-2 px-4 pt-3">
        {station && <StationTag station={station} onClick={() => onStation(station.id)} title="Zooma till stationen" />}
        <button type="button" className="btn-quiet -mr-2 -mt-1 px-2 py-1 text-sm" onClick={onClose} aria-label="Stäng begreppet">
          Stäng
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-2">
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-xl leading-tight outline-none">
          {concept.term}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/90">{concept.text}</p>
        {concept.lecture4 && (
          <p className="mt-3 rounded-lg border border-line px-3 py-2 text-sm leading-relaxed text-ink/70">
            Ur föreläsning 4. Det är osäkert om den ingår i flervalsdelen, men det här går bra att använda i en essä.
          </p>
        )}

        {threads.length > 0 && (
          <div className="mt-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass-text">Röda trådar</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {threads.map((item) => {
                const on = thread?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => onThread(on ? null : item.id)}
                    className={`rounded-full border px-2.5 py-0.5 text-[13px] transition-colors ${
                      on ? "border-wrong bg-wrong text-paper" : "border-wrong/50 text-wrong hover:bg-wrong-bg"
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {concept.chapter && (
          <button type="button" className="btn-secondary mt-4 w-full" onClick={() => onRead(concept)}>
            Läs i kompendiet
          </button>
        )}
      </div>
    </aside>
  );
}
