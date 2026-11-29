// Uppläsningens röstval (useReadAloud.js), utan val i gränssnittet. Ren
// funktion av webbläsarens röstlista, så att den går att testa.

// Svenska: Edges neurala röster ("Natural"/"Online"), sedan macOS/iOS
// nedladdade bättre röster ("Premium", "Förbättrad"/"Enhanced"), sedan en
// lokal, sist första bästa svenska.
export function pickSwedishVoice(voices) {
  const sv = voices.filter((v) => v.lang?.toLowerCase().startsWith("sv"));
  return (
    sv.find((v) => /natural|neural|online/i.test(v.name)) ||
    sv.find((v) => /premium/i.test(v.name)) ||
    sv.find((v) => /förbättrad|enhanced/i.test(v.name)) ||
    sv.find((v) => v.localService) ||
    sv[0] ||
    null
  );
}

// macOS skämtröster (på engelska och med svenska namn i svensk macOS) och
// de syntetiska Eloquence-rösterna. De väljs aldrig om något annat finns.
const NOVELTY =
  /^(Albert|Bahh|Bells|Bjällror|Boing|Bubbles|Bubblor|Cellos|Cellor|Bad News|Dåliga nyheter|Good News|Goda nyheter|Jester|Narr|Organ|Orgel|Superstar|Superstjärna|Trinoids|Whisper|Viskning|Wobble|Zarvox|Fred|Junior|Kathy|Ralph|Grandma|Grandpa|Rocko|Eddy|Flo|Reed|Sandy|Shelley)\b/i;
// Beprövade lokala röster (macOS/iOS, Windows).
const GOOD = /^(Samantha|Alex|Ava|Allison|Susan|Tom|Nicky|Daniel|Serena|Kate|Oliver|Karen|Moira|Microsoft (Zira|David|Mark))\b/i;

// Engelska: amerikansk engelska i första hand. Edges neurala röster först
// (Ava, Andrew, Emma, Brian; inte "Multilingual", som kan byta uttal mitt i
// en mening), sedan andra neurala, sedan förbättrade, sedan beprövade lokala
// röster, sedan Googles nätverksröst (Chrome; den tystnar ibland mitt i ett
// långt stycke), sist vilken engelsk röst som helst utom skämtrösterna.
export function pickEnglishVoice(voices) {
  const en = voices.filter((v) => v.lang?.toLowerCase().startsWith("en"));
  const us = en.filter((v) => /^en[-_]us/i.test(v.lang));
  const gb = en.filter((v) => /^en[-_]gb/i.test(v.lang));
  const natural = (v) => /natural|neural|online/i.test(v.name) && !/multilingual/i.test(v.name);
  const serious = (v) => !NOVELTY.test(v.name);
  return (
    us.find((v) => natural(v) && /\b(Ava|Andrew|Emma|Brian)\b/.test(v.name)) ||
    us.find(natural) ||
    gb.find(natural) ||
    en.find(natural) ||
    en.find((v) => /premium|enhanced|förbättrad/i.test(v.name)) ||
    us.find((v) => GOOD.test(v.name)) ||
    en.find((v) => GOOD.test(v.name)) ||
    us.find((v) => /^Google US English/i.test(v.name)) ||
    us.find(serious) ||
    en.find(serious) ||
    en[0] ||
    null
  );
}
