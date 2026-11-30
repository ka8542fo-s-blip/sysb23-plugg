import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QuestionCard from "../components/QuestionCard.jsx";
import { viewFor } from "../lib/shuffle.js";
import { pointsLabel } from "../lib/pastExams.js";
import { examResult, scorePart, writtenParts } from "../lib/choiceExam.js";
import { essayScore, yearExamResult } from "../lib/yearExam.js";
import { KEYS, choiceExamKey, clearChoiceExam, load, save } from "../lib/storage.js";
import { compendiumTarget, openInCompendium } from "../lib/compendiumAnchor.js";

// Fliken Tenta för flervalstentor (course.choiceExams; Säkerhet): skriv en
// hel gammal tenta som på riktigt. Tentans frågor i tentans ordning, med
// tentans alternativordning, poäng och avdrag. Man kan byta och rensa svar
// fritt; inget facit och ingen poäng syns förrän tentan är inlämnad. Efter
// inlämning: summa av 100, betyg, och per fråga rätt svar, poäng och
// förklaring. Svaren sparas för sig (sysb23:tenta:<id>) och rör aldrig Öva.
// Uppställningen följer Öva: sidopanel till vänster, en fråga i taget.
//
// Provtentor i årets format (Säkerhet sedan 30 nov 2026): fem fasta tentor
// (`fixed`, data/sakerhet/provtentor/) med nyskrivna frågor ur
// course.choiceExamQuestions, ordnade efter hur troliga de är. De rättas som
// årets format (`generated` + course.yearExam, lib/yearExam.js): essädelarna
// (text och checklista sparas) får poäng efter den egna bedömningen i
// checklistan, och betyget räknas på totalen med yearExam.gradeNote om att
// gränserna inte är bekräftade. Efter inlämning: poäng per del och frågans
// `why`. En tidtagning räknar tiden med tentan öppen (sparas i
// `elapsed`), mot tentans 5 timmar. Förra årets tre tentor och de slumpade
// provtentorna (sysb23:provtentor:<delkurs>) visas inte längre; deras
// sparade svar ligger kvar.

const emptyState = () => ({ choices: {}, texts: {}, checks: {}, current: "1", submittedAt: null });
function loadExamState(id) {
  const saved = load(choiceExamKey(id), null);
  if (!saved || typeof saved !== "object") return emptyState();
  return {
    ...emptyState(),
    ...saved,
    choices: { ...(saved.choices || {}) },
    texts: { ...(saved.texts || {}) },
    checks: { ...(saved.checks || {}) },
  };
}

// Tentans tid: 5 timmar (08–13).
const EXAM_MS = 5 * 60 * 60 * 1000;
const clock = (ms) => {
  const minutes = Math.floor(ms / 60000);
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

// Essädelarna i en tenta, med essän ur course.essays.
const essayParts = (course, exam) =>
  exam.sections
    .flatMap((section) => section.parts)
    .filter((part) => part.essay)
    .map((part) => ({ ...part, essayItem: (course.essays || []).find((e) => e.id === part.essay) }))
    .filter((part) => part.essayItem);

export default function ChoiceExam({ course, navigate = null }) {
  const exams = course.choiceExams;
  // Öppen tenta per delkurs, så att en omladdning landar i tentan.
  const [openId, setOpenId] = useState(() => {
    const saved = load(KEYS.choiceExamOpen, {})[course.id];
    return exams.some((exam) => exam.id === saved) ? saved : null;
  });
  useEffect(() => {
    const all = load(KEYS.choiceExamOpen, {});
    if (openId) all[course.id] = openId;
    else delete all[course.id];
    save(KEYS.choiceExamOpen, all);
  }, [course.id, openId]);

  const exam = exams.find((item) => item.id === openId);
  return exam ? (
    <ExamRoom key={exam.id} course={course} exam={exam} navigate={navigate} onBack={() => setOpenId(null)} />
  ) : (
    <ExamList course={course} exams={exams} rule={course.answerRule} table={course.answerTable} onOpen={setOpenId} />
  );
}

// Resultatet för en tenta: provtentor räknar med essäernas egen bedömning
// (lib/yearExam.js), förra årets tentor bara flervalsdelen.
function resultFor(course, exam, parts, essays, state) {
  return exam.generated && course.yearExam
    ? yearExamResult(course.yearExam, parts, essays, state)
    : examResult(parts, state.choices);
}

// Poängraden på kortet och i rummet: poäng och betyg (eller procent om
// manifestet inte vill visa betyg för provtentorna).
function ScoreLine({ course, exam, result, large = false }) {
  const showGrade = !exam.generated || course.yearExam?.showGrade;
  const big = large ? "font-display text-3xl" : "font-display text-2xl";
  const percent = result.max ? Math.round((100 * result.points) / result.max) : 0;
  return (
    <>
      <span className={big}>{result.points}</span> av {result.max}
      {showGrade ? (
        <>
          {" · "}Betyg <span className={large ? "font-display text-2xl" : big}>{result.grade}</span>
        </>
      ) : (
        <span className="text-ink/70"> · {percent} %</span>
      )}
    </>
  );
}

// ---------- Översikten ----------

function ExamCard({ course, exam, onOpen }) {
  const state = loadExamState(exam.id);
  const parts = writtenParts(course, exam);
  const essays = essayParts(course, exam);
  const result = resultFor(course, exam, parts, essays, state);
  const submitted = Boolean(state.submittedAt);
  const started = result.answered > 0 || essays.some((p) => state.texts[p.no]?.trim());
  return (
    <li className="card flex flex-col p-5">
      {!exam.fixed && <p className="text-sm text-ink/65">{exam.dateLabel}</p>}
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2 className="font-display text-xl">{exam.title}</h2>
        {exam.likely && (
          <span className="rounded-full border border-pine/50 px-2.5 py-0.5 text-xs font-medium text-pine">{exam.likely}</span>
        )}
      </div>
      {exam.covers && <p className="mt-1 text-[15px] leading-relaxed text-ink/80">{exam.covers}</p>}
      <p className="mt-1 text-sm text-ink/65">
        {parts.length} flervalsfrågor{essays.length > 0 ? ` · ${essays.length} essäer` : ""} · {result.max} p
      </p>
      <p className="tabular mt-3 text-[15px]">
        {submitted ? (
          <>
            <span className="text-ink/70">Inlämnad · </span>
            <ScoreLine course={course} exam={exam} result={result} />
          </>
        ) : started ? (
          <span>Påbörjad · {result.answered} av {parts.length} besvarade</span>
        ) : (
          <span className="text-ink/65">Inte påbörjad</span>
        )}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-primary" onClick={() => onOpen(exam.id)}>
          {submitted ? "Se resultatet" : started ? "Fortsätt" : "Skriv tentan"}
        </button>
      </div>
    </li>
  );
}

function ExamList({ course, exams, rule, table, onOpen }) {
  const year = course.yearExam;
  const fixed = exams.some((exam) => exam.fixed);
  // Svarsregeln för de poäng och avdrag som finns i tentorna.
  const pairs = new Set(
    exams.flatMap((exam) => exam.sections.flatMap((section) => section.parts)).filter((part) => part.question).map((part) => `${part.points}/${part.penalty || 0}`),
  );
  const rows = (table || []).filter((row) => row.pairs.some(([points, penalty]) => pairs.has(`${points}/${penalty || 0}`)));
  return (
    <div className="space-y-6">
      <section>
        <h1 className="font-display text-3xl">Tenta</h1>
        <p className="mt-2 max-w-reading text-[15px] leading-relaxed text-ink/80">
          {fixed
            ? "Skriv en hel provtenta som på riktigt. Byt svar så mycket du vill — facit, poäng och förklaringar visas först när du lämnat in. Allt du skriver sparas medan du skriver. Svaren här räknas för sig och påverkar inte Öva."
            : "Skriv en hel gammal tenta som på riktigt: tentans frågor i tentans ordning, med tentans poäng och avdrag. Byt svar så mycket du vill — facit, poäng och förklaringar visas först när du lämnat in. Svaren här räknas för sig och påverkar inte Öva."}
        </p>
      </section>

      {fixed && year && (
        <section className="max-w-reading">
          <h2 className="font-display text-2xl">Årets format</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{year.intro}</p>
          <p className="mt-2 text-sm text-ink/65">{year.rule}</p>
        </section>
      )}

      {rows.length > 0 && <AnswerTable rule={rule} table={rows} />}

      <ul className={fixed ? "grid max-w-3xl gap-4" : "grid gap-4 md:grid-cols-3"} aria-label={fixed ? "Provtentorna, den mest sannolika först" : undefined}>
        {exams.map((exam) => (
          <ExamCard key={exam.id} course={course} exam={exam} onOpen={onOpen} />
        ))}
      </ul>
      {!fixed && course.pastExamNote && <p className="text-sm text-ink/65">{course.pastExamNote}</p>}
    </div>
  );
}

// "När lönar det sig att svara?" — visas på översikten, inte inne i en tenta.
function AnswerTable({ rule, table }) {
  return (
    <section className="card max-w-3xl p-5 sm:p-6">
      <h2 className="font-display text-xl">När lönar det sig att svara?</h2>
      {rule && <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{rule}</p>}
      <div className="mt-4 overflow-x-auto">
        <table className="tabular w-full text-left text-[15px]">
          <thead>
            <tr className="border-b border-line text-sm text-ink/70">
              <th scope="col" className="py-2 pr-4 font-medium">Poäng / avdrag</th>
              <th scope="col" className="py-2 pr-4 font-medium">Svara om du är säkrare än</th>
              <th scope="col" className="py-2 font-medium">Ren gissning</th>
            </tr>
          </thead>
          <tbody>
            {table.map((row) => (
              <tr key={row.pairs.map((pair) => pair.join("/")).join(",")} className="border-b border-line/60 last:border-0">
                <td className="whitespace-nowrap py-2 pr-4">
                  {row.pairs.map(([points, penalty]) => `${points} / ${penalty ? `−${penalty}` : "0"}`).join(", ")}
                  {row.label && <span className="text-ink/65"> ({row.label})</span>}
                </td>
                <td className="py-2 pr-4">{row.percent} %</td>
                <td className="py-2">{row.advice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// ---------- En tenta ----------

const TILE = {
  open: "border-line text-ink/75",
  answered: "border-pine text-pine",
  ratt: "border-correct/60 bg-correct-bg text-ink",
  fel: "border-wrong/60 bg-wrong-bg text-ink",
  blank: "border-line text-ink/75",
};
const GLYPH = { answered: ["•", "border-pine/60 text-pine"], ratt: ["✓", "border-correct/60 text-correct"], fel: ["✕", "border-wrong/60 text-wrong"], blank: ["–", "border-line-strong text-ink/65"] };
const LABEL = { open: "obesvarad", answered: "besvarad", ratt: "rätt", fel: "fel", blank: "obesvarad, 0 p" };

function ExamRoom({ course, exam, navigate, onBack }) {
  const parts = useMemo(() => writtenParts(course, exam), [course, exam]);
  // Essäerna (provtentor) ligger efter flervalsfrågorna; deras poäng är den
  // egna bedömningen i checklistan efter inlämning.
  const essays = useMemo(() => essayParts(course, exam), [course, exam]);
  const items = useMemo(() => [...parts, ...essays].sort((a, b) => Number(a.no) - Number(b.no)), [parts, essays]);
  const [state, setState] = useState(() => loadExamState(exam.id));
  const [confirm, setConfirm] = useState(null); // "lamna-in" | "nollstall"
  const cardRef = useRef(null);
  const scrollToCard = useRef(false);

  const update = useCallback(
    (patch) =>
      setState((prev) => {
        const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
        save(choiceExamKey(exam.id), next);
        return next;
      }),
    [exam.id],
  );

  const submitted = Boolean(state.submittedAt);
  const result = useMemo(() => resultFor(course, exam, parts, essays, state), [course, exam, parts, essays, state]);
  const yearFormat = Boolean(exam.generated && course.yearExam);
  const perEssay = yearFormat ? course.yearExam.essayPoints || 0 : 0;
  // Delarna (provtentorna): delens nummer per fråga och poängen per del.
  const multiPart = exam.sections.length > 1;
  const partOf = useMemo(
    () => new Map(exam.sections.flatMap((section, index) => section.parts.map((p) => [p.no, index + 1]))),
    [exam],
  );
  const sectionScores = useMemo(
    () =>
      exam.sections.map((section, index) => {
        let points = 0;
        let max = 0;
        for (const p of section.parts) {
          const choicePart = parts.find((item) => item.no === p.no);
          const essayPart = essays.find((item) => item.no === p.no);
          if (choicePart) {
            points += scorePart(choicePart, state.choices[p.no]).points;
            max += choicePart.points;
          } else if (essayPart) {
            points += essayScore(essayPart.essayItem, state.checks?.[p.no], perEssay);
            max += perEssay;
          }
        }
        return { no: index + 1, title: section.title, points, max };
      }),
    [exam, parts, essays, state, perEssay],
  );

  // Tidtagningen: tiden med tentan öppen och fliken synlig räknas i
  // `elapsed` (sparas var tionde sekund och när fliken döljs), mot tentans 5
  // timmar. Står still efter inlämningen.
  const lastTick = useRef(null);
  useEffect(() => {
    if (!yearFormat || submitted) return undefined;
    const take = () => {
      if (lastTick.current === null) return 0;
      const now = Date.now();
      // Högst två minuter per steg: en dator som sovit räknas inte.
      const delta = Math.min(now - lastTick.current, 120000);
      lastTick.current = now;
      return Math.max(0, delta);
    };
    const tick = () => {
      const delta = take();
      if (delta) update((prev) => ({ ...prev, elapsed: (prev.elapsed || 0) + delta }));
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") lastTick.current = Date.now();
      else {
        tick();
        lastTick.current = null;
      }
    };
    lastTick.current = document.visibilityState === "visible" ? Date.now() : null;
    const timer = setInterval(tick, 10000);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      // Sista biten direkt i lagringen: vyn kan vara på väg bort.
      const delta = take();
      lastTick.current = null;
      if (delta) {
        const saved = load(choiceExamKey(exam.id), null);
        save(choiceExamKey(exam.id), { ...(saved && typeof saved === "object" ? saved : emptyState()), elapsed: ((saved && saved.elapsed) || 0) + delta });
      }
    };
  }, [yearFormat, submitted, update, exam.id]);
  const elapsed = state.elapsed || 0;
  const index = Math.max(0, items.findIndex((item) => item.no === state.current));
  const currentItem = items[index];
  // `part` är aktuell flervalsfråga; null när en essä visas.
  const part = currentItem?.item ? currentItem : null;
  const view = useMemo(
    () => (part ? viewFor(part.item, part.order.map((original) => ({ ...part.item.options[original], originalIndex: original }))) : null),
    [part],
  );
  const choice = part ? state.choices[part.no] : undefined;
  const chosen = !part || choice === undefined || choice === null ? null : part.order.indexOf(choice);

  const go = useCallback(
    (no) => {
      scrollToCard.current = true;
      setConfirm(null);
      update({ current: no });
    },
    [update],
  );
  const step = useCallback(
    (delta) => {
      const next = items[index + delta];
      if (next) go(next.no);
    },
    [items, index, go],
  );
  const choose = useCallback(
    (shown) => {
      if (submitted || !part) return;
      update((prev) => ({ ...prev, choices: { ...prev.choices, [part.no]: part.order[shown] } }));
    },
    [submitted, update, part],
  );
  const setText = (no, text) => {
    if (!submitted) update((prev) => ({ ...prev, texts: { ...prev.texts, [no]: text } }));
  };
  const toggleCheck = (no, i) =>
    update((prev) => {
      const list = [...(prev.checks[no] || [])];
      list[i] = !list[i];
      return { ...prev, checks: { ...prev.checks, [no]: list } };
    });
  const clearChoice = () =>
    update((prev) => {
      const choices = { ...prev.choices };
      delete choices[part.no];
      return { ...prev, choices };
    });
  const submit = () => {
    update((prev) => ({ ...prev, submittedAt: new Date().toISOString(), current: items[0].no }));
    setConfirm(null);
    scrollToCard.current = true;
  };
  // Nollställ: svar, essätexter, bockar, tid och resultat för just den här
  // tentan. Den enda vägen att tömma en tenta.
  const restart = () => {
    clearChoiceExam(exam.id);
    setState(emptyState());
    setConfirm(null);
  };

  // Efter ett frågebyte: visa början av frågan under den klistrade headern.
  useEffect(() => {
    if (!scrollToCard.current || !cardRef.current) return;
    scrollToCard.current = false;
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    const top = cardRef.current.getBoundingClientRect().top + window.scrollY - header - 12;
    if (top < window.scrollY) window.scrollTo({ top });
    cardRef.current.focus({ preventScroll: true });
  }, [state.current, state.submittedAt]);

  // Tangentbord som i Öva: 1–4 väljer, ← och → byter fråga. Inget byter
  // fråga av sig självt.
  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (view && /^[1-9]$/.test(event.key) && Number(event.key) <= view.options.length) {
        if (submitted) return;
        event.preventDefault();
        choose(Number(event.key) - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [view, submitted, choose, step]);

  const tileState = (p) => {
    if (p.essay) return state.texts[p.no]?.trim() ? "answered" : "open";
    const c = state.choices[p.no];
    if (submitted) return scorePart(p, c).status;
    return c === undefined || c === null ? "open" : "answered";
  };
  const unanswered = parts.length - result.answered;
  const emptyEssays = essays.filter((p) => !state.texts[p.no]?.trim()).length;
  const score = submitted && part ? scorePart(part, choice) : null;
  // "Visa i kompendiet": frågans ställe i Läs (lib/compendiumAnchor.js).
  const compendium = part ? compendiumTarget(course, part.item) : null;

  return (
    <div className="space-y-6 lg:flex lg:items-start lg:gap-8 lg:space-y-0">
      <section className="card p-5 lg:sticky lg:top-36 lg:max-h-[calc(100vh-11rem)] lg:w-80 lg:shrink-0 lg:overflow-y-auto">
        <button type="button" className="btn-quiet -ml-2 text-sm" onClick={onBack}>
          ← Alla tentor
        </button>
        {exam.dateLabel && <p className="mt-2 text-sm text-ink/65">{exam.dateLabel}</p>}
        <h1 className="font-display text-2xl">{exam.title}</h1>

        {submitted ? (
          <div className="mt-3" role="status">
            <p className="tabular font-body text-lg">
              <ScoreLine course={course} exam={exam} result={result} large />
            </p>
            <p className="tabular mt-1 text-sm text-ink/70">
              {result.right} rätt · {result.wrong} fel · {result.blank} obesvarade
            </p>
            {result.essayMax > 0 && (
              <p className="tabular mt-1 text-sm text-ink/70">
                Flerval {result.choicePoints} av {result.choiceMax} · essäer {result.essayPoints} av {result.essayMax}, din egen bedömning
              </p>
            )}
            {multiPart && (
              <ul className="tabular mt-2 space-y-0.5 text-sm text-ink/75" aria-label="Poäng per del">
                {sectionScores.map((section) => (
                  <li key={section.no} className="flex justify-between gap-3">
                    <span>{section.title}</span>
                    <span className="shrink-0">
                      {section.points} av {section.max}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            {yearFormat && elapsed > 0 && <p className="tabular mt-1 text-sm text-ink/65">Tid {clock(elapsed)} av {clock(EXAM_MS)}</p>}
            {exam.generated && course.yearExam?.showGrade && course.yearExam.gradeNote && (
              <p className="mt-1 text-xs text-ink/60">{course.yearExam.gradeNote}</p>
            )}
            {exam.generated && !course.yearExam?.showGrade && (
              <p className="mt-1 text-xs text-ink/60">Betyget går inte att räkna ut förrän poängen per fråga är känd.</p>
            )}
          </div>
        ) : (
          <>
            <p className="tabular mt-3 text-[15px] text-ink/80">
              {result.answered} av {parts.length} besvarade
            </p>
            {yearFormat && (
              <p className={`tabular mt-1 text-sm ${elapsed > EXAM_MS ? "text-wrong" : "text-ink/60"}`}>
                Tid {clock(elapsed)} av {clock(EXAM_MS)} (08–13){elapsed > EXAM_MS ? " · över tiden" : ""}
              </p>
            )}
          </>
        )}

        <ol className="mt-4 flex flex-wrap gap-1.5" aria-label={`${exam.title}, frågor`}>
          {items.map((p) => {
            const s = tileState(p);
            const glyph = GLYPH[s];
            const here = p.no === currentItem.no;
            return (
              <li key={p.no}>
                <button
                  type="button"
                  onClick={() => go(p.no)}
                  aria-current={here ? "true" : undefined}
                  aria-label={`${p.essay ? "Essä" : "Fråga"} ${p.no}, ${p.essay ? (s === "answered" ? "skriven" : "tom") : LABEL[s]}`}
                  className={`tabular relative inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-lg border px-2 text-sm transition-colors duration-150 hover:border-pine sm:h-10 ${TILE[s]} ${here ? "ring-2 ring-pine ring-offset-1 ring-offset-surface" : ""}`}
                >
                  {p.no}
                  {glyph && (
                    <span
                      aria-hidden="true"
                      className={`absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full border bg-surface text-[10px] leading-none ${glyph[1]}`}
                    >
                      {glyph[0]}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-6 border-t border-line pt-4">
          {confirm === "lamna-in" ? (
            <div>
              <p className="text-sm text-ink/70">
                {unanswered > 0
                  ? `${unanswered} ${unanswered === 1 ? "obesvarad fråga ger" : "obesvarade frågor ger"} 0 p.`
                  : "Alla flervalsfrågor är besvarade."}
                {emptyEssays > 0 ? ` ${emptyEssays === 1 ? "En essä är tom." : `${emptyEssays} essäer är tomma.`}` : ""}{" "}
                Lämna in tentan?{" "}
                Efter inlämning går svaren inte att ändra.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="btn-primary" onClick={submit}>
                  Ja, lämna in
                </button>
                <button type="button" className="btn-quiet" onClick={() => setConfirm(null)}>
                  Avbryt
                </button>
              </div>
            </div>
          ) : confirm === "nollstall" ? (
            <div>
              <p className="text-sm text-ink/70">
                {exam.fixed
                  ? `${["Alla svar", "essätexter", "bockar", yearFormat && "tiden", submitted && "resultatet"].filter(Boolean).join(", ").replace(/, ([^,]+)$/, " och $1")} i ${exam.title} raderas. Öva och de andra provtentorna rörs inte.`
                  : `Alla svar${submitted ? " och resultatet" : ""} i ${exam.title.toLowerCase()} ${exam.dateLabel} raderas. Öva och de andra tentorna rörs inte.`}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="btn-secondary" onClick={restart}>
                  Ja, nollställ
                </button>
                <button type="button" className="btn-quiet" onClick={() => setConfirm(null)}>
                  Avbryt
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {!submitted && (
                <button type="button" className="btn-primary" onClick={() => setConfirm("lamna-in")}>
                  Lämna in
                </button>
              )}
              <button type="button" className="btn-quiet px-0 text-sm" onClick={() => setConfirm("nollstall")}>
                Nollställ
              </button>
            </div>
          )}
        </div>
      </section>

      <div className="min-w-0 flex-1">
        <div ref={cardRef} tabIndex={-1} className="focus:outline-none">
          {!part ? (
            <EssayPart
              item={currentItem}
              label={multiPart ? `Del ${partOf.get(currentItem.no)} · ` : ""}
              total={items.length}
              maxPoints={exam.generated ? course.yearExam?.essayPoints || 0 : 0}
              wordLimit={course.essayWordLimit || null}
              text={state.texts[currentItem.no] || ""}
              checks={state.checks[currentItem.no] || []}
              submitted={submitted}
              onText={(text) => setText(currentItem.no, text)}
              onCheck={(i) => toggleCheck(currentItem.no, i)}
              onStep={step}
              isFirst={index === 0}
              isLast={index === items.length - 1}
            />
          ) : (
          <QuestionCard
            // Ingen svårighetsgrad i en tenta: den står inte heller på den riktiga.
            question={{ ...part.item, difficulty: undefined }}
            view={view}
            chosen={chosen}
            revealed={submitted}
            onChoose={choose}
            skippedLabel="Obesvarad, 0 p"
            tag={
              <>
                <span className="rounded-full border border-brass/50 px-2.5 py-0.5 text-xs font-medium text-brass-text">
                  {multiPart ? `Del ${partOf.get(part.no)} · ` : ""}Fråga {part.no} av {items.length}
                </span>
                <span className="tabular text-ink/70">{pointsLabel(part)}</span>
                {score && (
                  <span className={`tabular font-medium ${score.status === "ratt" ? "text-correct" : score.status === "fel" ? "text-wrong" : "text-ink/70"}`}>
                    {score.points > 0 ? `+${score.points}` : score.points < 0 ? `−${-score.points}` : "0"} p
                  </span>
                )}
              </>
            }
          >
            {/* Provtentorna: varför frågan troligen kommer, efter inlämningen. */}
            {submitted && part.item.why && (
              <p className="mb-4 rounded-lg border border-line bg-surface px-4 py-3 text-[15px] leading-relaxed text-ink/80">
                <span className="font-medium text-ink">Därför kan den komma: </span>
                {part.item.why}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn-secondary" disabled={index === 0} onClick={() => step(-1)}>
                ← Föregående
              </button>
              <button type="button" className="btn-secondary" disabled={index === items.length - 1} onClick={() => step(1)}>
                Nästa →
              </button>
              {!submitted && chosen !== null && (
                <button type="button" className="btn-quiet" onClick={clearChoice}>
                  Rensa svaret
                </button>
              )}
              {/* Efter inlämning: till stället i Läs där svaret förklaras.
                  Tentan och frågan står kvar (sparade), så tillbaka räcker. */}
              {submitted && navigate && compendium && (
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => openInCompendium(navigate, compendium, { view: "tenta" })}
                >
                  Visa i kompendiet
                </button>
              )}
              <span className="text-sm text-ink/65">
                Tangentbord: 1–{view.options.length} väljer, ← och → byter fråga.
              </span>
            </div>
          </QuestionCard>
          )}
        </div>
      </div>
    </div>
  );
}

// En essädel i en provtenta: fritext före inlämning, sedan essäns checklista
// (bockarna sparas) och disposition. Utanför poängen.
// En essä i en provtenta. `maxPoints` > 0 ger poäng efter den egna
// bedömningen (andelen ibockade punkter), `wordLimit` visar taket.
function EssayPart({ item, label = "", total, maxPoints, wordLimit, text, checks, submitted, onText, onCheck, onStep, isFirst, isLast }) {
  const essay = item.essayItem;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const over = wordLimit && words > wordLimit;
  let pointIndex = -1;
  return (
    <article className="card mx-auto w-full max-w-reading p-5 sm:p-7">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink/65">
        <span className="rounded-full border border-brass/50 px-2.5 py-0.5 text-xs font-medium text-brass-text">
          {label}Fråga {item.no} av {total} · essä
        </span>
        <span>{maxPoints ? `${maxPoints} p · bedöms på djup och argumentation` : "utanför poängen"}</span>
      </div>
      {essay.context && <p className="mb-2 text-sm text-ink/65">{essay.context}</p>}
      <h2 className="font-sans text-[18px] font-medium leading-normal text-ink sm:text-[20px]">{essay.question}</h2>
      <label className="mt-4 block text-sm font-medium text-ink/80" htmlFor={`essa-${item.no}`}>
        Ditt svar
      </label>
      <textarea
        id={`essa-${item.no}`}
        value={text}
        onChange={(event) => onText(event.target.value)}
        readOnly={submitted}
        rows={12}
        className="mt-1 w-full rounded-lg border border-line bg-surface px-3 py-2 text-[15px] leading-relaxed"
      />
      <p className={`tabular mt-1 text-xs ${over ? "text-wrong" : "text-ink/60"}`}>
        Ord: {words}{wordLimit ? ` av högst ${wordLimit}` : ""}{over ? " · för långt" : ""}{submitted ? "" : " · sparas automatiskt"}
      </p>

      {submitted && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="font-display text-lg">Checklista</p>
          <p className="mt-1 text-sm text-ink/65">
            Kryssa i det du fick med. Bockarna sparas.
            {maxPoints ? ` Din egen bedömning: ${essayScore(essay, checks, maxPoints)} av ${maxPoints} p (andelen ibockade punkter).` : ""}
          </p>
          {essay.checklist.map((group) => (
            <div key={group.heading} className="mt-3">
              <p className="text-sm font-medium text-ink/80">{group.heading}</p>
              <ul className="mt-1 space-y-1.5">
                {group.points.map((point) => {
                  pointIndex += 1;
                  const i = pointIndex;
                  return (
                    <li key={point}>
                      <label className="flex cursor-pointer gap-2 text-[15px] leading-relaxed">
                        <input type="checkbox" checked={Boolean(checks[i])} onChange={() => onCheck(i)} className="mt-1.5 h-4 w-4 shrink-0 accent-pine" />
                        <span>{point}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {essay.outline && (
            <p className="mt-4 text-sm leading-relaxed text-ink/75">
              <span className="font-medium text-ink/80">Disposition: </span>
              {essay.outline}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-secondary" disabled={isFirst} onClick={() => onStep(-1)}>
          ← Föregående
        </button>
        <button type="button" className="btn-secondary" disabled={isLast} onClick={() => onStep(1)}>
          Nästa →
        </button>
      </div>
    </article>
  );
}
