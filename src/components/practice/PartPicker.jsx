// Öva efter tentans delar (Säkerhet): tre rutor överst, en per flervalsdel i
// tentans ordning, med vad delen är värd på tentan och hur långt man kommit.
// Under dem poängregeln en gång, och en diskret länk som blandar alla tre.
// Delarna och statistiken kommer från Practice (lib/practiceParts.js).
//
// stats[del] = { done, total, lastCorrect }; för Gamla tentor också
// stats.ordagranna (förra årets frågor, egen lagring).
export default function PartPicker({ parts, active, oldMode, stats, onSelect }) {
  const mixed = active === "blandat";
  return (
    <section aria-label="Tentans delar">
      <div className="grid grid-cols-3 gap-2 sm:gap-3" role="group" aria-label="Välj del">
        {parts.map((part) => {
          const on = part.id === active;
          const entry = part.id === "variant" && oldMode === "ordagranna" ? stats.ordagranna : stats[part.id];
          return (
            <button
              key={part.id}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(part.id)}
              className={`card-action flex h-full flex-col items-start gap-1 p-3 text-left sm:p-4 ${
                on ? "border-pine bg-pine/[0.07] ring-1 ring-pine" : ""
              }`}
            >
              {/* Avstavas i mobilbredd, där "Föreläsningarna" annars sticker ut. */}
              <span
                className={`max-w-full font-display text-sm leading-tight [hyphens:auto] [overflow-wrap:anywhere] sm:text-lg ${
                  on ? "text-pine" : ""
                }`}
              >
                {part.name}
              </span>
              <span className="tabular text-xs font-medium text-brass-text sm:text-sm">
                {part.count} frågor × {part.points} p
              </span>
              {entry && (
                <span className="tabular text-xs text-ink/70 sm:text-sm">
                  {part.id === "variant" && (
                    <span className="block text-ink/60">{oldMode === "ordagranna" ? "Ordagranna" : "Varianter"}</span>
                  )}
                  {entry.done}/{entry.total} klara
                  <span className="block text-ink/60 sm:inline">
                    <span className="hidden sm:inline"> · </span>
                    {entry.lastCorrect} rätt senast
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 max-w-reading text-sm leading-relaxed text-ink/70">
        Fel svar ger −1. Svara alltid på 5-poängarna (bok). På 3-poängarna lönar det sig om du kan stryka minst ett
        alternativ.
      </p>
      <p className="mt-1 text-sm">
        <button
          type="button"
          aria-pressed={mixed}
          onClick={() => onSelect(mixed ? "variant" : "blandat")}
          className={`btn-quiet px-0 text-sm ${mixed ? "font-medium text-pine" : "text-ink/60"}`}
        >
          {mixed ? "Blandar alla tre delarna · tillbaka till delarna" : "Blanda alla tre delarna"}
        </button>
      </p>
    </section>
  );
}
