import { useLanguage } from "../lib/courseLanguage.js";

// Språkväxeln: en strömbrytare med flagga på varje sida, det valda språket i
// fetstil. Syns bara i delkurser med engelsk text (`en` i manifestet). Ett
// klick var som helst på växeln byter språk; flaggan på en sida väljer just
// det språket. På mobil visas bara flaggorna.
export default function LanguageToggle({ compact = false }) {
  const { lang, setLang, available } = useLanguage();
  if (!available) return null;
  const english = lang === "en";
  const side = (active) =>
    `flex items-center gap-1.5 transition-colors duration-150 ${active ? "font-semibold text-pine" : "text-ink/55 hover:text-pine"}`;
  return (
    <div
      className={`flex shrink-0 items-center gap-2 rounded-lg border border-line bg-surface ${compact ? "px-2.5 py-1.5" : "px-3 py-2"}`}
    >
      <button type="button" className={side(!english)} onClick={() => setLang("sv")} aria-label="Svenska" aria-pressed={!english}>
        <span aria-hidden="true" className="text-lg leading-none">🇸🇪</span>
        <span className={compact ? "text-sm" : "hidden text-[15px] sm:inline"}>Svenska</span>
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={english}
        aria-label="English"
        title={english ? "Visa på svenska" : "Show in English"}
        onClick={() => setLang(english ? "sv" : "en")}
        className="relative h-6 w-11 shrink-0 rounded-full border border-pine/50 bg-pine/[0.12] transition-colors duration-150 hover:border-pine"
      >
        <span
          aria-hidden="true"
          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-pine shadow transition-[left] duration-150 ${english ? "left-[calc(100%-1.25rem)]" : "left-1"}`}
        />
      </button>
      <button type="button" className={side(english)} onClick={() => setLang("en")} aria-label="English" aria-pressed={english}>
        <span className={compact ? "text-sm" : "hidden text-[15px] sm:inline"}>English</span>
        <span aria-hidden="true" className="text-lg leading-none">🇬🇧</span>
      </button>
    </div>
  );
}
