import { THREAD_STEPS } from "../../lib/mapLayout.js";
import StationTag from "./StationTag.jsx";

// De röda trådarna (Säkerhet): en lista vid sidan av kartan (över den på
// smalare skärmar). En tråd går tvärs över stationerna: hot → vilket mål som
// hotas → skydd → om det ändå händer. Den valda trådens fyra steg står under
// listan; på kartan tänds dess begrepp och stygn och resten tonas ned.
export default function ThreadList({ map, thread, onThread, onStation = null }) {
  const stationById = Object.fromEntries(map.STATIONS.map((station) => [station.id, station]));
  return (
    <section aria-label="Röda trådar" className="min-w-0">
      {/* Under xl en rad som går att rulla i sidled, så att kartan får höjden. */}
      <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto xl:flex-col xl:items-stretch xl:overflow-visible">
        <h2 className="mr-1 shrink-0 text-[11px] font-medium uppercase tracking-[0.14em] text-wrong xl:mb-0.5">Röda trådar</h2>
        {map.THREADS.map((item) => {
          const on = thread?.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              onClick={() => onThread(on ? null : item.id)}
              className={`shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-left text-[13.5px] leading-tight transition-colors xl:whitespace-normal xl:rounded-lg xl:py-1.5 ${
                on ? "border-wrong bg-wrong font-medium text-paper" : "border-line bg-surface hover:border-wrong hover:text-wrong"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {thread ? (
        // Under xl står stegen på kartans stationer; här får kartan höjden.
        <div className="mt-2 hidden rounded-lg border border-wrong/40 bg-wrong-bg p-3 xl:block">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-medium text-wrong">{thread.name}</p>
            <button type="button" className="text-sm text-wrong underline underline-offset-4" onClick={() => onThread(null)}>
              Släck tråden
            </button>
          </div>
          <ol className="mt-1.5 grid gap-y-2">
            {THREAD_STEPS.filter((step) => thread.cells?.[step.station]).map((step, index) => (
              <li key={step.station} className="text-[14px] leading-snug">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
                  <span className="tabular flex h-[18px] w-[18px] items-center justify-center rounded-full bg-wrong text-[11px] leading-none text-paper">
                    {index + 1}
                  </span>
                  {step.label}
                </p>
                <p className="mt-0.5 text-ink/90">{thread.cells[step.station]}</p>
                {stationById[step.station] && (
                  <p className="mt-1">
                    <StationTag station={stationById[step.station]} onClick={onStation ? () => onStation(step.station) : null} />
                  </p>
                )}
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="mt-2 hidden text-sm leading-snug text-ink/65 xl:block">
          Välj en tråd, så tänds vägen genom kartan: hotet, målet som hotas, skyddet och vad man gör om det ändå händer.
        </p>
      )}
    </section>
  );
}
