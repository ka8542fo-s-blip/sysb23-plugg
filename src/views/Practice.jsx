import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QuestionCard from "../components/QuestionCard.jsx";
import ExplainCard from "../components/ExplainCard.jsx";
import { useDrafts } from "../lib/useDrafts.js";
import TopicFilter from "../components/TopicFilter.jsx";
import PastExamOverview from "../components/practice/PastExamOverview.jsx";
import PartPicker from "../components/practice/PartPicker.jsx";
import ProgressBar from "../components/practice/ProgressBar.jsx";
import { isAccepted, shuffleQuestion, viewFor } from "../lib/shuffle.js";
import { chapterForQuestion, groupKeyFor, practiceGroups, practiceMode } from "../lib/practiceAxis.js";
import { compendiumTarget, openInCompendium } from "../lib/compendiumAnchor.js";
import { COOLDOWN, EMPTY_PASS, isDone, nextQuestion, passAnswers, progressFor, recordPass } from "../lib/practiceQueue.js";
import { examLabel, occurrences, pastExamItems, pastExamsOf, pointsLabel, tally, uniqueItems } from "../lib/pastExams.js";
import { KEYS, clearAnswersFor, load, recordAnswer, save } from "../lib/storage.js";
import {
  hasPracticeParts,
  partForChapters,
  partForScope,
  partLabel,
  partState,
  partTopics,
  partTopicsKey,
  practiceParts,
  questionsInPart,
  scopeForPart,
} from "../lib/practiceParts.js";
import { focusChapterIds } from "../lib/yearExam.js";

// Öva utan pass: "Fortsätt öva" serverar nästa ofärdiga fråga (fel först,
// sedan obesvarade, sedan de som väntar på sitt andra rätt), och man slutar
// när man slutar. Allt tillstånd som betyder något ligger per fråga i
// localStorage (answers) — bara den fråga som visas just nu är komponentstate.
//
// Tentafrågor (delkurser med `pastExams`): samma kö, men bara gamla tentors
// flervalsdelar, märkta med tenta, nummer och poäng. Svaren räknas för sig
// (sysb23:tentafragor) och rör varken Alla frågor, Statistik eller
// BPMN-övningar — läget börjar från noll (användarbeslut 2026-10-22).
// En delkurs utan egna Öva-frågor men med gamla tentor (Säkerhet, tills
// kapitlen finns) har bara Tentafrågor: växeln visas inte.
//
// Kraven Inlärning och Genomgång gäller i båda lägena, var för sig: Alla
// frågor under delkursens id, Tentafrågor under "<kurs>:tenta" (krav,
// Genomgångens varv och karens).
//
// Säkerhet (practiceParts, lib/practiceParts.js) visar i stället tentans tre
// flervalsdelar: Gamla tentor (Varianter eller Ordagranna, där Ordagranna är
// det gamla läget Tentafrågor), Föreläsningarna och Bokkapitlen, plus en
// diskret blandning av alla tre. `part` styr vilka Öva-frågor som gäller
// (partQuestions) och kapitelfiltret per del; svaren, genomgången och den
// sparade frågan är desamma som förut. Utan practiceParts är partQuestions
// alla frågor och allt fungerar som tidigare.
export default function Practice({
  course,
  answers,
  settings,
  setSettings,
  params,
  onAnswer,
  onSeen,
  onResetPractice,
  navigate,
  // Rubriken i panelen; Fördjupning visar samma vy med en egen rubrik.
  title = "Öva",
  // Ett eget block under frågorna när just den gruppen är vald, t.ex.
  // Memorera för modul 4 (Verksamhetsarkitektur): { [gruppId]: element }.
  extraBlocks = null,
}) {
  const drafts = useDrafts();
  const groups = useMemo(() => practiceGroups(course), [course]);
  const keyOf = useMemo(() => groupKeyFor(course), [course]);
  const byChapter = practiceMode(course) === "chapter";
  const order = settings.practiceOrder === "grupp" ? "grupp" : "blandat";
  // Öva efter tentans delar (bara delkurser med practiceParts, Säkerhet).
  const partsMode = hasPracticeParts(course);
  const parts = useMemo(() => practiceParts(course), [course]);
  const partInfo = partsMode ? partState(course, settings) : null;
  const part = partInfo?.part ?? null;
  const partQuestions = useMemo(
    () => (partsMode ? questionsInPart(course, part) : course.questions),
    [partsMode, course, part],
  );
  // Kapitelfiltret i en del: bara kapitel med frågor i delen; lärarens
  // fokuskapitel märkta i Bokkapitlen.
  const focusIds = useMemo(() => new Set(partsMode ? focusChapterIds(course) : []), [partsMode, course]);
  const partGroups = useMemo(
    () =>
      partsMode
        ? groups
            .filter((group) => partQuestions.some((question) => keyOf(question) === group.id))
            .map((group) => (part === "bok" && focusIds.has(group.id) ? { ...group, badge: "fokus" } : group))
        : groups,
    [partsMode, groups, partQuestions, keyOf, part, focusIds],
  );
  // Inställningarna delas mellan delkurserna: val som hör till en annan
  // delkurs ignoreras. I en del gäller delens eget filter; varianterna har
  // inget.
  const partTopicIds = partsMode && part !== "variant"
    ? partTopics(settings, course, part, partGroups.map((group) => group.id)).join(",")
    : "";
  const activeTopics = useMemo(
    () =>
      partsMode
        ? partTopicIds
          ? partTopicIds.split(",")
          : []
        : settings.practiceTopics.filter((id) => groups.some((group) => group.id === id)),
    [partsMode, partTopicIds, settings.practiceTopics, groups],
  );

  const questionsFor = useCallback(
    (topicIds) =>
      partQuestions.filter(
        (question) => topicIds.length === 0 || topicIds.includes(keyOf(question)),
      ),
    [partQuestions, keyOf],
  );
  const filtered = useMemo(() => questionsFor(activeTopics), [questionsFor, activeTopics]);

  // Tentafrågor. Posterna byggs en gång per delkurs, så att alternativens
  // blandning (view nedan) ligger still medan man svarar.
  const exams = useMemo(() => pastExamsOf(course), [course]);
  const examItems = useMemo(() => pastExamItems(course), [course]);
  const hasExamMode = examItems.length > 0;
  // Utan egna Öva-frågor finns bara Tentafrågor (Säkerhet tills kapitlen finns).
  const hasAll = course.questions.length > 0;
  const examMode = partsMode
    ? hasExamMode && part === "variant" && partInfo.oldMode === "ordagranna"
    : hasExamMode && (!hasAll || settings.practiceScope?.[course.id] === "tenta");

  // Två krav i båda lägena: Inlärning (två rätt i rad, svaren i answers
  // respektive tentafragor) och Genomgång (ett rätt räcker, ett eget varv
  // som sparas för sig). Räknare, översikt och kö läser "activeAnswers"
  // och "examActive", så båda kraven fungerar likadant.
  const passKey = examMode ? `${course.id}:tenta` : course.id;
  const passMode = settings.practiceRequire?.[passKey] === "ett";
  const [passes, setPasses] = useState(() => load(KEYS.practicePass, {}));
  useEffect(() => save(KEYS.practicePass, passes), [passes]);
  const pass = passes[passKey] ?? EMPTY_PASS;
  // En post per fråga: samma fråga kan stå på flera tentor.
  const examUnique = useMemo(() => uniqueItems(examItems), [examItems]);
  const passStats = useMemo(
    () => passAnswers(examMode ? examUnique : course.questions, pass),
    [examMode, examUnique, course, pass],
  );
  const activeAnswers = passMode && !examMode ? passStats : answers;
  const progress = useMemo(() => progressFor(filtered, activeAnswers), [filtered, activeAnswers]);
  const courseProgress = useMemo(() => progressFor(partQuestions, activeAnswers), [partQuestions, activeAnswers]);
  const redo = passMode && !examMode ? filtered.filter((question) => passStats[question.id]?.last === "wrong").length : 0;
  const perGroup = useMemo(() => {
    const counts = {};
    for (const group of groups) counts[group.id] = { done: 0, total: 0 };
    for (const question of partQuestions) {
      const entry = counts[keyOf(question)];
      if (!entry) continue;
      entry.total++;
      if (isDone(activeAnswers[question.id])) entry.done++;
    }
    return counts;
  }, [groups, partQuestions, keyOf, activeAnswers]);

  const examIdsKey = (settings.practiceExams?.[course.id] || [])
    .filter((id) => exams.some((exam) => exam.id === id))
    .join(",");
  const activeExams = useMemo(() => (examIdsKey ? examIdsKey.split(",") : []), [examIdsKey]);
  const selectedExams = useMemo(
    () => exams.filter((exam) => activeExams.length === 0 || activeExams.includes(exam.id)),
    [exams, activeExams],
  );
  const examOrder = settings.practiceExamOrder?.[course.id] === "blandat" ? "blandat" : "grupp";
  const examPool = useMemo(
    () => examItems.filter((item) => activeExams.length === 0 || activeExams.includes(item.exam)),
    [examItems, activeExams],
  );
  // Kön och totalerna räknar en post per fråga; rutnätet visar alla.
  const examPoolUnique = useMemo(() => uniqueItems(examPool), [examPool]);
  const [examAnswers, setExamAnswers] = useState(() => load(KEYS.examAnswers, {}));
  useEffect(() => save(KEYS.examAnswers, examAnswers), [examAnswers]);
  const examActive = passMode && examMode ? passStats : examAnswers;
  const perExam = useMemo(() => {
    const counts = {};
    for (const exam of exams) {
      const { done, total } = tally(examItems.filter((item) => item.exam === exam.id), examActive);
      counts[exam.id] = { done, total };
    }
    return counts;
  }, [exams, examItems, examActive]);
  const examProgress = useMemo(() => tally(examPoolUnique, examActive), [examPoolUnique, examActive]);
  const examRedo = passMode && examMode ? examPoolUnique.filter((item) => passStats[item.id]?.last === "wrong").length : 0;

  // Delrutornas siffror: klara (enligt delens krav) och rätt senast. Öva-
  // frågorna delar kursens varv, de ordagranna har "<kurs>:tenta".
  const partStats = useMemo(() => {
    if (!partsMode) return null;
    const regularPass = settings.practiceRequire?.[course.id] === "ett";
    const regular = regularPass ? passAnswers(course.questions, passes[course.id] ?? EMPTY_PASS) : answers;
    const stats = {};
    for (const info of parts) {
      const list = questionsInPart(course, info.id);
      stats[info.id] = {
        done: list.filter((question) => isDone(regular[question.id])).length,
        total: list.length,
        lastCorrect: list.filter((question) => regular[question.id]?.last === "correct").length,
      };
    }
    const examKey = `${course.id}:tenta`;
    const exam = settings.practiceRequire?.[examKey] === "ett" ? passAnswers(examUnique, passes[examKey] ?? EMPTY_PASS) : examAnswers;
    stats.ordagranna = {
      ...tally(examUnique, exam),
      lastCorrect: examUnique.filter((item) => exam[item.id]?.last === "correct").length,
    };
    return stats;
  }, [partsMode, settings.practiceRequire, course, passes, answers, parts, examUnique, examAnswers]);

  const [filterOpen, setFilterOpen] = useState(
    () => typeof window === "undefined" || window.innerWidth >= 640,
  );
  // Den öppna frågan sparas per delkurs, med alternativens ordning, valet
  // och om den är rättad, så att den finns kvar när man går till Läs (via
  // menyn eller länken) och tillbaka, och efter omladdning.
  const restored = useRef(null);
  if (restored.current === null) {
    const saved = load(KEYS.practiceCurrent, {})[course.id];
    const list = saved?.tenta ? examItems : partQuestions;
    const question = saved && saved.tenta === examMode ? list.find((item) => item.id === saved.id) : null;
    const valid = question && Array.isArray(saved.order) && saved.order.length === question.options.length;
    restored.current = valid ? saved : false;
  }
  const [currentId, setCurrentId] = useState(() => restored.current?.id ?? null);
  // Räknas upp vid varje servering, så att samma fråga igen (sista kvar i
  // kön) också får ny blandning, scroll och fokus.
  const [served, setServed] = useState(0);
  const [chosen, setChosen] = useState(() => restored.current?.chosen ?? null);
  const [revealed, setRevealed] = useState(() => Boolean(restored.current?.revealed));
  const [includeDone, setIncludeDone] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  // "Visa originalfrågan" för en variant (förra årets fråga ur examBank).
  const [showOriginal, setShowOriginal] = useState(false);
  useEffect(() => setShowOriginal(false), [currentId, served]);
  const cardRef = useRef(null);
  const scrollToCard = useRef(false);

  const current = useMemo(() => {
    if (!currentId) return null;
    const list = examMode ? examItems : course.questions;
    return list.find((question) => question.id === currentId) || null;
  }, [course, examItems, examMode, currentId]);
  // Ny blandning av alternativen varje gång en fråga serveras.
  // En sparad fråga får tillbaka sin ordning tills nästa fråga serveras.
  const view = useMemo(() => {
    if (!current) return null;
    const saved = restored.current;
    if (saved && served === 0 && saved.id === current.id) {
      const options = saved.order.map((index) => ({ ...current.options[index], originalIndex: index }));
      return viewFor(current, options);
    }
    return shuffleQuestion(current);
  }, [current, served]);
  useEffect(() => {
    const all = load(KEYS.practiceCurrent, {});
    if (current && view) {
      all[course.id] = { id: current.id, tenta: examMode, order: view.options.map((option) => option.originalIndex), chosen, revealed };
    } else {
      delete all[course.id];
    }
    save(KEYS.practiceCurrent, all);
  }, [course.id, current, view, examMode, chosen, revealed]);

  // Karensen per läge och krav: "<kurs>", "<kurs>:pass", "<kurs>:tenta"
  // och "<kurs>:tenta:pass".
  const recentKey = useCallback(
    (tenta) => `${tenta ? `${course.id}:tenta` : course.id}${passMode ? ":pass" : ""}`,
    [course.id, passMode],
  );

  // Visa en fråga. Visningen bokförs (bara i Alla frågor) och frågan läggs
  // sist i lägets karens, så att den inte återkommer förrän COOLDOWN andra
  // frågor serverats. Tentafrågor har en egen karens.
  const show = useCallback(
    (id, tenta) => {
      setCurrentId(id);
      setServed((count) => count + 1);
      setChosen(null);
      setRevealed(false);
      scrollToCard.current = true;
      if (!tenta) onSeen(id);
      const key = recentKey(tenta);
      setSettings((prev) => {
        const list = prev.practiceRecent?.[key] || [];
        return {
          ...prev,
          practiceRecent: {
            ...(prev.practiceRecent || {}),
            [key]: [...list.filter((item) => item !== id), id].slice(-COOLDOWN),
          },
        };
      });
    },
    [onSeen, setSettings, recentKey],
  );

  // Servera nästa fråga ur `questions` med lägets svar, ordning och karens.
  const serve = useCallback(
    (questions, withDone, tenta = examMode) => {
      const next = nextQuestion({
        questions,
        answers: tenta ? examActive : activeAnswers,
        recent: settings.practiceRecent?.[recentKey(tenta)] || [],
        order: tenta ? examOrder : order,
        includeDone: withDone,
      });
      if (!next) {
        setCurrentId(null);
        return;
      }
      setIncludeDone(withDone);
      show(next.id, tenta);
    },
    [examMode, examActive, activeAnswers, settings.practiceRecent, recentKey, examOrder, order, show],
  );

  const setScope = useCallback(
    (scope) => {
      setSettings((prev) => ({
        ...prev,
        practiceScope: { ...(prev.practiceScope || {}), [course.id]: scope },
      }));
      setCurrentId(null);
      setConfirmReset(false);
    },
    [setSettings, course.id],
  );

  // Byte av del (och läge i Gamla tentor): tillbaka till översikten.
  const setPart = useCallback(
    (next, oldMode) => {
      setSettings((prev) => ({
        ...prev,
        practicePart: { ...(prev.practicePart || {}), [course.id]: next },
        ...(oldMode ? { practiceOldMode: { ...(prev.practiceOldMode || {}), [course.id]: oldMode } } : {}),
      }));
      setCurrentId(null);
      setConfirmReset(false);
    },
    [setSettings, course.id],
  );
  // Kapitelfiltret: per del i Säkerhet, annars det gemensamma.
  const setTopics = useCallback(
    (ids) => {
      if (!partsMode) {
        setSettings((prev) => ({ ...prev, practiceTopics: ids }));
        return;
      }
      setSettings((prev) => ({
        ...prev,
        practicePartTopics: { ...(prev.practicePartTopics || {}), [partTopicsKey(course, part)]: ids },
      }));
      setCurrentId(null);
      setConfirmReset(false);
    },
    [partsMode, setSettings, course, part],
  );

  // "Öva på detta" från Läs: förvalt kapitel och rakt in på första frågan,
  // alltid i Alla frågor. presetTopicsRef håller urvalet tills det slagit
  // igenom, så att översiktseffekten nedan inte nollställer frågan.
  const presetKey = params?.nonce ?? null;
  const presetTopicsRef = useRef(null);
  useEffect(() => {
    const preset = params?.topics;
    if (!Array.isArray(preset)) return;
    const valid = preset.filter((id) => groups.some((group) => group.id === id));
    if (partsMode) {
      // Säkerhet: delen kapitlen hör till, med kapitlen som delens filter.
      const target = partForChapters(course, valid);
      setSettings((prev) => ({
        ...prev,
        practicePart: { ...(prev.practicePart || {}), [course.id]: target },
        practicePartTopics: { ...(prev.practicePartTopics || {}), [partTopicsKey(course, target)]: valid },
      }));
      serve(
        questionsInPart(course, target).filter((question) => valid.length === 0 || valid.includes(keyOf(question))),
        false,
        false,
      );
      return;
    }
    setSettings((prev) => ({
      ...prev,
      practiceTopics: valid,
      practiceScope: { ...(prev.practiceScope || {}), [course.id]: "alla" },
    }));
    presetTopicsRef.current = valid.join(",");
    serve(questionsFor(valid), false, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetKey]);

  // Tillbaka från kapitlet, Essä eller BPMN-övningar: samma läge, och samma
  // fråga igen obesvarad om en sådan anges, utan att urvalet ändras.
  useEffect(() => {
    const scope = params?.scope;
    if (partsMode) {
      const target = partForScope(scope);
      if (!target && !params?.questionId) return;
      if (target) {
        setSettings((prev) => ({
          ...prev,
          practicePart: { ...(prev.practicePart || {}), [course.id]: target.part },
          ...(target.oldMode ? { practiceOldMode: { ...(prev.practiceOldMode || {}), [course.id]: target.oldMode } } : {}),
        }));
      }
      const id = params?.questionId;
      const list = target?.oldMode === "ordagranna" ? examItems : course.questions;
      if (!id || !list.some((question) => question.id === id)) return;
      setCurrentId(id);
      if (restored.current?.id === id) return;
      setChosen(null);
      setRevealed(false);
      return;
    }
    if (scope !== "tenta" && scope !== "alla" && !params?.questionId) return;
    const tenta = scope === "tenta" && hasExamMode;
    if (hasExamMode && scope) {
      setSettings((prev) => ({
        ...prev,
        practiceScope: { ...(prev.practiceScope || {}), [course.id]: tenta ? "tenta" : "alla" },
      }));
    }
    const id = params?.questionId;
    const list = tenta ? examItems : course.questions;
    if (!id || !list.some((question) => question.id === id)) return;
    setCurrentId(id);
    // Samma fråga som den sparade: valet och rättningen står kvar.
    if (restored.current?.id === id) return;
    setChosen(null);
    setRevealed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetKey]);

  // Byte av delkurs eller urval: tillbaka till översikten. Byte av läge
  // och tentaurval gör det i sina egna handlers. Urvalet jämförs på
  // innehåll: förvalet från Läs skriver alltid en ny lista. Vid monteringen
  // (även StrictModes andra körning) har inget bytts, och den sparade eller
  // återupptagna frågan står kvar.
  const topicsKey = activeTopics.join(",");
  const scopeKeyRef = useRef(null);
  useEffect(() => {
    if (partsMode) return;
    const key = `${course.id}|${topicsKey}`;
    const changed = scopeKeyRef.current !== null && scopeKeyRef.current !== key;
    scopeKeyRef.current = key;
    if (presetTopicsRef.current !== null) {
      if (presetTopicsRef.current === topicsKey) presetTopicsRef.current = null;
      return;
    }
    if (!changed) return;
    setCurrentId(null);
    setConfirmReset(false);
  }, [course.id, topicsKey]);

  // Efter "Nästa fråga" eller ett val i rutnätet: visa början av frågan,
  // under den klistrade headern, och flytta fokus dit.
  useEffect(() => {
    if (!scrollToCard.current || !cardRef.current) return;
    scrollToCard.current = false;
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    const top = cardRef.current.getBoundingClientRect().top + window.scrollY - header - 12;
    if (top < window.scrollY) {
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    }
    cardRef.current.focus({ preventScroll: true });
  }, [currentId, served]);

  // Läs kapitlet frågan hör till; tillbakalänken där tar en till samma fråga.
  const currentChapterId = useMemo(() => chapterForQuestion(course, current), [course, current]);
  // Kapitlet bakom frågan ligger i Läs, eller i Moduler för delkurser som har
  // den fliken i stället (Verksamhetsarkitektur sedan 2026-11-22).
  const readView = course.views?.includes("las") ? "las" : course.views?.includes("moduler") ? "moduler" : null;
  const toChapter = useCallback(() => {
    if (!current || !currentChapterId || !readView) return;
    navigate(
      readView,
      { segment: "kompendium", chapterId: currentChapterId },
      {
        view: "ova",
        title: "Tillbaka till frågan",
        params: { questionId: current.id, scope: partsMode ? scopeForPart(part, examMode) : examMode ? "tenta" : "alla", nonce: Date.now() },
      },
    );
  }, [current, currentChapterId, navigate, examMode, readView, partsMode, part]);

  // "Visa i kompendiet": efter svaret, till stället i Läs där svaret
  // förklaras (lib/compendiumAnchor.js). Tillbakalänken tar en till samma
  // fråga med valet och rättningen kvar.
  const compendium = useMemo(() => compendiumTarget(course, current), [course, current]);
  const toCompendium = useCallback(() => {
    if (!current || !compendium) return;
    openInCompendium(navigate, compendium, {
      view: "ova",
      params: { questionId: current.id, scope: partsMode ? scopeForPart(part, examMode) : examMode ? "tenta" : "alla", nonce: Date.now() },
    });
  }, [current, compendium, navigate, examMode, partsMode, part]);

  // Körfrågorna finns också i BPMN-övningar, där svaret visar körningen
  // steg för steg.
  const toRun = useCallback(() => {
    if (!current?.run) return;
    navigate(
      "bpmn",
      { taskId: current.run, nonce: Date.now() },
      { view: "ova", title: "Tillbaka till frågan", params: { questionId: current.id, scope: "tenta", nonce: Date.now() } },
    );
  }, [current, navigate]);

  const toEssay = useCallback(
    (essayId) =>
      navigate(
        "essa",
        { essayId },
        { view: "ova", title: "Tillbaka till tentafrågorna", params: { scope: "tenta", nonce: Date.now() } },
      ),
    [navigate],
  );

  const confirm = useCallback(() => {
    if (revealed || chosen === null || !view || !current) return;
    setRevealed(true);
    const wasCorrect = isAccepted(view, chosen);
    // Svaret räknas alltid i lägets inlärning (answers med Statistik, eller
    // tentafragor); i Genomgång också i lägets varv.
    if (examMode) setExamAnswers((prev) => recordAnswer(prev, current.id, wasCorrect));
    else onAnswer(current.id, wasCorrect);
    if (passMode) setPasses((prev) => ({ ...prev, [passKey]: recordPass(prev[passKey], current.id, wasCorrect) }));
  }, [revealed, chosen, view, current, examMode, passMode, passKey, onAnswer]);

  // Förklarakort (kind "forklara"): "Kunde" räknas som rätt, "Kunde inte"
  // som fel, i samma svar och varv som frågorna.
  const grade = useCallback(
    (ok) => {
      if (revealed || !current) return;
      setChosen(ok ? 0 : 1);
      setRevealed(true);
      onAnswer(current.id, ok);
      if (passMode) setPasses((prev) => ({ ...prev, [passKey]: recordPass(prev[passKey], current.id, ok) }));
    },
    [revealed, current, passMode, passKey, onAnswer],
  );

  const setRequire = useCallback(
    (require) => {
      setSettings((prev) => ({
        ...prev,
        practiceRequire: { ...(prev.practiceRequire || {}), [passKey]: require },
      }));
      setCurrentId(null);
      setConfirmReset(false);
    },
    [setSettings, passKey],
  );
  // Börja om genomgången: bara lägets varv, aldrig inlärningens status.
  const restartPass = useCallback(() => {
    if (partsMode && !examMode && part !== "blandat") {
      // Delarna delar kursens varv: bara delens frågor börjar om.
      const ids = new Set(partQuestions.map((question) => question.id));
      setPasses((prev) => {
        const old = prev[passKey] ?? EMPTY_PASS;
        return {
          ...prev,
          [passKey]: {
            cleared: old.cleared.filter((id) => !ids.has(id)),
            wrong: Object.fromEntries(Object.entries(old.wrong).filter(([id]) => !ids.has(id))),
          },
        };
      });
    } else {
      setPasses((prev) => {
        const nextPasses = { ...prev };
        delete nextPasses[passKey];
        return nextPasses;
      });
    }
    setSettings((prev) => ({
      ...prev,
      practiceRecent: { ...(prev.practiceRecent || {}), [`${passKey}:pass`]: [] },
    }));
    setCurrentId(null);
    setConfirmReset(false);
  }, [setSettings, passKey, partsMode, examMode, part, partQuestions]);

  const pool = examMode ? examPoolUnique : filtered;
  const next = useCallback(() => serve(pool, includeDone), [serve, pool, includeDone]);
  const stop = useCallback(() => setCurrentId(null), []);
  // Ett val i rutnätet: just den frågan, även om den är klar.
  const pick = useCallback(
    (id) => {
      setIncludeDone(examProgress.done === examProgress.total);
      show(id, true);
    },
    [examProgress, show],
  );

  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!current) return;
      // Enter på en annan kontroll (zoomknapparna, växeln, Kör diagrammet,
      // länkar) tillhör den kontrollen; Svara och Nästa gör samma sak med
      // sitt eget klick. Pil höger tillhör den scrollbara diagramramen.
      // Svarsalternativen, kortet och sidan i övrigt har genvägarna.
      const control = event.target?.closest?.("button, a[href], [tabindex='0']");
      const foreign = control && !control.closest("[aria-label='Svarsalternativ']");
      const scrolls = Boolean(event.target?.closest?.("[tabindex='0']"));
      if (current.kind === "forklara") {
        if (!revealed || foreign || scrolls) return;
        if (event.key === "Enter" || event.key === "ArrowRight") {
          event.preventDefault();
          next();
        }
        return;
      }
      if (/^[1-9]$/.test(event.key) && Number(event.key) <= (view?.options.length ?? 4)) {
        if (revealed) return;
        event.preventDefault();
        setChosen(Number(event.key) - 1);
      } else if (event.key === "Enter") {
        if (foreign) return;
        event.preventDefault();
        if (revealed) next();
        else confirm();
      } else if (event.key === "ArrowRight") {
        if (!revealed || scrolls) return;
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [current, view, revealed, confirm, next]);

  if (!hasAll && !hasExamMode) {
    return (
      <div className="card max-w-3xl p-5 sm:p-6">
        <h1 className="font-display text-2xl">Öva</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/70">
          Frågebanken för den här delkursen är inte inlagd ännu. Under tiden
          finns kompendiet under Läs{course.views?.includes("sql") ? " och SQL-verkstaden under SQL" : ""}.
        </p>
      </div>
    );
  }

  const allDone = filtered.length > 0 && progress.done === progress.total;
  const singleChapter = byChapter && activeTopics.length === 1;

  // Kortets huvud: i Tentafrågor tentan, numret och poängen; annars kapitlet.
  // Står frågan på flera tentor visas alla ställen ("Ordinarie 4 · Omtenta 4
  // · Uppsamling 1"); på en tenta som förut ("Ordinarie tenta 21 nov 2025 ·
  // fråga 2(a)").
  const currentExam = examMode && current ? exams.find((exam) => exam.id === current.exam) : null;
  let counter;
  let tag;
  let groupName;
  if (currentExam) {
    const inExam = perExam[currentExam.id];
    const where = occurrences(examItems, current.id);
    const examOf = (id) => exams.find((exam) => exam.id === id);
    // En fråga på flera tentor räknas en gång: totalen över tentorna, inte per tenta.
    counter =
      where.length > 1
        ? `Klara: ${examProgress.done} av ${examProgress.total}`
        : `Klara: ${inExam.done} av ${inExam.total} i tentan${
            selectedExams.length > 1 ? ` · ${examProgress.done} av ${examProgress.total} totalt` : ""
          }`;
    tag = (
      <>
        <span
          className="rounded-full border border-brass/50 px-2.5 py-0.5 text-xs font-medium text-brass-text"
          title={where.length > 1 ? where.map((w) => `Fråga ${w.no} på ${examLabel(examOf(w.exam))}`).join(", ") : undefined}
        >
          {where.length > 1
            ? where.map((w) => `${examOf(w.exam).short.split(" ")[0]} ${w.no}`).join(" · ")
            : `${examLabel(currentExam)} · fråga ${current.no}`}
        </span>
        <span className="tabular text-ink/70">{pointsLabel(current)}</span>
      </>
    );
  } else if (current && partsMode) {
    const label = partLabel(course, current);
    const currentGroup = perGroup[keyOf(current)];
    const scopeWord = part === "blandat" ? "totalt" : "i delen";
    counter =
      part === "variant"
        ? `Klara: ${courseProgress.done} av ${courseProgress.total} varianter`
        : currentGroup
          ? `Klara: ${currentGroup.done} av ${currentGroup.total} i kapitlet · ${courseProgress.done} av ${courseProgress.total} ${scopeWord}`
          : undefined;
    tag = label ? (
      <span className="rounded-full border border-brass/50 px-2.5 py-0.5 text-xs font-medium text-brass-text">{label}</span>
    ) : null;
  } else if (current) {
    groupName = groups.find((group) => group.id === keyOf(current))?.name;
    const currentGroup = perGroup[keyOf(current)];
    counter = currentGroup
      ? `Klara: ${currentGroup.done} av ${currentGroup.total} i ${byChapter ? "kapitlet" : "ämnet"} · ${courseProgress.done} av ${courseProgress.total} totalt`
      : undefined;
  }
  const partName = partsMode ? (part === "blandat" ? "Alla tre delarna" : parts.find((item) => item.id === part)?.name) : null;
  const original = current?.variantOf ? (course.examBank || []).find((item) => item.id === current.variantOf) : null;

  const reset = () => {
    if (examMode) {
      setExamAnswers((prev) => clearAnswersFor(prev, examItems.map((item) => item.id)));
    } else {
      onResetPractice(partQuestions.map((question) => question.id));
    }
    const key = examMode ? `${course.id}:tenta` : course.id;
    setSettings((prev) => ({
      ...prev,
      practiceRecent: { ...(prev.practiceRecent || {}), [key]: [] },
    }));
    setCurrentId(null);
    setConfirmReset(false);
  };

  const layout = (
    <div className="space-y-6 lg:flex lg:items-start lg:gap-8 lg:space-y-0">
      <section className="card p-5 lg:sticky lg:top-36 lg:max-h-[calc(100vh-11rem)] lg:w-80 lg:shrink-0 lg:overflow-y-auto">
        <h1 className="font-display text-2xl">{title}</h1>

        {hasExamMode && !hasAll && (
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-brass-text">Tentafrågor</p>
        )}

        {partsMode && (
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] text-brass-text">{partName}</p>
        )}

        {partsMode && part === "variant" && (
          <div className="mt-3 flex rounded-[10px] border border-line bg-surface p-1" role="group" aria-label="Läge i Gamla tentor">
            {[
              { id: "varianter", label: "Varianter" },
              { id: "ordagranna", label: "Ordagranna" },
            ].map((segment) => {
              const active = segment.id === partInfo.oldMode;
              return (
                <button
                  key={segment.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => !active && setPart("variant", segment.id)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-[15px] transition-colors duration-150 ${
                    active ? "bg-pine font-medium text-paper hover:bg-pine-dark" : "text-ink hover:bg-pine/[0.08] hover:text-pine"
                  }`}
                >
                  {segment.label}
                </button>
              );
            })}
          </div>
        )}

        {hasExamMode && hasAll && !partsMode && (
          <div className="mt-3 flex rounded-[10px] border border-line bg-surface p-1" role="group" aria-label="Vilka frågor">
            {[
              { id: "alla", label: "Alla frågor" },
              { id: "tenta", label: "Tentafrågor" },
            ].map((segment) => {
              const active = (segment.id === "tenta") === examMode;
              return (
                <button
                  key={segment.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => !active && setScope(segment.id)}
                  className={`flex-1 rounded-md px-3 py-1.5 text-[15px] transition-colors duration-150 ${
                    active ? "bg-pine font-medium text-paper hover:bg-pine-dark" : "text-ink hover:bg-pine/[0.08] hover:text-pine"
                  }`}
                >
                  {segment.label}
                </button>
              );
            })}
          </div>
        )}

        <p className={`${hasExamMode && hasAll ? "mt-3" : "mt-1"} text-[15px] text-ink/70`}>
          {partsMode && part === "variant" && !examMode
            ? "Varianterna prövar samma begrepp som förra årets frågor, med nya formuleringar. Det är den här sortens frågor som kommer på tentan. "
            : ""}
          {examMode
            ? `${
                hasAll
                  ? partsMode
                    ? "Förra årets frågor ordagrant, med tentans nummer och poäng. Svaren här räknas för sig och påverkar inte resten av Öva eller Statistik."
                    : "Bara frågor som kommit på gamla tentor, med tentans nummer och poäng. Svaren här räknas för sig och påverkar inte resten av Öva eller Statistik."
                  : "Frågorna från de gamla tentorna, med tentans nummer, poäng och avdrag. En fråga som står på flera tentor räknas en gång. Kapitelfrågor tillkommer när kompendiet finns."
              }${passMode ? " Genomgång: ett rätt svar räcker, och fel kommer tillbaka tills det blivit rätt." : ""}`
            : passMode
              ? "Genomgång: ett rätt svar räcker för att en fråga ska vara avbetad. Svarar du fel kommer frågan tillbaka senare, tills du svarat rätt. Varvet räknas för sig och rör inte inlärningens status."
              : "En fråga är klar när du svarat rätt två gånger i rad. Fel kommer först, sedan obesvarade, sedan de som väntar på sitt andra rätt. Sluta när du vill — du fortsätter där du var."}
        </p>

        {/* Kravet gäller per läge: Alla frågor och Tentafrågor har var sitt. */}
        <div className="mt-4">
            <h3 className="mb-2 font-display text-lg">Krav</h3>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Krav för att en fråga ska vara klar">
              {[
                { id: "tva", label: "Inlärning: två rätt i rad" },
                { id: "ett", label: "Genomgång: ett rätt" },
              ].map((item) => {
                const on = (item.id === "ett") === passMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => !on && setRequire(item.id)}
                    className={`chip ${on ? "chip-on" : "hover:border-pine"}`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

        <button
          type="button"
          onClick={() => setFilterOpen(!filterOpen)}
          aria-expanded={filterOpen}
          className={partsMode && part === "variant" && !examMode ? "btn-secondary mt-4 hidden" : "btn-secondary mt-4 sm:hidden"}
        >
          {filterOpen
            ? "Dölj urval"
            : examMode
              ? "Välj tenta och ordning"
              : byChapter
                ? "Välj kapitel och ordning"
                : "Välj ämne och ordning"}
        </button>

        <div className={filterOpen && !(partsMode && part === "variant" && !examMode) ? "mt-5" : "mt-5 hidden"}>
          {examMode ? (
            <TopicFilter
              topics={exams.map((exam) => ({ id: exam.id, name: exam.short }))}
              label="Tentor"
              selected={activeExams}
              counts={perExam}
              onChange={(ids) => {
                setSettings((prev) => ({
                  ...prev,
                  practiceExams: { ...(prev.practiceExams || {}), [course.id]: ids },
                }));
                setCurrentId(null);
              }}
            />
          ) : (
            <>
              <TopicFilter
                topics={partGroups}
                label={byChapter ? "Kapitel" : "Ämnen"}
                selected={activeTopics}
                counts={perGroup}
                onChange={setTopics}
              />
              {partsMode && part === "bok" && focusIds.size > 0 && (
                <button
                  type="button"
                  className="btn-quiet mt-2 px-0 text-sm"
                  onClick={() => setTopics(partGroups.filter((group) => focusIds.has(group.id)).map((group) => group.id))}
                >
                  Bara fokuskapitlen
                </button>
              )}
            </>
          )}
        </div>

        <div className={filterOpen ? "mt-5" : "mt-5 hidden"}>
          <h3 className="mb-2 font-display text-lg">Ordning</h3>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Ordning">
            {(examMode
              ? [
                  { id: "grupp", label: "I tentans ordning" },
                  { id: "blandat", label: "Blandat" },
                ]
              : [
                  { id: "blandat", label: "Blandat" },
                  { id: "grupp", label: byChapter ? "Kapitel för kapitel" : "Ämne för ämne" },
                ]
            ).map((item) => {
              const on = (examMode ? examOrder : order) === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setSettings((prev) =>
                      examMode
                        ? {
                            ...prev,
                            practiceExamOrder: {
                              ...(prev.practiceExamOrder || {}),
                              [course.id]: item.id === "grupp" ? "tenta" : "blandat",
                            },
                          }
                        : { ...prev, practiceOrder: item.id },
                    )
                  }
                  aria-pressed={on}
                  className={`chip ${on ? "chip-on" : "hover:border-pine"}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-sm text-ink/65">
            {examMode
              ? examOrder === "grupp"
                ? "Obesvarade frågor kommer i tentans ordning, tenta för tenta."
                : "Obesvarade frågor kommer blandat."
              : order === "grupp"
                ? `Obesvarade frågor kommer i samma ordning som ${byChapter ? "kapitlen i Läs" : "ämnena"}.`
                : "Obesvarade frågor kommer blandat."}
          </p>
        </div>

        {/* Enda vägen att nollställa: tydlig knapp med bekräftelse, per delkurs och läge. */}
        <div className={filterOpen ? "mt-6 border-t border-line pt-4" : "mt-6 hidden"}>
          {passMode ? (
            confirmReset ? (
              <div>
                <p className="text-sm text-ink/70">
                  {examMode
                    ? `Genomgången av tentafrågorna för ${course.name} börjar om från noll. Inlärningens status${course.choiceExams?.length ? " och fliken Tenta" : ""} rörs inte.`
                    : partsMode && part !== "blandat"
                      ? `Genomgången av ${partName.toLowerCase()} börjar om från noll. Inlärningens status och de andra delarna rörs inte.`
                      : `Genomgången för ${course.name} börjar om från noll. Inlärningens status, Statistik och Tentafrågor rörs inte.`}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button type="button" className="btn-secondary" onClick={restartPass}>
                    Ja, börja om
                  </button>
                  <button type="button" className="btn-quiet" onClick={() => setConfirmReset(false)}>
                    Avbryt
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" className="btn-quiet px-0 text-sm" onClick={() => setConfirmReset(true)}>
                Börja om genomgången
              </button>
            )
          ) : confirmReset ? (
            <div>
              <p className="text-sm text-ink/70">
                {examMode
                  ? `Alla svar i Tentafrågor för ${course.name} raderas.${hasAll ? " Resten av Öva och Statistik rörs inte." : ""}${course.choiceExams?.length ? " Tentorna i fliken Tenta rörs inte." : ""}`
                  : partsMode
                    ? `Alla svar och all klar-status i ${part === "blandat" ? "alla tre delarna" : partName.toLowerCase()} raderas. Läsning${part === "blandat" ? "" : ", de andra delarna"} och förra årets ordagranna frågor rörs inte.`
                    : `Alla svar och all klar-status för ${course.name} raderas. Läsning och SQL-övningar rörs inte${hasExamMode ? ", och inte heller Tentafrågor" : ""}.`}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button type="button" className="btn-secondary" onClick={reset}>
                  Ja, nollställ
                </button>
                <button type="button" className="btn-quiet" onClick={() => setConfirmReset(false)}>
                  Avbryt
                </button>
              </div>
            </div>
          ) : (
            <button type="button" className="btn-quiet px-0 text-sm" onClick={() => setConfirmReset(true)}>
              {examMode
                ? "Nollställ tentafrågorna"
                : partsMode
                  ? `Nollställ ${part === "blandat" ? "alla tre delarna" : partName.toLowerCase()}`
                  : `Nollställ övningsläget för ${course.name}`}
            </button>
          )}
        </div>
      </section>

      <div className="min-w-0 flex-1 space-y-6">
        {!current && examMode && (
          <PastExamOverview
            exams={selectedExams}
            items={examPool}
            answers={examActive}
            pass={passMode}
            note={course.pastExamNote}
            heading={partsMode ? "Gamla tentor, ordagranna" : undefined}
            onPick={pick}
            onStart={(withDone) => serve(examPoolUnique, withDone, true)}
            onEssay={navigate && course.views?.includes("essa") ? toEssay : null}
          />
        )}

        {!current && !examMode && (
          <section className="card mx-auto w-full max-w-reading p-5 sm:p-7">
            <p className="text-sm text-ink/65">
              {partsMode
                ? `${partName}${activeTopics.length ? ` · ${activeTopics.map((id) => groups.find((group) => group.id === id)?.name).join(", ")}` : ""}`
                : activeTopics.length === 0
                  ? "Hela delkursen"
                  : activeTopics.map((id) => groups.find((group) => group.id === id)?.name).join(", ")}
            </p>
            <h2 className="tabular mt-1 font-display text-3xl">
              {progress.done} av {progress.total} {passMode ? "avbetade" : "klara"}
            </h2>
            {passMode && (
              <p className="tabular mt-1 text-[15px] text-ink/70">
                Genomgång · {progress.total - progress.done} kvar{redo ? `, varav ${redo} att göra om efter fel` : ""}
              </p>
            )}
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div
                className="h-full rounded-full bg-pine"
                style={{ width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%` }}
              />
            </div>

            {/* Kapitelraderna visar var man står; urvalet görs i sidopanelen. */}
            <ul className="mt-5 space-y-1.5">
              {groups
                .filter((group) => activeTopics.length === 0 || activeTopics.includes(group.id))
                .filter((group) => perGroup[group.id]?.total > 0)
                .map((group) => {
                  const entry = perGroup[group.id];
                  return (
                    <li key={group.id} className="flex items-center gap-3 text-[15px]">
                      <span className="min-w-0 flex-1 truncate">{group.name}</span>
                      <span className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-line" aria-hidden="true">
                        <span
                          className="block h-full rounded-full bg-pine"
                          style={{ width: `${(entry.done / entry.total) * 100}%` }}
                        />
                      </span>
                      <span className="tabular w-12 shrink-0 text-right text-sm text-ink/65">
                        {entry.done}/{entry.total}
                      </span>
                    </li>
                  );
                })}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {filtered.length === 0 ? (
                <p className="text-[15px] text-ink/70">Inga frågor i urvalet. Välj fler kapitel.</p>
              ) : allDone && passMode ? (
                <>
                  <span className="text-[15px] text-ink/80">
                    Genomgången är klar: du har svarat rätt på alla {progress.total}.
                  </span>
                  <button type="button" className="btn-secondary" onClick={restartPass}>
                    Börja om genomgången
                  </button>
                </>
              ) : allDone ? (
                <>
                  <button type="button" className="btn-primary" onClick={() => serve(filtered, true)}>
                    Fortsätt öva
                  </button>
                  {navigate && readView && (
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() =>
                        navigate(readView, {
                          segment: "kompendium",
                          chapterId: singleChapter ? activeTopics[0] : null,
                        })
                      }
                    >
                      {readView === "moduler"
                        ? singleChapter
                          ? "Tillbaka till modulen"
                          : "Tillbaka till Moduler"
                        : singleChapter
                          ? "Tillbaka till kapitlet"
                          : "Tillbaka till Läs"}
                    </button>
                  )}
                  <span className="text-sm text-ink/65">
                    Alla frågor i urvalet är klara. Svarar du fel på en klar fråga blir den ofärdig igen.
                  </span>
                </>
              ) : (
                <button type="button" className="btn-primary" onClick={() => serve(filtered, false)}>
                  {passMode ? (progress.done || redo ? "Fortsätt genomgången" : "Starta genomgången") : "Fortsätt öva"}
                </button>
              )}
            </div>
          </section>
        )}

        {current && view && (
          <ProgressBar
            label={`${partsMode ? `${examMode ? "Gamla tentor, ordagranna" : partName} · ` : examMode ? "Tentafrågor · " : ""}${passMode ? "Genomgång" : "Inlärning"}`}
            done={examMode ? examProgress.done : progress.done}
            total={examMode ? examProgress.total : progress.total}
            redo={examMode ? examRedo : redo}
            pass={passMode}
          />
        )}

        {current && view && current.kind === "forklara" && (
          <div ref={cardRef} tabIndex={-1} className="focus:outline-none">
            <ExplainCard
              key={`${current.id}:${served}`}
              card={current}
              drafts={drafts}
              revealed={revealed}
              chosen={chosen}
              onGrade={grade}
              topicName={groupName}
              counter={counter}
            >
              <div className="flex flex-wrap items-center gap-3">
                {revealed && (
                  <button type="button" className="btn-primary" onClick={next}>
                    Nästa fråga
                  </button>
                )}
                {navigate && currentChapterId && readView && (
                  <button type="button" className="btn-secondary" onClick={toChapter}>
                    {readView === "moduler" ? "Tillbaka till modulen" : "Tillbaka till kapitlet"}
                  </button>
                )}
                <button type="button" className="btn-quiet" onClick={stop}>
                  Klar för nu
                </button>
                {revealed && <span className="text-sm text-ink/65">Tangentbord: Enter eller → nästa.</span>}
              </div>
            </ExplainCard>
          </div>
        )}

        {current && view && current.kind !== "forklara" && (
          <div ref={cardRef} tabIndex={-1} className="focus:outline-none">
            <QuestionCard
              question={current}
              view={view}
              chosen={chosen}
              revealed={revealed}
              onChoose={setChosen}
              topicName={groupName}
              counter={counter}
              tag={tag}
              zoomable
            >
              <div className="flex flex-wrap items-center gap-3">
                {!revealed ? (
                  <button type="button" className="btn-primary" disabled={chosen === null} onClick={confirm}>
                    Svara
                  </button>
                ) : (
                  <button type="button" className="btn-primary" onClick={next}>
                    {examMode ? "Nästa tentafråga" : "Nästa fråga"}
                  </button>
                )}
                {revealed && examMode && current.run && navigate && course.views?.includes("bpmn") && (
                  <button type="button" className="btn-secondary" onClick={toRun}>
                    Kör diagrammet i BPMN-övningar
                  </button>
                )}
                {navigate && revealed && compendium ? (
                  <button type="button" className="btn-secondary" onClick={toCompendium}>
                    Visa i kompendiet
                  </button>
                ) : (
                  navigate && currentChapterId && readView && (
                    <button type="button" className="btn-secondary" onClick={toChapter}>
                      {readView === "moduler" ? "Tillbaka till modulen" : "Tillbaka till kapitlet"}
                    </button>
                  )
                )}
                {revealed && original && (
                  <button type="button" className="btn-secondary" aria-expanded={showOriginal} onClick={() => setShowOriginal(!showOriginal)}>
                    {showOriginal ? "Dölj originalfrågan" : "Visa originalfrågan"}
                  </button>
                )}
                <button type="button" className="btn-quiet" onClick={stop}>
                  {examMode ? "Till översikten" : "Klar för nu"}
                </button>
                <span className="text-sm text-ink/65">
                  Tangentbord: 1–{view.options.length} väljer, Enter bekräftar, → nästa.
                </span>
              </div>
              {revealed && original && showOriginal && (
                <div className="mt-4 rounded-lg border border-line bg-surface p-4 text-[15px]">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass-text">Förra årets fråga</p>
                  <p className="mt-1 font-medium">{original.question}</p>
                  <ol className="mt-2 list-decimal space-y-1 pl-5">
                    {original.options.map((option, index) => {
                      const right = [].concat(original.correct).includes(index);
                      return (
                        <li key={index} className={right ? "font-medium text-correct" : "text-ink/80"}>
                          {option.text}
                          {right && <span className="sr-only"> (rätt svar)</span>}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}
            </QuestionCard>
          </div>
        )}

        {singleChapter && !examMode && extraBlocks?.[activeTopics[0]] && (
          <div className="mt-8">{extraBlocks[activeTopics[0]]}</div>
        )}
      </div>
    </div>
  );

  if (!partsMode) return layout;
  // Säkerhet: tentans tre delar överst, i tentans ordning.
  return (
    <div className="space-y-6">
      <PartPicker
        parts={parts}
        active={part}
        oldMode={partInfo.oldMode}
        stats={partStats}
        onSelect={(next) => next !== part && setPart(next)}
      />
      {layout}
    </div>
  );
}
