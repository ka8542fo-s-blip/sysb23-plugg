// Multival av ämnen eller kapitel (practiceAxis). Tom lista tolkas som "Allt".
// counts[id] är antingen ett tal eller { done, total } — då visas "klara/totalt".
// topic.badge (valfri) är en liten märkning, t.ex. "fokus" för lärarens
// fokuskapitel i Säkerhet.
export default function TopicFilter({ topics, selected, onChange, counts, label = "Ämnen" }) {
  function toggle(id) {
    onChange(
      selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id],
    );
  }

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="font-display text-lg">{label}</h3>
        {selected.length > 0 && (
          <button type="button" className="btn-quiet px-0 text-sm" onClick={() => onChange([])}>
            Välj allt
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onChange([])}
          aria-pressed={selected.length === 0}
          className={`chip ${selected.length === 0 ? "chip-on" : "hover:border-pine"}`}
        >
          Allt
        </button>
        {topics.map((topic) => {
          const on = selected.includes(topic.id);
          const raw = counts?.[topic.id] ?? 0;
          const count = typeof raw === "object" ? raw.total : raw;
          const label = typeof raw === "object" ? `${raw.done}/${raw.total}` : raw;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => toggle(topic.id)}
              aria-pressed={on}
              disabled={count === 0}
              className={`chip ${on ? "chip-on" : "hover:border-pine"} ${
                count === 0 ? "cursor-not-allowed opacity-40" : ""
              }`}
            >
              {topic.name}
              {topic.badge && (
                <span className="ml-1.5 text-[11px] font-medium uppercase tracking-[0.1em] text-brass-text">{topic.badge}</span>
              )}
              <span className="tabular ml-2 text-xs opacity-70">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
