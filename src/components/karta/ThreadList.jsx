import { THREAD_STEPS, firstSentence } from "../../lib/mapLayout.js";
import { StationNumber, stationStyle } from "./StationTag.jsx";

// De röda trådarna (Säkerhet). En tråd är en berättelse i fyra steg som
// följer stationerna 3 → 2 → 5 → 6: vad som händer, vad som står på spel,
// hur vi skyddar oss och vad vi gör om det ändå händer. Stegen har inga egna
// nummer: varje steg inleds med stationens bricka, så att siffran alltid
// betyder "var på kartan du är".
//
// ThreadPicker är listan (namnet och första meningen ur "Vad händer?", så
// att man kan välja utan att öppna). ThreadStory är den valda trådens
// berättelse; ett klick på ett steg går till stationen på kartan.

export function ThreadPicker({ map, thread, onThread }) {
  return (
    <ul className="space-y-1.5">
      {map.THREADS.map((item) => {
        const on = thread?.id === item.id;
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-pressed={on}
              onClick={() => onThread(on ? null : item.id)}
              className={`block w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                on ? "border-wrong bg-wrong-bg" : "border-line bg-surface hover:border-wrong"
              }`}
            >
              <span className={`block text-[15px] font-medium leading-tight ${on ? "text-wrong" : ""}`}>{item.name}</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-ink/70">{firstSentence(item.cells.hot)}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function ThreadStory({ map, thread, onThread, onStation = null }) {
  const stationById = Object.fromEntries(map.STATIONS.map((station) => [station.id, station]));
  const steps = THREAD_STEPS.filter((step) => thread.cells?.[step.station] && stationById[step.station]);
  return (
    <section aria-label={`Tråden ${thread.name}`} className="rounded-lg border border-wrong/40 bg-wrong-bg p-3">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg leading-tight text-wrong">{thread.name}</h3>
        <button type="button" className="shrink-0 text-sm text-wrong underline underline-offset-4" onClick={() => onThread(null)}>
          Släck tråden
        </button>
      </div>
      <p className="mt-0.5 text-[13px] leading-snug text-ink/65">Siffran visar var på kartan du är.</p>

      <ol className="mt-2 space-y-1">
        {steps.map((step) => {
          const station = stationById[step.station];
          const body = (
            <>
              <span className="flex items-center gap-2">
                <StationNumber station={station} />
                <span className="text-[15px] font-semibold leading-tight text-[rgb(var(--st))]">{step.label}</span>
              </span>
              <span className="mt-1 block text-[14.5px] leading-relaxed text-ink/90">{thread.cells[step.station]}</span>
            </>
          );
          return (
            <li key={step.station} style={stationStyle(station.id)}>
              {onStation ? (
                <button
                  type="button"
                  onClick={() => onStation(step.station)}
                  title={`Visa station ${station.number}, ${station.name}, på kartan`}
                  className="block w-full rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-[rgb(var(--st)/0.1)]"
                >
                  {body}
                </button>
              ) : (
                <div className="px-2 py-1.5">{body}</div>
              )}
            </li>
          );
        })}
      </ol>

      {thread.essayFit && (
        <p className="mt-2 border-t border-wrong/25 px-2 pt-2 text-[14px] leading-relaxed">
          <span className="font-semibold">Passar i en essä om:</span> {thread.essayFit}
        </p>
      )}
    </section>
  );
}

// Listan, eller den valda trådens berättelse med listan hopfälld under.
export default function ThreadList({ map, thread, onThread, onStation = null }) {
  return (
    <section aria-label="Röda trådar" className="min-w-0">
      <h2 className="text-[11px] font-medium uppercase tracking-[0.14em] text-wrong">Röda trådar</h2>
      <p className="mt-1 text-[13px] leading-snug text-ink/65">Välj ett hot och följ det genom kartan.</p>
      <div className="mt-2">
        {thread ? (
          <ThreadStory map={map} thread={thread} onThread={onThread} onStation={onStation} />
        ) : (
          <ThreadPicker map={map} thread={thread} onThread={onThread} />
        )}
      </div>
      {thread && (
        <details className="mt-3">
          <summary className="cursor-pointer text-sm text-ink/70 hover:text-wrong">Byt tråd</summary>
          <div className="mt-2">
            <ThreadPicker map={map} thread={thread} onThread={onThread} />
          </div>
        </details>
      )}
    </section>
  );
}
