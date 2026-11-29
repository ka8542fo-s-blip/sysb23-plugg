// Säkerhet på engelska (29 nov 2026): de engelska texterna, samlade i den
// form lib/courseLanguage.js lägger över den svenska delkursen. En fil per
// kapitel, med kapitlets text, ämne (keyPoints, pitfalls), ordlista och
// förklaringarna i Öva, allt nycklat på samma id som på svenska. Kapitel
// som saknas här visas på svenska med en notis.
//
// Nytt översatt kapitel = en fil här (samma form som fo1.js) och en rad i
// CHAPTERS. Testet scripts/sakerhet-engelska.test.mjs jämför varje fil med
// den svenska texten.
import * as summary from "./summary.js";
import * as fo1 from "./fo1.js";
import * as fo2 from "./fo2.js";
import * as alm from "./alm.js";

const CHAPTERS = [fo1, fo2, alm];

export const en = {
  intro: summary.intro,
  examNote: summary.examNote,
  chapters: Object.fromEntries([summary, ...CHAPTERS].map((m) => [m.chapter.id, m.chapter])),
  topics: Object.fromEntries(CHAPTERS.map((m) => [m.topic.id, m.topic])),
  glossary: Object.assign({}, ...CHAPTERS.map((m) => m.glossary)),
  questions: Object.assign({}, ...CHAPTERS.map((m) => m.questions)),
};
