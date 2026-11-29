import { useLanguage } from "../lib/courseLanguage.js";

// Kompendiets språkväxel: en strömbrytare med flagga på varje sida, det
// valda språket i fetstil. Sitter i Läs › Kompendium (översikten och vid
// kapitlet) och syns bara i delkurser med engelsk text (`en` i manifestet).
// Ett klick på brytaren byter språk; flaggan på en sida väljer just det.
export default function LanguageToggle() {
  const { lang, setLang, available } = useLanguage();
  if (!available) return null;
  const english = lang === "en";
  const side = (active) =>
    `flex items-center gap-1.5 text-sm transition-colors duration-150 ${active ? "font-semibold text-pine" : "text-ink/55 hover:text-pine"}`;
  return (
    <div className="flex w-fit shrink-0 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-1.5">
      <button type="button" className={side(!english)} onClick={() => setLang("sv")} aria-pressed={!english}>
        <span aria-hidden="true" className="text-lg leading-none">🇸🇪</span>
        Svenska
      </button>
      <button
        type="button"
        role="switch"
        aria-checked={english}
        aria-label="Kompendiet på engelska"
        title={english ? "Visa kompendiet på svenska" : "Show the compendium in English"}
        onClick={() => setLang(english ? "sv" : "en")}
        className="relative h-6 w-11 shrink-0 rounded-full border border-pine/50 bg-pine/[0.12] transition-colors duration-150 hover:border-pine"
      >
        <span
          aria-hidden="true"
          className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-pine shadow transition-[left] duration-150 ${english ? "left-[calc(100%-1.25rem)]" : "left-1"}`}
        />
      </button>
      <button type="button" className={side(english)} onClick={() => setLang("en")} aria-pressed={english}>
        English
        <span aria-hidden="true" className="text-lg leading-none">🇬🇧</span>
      </button>
    </div>
  );
}
