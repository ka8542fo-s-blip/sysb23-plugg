import EssayRecipe from "./EssayRecipe.jsx";
import ThreadList from "./ThreadList.jsx";

// Panelen vid sidan av kartan (Säkerhet): röda trådar, essäreceptet och
// NIST-lagret. Hopfälld från början, som en smal list med tre knappar, så
// att kartan syns först; `panel` ("tradar" | "recept" | null) sparas.
// På en smal skärm ligger listen under kartan, och den öppna panelen kommer
// upp som ett utdrag underifrån.

const TABS = [
  { id: "tradar", label: "Trådar" },
  { id: "recept", label: "Essärecept" },
];

const ICONS = {
  // En tråd genom tre punkter.
  tradar: (
    <>
      <path d="M3 13c3 0 3-8 6-8s3 8 6 8 3-8 4-8" />
      <circle cx="3" cy="13" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  // Ett ark med rader.
  recept: (
    <>
      <path d="M6 3h7l4 4v10a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M8 10h6M8 13h6M8 7h3" />
    </>
  ),
  // Lager på lager.
  nist: (
    <>
      <path d="M11 3 3 7l8 4 8-4z" />
      <path d="m3 11 8 4 8-4M3 15l8 4 8-4" />
    </>
  ),
  stang: <path d="m13 6-5 5 5 5" />,
};

function Icon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 22 22" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {ICONS[name]}
    </svg>
  );
}

const railButton =
  "relative flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-[13px] font-medium leading-tight transition-colors lg:flex-none lg:flex-col lg:gap-1 lg:px-1 lg:py-2.5 lg:text-[12px]";

export default function MapSidePanel({ map, panel, onPanel, thread, onThread, nist, onNist, onStation, onRead }) {
  if (!panel) {
    return (
      <nav aria-label="Trådar, essärecept och NIST-lagret" className="flex shrink-0 gap-1.5 lg:w-[4.75rem] lg:flex-col">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onPanel(tab.id)}
            aria-expanded="false"
            className={`${railButton} ${
              tab.id === "tradar" && thread ? "border-wrong/60 bg-wrong-bg text-wrong" : "border-line bg-surface hover:border-pine hover:text-pine"
            }`}
          >
            <Icon name={tab.id} />
            {tab.label}
            {tab.id === "tradar" && thread && <span className="sr-only">, vald tråd: {thread.name}</span>}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onNist(!nist)}
          aria-pressed={nist}
          title="NIST-lagret: gästföreläsningens ord över stationerna"
          className={`${railButton} ${
            nist ? "border-brass bg-[rgb(var(--brass-rgb)/0.16)] text-brass-text" : "border-line bg-surface hover:border-brass hover:text-brass-text"
          }`}
        >
          <Icon name="nist" />
          NIST
        </button>
      </nav>
    );
  }

  return (
    <aside
      aria-label="Trådar, essärecept och NIST-lagret"
      className="card fixed inset-x-0 bottom-0 z-40 flex max-h-[78dvh] flex-col overflow-hidden rounded-b-none shadow-xl shadow-shade/15 lg:static lg:z-auto lg:max-h-none lg:w-[23rem] lg:shrink-0 lg:rounded-b-card lg:shadow-none"
    >
      <div className="flex items-center gap-1 border-b border-line p-1.5">
        <div role="tablist" aria-label="Panelens innehåll" className="flex flex-1 gap-1">
          {TABS.map((tab) => {
            const on = tab.id === panel;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => onPanel(tab.id)}
                className={`flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm transition-colors ${
                  on ? "bg-pine font-medium text-paper" : "hover:bg-pine/[0.08] hover:text-pine"
                }`}
              >
                <Icon name={tab.id} size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
        <button type="button" className="btn-quiet px-2 py-1.5 text-sm no-underline" onClick={() => onPanel(null)} aria-label="Fäll ihop panelen">
          <Icon name="stang" size={18} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
        {panel === "tradar" ? (
          <ThreadList map={map} thread={thread} onThread={onThread} onStation={onStation} />
        ) : (
          <EssayRecipe map={map} onRead={onRead} onStation={onStation} />
        )}
      </div>

      <label className="flex cursor-pointer items-center gap-2 border-t border-line px-3 py-2 text-sm">
        <input type="checkbox" role="switch" checked={nist} onChange={(event) => onNist(event.target.checked)} className="h-4 w-4 accent-pine" />
        NIST-lagret på kartan
      </label>
    </aside>
  );
}
