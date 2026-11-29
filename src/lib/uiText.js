// Gränssnittets etiketter på svenska och engelska, för delkurser som kan
// visas på engelska (lib/courseLanguage.js, Säkerhet). Övriga delkurser är
// alltid på svenska. uiText(course.lang) ger rätt uppsättning; saknas en
// engelsk etikett används den svenska.
const sv = {
  readFirst: "Läs först",
  chapterOf: (number, total) => `Kapitel ${number} av ${total}`,
  minutesReading: (minutes) => `${minutes} min läsning`,
  teacherPoints: "Läraren pekar ut inför tentan:",
  listen: "▶ Lyssna på kapitlet",
  listenHere: "Lyssna härifrån",
  speed: "Hastighet",
  speedLabel: "Uppläsningshastighet",
  voiceTerm: "Naturligare röst",
  voiceTip:
    "Rösten kommer gratis från din webbläsare och ditt system. Naturligast idag: Microsoft Edge har neurala svenska röster inbyggda. På macOS och iOS kan du ladda ner en förbättrad svensk röst under Inställningar → Hjälpmedel → Uppläst innehåll → Systemröst/Röster — starta sedan om webbläsaren så väljs den automatiskt. Uppläsningen sker helt lokalt, inget skickas någonstans.",
  noVoice: "Ingen svensk röst hittades i webbläsaren — uttalet kan bli fel.",
  topicsInChapter: "Ämnen i kapitlet:",
  inThisChapter: "I detta kapitel",
  hideContents: "Dölj innehållet",
  keyPoints: "Kärnan i korthet",
  pitfalls: "Se upp för",
  markRead: "Markera som läst",
  markedRead: "✓ Läst — markera som oläst",
  practiseChapter: "Öva på detta kapitel",
  prevChapter: "← Föregående kapitel",
  nextChapter: "Nästa kapitel →",
  contents: "← Innehållsförteckning",
  keyboard:
    "Tangentbord: J/K scrollar, N/P byter kapitel, Esc tar dig tillbaka till innehållsförteckningen. Mellanslag pausar uppläsningen.",
  untranslated: "",
  pause: "❚❚ Pausa",
  resume: "▶ Fortsätt",
  stop: "◼ Stoppa",
  pillHint: "mellanslag pausar · klicka på ett stycke för att hoppa dit",
  statusRead: "✓ Läst",
  statusReading: "Pågående",
  statusUnread: "Oläst",
  outsideExam: "Utanför tentan",
  teacherFocus: "Lärarens fokus",
  source: (source) => `Källa: ${source}`,
  chaptersRead: (read, total) => `${read} av ${total} kapitel lästa`,
  readingProgress: (percent) => `Läsprogress: ${percent} procent.`,
  startReading: "Börja läsa",
  continueReading: "Fortsätt läsa",
  summaryTitle: "Sammanfattning",
  aboutMinutes: (minutes) => `ca ${minutes} min`,
};

const en = {
  readFirst: "Read first",
  chapterOf: (number, total) => `Chapter ${number} of ${total}`,
  minutesReading: (minutes) => `${minutes} min read`,
  teacherPoints: "The teacher highlights for the exam:",
  listen: "▶ Listen to the chapter",
  listenHere: "Listen from here",
  speed: "Speed",
  speedLabel: "Reading speed",
  voiceTerm: "More natural voice",
  voiceTip:
    "The voice comes free with your browser and operating system. Most natural today: Microsoft Edge has built-in neural English voices. On macOS and iOS you can download an enhanced English voice under Settings → Accessibility → Spoken Content → System Voice/Voices, then restart the browser and it is chosen automatically. Reading aloud happens entirely on your device; nothing is sent anywhere.",
  noVoice: "No English voice was found in the browser, so the pronunciation may be wrong.",
  topicsInChapter: "Topics in this chapter:",
  inThisChapter: "In this chapter",
  hideContents: "Hide contents",
  keyPoints: "Key points",
  pitfalls: "Watch out for",
  markRead: "Mark as read",
  markedRead: "✓ Read — mark as unread",
  practiseChapter: "Practise this chapter",
  prevChapter: "← Previous chapter",
  nextChapter: "Next chapter →",
  contents: "← Contents",
  keyboard:
    "Keyboard: J/K scroll, N/P change chapter, Esc takes you back to the contents. Space pauses reading aloud.",
  untranslated: "This chapter is not yet available in English, so it is shown in Swedish.",
  pause: "❚❚ Pause",
  resume: "▶ Resume",
  stop: "◼ Stop",
  pillHint: "space pauses · click a paragraph to jump there",
  statusRead: "✓ Read",
  statusReading: "In progress",
  statusUnread: "Unread",
  outsideExam: "Not on the exam",
  teacherFocus: "Teacher's focus",
  source: (source) => `Source: ${source}`,
  chaptersRead: (read, total) => `${read} of ${total} chapters read`,
  readingProgress: (percent) => `Reading progress: ${percent} percent.`,
  startReading: "Start reading",
  continueReading: "Continue reading",
  summaryTitle: "Summary",
  aboutMinutes: (minutes) => `about ${minutes} min`,
};

const enWithFallback = { ...sv, ...en };

export function uiText(lang) {
  return lang === "en" ? enWithFallback : sv;
}
