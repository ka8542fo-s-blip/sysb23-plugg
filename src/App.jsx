import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Nav from "./components/Nav.jsx";
import FloatingBackLink from "./components/FloatingBackLink.jsx";
import { useTheme } from "./lib/useTheme.js";
import Home from "./views/Home.jsx";
import KnowledgeHub from "./views/KnowledgeHub.jsx";
import Karta from "./components/karta/Karta.jsx";
import Moduler from "./views/Moduler.jsx";
import { migrateSplitCards } from "./lib/splitCards.js";
import Practice from "./views/Practice.jsx";
import Exam from "./views/Exam.jsx";
import Essays from "./views/Essays.jsx";
import Stats from "./views/Stats.jsx";
import Schedule from "./views/Schedule.jsx";
import SqlWorkshop from "./views/SqlWorkshop.jsx";
import Modeling from "./views/Modeling.jsx";
import DbExam from "./views/DbExam.jsx";
import ChoiceExam from "./views/ChoiceExam.jsx";
import MockExam from "./views/MockExam.jsx";
import Fordjupning from "./views/Fordjupning.jsx";
import Assignments from "./views/Assignments.jsx";
import ProcessRun from "./views/ProcessRun.jsx";
import Zachman from "./views/Zachman.jsx";
import JavaWorkshop from "./views/JavaWorkshop.jsx";
import { ZachmanMemoryBlock } from "./components/zachman/ZachmanMemory.jsx";
import { modelProgressIds } from "./data/progressLists.js";
import { courses, getCourse } from "./data/index.js";
import { LanguageContext, hasEnglish } from "./lib/courseLanguage.js";
import {
  KEYS,
  load,
  save,
  defaultSettings,
  recordAnswer,
  recordSeen,
  clearAnswersFor,
  loadReadChapters,
  saveReadChapter,
  loadSqlProgress,
  saveSqlResult,
  clearSqlResult,
  loadModelProgress,
  saveModelResult,
  clearModelResult,
} from "./lib/storage.js";

// Det som kan markeras som läst i Läs: kapitlen och sammanfattningen.
function readableIds(course) {
  const ids = (course.chapters || []).map((chapter) => chapter.id);
  return course.summary ? [...ids, course.summary.id] : ids;
}

export default function App() {
  // Ljust eller mörkt tema; kroken håller data-theme på <html> i takt.
  const theme = useTheme();
  // Öppen flik överlever också en omladdning. Finns den inte i den valda
  // delkursen skickar delkurseffekten nedan till Hem.
  const [view, setView] = useState(() => {
    const saved = load(KEYS.view, "hem");
    return typeof saved === "string" ? saved : "hem";
  });
  const [viewParams, setViewParams] = useState(null);
  // Tillbakalänken lever bara i vy-state — den ska inte överleva en omladdning.
  const [backLink, setBackLink] = useState(null);
  const backLinkRef = useRef(null);
  // Vald delkurs överlever en omladdning — man ska landa där man var.
  const [courseId, setCourseId] = useState(() => {
    const saved = load(KEYS.course, null);
    const valid = courses.some(
      (item) => item.id === saved && item.status === "aktiv",
    );
    return valid ? saved : "strategi";
  });
  // Förklarakorten i Verksamhetsarkitektur delades upp 2026-11-22; de nya
  // korten ärver det ihopslagna kortets status en gång (lib/splitCards.js).
  const [answers, setAnswers] = useState(() => {
    const saved = load(KEYS.answers, {});
    if (load(KEYS.kortdelning, false)) return saved;
    save(KEYS.kortdelning, true);
    return migrateSplitCards(saved);
  });
  const [exams, setExams] = useState(() => load(KEYS.exams, []));
  const [essayState, setEssayState] = useState(() => load(KEYS.essays, {}));
  const [settings, setSettings] = useState(() => ({
    ...defaultSettings,
    ...load(KEYS.settings, {}),
  }));
  // Ett pågående prov ligger här, inte i Prov-vyn, så att det överlever
  // ett besök i Läs eller Statistik. Sparas medvetet inte till
  // localStorage — ett prov ska inte gå att pausa över en omladdning.
  const [examSession, setExamSession] = useState(null);

  useEffect(() => save(KEYS.answers, answers), [answers]);
  useEffect(() => save(KEYS.exams, exams), [exams]);
  useEffect(() => save(KEYS.essays, essayState), [essayState]);
  useEffect(() => save(KEYS.settings, settings), [settings]);
  useEffect(() => save(KEYS.course, courseId), [courseId]);
  useEffect(() => save(KEYS.view, view), [view]);

  const course = useMemo(() => getCourse(courseId), [courseId]);
  // Kompendiets språk per delkurs (Säkerhet: kompendiet på engelska). Bara
  // Läs › Kompendium följer valet; allt annat är alltid svenska
  // (lib/courseLanguage.js).
  const [languages, setLanguages] = useState(() => {
    const saved = load(KEYS.language, {});
    return saved && typeof saved === "object" ? saved : {};
  });
  useEffect(() => save(KEYS.language, languages), [languages]);
  const setLang = useCallback(
    (value) => setLanguages((prev) => ({ ...prev, [course.id]: value })),
    [course.id],
  );
  const languageValue = useMemo(
    () => ({
      lang: hasEnglish(course) && languages[course.id] === "en" ? "en" : "sv",
      setLang,
      available: hasEnglish(course),
    }),
    [course, languages, setLang],
  );
  // Vyn som ritas. Byter man delkurs med en flik öppen som den nya delkursen
  // saknar (Moduler finns bara i Verksamhetsarkitektur) ritas Hem direkt, i
  // stället för den gamla vyn med den nya delkursens data — det kraschade
  // sidan 2026-11-24. Effekten längre ned sparar sedan Hem som vy. <main>
  // har delkursen som key, så vyernas egna tillstånd (vald modul, essä …)
  // aldrig följer med till en annan delkurs.
  const shownView = ["hem", "schema", ...(course.views || [])].includes(view) ? view : "hem";
  // Öva: förklarakorten (course.explainCards, Verksamhetsarkitektur) i samma
  // kö som frågorna. Provtentorna och Statistik använder bara course.questions.
  const practiceCourse = useMemo(
    () => (course.explainCards?.length ? { ...course, questions: [...course.questions, ...course.explainCards] } : course),
    [course],
  );

  // Lästa kapitel: en nyckel per kapitel i localStorage. Sammanfattningen
  // (kortet "Läs först") har också en läst-markering och laddas med.
  const [readChapters, setReadChapters] = useState(() =>
    loadReadChapters(courseId, readableIds(getCourse(courseId))),
  );

  // Lösta SQL-övningar: en nyckel per övning i localStorage.
  const [sqlProgress, setSqlProgress] = useState(() =>
    loadSqlProgress((getCourse(courseId).sqlExercises || []).map((item) => item.id)),
  );
  // Modellverkstaden: en nyckel per uppgift i localStorage.
  const [modelProgress, setModelProgress] = useState(() =>
    loadModelProgress(modelProgressIds()),
  );
  function solveModelExercise(id, status) {
    saveModelResult(id, status);
    setModelProgress((prev) => ({ ...prev, [id]: status }));
  }
  function resetModelExercise(id) {
    clearModelResult(id);
    setModelProgress((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }


  useEffect(() => {
    setExamSession(null);
    setSqlProgress(
      loadSqlProgress((course.sqlExercises || []).map((item) => item.id)),
    );
    setReadChapters(loadReadChapters(course.id, readableIds(course)));
    // Byter man till en delkurs som saknar den öppna vyn hamnar man på Hem.
    setView((current) =>
      ["hem", "schema", ...(course.views || [])].includes(current) ? current : "hem",
    );
  }, [course]);

  // Tillbakalänken sätts bara av den som navigerar med avsikt (t.ex.
  // "Plugga till denna tenta") och nollställs av all annan navigering.
  function navigate(next, params = null, back = null) {
    setView(next);
    setViewParams(params);
    setBackLink(back);
    window.scrollTo({ top: 0 });
  }

  function handleAnswer(questionId, wasCorrect) {
    setAnswers((prev) => recordAnswer(prev, questionId, wasCorrect));
  }

  // Visningar är ren statistik; nollställning tar bara delkursens frågor.
  function handleSeen(questionId) {
    setAnswers((prev) => recordSeen(prev, questionId));
  }
  function handleResetPractice(questionIds) {
    setAnswers((prev) => clearAnswersFor(prev, questionIds));
  }

  function handleExamFinished(result) {
    setExams((prev) => [result, ...prev].slice(0, 50));
    setAnswers((prev) => {
      let next = prev;
      for (const item of result.questions) {
        if (item.choice === null) continue;
        next = recordAnswer(next, item.questionId, item.choice === item.correct);
      }
      return next;
    });
  }

  function toggleRead(chapterId, isRead) {
    saveReadChapter(course.id, chapterId, isRead);
    setReadChapters((prev) => {
      const next = { ...prev };
      if (isRead) next[chapterId] = true;
      else delete next[chapterId];
      return next;
    });
  }

  function solveSqlExercise(exerciseId, status) {
    saveSqlResult(exerciseId, status);
    setSqlProgress((prev) => ({ ...prev, [exerciseId]: status }));
  }

  function resetSqlExercise(exerciseId) {
    clearSqlResult(exerciseId);
    setSqlProgress((prev) => {
      const next = { ...prev };
      delete next[exerciseId];
      return next;
    });
  }

  function resetAll() {
    setAnswers({});
    setExams([]);
    setEssayState({});
    setSettings(defaultSettings);
    setExamSession(null);
    setReadChapters({});
    setSqlProgress({});
    setModelProgress({});
    setCourseId("strategi");
  }

  const shared = { course, answers, settings, setSettings, navigate };

  return (
    <LanguageContext.Provider value={languageValue}>
    <div className="min-h-screen">
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-20 focus:rounded-lg focus:bg-surface focus:px-3 focus:py-2"
      >
        Hoppa till innehållet
      </a>

      <Nav
        view={shownView}
        onNavigate={navigate}
        courses={courses}
        course={course}
        courseId={course.id}
        onSelectCourse={setCourseId}
        examRunning={examSession?.stage === "running"}
        theme={theme}
      />

      {/* Kartan (Säkerhet) får hela fönstrets bredd och mindre luft upptill,
          så att ytan blir så stor som möjligt. */}
      <main
        key={course.id}
        id="innehall"
        className={shownView === "karta" && course.map ? "px-3 py-3 sm:px-4 sm:py-4" : "mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8"}
      >
        {/* backLink: { view, label, title?, params? } — title är länktexten
            (standard "Tillbaka till schemat"), params skickas med tillbaka. */}
        {backLink && (
          <button
            ref={backLinkRef}
            type="button"
            onClick={() => navigate(backLink.view, backLink.params ?? null)}
            className="btn-quiet mb-5 -ml-2 max-w-full justify-start text-left"
          >
            <span className="truncate">
              ← {backLink.title ?? "Tillbaka till schemat"}
              {backLink.label ? ` · ${backLink.label}` : ""}
            </span>
          </button>
        )}
        {/* floating: länken flyter också nere till vänster när den ovan är
            ur bild ("Visa i kompendiet" landar mitt i ett kapitel). */}
        {backLink?.floating && (
          <FloatingBackLink
            anchorRef={backLinkRef}
            label={backLink.title ?? "Tillbaka"}
            onClick={() => navigate(backLink.view, backLink.params ?? null)}
          />
        )}

        {shownView === "hem" && (
          <Home
            {...shared}
            courses={courses}
            exams={exams}
            readChapters={readChapters}
            sqlProgress={sqlProgress}
            onSelectCourse={setCourseId}
          />
        )}
        {shownView === "moduler" && (
          <Moduler
            course={course}
            answers={answers}
            params={viewParams}
            navigate={navigate}
            onAnswer={handleAnswer}
            onResetModule={handleResetPractice}
          />
        )}
        {shownView === "las" && (
          <KnowledgeHub
            {...shared}
            params={viewParams}
            readChapters={readChapters}
            onToggleRead={toggleRead}
          />
        )}
        {shownView === "ova" && (
          <Practice
            {...shared}
            course={practiceCourse}
            params={viewParams}
            onAnswer={handleAnswer}
            onSeen={handleSeen}
            onResetPractice={handleResetPractice}
            extraBlocks={
              course.practiceBlocks?.kap4 === "zachman-minne"
                ? {
                    kap4: (
                      <ZachmanMemoryBlock
                        modelProgress={modelProgress}
                        onSolve={solveModelExercise}
                        onReset={resetModelExercise}
                      />
                    ),
                  }
                : null
            }
          />
        )}
        {shownView === "prov" && (
          <Exam
            {...shared}
            session={examSession}
            setSession={setExamSession}
            onFinish={handleExamFinished}
          />
        )}
        {shownView === "essa" && (
          <Essays {...shared} params={viewParams} essayState={essayState} setEssayState={setEssayState} />
        )}
        {shownView === "sql" && (
          <SqlWorkshop
            course={course}
            sqlProgress={sqlProgress}
            onSolve={solveSqlExercise}
            onReset={resetSqlExercise}
          />
        )}
        {shownView === "java" && <JavaWorkshop />}
        {shownView === "modell" && (
          <Modeling modelProgress={modelProgress} onSolve={solveModelExercise} onReset={resetModelExercise} />
        )}
        {/* Tenta: hela flervalstentor (course.choiceExams, Säkerhet) eller
            Databasers konstruktionsuppgifter. */}
        {shownView === "tenta" &&
          (course.mockExams.length > 0 ? (
            // Verksamhetsarkitektur: tre provtentor utan poäng (MockExam).
            <MockExam course={course} navigate={navigate} />
          ) : course.choiceExams.length > 0 ? (
            <ChoiceExam course={course} navigate={navigate} />
          ) : (
            <DbExam />
          ))}
        {shownView === "fordjupning" && (
          // Verksamhetsarkitektur: docx-frågorna och HT25-arkivet, utanför UF:s tips.
          <Fordjupning
            {...shared}
            params={viewParams}
            modelProgress={modelProgress}
            onAnswer={handleAnswer}
            onSeen={handleSeen}
            onResetPractice={handleResetPractice}
          />
        )}
        {shownView === "karta" && course.map && <Karta course={course} navigate={navigate} params={viewParams} />}
        {shownView === "uppgifter" && <Assignments course={course} />}
        {shownView === "zachman" && (
          <Zachman
            course={course}
            params={viewParams}
            navigate={navigate}
            modelProgress={modelProgress}
            onSolve={solveModelExercise}
            onReset={resetModelExercise}
          />
        )}
        {shownView === "bpmn" && (
          <ProcessRun
            params={viewParams}
            modelProgress={modelProgress}
            onSolve={solveModelExercise}
            onReset={resetModelExercise}
          />
        )}
        {shownView === "schema" && (
          <Schedule
            answers={answers}
            exams={exams}
            navigate={navigate}
            onSelectCourse={setCourseId}
          />
        )}
        {shownView === "statistik" && (
          <Stats
            {...shared}
            exams={exams}
            readChapters={readChapters}
            sqlProgress={sqlProgress}
            essayState={essayState}
            modelProgress={modelProgress}
            onReset={resetAll}
          />
        )}
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-10 text-sm text-ink/65 sm:px-6 lg:px-8">
        SYSB23 · Ekonomihögskolan, Lunds universitet. Allt innehåll bygger på
        kurslitteraturen och sparas bara lokalt i din webbläsare.
      </footer>
    </div>
    </LanguageContext.Provider>
  );
}
