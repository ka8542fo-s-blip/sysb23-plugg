import { useEffect } from "react";
import { THREAD_STEPS } from "../../lib/mapLayout.js";
import EssayRecipe from "./EssayRecipe.jsx";
import StationTag, { StationNumber, stationStyle } from "./StationTag.jsx";

// "Som text": hela kartan som en vanlig, läsbar sida, i samma ordning som på
// ytan: sambandet, de sju stationerna med sina begrepp, de röda trådarna,
// NIST:s ord och essäreceptet (kärnmeningen står i sidans huvud). För den
// som hellre läser än zoomar. `focus` ({ concept } eller { station } eller
// { threads: true } eller { recipe: true }, med `key`) rullar till stället.

export const textId = {
  concept: (id) => `karta-begrepp-${id}`,
  station: (id) => `karta-station-${id}`,
  threads: "karta-tradar",
  recipe: "karta-recept",
};

function Concept({ concept, onRead, marked }) {
  return (
    <li id={textId.concept(concept.id)} className={`scroll-mt-40 rounded-lg px-3 py-2 ${marked ? "bg-[rgb(var(--st)/0.12)] shadow-[inset_3px_0_0_rgb(var(--st))]" : ""}`}>
      <p className="font-medium">
        {concept.term}
        {concept.lecture4 && <span className="ml-2 text-sm font-normal text-ink/60">ur föreläsning 4, osäkert om den ingår i flervalsdelen</span>}
      </p>
      <p className="text-ink/85">{concept.text}</p>
      {concept.chapter && (
        <button type="button" className="btn-quiet -ml-2 px-2 py-0.5 text-sm" onClick={() => onRead(concept)}>
          Läs i kompendiet
        </button>
      )}
    </li>
  );
}

export default function MapText({ map, focus = null, onRead, onStation = null }) {
  const conceptById = Object.fromEntries(map.CONCEPTS.map((concept) => [concept.id, concept]));
  const stationById = Object.fromEntries(map.STATIONS.map((station) => [station.id, station]));
  const marked = focus?.concept ?? null;

  useEffect(() => {
    if (!focus) return;
    const id = focus.concept
      ? textId.concept(focus.concept)
      : focus.station
        ? textId.station(focus.station)
        : focus.threads
          ? textId.threads
          : focus.recipe
            ? textId.recipe
            : null;
    if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [focus]);

  const list = (ids) => (
    <ul className="mt-2 space-y-1">
      {ids
        .map((id) => conceptById[id])
        .filter(Boolean)
        .map((concept) => (
          <Concept key={concept.id} concept={concept} onRead={onRead} marked={marked === concept.id} />
        ))}
    </ul>
  );

  return (
    <div className="max-w-3xl space-y-10 text-[15px] leading-relaxed">
      <section>
        <p className="rounded-lg border border-dashed border-line-strong px-4 py-3">
          {map.LINK.map((part, index) => (
            <span key={index}>
              {part.en ? (
                <>
                  <strong className="font-semibold">{part.text}</strong>
                  <span className="text-ink/60"> ({part.en})</span>
                </>
              ) : (
                part.text
              )}
            </span>
          ))}
        </p>
        <p className="mt-3 text-ink/75">
          Sex stationer ligger i den ordning man tänker, och den sjunde, styrningen, bär upp alla de andra. Efter station 6 börjar man om vid station 4: man lär
          av det som hände och bedömer risken igen (Plan-Do-Check-Act).
        </p>
      </section>

      <section aria-label="Stationerna" className="space-y-8">
        {map.STATIONS.map((station) => (
          <section
            key={station.id}
            id={textId.station(station.id)}
            style={stationStyle(station.id)}
            className="scroll-mt-40 border-l-4 border-[rgb(var(--st))] pl-4"
          >
            <h2 className="flex items-center gap-2.5 font-display text-xl text-[rgb(var(--st))]">
              <StationNumber station={station} size="lg" />
              {station.name}
            </h2>
            <p className="mt-1 font-medium">{station.question}</p>
            {station.sources && <p className="text-sm text-ink/60">{station.sources}</p>}
            {(station.columns || []).map((column) => (
              <div key={column.id} className="mt-4">
                <h3 className="font-medium">
                  {column.title}
                  {column.en && <span className="font-normal text-ink/60"> ({column.en})</span>}
                </h3>
                {list(column.concepts)}
              </div>
            ))}
            {station.concepts.length > 0 && <div className={station.columns ? "mt-4" : ""}>{list(station.concepts)}</div>}
            <p className="mt-3 rounded-lg bg-[rgb(var(--st)/0.1)] px-3 py-2">
              <span className="font-semibold text-[rgb(var(--st))]">I essän:</span> {station.essay}
            </p>
          </section>
        ))}
      </section>

      <section id={textId.threads} className="scroll-mt-40">
        <h2 className="font-display text-xl text-wrong">Röda trådar</h2>
        <p className="mt-1 text-ink/75">
          En tråd följer ett hot genom kartan: vad som händer, vad som står på spel, hur vi skyddar oss och vad vi gör om det ändå händer. Siffran visar
          vilken station steget hör till.
        </p>
        <ul className="mt-3 space-y-3">
          {map.THREADS.map((thread) => (
            <li key={thread.id} className="rounded-lg border border-wrong/35 p-3">
              <h3 className="font-medium text-wrong">{thread.name}</h3>
              <ol className="mt-2 space-y-2">
                {THREAD_STEPS.filter((step) => thread.cells?.[step.station] && stationById[step.station]).map((step) => (
                  <li key={step.station} style={stationStyle(step.station)}>
                    <p className="flex items-center gap-2 font-semibold text-[rgb(var(--st))]">
                      <StationNumber station={stationById[step.station]} />
                      {step.label}
                    </p>
                    <p className="mt-0.5">{thread.cells[step.station]}</p>
                  </li>
                ))}
              </ol>
              {thread.essayFit && (
                <p className="mt-2 border-t border-wrong/25 pt-2">
                  <span className="font-semibold">Passar i en essä om:</span> {thread.essayFit}
                </p>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-xl">Samma karta med NIST:s ord</h2>
        <p className="mt-1 text-ink/75">Gästföreläsningen använde NIST:s funktioner. De ligger över stationerna så här:</p>
        <ul className="mt-2 space-y-2">
          {map.NIST.map((entry) => (
            <li key={entry.id} className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-brass bg-[rgb(var(--brass-rgb)/0.16)] px-2 py-0.5 text-sm font-semibold text-brass-text">{entry.name}</span>
              {entry.stations
                .map((id) => stationById[id])
                .filter(Boolean)
                .map((station) => (
                  <StationTag key={station.id} station={station} />
                ))}
            </li>
          ))}
        </ul>
      </section>

      <section id={textId.recipe} className="scroll-mt-40">
        <h2 className="font-display text-2xl">Essäreceptet</h2>
        <p className="mt-1 text-ink/75">Så blir kartan en essä.</p>
        <div className="mt-4">
          <EssayRecipe map={map} onRead={onRead} onStation={onStation} />
        </div>
      </section>
    </div>
  );
}
