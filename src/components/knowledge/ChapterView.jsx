import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MARKER_RE, headingId, headingText, slugify } from "../../lib/compendiumAnchor.js";
import LanguageToggle from "../LanguageToggle.jsx";
import { topicLookup } from "../../lib/topicLookup.js";
import { useReadAloud, ttsSupported, TTS_RATES } from "../../lib/useReadAloud.js";
import InfoTip from "../InfoTip.jsx";
import { ExamAreaTag, FocusTag } from "./ChapterList.jsx";
import LeadIn from "./LeadIn.jsx";
import { Diagram, DIAGRAM_RE } from "./diagrams/index.jsx";
import ZachmanFramework from "../zachman/ZachmanFramework.jsx";

// Visningar som ett modulkort kan be om (`chapter.widget`).
const WIDGETS = { "zachman-grid": ZachmanFramework };

function RateSelect({ tts, compact = false }) {
  return (
    <label className="flex items-center gap-1.5 text-sm text-ink/65">
      {!compact && "Hastighet"}
      <select
        value={tts.rate}
        onChange={(event) => tts.setRate(Number(event.target.value))}
        aria-label="Uppläsningshastighet"
        className="rounded-lg border border-line bg-surface px-2 py-1.5 text-sm"
      >
        {TTS_RATES.map((rate) => (
          <option key={rate} value={rate}>
            {String(rate).replace(".", ",")}×
          </option>
        ))}
      </select>
    </label>
  );
}

export { slugify };

function headingsIn(markdown) {
  const found = [];
  for (const line of (markdown || "").split("\n")) {
    const match = /^(#{2,3})\s+(.*)$/.exec(line.trim());
    if (match) {
      found.push({
        level: match[1].length,
        text: headingText(match[2]),
        id: headingId(match[2]),
      });
    }
  }
  return found;
}

// Texten i React-barn, för rubrikernas id: en rubrik med **fetstil** ska få
// samma id som innehållsförteckningen och frågornas anchors räknar med.
function textOf(children) {
  if (children == null || typeof children === "boolean") return "";
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(textOf).join("");
  return textOf(children.props?.children);
}

// Markören {#id} (lib/compendiumAnchor.js) i ett stycke, en punkt eller en
// tabellcell: bort ur texten, och blir elementets id.
function withMarker(children) {
  const list = Array.isArray(children) ? children : [children];
  for (let i = 0; i < list.length; i += 1) {
    if (typeof list[i] !== "string") continue;
    const match = MARKER_RE.exec(list[i]);
    if (!match) continue;
    const next = [...list];
    next[i] = list[i].slice(0, match.index) + list[i].slice(match.index + match[0].length);
    return { id: match[1], children: next };
  }
  return { id: undefined, children };
}

// En rubrik med egen markör ({#id} sist) får markörens id, annars sluggen
// av texten. Det engelska kompendiet behåller på så sätt de svenska id:na.
const markdownComponents = {
  h2: ({ children: raw }) => {
    const { id, children } = withMarker(raw);
    return (
      <h2 id={id ?? slugify(textOf(children))} className="mt-9 scroll-mt-44 font-display text-2xl">
        {children}
      </h2>
    );
  },
  h3: ({ children: raw }) => {
    const { id, children } = withMarker(raw);
    return (
      <h3 id={id ?? slugify(textOf(children))} className="mt-7 scroll-mt-44 font-display text-xl">
        {children}
      </h3>
    );
  },

  strong: ({ children }) => (
    <strong className="font-semibold text-pine">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
  ul: ({ children }) => <ul className="mt-4 space-y-2 pl-5">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6">{children}</ol>,
  li: ({ children: raw }) => {
    const { id, children } = withMarker(raw);
    return (
      <li id={id} className="scroll-mt-44 marker:text-brass">
        {children}
      </li>
    );
  },
  // Blockquote blir definitionsruta.
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-l-[3px] border-pine bg-surface py-1 pl-5 pr-4 text-ink">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-[15px]">{children}</table>
    </div>
  ),
  th: ({ children: raw }) => {
    const { id, children } = withMarker(raw);
    return (
      <th id={id} className="scroll-mt-44 border border-line bg-surface p-2.5 text-left font-medium">
        {children}
      </th>
    );
  },
  td: ({ children: raw }) => {
    const { id, children } = withMarker(raw);
    return (
      <td id={id} className="scroll-mt-44 border border-line p-2.5 align-top">
        {children}
      </td>
    );
  },
  code: ({ children }) => (
    <code className="rounded bg-surface px-1.5 py-0.5 text-[0.95em]">{children}</code>
  ),
  // Kapitel med DDL-exempel behöver riktiga kodblock, inte brödtext. Kod
  // läses aldrig upp (data-tts-skip), inte heller inne i en punktlista.
  pre: ({ children }) => (
    <pre data-tts-skip className="my-5 overflow-x-auto rounded-lg border border-line bg-surface p-3 font-mono text-[13px] leading-relaxed">
      {children}
    </pre>
  ),
  hr: () => <hr className="my-8 border-line" />,
  a: ({ href, children }) => (
    <a href={href} className="text-pine underline underline-offset-4">
      {children}
    </a>
  ),
};

// [[vy:nyckel|Knapptext]] som ensamt stycke blir en knapp till en annan vy
// i delkursen (kapitel 4 → Zachman). Saknar delkursen vyn ritas inget.
const VIEW_LINK_RE = /^\[\[vy:([a-z]+)(?:\|([^\]]+))?\]\]$/;

// Ett stycke som bara innehåller [[diagram:namn]] byts mot figuren —
// det är så kapiteltexterna bäddar in SVG-diagrammen.
function paragraphRenderer(onOpenView, views = []) {
  return function Paragraph({ children: raw }) {
    const { id, children } = withMarker(raw);
    const only = Array.isArray(children) && children.length === 1 ? children[0] : children;
    const text = typeof only === "string" ? only.trim() : null;
    const match = text ? DIAGRAM_RE.exec(text) : null;
    if (match) return <Diagram id={match[1]} />;
    const view = text ? VIEW_LINK_RE.exec(text) : null;
    if (view) {
      if (!onOpenView || !views.includes(view[1])) return null;
      return (
        <p className="mt-6" data-tts-skip>
          <button type="button" className="btn-secondary" onClick={() => onOpenView(view[1])}>
            {view[2] || "Öppna övningen"} →
          </button>
        </p>
      );
    }
    return (
      <p id={id} className={id ? "mt-4 scroll-mt-44" : "mt-4"}>
        {children}
      </p>
    );
  };
}

// Markeringen av stället man hoppat till: ett stycke, en punkt, en
// tabellrad, eller en rubrik med texten under den fram till nästa rubrik på
// samma eller högre nivå. Tonar bort (index.css: .kompendium-traff).
function anchorTargets(element) {
  const cell = element.closest("td, th");
  if (cell) return [cell.closest("tr") ?? cell];
  // Ett stycke som slutar med kolon leder in en lista eller tabell: svaret
  // står i den, så den markeras också.
  if (element.tagName === "P" && element.textContent.trim().endsWith(":")) {
    const next = element.nextElementSibling;
    return next && /^(UL|OL|DIV|BLOCKQUOTE)$/.test(next.tagName) ? [element, next] : [element];
  }
  if (!/^H[23]$/.test(element.tagName)) return [element];
  const level = Number(element.tagName[1]);
  const targets = [element];
  for (let next = element.nextElementSibling; next; next = next.nextElementSibling) {
    const heading = /^H([23])$/.exec(next.tagName);
    if (heading && Number(heading[1]) <= level) break;
    targets.push(next);
  }
  return targets;
}

const HIGHLIGHT_MS = 6500;

function useAnchorJump(anchor, chapterId) {
  const key = anchor ? `${chapterId}#${anchor.id}:${anchor.key ?? ""}` : null;
  useEffect(() => {
    if (!key || !anchor) return undefined;
    let timer;
    let marked = [];
    // Efter App:s scroll till toppen och efter att texten ritats. Bara i
    // kapiteltexten: samma id kan finnas på andra ställen på sidan.
    const frame = window.requestAnimationFrame(() => {
      const root = document.getElementById("kapiteltext");
      const element = root ? [...root.querySelectorAll("[id]")].find((el) => el.id === anchor.id) : null;
      if (!element) return;
      const details = element.closest("details");
      if (details && !details.open) details.open = true;
      marked = anchorTargets(element);
      // Lite luft ovanför, så att meningen före stället också syns.
      const header = document.querySelector("header.sticky")?.getBoundingClientRect().bottom ?? 0;
      const air = Math.min(96, Math.round(window.innerHeight * 0.12));
      const top = marked[0].getBoundingClientRect().top + window.scrollY - header - air;
      window.scrollTo({ top: Math.max(0, top) });
      for (const el of marked) el.classList.add("kompendium-traff");
      timer = window.setTimeout(() => {
        for (const el of marked) el.classList.remove("kompendium-traff");
      }, HIGHLIGHT_MS);
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      for (const el of marked) el.classList.remove("kompendium-traff");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

// Längre text bakom en utfällning, stängd från början. Stängd text läses
// inte upp (data-tts-skip) och syns inte i innehållsförteckningen.
function MoreText({ label, markdown, components }) {
  const [open, setOpen] = useState(false);
  return (
    <details
      className="mt-8 border-t border-line pt-4"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      data-tts-skip={open ? undefined : ""}
    >
      <summary className="cursor-pointer font-display text-xl hover:text-pine">{label}</summary>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </details>
  );
}

// Troligt-rutan: det som inte står i modulerna men troligen prövas, avskilt
// från kortet med sin exakta märkning och knappar till rätt flik.
function LikelyBox({ likely, components, views, onOpenView }) {
  const links = (likely.links || []).filter((link) => views.includes(link.view));
  return (
    <aside className="mt-8 rounded-card border-2 border-brass p-5" aria-label={likely.title}>
      <h2 className="font-display text-xl">{likely.title}</h2>
      <p className="mt-2 text-[16px] leading-relaxed">{likely.text}</p>
      {links.length > 0 && onOpenView && (
        <p className="mt-3 flex flex-wrap gap-2" data-tts-skip>
          {links.map((link) => (
            <button key={link.label} type="button" className="btn-secondary" onClick={() => onOpenView(link.view, link.params)}>
              {link.label} →
            </button>
          ))}
        </p>
      )}
      {likely.more && <MoreText label={likely.moreLabel ?? "Läs mer"} markdown={likely.more} components={components} />}
    </aside>
  );
}

export default function ChapterView({
  chapter,
  number,
  total,
  isFirst = number === 1,
  isLast = number === total,
  course,
  isRead,
  onToggleRead,
  onOpenTopic,
  onPractice,
  canPractice = true,
  onBack,
  onPrev,
  onNext,
  onOpenView = null,
  // "Visa i kompendiet": { id, key } — scrolla dit och markera stället.
  anchor = null,
}) {
  const lookup = topicLookup(course.topics);
  useAnchorJump(anchor, chapter.id);
  // navigate är en ny funktion vid varje rendering. Via en ref behåller
  // styckekomponenten sin identitet, så att styckena inte monteras om (det
  // skulle tappa uppläsningens markering).
  const openViewRef = useRef(onOpenView);
  openViewRef.current = onOpenView;
  const hasOpenView = Boolean(onOpenView);
  const components = useMemo(
    () => ({
      ...markdownComponents,
      p: paragraphRenderer(hasOpenView ? (view) => openViewRef.current?.(view) : null, course.views),
    }),
    [hasOpenView, course.views],
  );
  const [progress, setProgress] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  // Med modulkort visar innehållsförteckningen kortets rubriker; "Läs mer"
  // är stängt från början.
  const Widget = chapter.widget ? WIDGETS[chapter.widget] : null;
  const headings = useMemo(
    () => headingsIn(chapter.card ? `${chapter.card}\n${chapter.cardAfter ?? ""}` : chapter.body),
    [chapter.card, chapter.cardAfter, chapter.body],
  );

  // Kompendiets språk (Säkerhet): kapitlets titel, ingress och text kan vara
  // engelska (chapter.lang, lib/courseLanguage.js). De märks lang="en", och
  // uppläsningen läser dem med engelsk röst; resten av sidan är svensk.
  const textLang = chapter.lang === "en" ? "en" : "sv";
  const enLang = textLang === "en" ? "en" : undefined;
  const readColumnRef = useRef(null);
  const tts = useReadAloud(readColumnRef, { audio: Boolean(course.ttsAudio) && textLang === "sv" });
  const ttsStop = tts.stop;
  // Byter man kapitel eller språk ska inte förra textens röst fortsätta.
  useEffect(() => ttsStop, [chapter.id, textLang, ttsStop]);

  // "Lyssna härifrån" flyter i hörnet först när den vanliga lyssnaknappen
  // har skrollats ur bild (under den klistrade headern), så att det aldrig
  // finns två samtidigt.
  const ttsControlsRef = useRef(null);
  const [ttsControlsInView, setTtsControlsInView] = useState(true);
  useEffect(() => {
    function update() {
      const el = ttsControlsRef.current;
      if (!el) return;
      const top = document.querySelector("header.sticky")?.getBoundingClientRect().bottom ?? 0;
      const rect = el.getBoundingClientRect();
      setTtsControlsInView(rect.bottom > top && rect.top < window.innerHeight);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapter.id, tts.status]);

  // På smala skärmar kan knappen skymma slutet av en rad. Den döljs när man
  // skrollar nedåt och kommer tillbaka när man skrollar uppåt eller stannar.
  const [ttsTucked, setTtsTucked] = useState(false);
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 1023px)");
    let lastY = window.scrollY;
    let timer;
    function onScroll() {
      const y = window.scrollY;
      if (narrow.matches && y > lastY + 4) setTtsTucked(true);
      else if (y < lastY - 4) setTtsTucked(false);
      lastY = y;
      clearTimeout(timer);
      timer = setTimeout(() => setTtsTucked(false), 700);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  // sources är en lista i datat, men kan vara en sträng i äldre delkurser.
  const sources = Array.isArray(chapter.sources)
    ? chapter.sources.join(" · ")
    : chapter.sources;

  // `cardOnly` (Verksamhetsarkitektur sedan 2026-11-21): bara kortets text,
  // utan ämnesrutor, "Kärnan i korthet", "Se upp för" och "Läs mer".
  // På engelska (Säkerhet) har kapitlet egna punkter per ämne (`boxes`).
  const inLanguage = (groups, field) =>
    groups.map((group) => {
      const items = textLang === "en" ? chapter.boxes?.[group.topicId]?.[field] : null;
      return items?.length ? { ...group, items } : group;
    });
  const keyPointGroups = chapter.cardOnly ? [] : inLanguage(lookup.keyPointsFor(chapter.primaryTopics), "keyPoints");
  const pitfallGroups = chapter.cardOnly ? [] : inLanguage(lookup.pitfallsFor(chapter.primaryTopics), "pitfalls");
  const severalPrimary = keyPointGroups.length > 1;

  useEffect(() => {
    function onScroll() {
      const article = document.getElementById("kapiteltext");
      if (!article) return;
      const start = article.offsetTop;
      const height = article.offsetHeight - window.innerHeight;
      if (height <= 0) {
        setProgress(100);
        return;
      }
      const passed = ((window.scrollY - start) / height) * 100;
      setProgress(Math.min(100, Math.max(0, passed)));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapter.id]);

  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const key = event.key.toLowerCase();
      if (key === "j") {
        event.preventDefault();
        window.scrollBy({ top: 160 });
      } else if (key === "k") {
        event.preventDefault();
        window.scrollBy({ top: -160 });
      } else if (key === "n") {
        event.preventDefault();
        onNext();
      } else if (key === "p") {
        event.preventDefault();
        onPrev();
      } else if (event.key === "Escape") {
        event.preventDefault();
        onBack();
      } else if (event.key === " " && tts.status !== "idle") {
        // Mellanslag pausar/återupptar uppläsningen — men bara när den är
        // igång (annars ska mellanslag scrolla som vanligt), och inte när
        // fokus står på en knapp (då är mellanslag knapptryck).
        if (tag === "BUTTON") return;
        event.preventDefault();
        tts.toggle();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onNext, onPrev, onBack, tts.status, tts.toggle]);

  return (
    <div>
      {/* Läsprogress, alltid överst i fönstret */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-30 h-[3px] bg-transparent"
      >
        <div
          className="h-full bg-brass transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <button type="button" className="btn-quiet -ml-2" onClick={onBack}>
        ← Innehållsförteckning
      </button>

      <div className="mt-4 lg:mx-auto lg:flex lg:max-w-5xl lg:gap-10">
        {/* data-tts-root: läskolumnen, som scripts/tts-extract.mjs letar upp. */}
        <div ref={readColumnRef} data-tts-root className="min-w-0 flex-1">
          <header>
            <p className="tabular text-[11px] font-medium uppercase tracking-[0.14em] text-brass">
              {/* `label` (valfri): kapitlets egen etikett, t.ex. "Föreläsning 2". */}
              {chapter.summary ? "Läs först" : chapter.label ?? `Kapitel ${number} av ${total}`}
            </p>
            <h1 lang={enLang} className="mt-1 font-display text-3xl leading-tight sm:text-4xl">
              {chapter.title}
            </h1>
            {chapter.lead && (
              <p lang={enLang} className="mt-3 max-w-reading text-[17px] leading-relaxed text-ink/80">
                {chapter.lead}
              </p>
            )}
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1" data-tts-skip>
              <span className="tabular text-sm text-ink/65">
                {chapter.readingMinutes} min läsning
                {sources ? ` · ${sources}` : ""}
              </span>
              <ExamAreaTag
                area={"examArea" in chapter ? chapter.examArea : undefined}
              />
              <FocusTag focus={chapter.focus} />
            </p>
            {chapter.focus?.length > 0 && (
              <p className="mt-2 max-w-reading text-sm text-pine" data-tts-skip>
                Läraren pekar ut inför tentan: {chapter.focus.join(" · ")}
              </p>
            )}

            {/* Kompendiets språkväxel (bara delkurser med engelsk text) står i
                samma rad som lyssnaknappen. */}
            {course.en && !(ttsSupported() && tts.status === "idle") && (
              <div className="mt-4" data-tts-skip>
                <LanguageToggle />
              </div>
            )}
            {ttsSupported() && tts.status === "idle" && (
              <div ref={ttsControlsRef} className="mt-4 flex flex-wrap items-center gap-2" data-tts-skip>
                <LanguageToggle />
                <button type="button" className="btn-secondary" onClick={tts.play}>
                  ▶ Lyssna på kapitlet
                </button>
                <RateSelect tts={tts} />
                {/* Tipset och varningen gäller webbläsarens röst, alltså
                    delkurser utan förgenererat ljud. Något röstval finns inte. */}
                {!course.ttsAudio && (
                  <InfoTip
                    term="Naturligare röst"
                    text="Rösten kommer gratis från din webbläsare och ditt system. Naturligast idag: Microsoft Edge har neurala svenska röster inbyggda. På macOS och iOS kan du ladda ner en förbättrad svensk röst under Inställningar → Hjälpmedel → Uppläst innehåll → Systemröst/Röster — starta sedan om webbläsaren så väljs den automatiskt. Uppläsningen sker helt lokalt, inget skickas någonstans."
                  />
                )}
                {!course.ttsAudio && textLang === "sv" && tts.noSwedishVoice && (
                  <span className="text-sm text-ink/65">
                    Ingen svensk röst hittades i webbläsaren — uttalet kan bli fel.
                  </span>
                )}
                {textLang === "en" && tts.noEnglishVoice && (
                  <span className="text-sm text-ink/65">
                    Ingen engelsk röst hittades i webbläsaren — uttalet kan bli fel.
                  </span>
                )}
              </div>
            )}

            {chapter.topics?.length > 0 && !chapter.cardOnly && (
              <div className="mt-4 flex flex-wrap items-center gap-2" data-tts-skip>
                <span className="text-sm text-ink/65">Ämnen i kapitlet:</span>
                {chapter.topics.map((topicId) => (
                  <button
                    key={topicId}
                    type="button"
                    className="chip"
                    onClick={() => onOpenTopic(topicId)}
                  >
                    {lookup.nameFor(topicId)}
                  </button>
                ))}
              </div>
            )}
          </header>

          {/* "I detta kapitel" — utfällbar på mobil, kolumn på desktop */}
          {headings.length > 0 && (
            <div className="mt-6 lg:hidden" data-tts-skip>
              <button
                type="button"
                className="btn-secondary w-full"
                aria-expanded={tocOpen}
                onClick={() => setTocOpen(!tocOpen)}
              >
                {tocOpen ? "Dölj innehållet" : "I detta kapitel"}
              </button>
              {tocOpen && (
                <ul className="card mt-2 space-y-1 p-4">
                  {headings.map((heading) => (
                    <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
                      <a
                        href={`#${heading.id}`}
                        onClick={() => setTocOpen(false)}
                        className="block py-1 text-[15px] text-ink/80 hover:text-pine"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <article
            id="kapiteltext"
            lang={enLang}
            className="mt-8 max-w-[68ch] text-[17px] leading-[1.7] sm:text-[18px]"
          >
            {chapter.card ? (
              // Modulkort (Verksamhetsarkitektur): kortet först, en eventuell
              // Troligt-ruta, och den längre texten under "Läs mer", stängd
              // från början. Stängd text läses inte upp.
              <>
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                  {chapter.card}
                </ReactMarkdown>
                {/* Modul 4: Zachmans rutnät som visning, sedan placeringarna. */}
                {Widget && (
                  <div className="my-6 text-base leading-normal" data-tts-skip>
                    <Widget />
                  </div>
                )}
                {chapter.cardAfter && (
                  <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                    {chapter.cardAfter}
                  </ReactMarkdown>
                )}
                {chapter.likely && (
                  <LikelyBox likely={chapter.likely} components={components} views={course.views || []} onOpenView={onOpenView} />
                )}
                {chapter.body && <MoreText key={chapter.id} label="Läs mer" components={components} markdown={chapter.body} />}
              </>
            ) : (
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {chapter.body}
              </ReactMarkdown>
            )}
          </article>

          {keyPointGroups.length > 0 && (
            <section lang={enLang} className="mt-10 rounded-card border border-correct/30 bg-correct-bg p-5">
              <h2 className="font-display text-xl text-correct">{textLang === "en" ? "Key points" : "Kärnan i korthet"}</h2>
              {keyPointGroups.map((group) => (
                <div key={group.topicId} className="mt-4 first:mt-3">
                  {severalPrimary && (
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass">
                      {group.name}
                    </p>
                  )}
                  <ul className="mt-2 space-y-2">
                    {group.items.map((point, i) => (
                      <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-correct"
                        />
                        <span><LeadIn text={point} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          {pitfallGroups.length > 0 && (
            <section lang={enLang} className="mt-5 rounded-card border border-wrong/30 bg-wrong-bg p-5">
              <h2 className="font-display text-xl text-wrong">{textLang === "en" ? "Watch out for" : "Se upp för"}</h2>
              {pitfallGroups.map((group) => (
                <div key={group.topicId} className="mt-4 first:mt-3">
                  {pitfallGroups.length > 1 && (
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass">
                      {group.name}
                    </p>
                  )}
                  <ul className="mt-2 space-y-2">
                    {group.items.map((pitfall, i) => (
                      <li key={i} className="text-[15px] leading-relaxed">
                        {pitfall}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button
              type="button"
              className={isRead ? "btn-secondary" : "btn-primary"}
              onClick={() => onToggleRead(chapter.id, !isRead)}
              aria-pressed={isRead}
            >
              {isRead ? "✓ Läst — markera som oläst" : "Markera som läst"}
            </button>
            {canPractice && (
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onPractice(chapter.topics)}
              >
                Öva på detta kapitel
              </button>
            )}
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-3">
            <button
              type="button"
              className="btn-secondary"
              onClick={onPrev}
              disabled={isFirst}
            >
              ← Föregående kapitel
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={onNext}
              disabled={isLast}
            >
              Nästa kapitel →
            </button>
          </div>

          <p className="mt-4 text-sm text-ink/65" data-tts-skip>
            Tangentbord: J/K scrollar, N/P byter kapitel, Esc tar dig tillbaka till
            innehållsförteckningen. Mellanslag pausar uppläsningen.
          </p>
        </div>

        {/* Lyssna härifrån: startar i första stycket som syns. */}
        {ttsSupported() && tts.status === "idle" && !ttsControlsInView && (
          <button
            type="button"
            onClick={tts.playFromVisible}
            aria-label="Lyssna härifrån"
            className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-pine text-paper shadow-lg transition-all duration-200 hover:bg-pine-dark sm:right-6 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5 ${ttsTucked ? "pointer-events-none translate-y-4 opacity-0" : "opacity-100"}`}
          >
            <span aria-hidden="true">▶</span>
            <span className="hidden text-sm font-medium sm:inline">Lyssna härifrån</span>
          </button>
        )}

        {/* Flytande uppläsningskontroller — följer med när man skrollar. */}
        {tts.status !== "idle" && (
          <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-line bg-surface py-2 pl-3 pr-4 shadow-lg">
            <button
              type="button"
              className="btn-secondary px-3 py-1.5 text-sm"
              onClick={tts.toggle}
            >
              {tts.status === "playing" ? "❚❚ Pausa" : "▶ Fortsätt"}
            </button>
            <button
              type="button"
              className="btn-secondary px-3 py-1.5 text-sm"
              onClick={tts.stop}
            >
              ◼ Stoppa
            </button>
            <RateSelect tts={tts} compact />
            <span className="hidden text-xs text-ink/65 sm:inline">
              mellanslag pausar · klicka på ett stycke för att hoppa dit
            </span>
          </div>
        )}

        {headings.length > 0 && (
          <nav
            aria-label="I detta kapitel"
            className="hidden w-56 shrink-0 lg:block"
          >
            <div className="sticky top-44">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass">
                I detta kapitel
              </p>
              <ul className="mt-2 space-y-1 border-l border-line pl-3">
                {headings.map((heading) => (
                  <li key={heading.id} className={heading.level === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${heading.id}`}
                      className="block py-1 text-sm text-ink/70 hover:text-pine"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
