// Öva efter tentans delar (Säkerhet, 29 nov 2026). En delkurs med
// `practiceParts: true` och `yearExam` i manifestet visar Öva som tentans
// tre flervalsdelar i stället för Alla frågor / Tentafrågor:
//
//   "variant"     Gamla tentor: två lägen, Varianter (frågor med variantOf,
//                 den sortens frågor som kommer på tentan) och Ordagranna
//                 (förra årets frågor, det gamla läget Tentafrågor med sin
//                 egen lagring sysb23:tentafragor)
//   "forelasning" Föreläsningarna (utom varianter)
//   "bok"         Bokkapitlen (utom varianter)
//   "blandat"     alla tre flervalsdelarna blandade, för repetition
//
// Indelningen är examPartOf i lib/yearExam.js, samma som provtentans pooler.
// Antal och poäng per del kommer ur yearExam.sections. Essäerna finns inte i
// Öva. Alla andra delkurser har inget av detta: hasPracticeParts är falskt
// och Öva ser ut och fungerar som förut.
//
// Lagringen (sysb23:settings via lib/storage.js): practicePart[kurs] = del,
// practiceOldMode[kurs] = "varianter" | "ordagranna", practicePartTopics
// ["kurs:del"] = kapitelfiltret. Det gamla practiceScope migreras när inget
// nytt val finns: "tenta" → Gamla tentor, Ordagranna; "alla" → blandat.
// Svaren ligger kvar per fråge-id (answers och tentafragor), och genomgången
// är densamma som förut: kursens varv för Öva-frågorna, "kurs:tenta" för de
// ordagranna.
import { examPartOf } from "./yearExam.js";

export const PART_IDS = ["variant", "forelasning", "bok"];
const MODES = ["variant", "forelasning", "bok", "blandat"];

const PART_INFO = {
  variant: { name: "Gamla tentor", question: "Variant av förra årets fråga" },
  forelasning: { name: "Föreläsningarna", question: "Föreläsningsfråga" },
  bok: { name: "Bokkapitlen", question: "Bokfråga" },
};

export function hasPracticeParts(course) {
  return Boolean(course?.practiceParts && course?.yearExam);
}

// Delarna i tentans ordning: [{ id, name, question, count, points }].
export function practiceParts(course) {
  if (!hasPracticeParts(course)) return [];
  return PART_IDS.map((id) => {
    const section = course.yearExam.sections.find((item) => item.pool === id);
    return { id, ...PART_INFO[id], count: section?.count ?? 0, points: section?.points ?? 0 };
  });
}

// Vald del och läge i Gamla tentor, med migrering av practiceScope.
export function partState(course, settings) {
  if (!hasPracticeParts(course)) return null;
  const scope = settings.practiceScope?.[course.id];
  const saved = settings.practicePart?.[course.id];
  const part = MODES.includes(saved) ? saved : scope === "alla" ? "blandat" : "variant";
  const savedMode = settings.practiceOldMode?.[course.id];
  const oldMode =
    savedMode === "varianter" || savedMode === "ordagranna" ? savedMode : scope === "tenta" ? "ordagranna" : "varianter";
  return { part, oldMode };
}

// Öva-frågorna i en del (de ordagranna tentafrågorna ligger i pastExams).
export function questionsInPart(course, part) {
  if (part === "blandat") return course.questions || [];
  const partOf = examPartOf(course);
  return (course.questions || []).filter((question) => partOf(question) === part);
}

// Delen en fråga hör till.
export function partOfQuestion(course, question) {
  return question ? examPartOf(course)(question) : null;
}

// Nyckeln för kapitelfiltret per del.
export const partTopicsKey = (course, part) => `${course.id}:${part}`;

// Kapitelfiltret för en del. Utan eget val gäller det gamla gemensamma
// urvalet (practiceTopics), begränsat till delens kapitel.
export function partTopics(settings, course, part, groupIds) {
  const own = settings.practicePartTopics?.[partTopicsKey(course, part)];
  const list = Array.isArray(own) ? own : settings.practiceTopics || [];
  return list.filter((id) => groupIds.includes(id));
}

// Delen för en lista kapitel ("Öva på detta kapitel", Begrepp → Öva): alla
// föreläsningar → Föreläsningarna, alla bokkapitel → Bokkapitlen, annars
// blandat.
export function partForChapters(course, chapterIds) {
  const kinds = new Set(
    chapterIds.map((id) => (course.chapters || []).find((chapter) => chapter.id === id)?.kind).filter(Boolean),
  );
  if (kinds.size === 1) {
    const [kind] = kinds;
    if (kind === "forelasning" || kind === "bok") return kind;
  }
  return "blandat";
}

// Tillbakalänkarnas scope (Visa i kompendiet, Tillbaka till frågan) ↔ del.
export function scopeForPart(part, examMode) {
  return examMode ? "tenta" : part;
}

export function partForScope(scope) {
  if (scope === "tenta") return { part: "variant", oldMode: "ordagranna" };
  if (scope === "variant") return { part: "variant", oldMode: "varianter" };
  if (scope === "forelasning" || scope === "bok" || scope === "blandat") return { part: scope };
  if (scope === "alla") return { part: "blandat" };
  return null;
}

// Kortets etikett: del, kapitel och poäng, t.ex. "Bokfråga · Kapitel 4
// Access control · 5 p på tentan" eller "Variant av förra årets fråga · 3 p
// på tentan".
export function partLabel(course, question) {
  const part = partOfQuestion(course, question);
  const info = practiceParts(course).find((item) => item.id === part);
  if (!info) return null;
  const chapterOf = Object.fromEntries((course.topics || []).map((topic) => [topic.id, topic.chapter]));
  const chapter = (course.chapters || []).find((item) => item.id === (question.chapter ?? chapterOf[question.topic]));
  let where = null;
  if (chapter && part === "bok") where = `${chapter.label.replace(/^Bokens kapitel/, "Kapitel")} ${chapter.title.split(":")[0]}`;
  else if (chapter && part === "forelasning") where = chapter.label;
  return [info.question, where, `${info.points} p på tentan`].filter(Boolean).join(" · ");
}
