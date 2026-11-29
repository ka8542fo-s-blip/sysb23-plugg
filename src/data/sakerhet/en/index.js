// Kompendiet på engelska (Säkerhet, 29 nov 2026): sammanfattningen och
// kapitlen (titel, ingress, löptext) samt kompendiets intro och tentainfo-
// rutan, i den form lib/courseLanguage.js använder. En fil per kapitel,
// nycklad på samma id som på svenska. Bara kompendiet finns på engelska;
// allt annat på sajten är alltid svenska.
//
// Nytt kapitel = en fil här (samma form som fo1.js) och en rad i FILES.
// Testet scripts/sakerhet-engelska.test.mjs jämför varje fil med den
// svenska texten.
import * as summary from "./summary.js";
import * as fo1 from "./fo1.js";
import * as fo2 from "./fo2.js";
import * as alm from "./alm.js";
import * as fo4 from "./fo4.js";
import * as bok1 from "./bok1.js";
import * as bok2 from "./bok2.js";
import * as bok3 from "./bok3.js";
import * as bok4 from "./bok4.js";
import * as bok5 from "./bok5.js";
import * as bok6 from "./bok6.js";
import * as bok7 from "./bok7.js";
import * as bok8 from "./bok8.js";
import * as bok9 from "./bok9.js";
import * as bok10 from "./bok10.js";
import * as bok13 from "./bok13.js";
import * as bok14 from "./bok14.js";
import * as bok15 from "./bok15.js";
import * as bok16 from "./bok16.js";
import * as bok17 from "./bok17.js";
import * as bok19 from "./bok19.js";

// I läsordning: sammanfattningen, föreläsningarna, sedan bokens kapitel.
const FILES = [summary, fo1, fo2, alm, fo4, bok1, bok2, bok3, bok4, bok5, bok6, bok7, bok8, bok9, bok10, bok13, bok14, bok15, bok16, bok17, bok19];

export const en = {
  intro: summary.intro,
  examNote: summary.examNote,
  chapters: Object.fromEntries(FILES.map((m) => [m.chapter.id, m.chapter])),
};
