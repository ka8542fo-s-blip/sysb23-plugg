// Kartans stationer har var sin kulör (--st-<id> i index.css), samma i
// kartan, panelen, textvyn och essäreceptet. `stationStyle` sätter --st på
// ett element, så att klasser som text-[rgb(var(--st))] får stationens färg.
export const stationStyle = (id) => ({ "--st": `var(--st-${id})` });

// Stationens nummer i en fylld rundel.
export function StationNumber({ station, size = "md" }) {
  const box = size === "lg" ? "h-8 w-8 text-[15px]" : size === "sm" ? "h-[18px] w-[18px] text-[11px]" : "h-[22px] w-[22px] text-[12px]";
  return (
    <span
      style={stationStyle(station.id)}
      className={`tabular inline-flex shrink-0 items-center justify-center rounded-full bg-[rgb(var(--st))] font-semibold leading-none text-surface ${box}`}
      aria-hidden="true"
    >
      {station.number}
    </span>
  );
}

// "3 Hoten" som en liten etikett; en knapp om `onClick` finns.
export default function StationTag({ station, onClick = null, title }) {
  const className =
    "inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--st)/0.45)] bg-[rgb(var(--st)/0.08)] py-0.5 pl-1 pr-2.5 text-[13px] font-medium leading-tight text-[rgb(var(--st))]";
  const body = (
    <>
      <StationNumber station={station} size="sm" />
      {station.name}
    </>
  );
  return onClick ? (
    <button type="button" style={stationStyle(station.id)} className={`${className} transition-colors hover:bg-[rgb(var(--st)/0.16)]`} onClick={onClick} title={title}>
      {body}
    </button>
  ) : (
    <span style={stationStyle(station.id)} className={className}>
      {body}
    </span>
  );
}
