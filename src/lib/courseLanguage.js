// Språk per delkurs (Säkerhet på engelska, 29 nov 2026). En delkurs med `en`
// i manifestet kan visas på engelska. localizeCourse lägger de engelska
// texterna över de svenska på ett enda ställe (App, där delkursen hämtas),
// så att Läs, Öva, sökningen, ordlistan och uppläsningen får den engelska
// texten utan ändringar i varje vy. Saknas en engelsk text visas den
// svenska, och kapitlet märks `untranslated`.
//
// Id:na är desamma i båda språken, så lästa kapitel, Öva-status och sparade
// svar påverkas inte av ett språkbyte. Valet sparas per delkurs i
// sysb23:sprak (KEYS.language) och gäller tills man byter.
//
// `en` har formen (se src/data/sakerhet/en/index.js):
//   { intro, examNote, chapters: { [kapitelId]: { label, examArea, title, lead, sources, body } },
//     topics: { [ämnesId]: { name, summary, keyPoints, pitfalls } },
//     glossary: { [term]: definition },
//     questions: { [frågeId]: [förklaring per alternativ] },
//     examBank: { [frågeId]: { options?: [förklaring per alternativ], explanation?, note? } } }
import { createContext, useContext } from "react";

const CHAPTER_FIELDS = ["label", "examArea", "title", "lead", "sources", "body"];
const TOPIC_FIELDS = ["name", "summary", "keyPoints", "pitfalls"];

export function hasEnglish(course) {
  return Boolean(course?.en);
}

function pick(source, fields) {
  const out = {};
  for (const field of fields) if (source[field] !== undefined) out[field] = source[field];
  return out;
}

function localizeChapter(chapter, text) {
  if (!text) return { ...chapter, lang: "sv", untranslated: true };
  return { ...chapter, ...pick(text, CHAPTER_FIELDS), lang: "en" };
}

// En fråga: en lista är förklaringarna per alternativ, ett objekt kan också
// ha frågans förklaring och notis (tentafrågorna).
function localizeQuestion(question, text) {
  if (!text) return question;
  const explains = Array.isArray(text) ? text : text.options;
  const out = { ...question };
  if (explains && question.options) {
    out.options = question.options.map((option, i) =>
      explains[i] !== undefined ? { ...option, explain: explains[i] } : option,
    );
  }
  if (!Array.isArray(text)) Object.assign(out, pick(text, ["explanation", "note"]));
  return out;
}

const cache = new WeakMap();

export function localizeCourse(course, lang) {
  if (lang !== "en" || !course?.en) return course;
  const cached = cache.get(course);
  if (cached) return cached;
  const en = course.en;
  const chapters = en.chapters || {};
  const localized = {
    ...course,
    lang: "en",
    chapters: course.chapters?.map((chapter) => localizeChapter(chapter, chapters[chapter.id])),
    summary: course.summary ? localizeChapter(course.summary, chapters[course.summary.id]) : course.summary,
    readingIntro: en.intro ?? course.readingIntro,
    examNote: en.examNote ?? course.examNote,
    topics: course.topics?.map((topic) =>
      en.topics?.[topic.id] ? { ...topic, ...pick(en.topics[topic.id], TOPIC_FIELDS) } : topic,
    ),
    glossary: course.glossary?.map((entry) =>
      en.glossary?.[entry.term] ? { ...entry, definition: en.glossary[entry.term] } : entry,
    ),
    questions: course.questions?.map((question) => localizeQuestion(question, en.questions?.[question.id])),
    examBank: course.examBank?.map((question) => localizeQuestion(question, en.examBank?.[question.id])),
  };
  cache.set(course, localized);
  return localized;
}

// Språket och växeln i hela appen: { lang, setLang, available }.
export const LanguageContext = createContext({ lang: "sv", setLang: () => {}, available: false });

export function useLanguage() {
  return useContext(LanguageContext);
}
