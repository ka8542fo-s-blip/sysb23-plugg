import { memo } from "react";
import { BASE_DETAIL, DETAIL, NODE_RADIUS, THREAD_STEPS, firstSentence, forwardArrows, loopPath, threadStitches } from "../../lib/mapLayout.js";
import { StationNumber, stationStyle } from "./StationTag.jsx";

// Kartans värld (Säkerhet): allt som ligger på den zoombara ytan, i
// världens egna koordinater (lib/mapLayout.js). MapCanvas flyttar och skalar
// hela världen med en CSS-transform.
//
// Semantisk zoom: varje station har två ytor i samma ruta. Den utzoomade
// (nummer, namn och frågan stationen svarar på) är ritad i världens skala
// och går att läsa när hela kartan syns. Detaljytan (begreppen med sin
// enradsförklaring och raden "I essän") är ritad DETAIL gånger större och
// krympt till rutan, så att den blir läsbar när man zoomat in på stationen.
// `detail` och `baseDetail` (från MapCanvas, efter skalan) väljer yta.
//
// En vald röd tråd (`thread`) tänder sina begrepp och sina fyra steg och
// tonar ned resten; NIST-lagret (`nist`) lägger gästföreläsningens ord som
// etiketter över stationerna. Pilar, loopen och trådens stygn är SVG.

const hiddenProps = (hidden) => (hidden ? { inert: "", "aria-hidden": true } : {});

const box = (rect) => ({ left: rect.x, top: rect.y, width: rect.w, height: rect.h });

// Trådens steg på en station: frågan ("Vad händer?") och texten. Stegen har
// inga egna nummer; stationens nummer står redan på stationen.
function threadStep(thread, stationId) {
  if (!thread) return null;
  const step = THREAD_STEPS.find((item) => item.station === stationId);
  const text = step ? thread.cells?.[stationId] : null;
  return text ? { label: step.label, text } : null;
}

function ConceptButton({ concept, selected, lit, dimmed, onConcept, size = "md" }) {
  const term = size === "sm" ? "text-[14.5px]" : "text-[15.5px]";
  const short = size === "sm" ? "text-[12.5px]" : "text-[13.5px]";
  return (
    <button
      type="button"
      onClick={() => onConcept(concept.id)}
      aria-pressed={selected}
      className={`block w-full rounded-lg border px-3 py-1 text-left transition-[border-color,background-color,opacity] duration-150 ${
        selected
          ? "border-[rgb(var(--st))] bg-[rgb(var(--st)/0.12)]"
          : "border-line bg-surface hover:border-[rgb(var(--st)/0.8)] hover:bg-[rgb(var(--st)/0.05)]"
      } ${lit ? "shadow-[0_0_0_2px_rgb(var(--wrong-rgb)/0.75)]" : ""} ${dimmed ? "opacity-35" : ""}`}
    >
      <span className={`flex items-baseline justify-between gap-2 font-semibold leading-tight ${term}`}>
        <span>{concept.term}</span>
        {concept.lecture4 && <span className="shrink-0 text-[11px] font-normal text-ink/55">föreläsning 4</span>}
      </span>
      <span className={`mt-0.5 block leading-[1.3] text-ink/75 ${short}`}>{concept.short}</span>
    </button>
  );
}

function ThreadBanner({ step, thread }) {
  return (
    <p className="mt-2 rounded-lg border border-wrong/50 bg-wrong-bg px-3 py-2 text-[13.5px] leading-snug">
      <span className="font-semibold text-wrong">
        Tråden {thread.name} · {step.label}
      </span>{" "}
      {step.text}
    </p>
  );
}

// En station på banan (1–6).
function Station({ station, rect, conceptById, detail, thread, selected, onStation, onConcept }) {
  const step = threadStep(thread, station.id);
  const dim = Boolean(thread) && !step;
  const litIds = new Set(thread?.concepts || []);
  const columns = station.columns || null;
  const count = (columns ? columns.flatMap((column) => column.concepts) : []).length + station.concepts.length;
  const list = (ids, size) =>
    ids
      .map((id) => conceptById[id])
      .filter(Boolean)
      .map((concept) => (
        <li key={concept.id}>
          <ConceptButton
            concept={concept}
            size={size}
            selected={selected === concept.id}
            lit={litIds.has(concept.id)}
            dimmed={Boolean(thread) && !litIds.has(concept.id)}
            onConcept={onConcept}
          />
        </li>
      ));

  return (
    <section
      style={{ ...box(rect), ...stationStyle(station.id) }}
      className={`absolute overflow-hidden rounded-[10px] border border-[rgb(var(--st)/0.55)] bg-surface transition-opacity duration-200 ${dim ? "opacity-40" : ""}`}
      aria-label={`Station ${station.number}: ${station.name}`}
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[rgb(var(--st))]" aria-hidden="true" />

      {/* Utzoomad: nummer, namn och frågan. Hela ytan zoomar in på stationen. */}
      <button
        type="button"
        {...hiddenProps(detail)}
        onClick={() => onStation(station.id)}
        className={`absolute inset-0 flex flex-col items-start px-2 pb-1.5 pt-2.5 text-left transition-opacity duration-200 hover:bg-[rgb(var(--st)/0.05)] ${
          detail ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <StationNumber station={station} />
        <span className="mt-1.5 font-display text-[15px] font-semibold leading-[1.15] text-[rgb(var(--st))]">{station.name}</span>
        {step ? (
          <span className="mt-1.5 block w-full rounded-md border border-wrong/50 bg-wrong-bg px-1.5 py-1 text-[11.5px] leading-[1.3] [hyphens:auto] [overflow-wrap:anywhere]">
            <span className="block font-semibold text-wrong">{step.label}</span>
            {/* På de smala stationerna ryms första meningen; hela texten står i trådens panel. */}
            {columns ? step.text : firstSentence(step.text)}
          </span>
        ) : (
          <>
            <span className="mt-1.5 text-[12.5px] leading-[1.3] text-ink/85">{station.question}</span>
            {columns && (
              <span className="mt-2 grid w-full grid-cols-3 gap-1.5">
                {columns.map((column) => (
                  <span
                    key={column.id}
                    className="flex items-center justify-center rounded-md border border-[rgb(var(--st)/0.4)] bg-[rgb(var(--st)/0.07)] px-1 py-1.5 text-center text-[11.5px] font-medium leading-tight"
                  >
                    {column.title}
                  </span>
                ))}
              </span>
            )}
          </>
        )}
        <span className="mt-auto pt-1 text-[11px] leading-tight text-ink/55">{count} begrepp · zooma in</span>
      </button>

      {/* Inzoomad: begreppen med enradsförklaring, och raden "I essän". */}
      <div
        {...hiddenProps(!detail)}
        style={{ width: rect.w * DETAIL, height: rect.h * DETAIL, transform: `scale(${1 / DETAIL})` }}
        className={`absolute left-0 top-0 origin-top-left transition-opacity duration-200 ${detail ? "" : "pointer-events-none opacity-0"}`}
      >
        <div className="flex h-full flex-col px-4 pb-3.5 pt-4">
          <div className="flex items-center gap-3">
            <StationNumber station={station} size="lg" />
            <h3 className="font-display text-[24px] font-semibold leading-tight text-[rgb(var(--st))]">{station.name}</h3>
          </div>
          <p className="mt-1.5 text-[15.5px] leading-snug text-ink/90">{station.question}</p>
          {station.sources && <p className="mt-0.5 text-[12px] leading-snug text-ink/55">{station.sources}</p>}
          {/* "I essän" står överst, så att den syns utan att man drar i kartan. */}
          <p className="mt-2.5 rounded-lg bg-[rgb(var(--st)/0.1)] px-3 py-2 text-[13.5px] leading-snug">
            <span className="font-semibold text-[rgb(var(--st))]">I essän:</span> {station.essay}
          </p>
          {step && <ThreadBanner step={step} thread={thread} />}

          {columns ? (
            <>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {columns.map((column) => (
                  <div key={column.id} className="min-w-0">
                    <p className="text-[14px] font-semibold leading-tight">{column.title}</p>
                    {column.en && <p className="text-[11.5px] leading-tight text-ink/55">{column.en}</p>}
                    <ul className="mt-1.5 space-y-1">{list(column.concepts, "sm")}</ul>
                  </div>
                ))}
              </div>
              {station.concepts.length > 0 && (
                <ul className="mt-2 grid gap-3" style={{ gridTemplateColumns: `repeat(${station.concepts.length}, minmax(0, 1fr))` }}>
                  {list(station.concepts, "sm")}
                </ul>
              )}
            </>
          ) : (
            <ul className="mt-2.5 space-y-1">{list(station.concepts)}</ul>
          )}
        </div>
      </div>
    </section>
  );
}

// Grunden (station 7): bred, under alla de andra.
function BaseStation({ station, rect, conceptById, detail, thread, selected, onStation, onConcept }) {
  const concepts = station.concepts.map((id) => conceptById[id]).filter(Boolean);
  const litIds = new Set(thread?.concepts || []);
  const dim = Boolean(thread) && !concepts.some((concept) => litIds.has(concept.id));
  return (
    <section
      style={{ ...box(rect), ...stationStyle(station.id) }}
      className={`absolute overflow-hidden rounded-[10px] border border-[rgb(var(--st)/0.55)] bg-[rgb(var(--st)/0.06)] transition-opacity duration-200 ${dim ? "opacity-40" : ""}`}
      aria-label={`Station ${station.number}: ${station.name}`}
    >
      <div className="absolute inset-x-0 top-0 h-[3px] bg-[rgb(var(--st))]" aria-hidden="true" />

      <button
        type="button"
        {...hiddenProps(detail)}
        onClick={() => onStation(station.id)}
        className={`absolute inset-0 flex items-center gap-4 px-3 text-left transition-opacity duration-200 hover:bg-[rgb(var(--st)/0.06)] ${
          detail ? "pointer-events-none opacity-0" : ""
        }`}
      >
        <span className="flex w-[250px] shrink-0 flex-col items-start">
          <span className="flex items-center gap-2">
            <StationNumber station={station} />
            <span className="font-display text-[15px] font-semibold leading-tight text-[rgb(var(--st))]">{station.name}</span>
          </span>
          <span className="mt-1.5 text-[12.5px] leading-[1.3] text-ink/85">{station.question}</span>
          <span className="mt-1 text-[11px] leading-tight text-ink/55">Grunden under allt · zooma in</span>
        </span>
        <span className="flex flex-1 flex-wrap content-center gap-1.5">
          {concepts.map((concept) => (
            <span
              key={concept.id}
              className={`rounded-md border border-[rgb(var(--st)/0.4)] bg-surface px-2 py-1 text-[11.5px] font-medium leading-tight ${
                thread && !litIds.has(concept.id) ? "opacity-40" : ""
              } ${litIds.has(concept.id) ? "shadow-[0_0_0_1.5px_rgb(var(--wrong-rgb)/0.75)]" : ""}`}
            >
              {concept.term}
            </span>
          ))}
        </span>
      </button>

      <div
        {...hiddenProps(!detail)}
        style={{ width: rect.w * BASE_DETAIL, height: rect.h * BASE_DETAIL, transform: `scale(${1 / BASE_DETAIL})` }}
        className={`absolute left-0 top-0 origin-top-left transition-opacity duration-200 ${detail ? "" : "pointer-events-none opacity-0"}`}
      >
        <div className="flex h-full flex-col px-4 pb-2.5 pt-3">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <span className="flex items-center gap-2">
              <StationNumber station={station} />
              <h3 className="font-display text-[18px] font-semibold leading-tight text-[rgb(var(--st))]">{station.name}</h3>
            </span>
            <p className="text-[13.5px] leading-snug text-ink/90">{station.question}</p>
            {station.sources && <p className="text-[11.5px] leading-snug text-ink/55">{station.sources}</p>}
          </div>
          <ul className="mt-2 grid min-h-0 flex-1 gap-2" style={{ gridTemplateColumns: `repeat(${concepts.length}, minmax(0, 1fr))` }}>
            {concepts.map((concept) => (
              <li key={concept.id} className="min-w-0">
                <button
                  type="button"
                  onClick={() => onConcept(concept.id)}
                  aria-pressed={selected === concept.id}
                  className={`block h-full w-full rounded-lg border px-2.5 py-1.5 text-left transition-[border-color,background-color,opacity] duration-150 ${
                    selected === concept.id
                      ? "border-[rgb(var(--st))] bg-[rgb(var(--st)/0.14)]"
                      : "border-line bg-surface hover:border-[rgb(var(--st)/0.8)]"
                  } ${litIds.has(concept.id) ? "shadow-[0_0_0_2px_rgb(var(--wrong-rgb)/0.75)]" : ""} ${thread && !litIds.has(concept.id) ? "opacity-35" : ""}`}
                >
                  <span className="block text-[14px] font-semibold leading-tight">
                    {concept.term}
                    {concept.lecture4 && <span className="ml-1.5 text-[11px] font-normal text-ink/55">föreläsning 4</span>}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] leading-snug text-ink/75">{concept.short}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[12.5px] leading-snug">
            <span className="font-semibold text-[rgb(var(--st))]">I essän:</span> {station.essay}
          </p>
        </div>
      </div>
    </section>
  );
}

// NIST-lagret: gästföreläsningens funktioner som etiketter över stationerna.
function NistLayer({ map, layout }) {
  return map.NIST.map((entry) => {
    const rects = entry.stations.map((id) => layout.rects[id]).filter(Boolean);
    if (rects.length === 0) return null;
    const onBase = entry.stations.includes(layout.base);
    const left = Math.min(...rects.map((rect) => rect.x));
    const right = Math.max(...rects.map((rect) => rect.x + rect.w));
    const style = onBase
      ? { left: right - 96, top: rects[0].y - 9, width: 86, height: 18 }
      : { left, top: layout.nist.y, width: right - left, height: layout.nist.h };
    return (
      <div
        key={entry.id}
        style={style}
        className={`absolute flex items-center justify-center border border-brass bg-[rgb(var(--brass-rgb)/0.16)] px-1 text-center text-[11px] font-semibold leading-[1.05] text-brass-text ${
          onBase ? "rounded-md bg-surface" : "rounded-t-md border-b-2"
        }`}
      >
        {entry.name}
      </div>
    );
  });
}

function MapWorld({ map, layout, detail, baseDetail, thread, nist, selected, onStation, onConcept }) {
  const { world, rects } = layout;
  const conceptById = Object.fromEntries(map.CONCEPTS.map((concept) => [concept.id, concept]));
  const stationById = Object.fromEntries(map.STATIONS.map((station) => [station.id, station]));
  const arrows = forwardArrows(layout);
  // Loopen går från sista stationen på banan tillbaka till Risken.
  const loop = loopPath(layout, layout.row[layout.row.length - 1], "risk");
  const stitched = thread ? threadStitches(layout) : null;
  const ink = "rgb(var(--ink-rgb) / 0.45)";
  const red = "rgb(var(--wrong-rgb))";

  return (
    <>
      {/* Kärnmeningen: störst på kartan. */}
      <div style={box(layout.core)} className="absolute flex items-center justify-center rounded-[10px] border border-line bg-surface px-6">
        <p className="text-center font-display text-[21px] leading-[1.25] text-pine">{map.CORE}</p>
      </div>

      {/* Sambandet, över station 2–4. Begreppen i det går att klicka på. */}
      {layout.link && (
        <div
          style={box(layout.link)}
          className={`absolute flex items-center rounded-lg border border-dashed border-line-strong bg-paper px-3 transition-opacity duration-200 ${thread ? "opacity-40" : ""}`}
        >
          <p className="text-[12px] leading-[1.35]">
            {map.LINK.map((part, index) =>
              part.concept && conceptById[part.concept] ? (
                <span key={index}>
                  <button
                    type="button"
                    onClick={() => onConcept(part.concept)}
                    style={stationStyle(conceptById[part.concept].station)}
                    className="font-semibold text-[rgb(var(--st))] underline decoration-dotted underline-offset-2 hover:decoration-solid"
                  >
                    {part.text}
                  </button>
                  {part.en && <span className="text-ink/60"> ({part.en})</span>}
                </span>
              ) : (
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
              ),
            )}
          </p>
        </div>
      )}

      {nist && <NistLayer map={map} layout={layout} />}

      {/* Pilarna längs banan och loopen tillbaka. */}
      <svg className="pointer-events-none absolute left-0 top-0" width={world.width} height={world.height} viewBox={`0 0 ${world.width} ${world.height}`} aria-hidden="true">
        <g fill="none" style={{ stroke: ink }} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {arrows.map((arrow) => (
            <path key={arrow.x1} d={`M ${arrow.x1} ${arrow.y} H ${arrow.x2} M ${arrow.x2 - 4} ${arrow.y - 3.5} L ${arrow.x2} ${arrow.y} L ${arrow.x2 - 4} ${arrow.y + 3.5}`} />
          ))}
        </g>
        {loop && (
          <g style={{ opacity: thread ? 0.2 : 1, transition: "opacity 200ms" }}>
            <path d={loop.d} fill="none" style={{ stroke: ink }} strokeWidth="1.6" strokeDasharray="5 4" strokeLinecap="round" />
            <path d={`M ${loop.arrow.x - 4} ${loop.arrow.y + 6} L ${loop.arrow.x} ${loop.arrow.y} L ${loop.arrow.x + 4} ${loop.arrow.y + 6}`} fill="none" style={{ stroke: ink }} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
      {loop && (
        <p
          style={{ left: loop.label.x - 150, top: loop.label.y - 9, width: 300 }}
          className={`pointer-events-none absolute text-center text-[11.5px] leading-tight text-ink/75 transition-opacity duration-200 ${thread ? "opacity-20" : ""}`}
        >
          Lär av det och börja om (Plan-Do-Check-Act)
        </p>
      )}

      {layout.row.map((id) => (
        <Station
          key={id}
          station={stationById[id]}
          rect={rects[id]}
          conceptById={conceptById}
          detail={detail}
          thread={thread}
          selected={selected}
          onStation={onStation}
          onConcept={onConcept}
        />
      ))}
      {layout.base && (
        <BaseStation
          station={stationById[layout.base]}
          rect={rects[layout.base]}
          conceptById={conceptById}
          detail={baseDetail}
          thread={thread}
          selected={selected}
          onStation={onStation}
          onConcept={onConcept}
        />
      )}

      {/* Den röda tråden: fyra numrerade noder på stationernas underkant och
          stygnen mellan dem, ovanpå stationerna. */}
      {stitched && (
        <svg className="pointer-events-none absolute left-0 top-0" width={world.width} height={world.height} viewBox={`0 0 ${world.width} ${world.height}`} aria-hidden="true">
          {stitched.stitches.map((stitch) => (
            <g key={stitch.d} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: red }}>
              <path d={stitch.d} />
              {/* Riktningen: en pil mitt på stygnet och en där det når nästa station. */}
              <path d={`M ${stitch.mid.x - stitch.mid.direction * 4} ${stitch.mid.y - 4.5} L ${stitch.mid.x + stitch.mid.direction * 2} ${stitch.mid.y} L ${stitch.mid.x - stitch.mid.direction * 4} ${stitch.mid.y + 4.5}`} />
              <path d={`M ${stitch.arrow.x - 4.5} ${stitch.arrow.y + 6.5} L ${stitch.arrow.x} ${stitch.arrow.y + 0.5} L ${stitch.arrow.x + 4.5} ${stitch.arrow.y + 6.5}`} />
            </g>
          ))}
          {/* Noderna har inga nummer: stationens eget nummer gäller. Tråden börjar i ringen. */}
          {stitched.nodes.map((node, index) => (
            <g key={node.station}>
              {index === 0 && <circle cx={node.x} cy={node.y} r={NODE_RADIUS + 3} fill="none" strokeWidth="1.5" style={{ stroke: red }} />}
              <circle cx={node.x} cy={node.y} r={NODE_RADIUS} strokeWidth="1.5" style={{ fill: red, stroke: "rgb(var(--surface-rgb))" }} />
            </g>
          ))}
        </svg>
      )}
    </>
  );
}

export default memo(MapWorld);
