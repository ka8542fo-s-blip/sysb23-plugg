import { useState } from "react";
import PriorityTag from "./PriorityTag.jsx";
import { chapterPriority, hasPriorities, isFastTrack } from "../../lib/examPriority.js";
import { formatReadingTime, totalReadingMinutes, withReadingTime } from "../../lib/readingTime.js";
import LanguageToggle from "../LanguageToggle.jsx";

// Lästa kapitel ska synas på avstånd: grönt kort och fylld grön etikett.
// Etiketten använder inte .chip, vars hover-stil annars tar bort det gröna.
const STATUS = {
  read: {
    label: "✓ Läst",
    chip: "inline-flex items-center rounded-full border border-correct bg-correct px-3 py-1 font-medium text-paper",
    card: "border-correct/40 bg-correct-bg hover:border-correct hover:bg-correct-bg",
  },
  reading: { label: "Pågående", chip: "chip border-brass text-brass", card: "" },
  unread: { label: "Oläst", chip: "chip border-line text-ink/65", card: "" },
};

// Etikett för kapitlets tentaområde. null = uttryckligen utanför tentan;
// saknas fältet helt har delkursen ingen områdesindelning och inget visas.
export function ExamAreaTag({ area }) {
  if (area === undefined) return null;
  return area ? (
    <span className="chip shrink-0 border-brass/60 py-0 text-xs text-brass">{area}</span>
  ) : (
    <span className="chip shrink-0 py-0 text-xs text-ink/65">Utanför tentan</span>
  );
}

// Lärarens utpekade fokusämnen inför tentan (valfritt, Säkerhet): `focus` är
// en lista med lärarens egna formuleringar. Kapitel utan fältet visar inget.
export function FocusTag({ focus }) {
  if (!focus?.length) return null;
  return (
    <span className="chip shrink-0 border-pine/60 py-0 text-xs font-medium text-pine" title={focus.join(" · ")}>
      Lärarens fokus
    </span>
  );
}

// Kompendiets landningsläge: innehållsförteckning med progress.
export default function ChapterList({
  chapters,
  summary = null,
  readChapters,
  currentId,
  onOpen,
  intro,
  examNote,
  topics = [],
  // Kompendiets språk (Säkerhet): introt och tentainfon kommer redan på rätt
  // språk; här bara lästiden i introt. Etiketterna är alltid svenska.
  lang = "sv",
}) {
  const [onlyExam, setOnlyExam] = useState(false);
  const [fastTrack, setFastTrack] = useState(false);
  const hasExamAreas = chapters.some((chapter) => "examArea" in chapter);
  const hasBackground = chapters.some((chapter) => !chapter.examArea);
  const shown = onlyExam
    ? chapters.filter((chapter) => chapter.examArea)
    : chapters;
  // Snabbspåret döljer ingenting — bakgrundskapitlen tonas bara ned.
  const showFastTrack = hasPriorities(topics);
  const priorities = new Map(
    chapters.map((chapter) => [chapter.id, chapterPriority(chapter, topics)]),
  );
  const fastChapters = chapters.filter((chapter) =>
    isFastTrack(priorities.get(chapter.id) || []),
  );
  const readCount = chapters.filter((chapter) => readChapters[chapter.id]).length;
  const next = chapters.find((chapter) => !readChapters[chapter.id]) || chapters[0];
  const percent = chapters.length
    ? Math.round((readCount / chapters.length) * 100)
    : 0;

  if (chapters.length === 0) {
    return (
      <div className="card p-5 sm:p-6">
        <h2 className="font-display text-xl">Kompendiet är inte inlagt ännu</h2>
        <p className="mt-2 max-w-reading text-[15px] leading-relaxed text-ink/80">
          Kapiteltexterna och ordlistan ligger i{" "}
          <code className="rounded bg-paper px-1.5 py-0.5 text-[14px]">
            claude-code-prompt-sysb23-lasdel.md
          </code>
          , som inte finns i projektet. Läget är byggt och kopplat — så fort
          kapitlen klistras in i{" "}
          <code className="rounded bg-paper px-1.5 py-0.5 text-[14px]">
            src/data/strategi/reading.js
          </code>{" "}
          fylls innehållsförteckningen, kapitelvyn, ordlistan och sökningen.
        </p>
        <p className="mt-3 text-[15px] text-ink/70">
          Under tiden fungerar Begrepp-segmentet som vanligt.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Kompendiets språkväxel, bara i delkurser med engelsk text. */}
      <LanguageToggle />
      {intro && (
        <p lang={lang === "en" ? "en" : undefined} className="max-w-reading text-[17px] leading-relaxed text-ink/80">
          {withReadingTime(intro, chapters, lang)}
        </p>
      )}

      {examNote && (
        <div className="card max-w-reading border-brass/40 p-4">
          <p lang={lang === "en" ? "en" : undefined} className="text-[15px] leading-relaxed">{examNote.text}</p>
          {(examNote.source || examNote.sqlHint) && (
            <p className="mt-1 text-sm text-ink/65">
              {[examNote.source ? `Källa: ${examNote.source}` : null, examNote.sqlHint]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>
      )}

      <div className="card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="tabular font-display text-lg">
            {readCount} av {chapters.length} kapitel lästa
          </span>
          <span className="tabular text-sm text-ink/65">{percent} %</span>
        </div>
        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line"
          role="img"
          aria-label={`Läsprogress: ${percent} procent.`}
        >
          <div
            className="h-full rounded-full bg-brass transition-[width] duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        {next && (
          <button
            type="button"
            className="btn-primary mt-4"
            onClick={() => onOpen(next.id)}
          >
            {readCount === 0 ? "Börja läsa" : "Fortsätt läsa"}
          </button>
        )}
      </div>

      {showFastTrack && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <button
            type="button"
            onClick={() => setFastTrack(!fastTrack)}
            aria-pressed={fastTrack}
            className={`chip ${fastTrack ? "chip-on" : ""}`}
          >
            Snabbspår
          </button>
          <span className="text-sm text-ink/65">
            {fastTrack
              ? `${fastChapters.length} kapitel som prövats på tenta · ungefär ${formatReadingTime(totalReadingMinutes(fastChapters))}`
              : "Framhäv kapitlen som prövats på tidigare tentor"}
          </span>
        </div>
      )}

      {hasExamAreas && hasBackground && (
        <button
          type="button"
          onClick={() => setOnlyExam(!onlyExam)}
          aria-pressed={onlyExam}
          className={`chip ${onlyExam ? "chip-on" : ""}`}
        >
          Visa bara tentarelevanta kapitel
        </button>
      )}

      {/* Sammanfattningen är inget kapitel: ett brett kort ovanför listan,
          utan nummer, som inte räknas i läsprogressen. */}
      {summary && (
        <button
          type="button"
          onClick={() => onOpen(summary.id)}
          className={`card-action flex flex-wrap items-center gap-x-5 gap-y-2 p-4 sm:p-5 ${
            readChapters[summary.id] ? STATUS.read.card : "border-pine/40"
          }`}
        >
          <span className="min-w-0 flex-1 basis-64">
            <span className="block font-display text-xl text-pine">Sammanfattning</span>
            {summary.lead && (
              <span className="mt-0.5 block text-sm text-ink/70">{summary.lead}</span>
            )}
          </span>
          <span className="flex shrink-0 flex-wrap items-center gap-2">
            <span className="tabular text-sm text-ink/65">ca {summary.readingMinutes} min</span>
            <span className="chip shrink-0 border-pine/50 py-0 text-xs text-pine">Läs först</span>
            {readChapters[summary.id] && (
              <span className={`h-fit text-xs ${STATUS.read.chip}`}>{STATUS.read.label}</span>
            )}
          </span>
        </button>
      )}

      <ol className="grid gap-2 lg:grid-cols-2">
        {shown.map((chapter, index) => {
          const status = readChapters[chapter.id]
            ? "read"
            : chapter.id === currentId
              ? "reading"
              : "unread";
          const levels = priorities.get(chapter.id) || [];
          const dimmed = fastTrack && !isFastTrack(levels);
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => onOpen(chapter.id)}
                className={`card-action flex h-full gap-4 p-4 ${STATUS[status].card} ${dimmed ? "opacity-60" : ""}`}
              >
                <span className="tabular mt-0.5 font-display text-xl text-brass">
                  {chapter.number ?? index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  {chapter.label && (
                    <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-brass-text">
                      {chapter.label}
                    </span>
                  )}
                  <span className="block font-medium text-pine">{chapter.title}</span>
                  {chapter.lead && (
                    <span className="mt-0.5 block text-sm text-ink/70">{chapter.lead}</span>
                  )}
                  <span className="mt-1 flex flex-wrap items-center gap-2">
                    <span className="tabular text-sm text-ink/65">
                      ca {chapter.readingMinutes} min
                    </span>
                    <ExamAreaTag area={"examArea" in chapter ? chapter.examArea : undefined} />
                    <FocusTag focus={chapter.focus} />
                    <PriorityTag levels={levels} />
                    {dimmed && <span className="text-sm text-ink/65">Läs om tid finns</span>}
                  </span>
                </span>
                <span
                  className={`h-fit shrink-0 text-xs ${STATUS[status].chip}`}
                >
                  {STATUS[status].label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
