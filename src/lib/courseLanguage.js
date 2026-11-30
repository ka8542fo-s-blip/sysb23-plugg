// Kompendiet på engelska (Säkerhet, 29 nov 2026). Bara KOMPENDIET kan visas
// på engelska: sammanfattningen och kapitlen (titel, ingress och löptext med
// tabeller, och sedan 30 nov rutorna Kärnan i korthet och Se upp för under
// kapitlet) samt kompendiets översiktstext och tentainfo-rutan i Läs. Allt
// annat är alltid svenska: flikarna och gränssnittet, Öva, Begrepp,
// Ordlistan, Essä, Tenta, Uppgifter, Hem och Schema.
//
// Växeln (components/LanguageToggle.jsx) sitter i Läs › Kompendium, i
// översikten och vid kapitlet bredvid "Lyssna på kapitlet". Valet sparas per
// delkurs i sysb23:sprak (KEYS.language) och gäller tills man byter. Id:na
// och ankarna är desamma i båda språken (de engelska rubrikerna bär den
// svenska rubrikens id), så lästa kapitel och "Visa i kompendiet" fungerar
// oavsett språk. Uppläsningen läser engelsk text med engelsk röst.
//
// `en` i manifestet (src/data/sakerhet/en/index.js):
//   { intro, examNote, chapters: { [kapitelId]: { title, lead, body, boxes } } }
// `boxes` är rutorna under kapitlet: { [ämnesId]: { keyPoints, pitfalls } },
// samma punkter i samma ordning som ämnets svenska (ChapterView). Begrepp
// och Öva visar fortfarande ämnenas svenska punkter.
import { createContext, useContext } from "react";

const CHAPTER_FIELDS = ["title", "lead", "body", "boxes"];

export function hasEnglish(course) {
  return Boolean(course?.en);
}

function localizeChapter(chapter, text) {
  if (!text) return { ...chapter, lang: "sv" };
  const out = { ...chapter, lang: "en" };
  for (const field of CHAPTER_FIELDS) if (text[field] !== undefined) out[field] = text[field];
  return out;
}

const cache = new WeakMap();

// Kompendiet i det valda språket: { chapters, summary, intro, examNote, lang }.
// Id, nummer, ämnen, lästid och allt annat i kapitlen står kvar.
export function compendiumIn(course, lang) {
  const swedish = {
    chapters: course?.chapters || [],
    summary: course?.summary || null,
    intro: course?.readingIntro || "",
    examNote: course?.examNote,
    lang: "sv",
  };
  if (lang !== "en" || !course?.en) return swedish;
  const cached = cache.get(course);
  if (cached) return cached;
  const en = course.en;
  const english = {
    chapters: swedish.chapters.map((chapter) => localizeChapter(chapter, en.chapters?.[chapter.id])),
    summary: swedish.summary && localizeChapter(swedish.summary, en.chapters?.[swedish.summary.id]),
    intro: en.intro ?? swedish.intro,
    examNote: en.examNote ?? swedish.examNote,
    lang: "en",
  };
  cache.set(course, english);
  return english;
}

// Kompendiets språk i appen: { lang, setLang, available }. App håller valet.
export const LanguageContext = createContext({ lang: "sv", setLang: () => {}, available: false });

export function useLanguage() {
  return useContext(LanguageContext);
}
