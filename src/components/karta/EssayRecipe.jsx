import StationTag from "./StationTag.jsx";

// Essäreceptet (Säkerhet): hur kartan blir en essä. Lärarens sex krav
// (CHECKLIST_HEADINGS i essays.js), en disposition med ordförslag, fem frågor
// till varje scenario, spänningar att använda som motargument, lärarens
// exempelfråga station för station och en engelsk startmening per station.
// Innehållet kommer ur data/sakerhet/karta.js (RECIPE och stationerna).
//
// Visas på tre ställen: som panel över kartan, sist i kartans textvy och
// bredvid svaret i Essä (`compact`: allt utom dispositionen är hopfällt).
// `onStation(id)` går till stationen på kartan, `onRead({ chapter, anchor })`
// till stället i kompendiet.

function Section({ title, compact, open = false, children }) {
  if (!compact) {
    return (
      <section className="mt-7 first:mt-0">
        <h3 className="font-display text-lg">{title}</h3>
        <div className="mt-2">{children}</div>
      </section>
    );
  }
  return (
    <details className="mt-3 border-t border-line pt-3" open={open}>
      <summary className="cursor-pointer font-display text-[17px] hover:text-pine">{title}</summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

export default function EssayRecipe({ map, compact = false, onStation = null, onRead = null }) {
  const recipe = map.RECIPE;
  const stationById = Object.fromEntries(map.STATIONS.map((station) => [station.id, station]));
  const tags = (ids) => (
    <span className="flex flex-wrap gap-1.5">
      {ids
        .map((id) => stationById[id])
        .filter(Boolean)
        .map((station) => (
          <StationTag
            key={station.id}
            station={station}
            onClick={onStation ? () => onStation(station.id) : null}
            title={onStation ? `Visa station ${station.number} på kartan` : undefined}
          />
        ))}
    </span>
  );
  const totalWords = recipe.outline.reduce((sum, part) => sum + (part.words || 0), 0);

  return (
    <div className="text-[15px] leading-relaxed">
      <Section title="Essäns delar" compact={compact} open>
        <p className="text-ink/75">
          Gå igenom stationerna i ordning, så får du essäns delar. Varje del hämtar sitt innehåll från en eller två stationer.
        </p>
        <ol className="mt-3 space-y-2">
          {recipe.outline.map((part, index) => (
            <li key={part.part} className="rounded-lg border border-line bg-surface p-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <p className="font-medium">
                  <span className="tabular mr-2 text-ink/55">{index + 1}</span>
                  {part.part}
                </p>
                {part.words > 0 && <span className="tabular text-sm text-ink/60">ungefär {part.words} ord</span>}
              </div>
              <p className="mt-1 text-ink/85">{part.write}</p>
              <div className="mt-2">{tags(part.stations)}</div>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-ink/65">
          {recipe.wordsNote}
          {totalWords > 0 ? ` Tillsammans ${totalWords} ord.` : ""}
        </p>
        <p className="mt-2 rounded-lg border border-brass/50 px-3 py-2 text-ink/85">{recipe.conceptsNote}</p>
      </Section>

      <Section title="Lärarens sex krav, och var på kartan de finns" compact={compact}>
        <ol className="space-y-2">
          {recipe.requirements.map((item, index) => (
            <li key={item.heading}>
              <p className="font-medium">
                <span className="tabular mr-2 text-ink/55">{index + 1}</span>
                {item.heading}
              </p>
              <p className="text-ink/85">{item.how}</p>
              <div className="mt-1">{tags(item.stations)}</div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Fem frågor till varje scenario" compact={compact}>
        <p className="text-ink/75">Leta efter det som ändras i scenariot. Där finns sårbarheterna.</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          {recipe.questions.map((question) => (
            <li key={question}>{question}</li>
          ))}
        </ol>
      </Section>

      <Section title="Spänningar: färdiga motargument och begränsningar" compact={compact}>
        <ul className="space-y-2">
          {recipe.tensions.map((tension) => (
            <li key={tension.id}>
              <p>
                <span className="font-medium">{tension.title}:</span> {tension.text}
              </p>
              {onRead && tension.chapter && (
                <button type="button" className="btn-quiet -ml-2 px-2 py-1 text-sm" onClick={() => onRead(tension)}>
                  Läs i kompendiet
                </button>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Exempel: lärarens fråga, station för station" compact={compact}>
        <p lang="en" className="rounded-lg border border-line bg-surface p-3 font-medium">
          {recipe.example.question}
        </p>
        {recipe.example.note && <p className="mt-2 text-ink/75">{recipe.example.note}</p>}
        <ol className="mt-3 space-y-2">
          {map.STATIONS.filter((station) => station.example).map((station) => (
            <li key={station.id}>
              <StationTag station={station} onClick={onStation ? () => onStation(station.id) : null} />
              <p className="mt-1 text-ink/85">{station.example}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Engelska meningar att börja ett stycke med" compact={compact}>
        <p className="text-ink/75">Tentan är på engelska. En enkel mening per station, om du vill ha en början.</p>
        <ul className="mt-2 space-y-2">
          {map.STATIONS.filter((station) => station.english).map((station) => (
            <li key={station.id}>
              <StationTag station={station} />
              <p lang="en" className="mt-1 text-ink/85">
                {station.english}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
