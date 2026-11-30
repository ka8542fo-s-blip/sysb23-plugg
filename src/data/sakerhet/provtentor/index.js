// Fliken Tenta i Säkerhet (30 nov 2026): fem fasta provtentor i årets
// format, med nyskrivna frågor som inte finns i Öva. Provtenta 1 är den
// mest sannolika tentan, Provtenta 2 den näst mest sannolika och så vidare;
// de senare täcker resten. Bedömningen står i BEDOMNING nedan.
//
// Varje tenta har lärarens format (manifestets yearExam, anslaget 24 nov):
// del 1 fem varianter av förra årets frågor (3 p), del 2 fem
// föreläsningsfrågor (3 p), del 3 åtta bokfrågor (5 p, 7 ur lärarens
// fokuskapitel och 1 ur övriga) och del 4 två essäer ur essays.js (15 p),
// totalt 100. Fel svar −1, blankt 0. Rättningen är ChoiceExam och
// lib/yearExam.js som för de slumpade provtentorna förut.
//
// Frågorna ligger i del1.js (varianter), del2.js (föreläsningar), del3a.js
// och del3b.js (boken), skrivna av fyra underagenter mot boken och bilderna
// och granskade av en femte som inte skrev dem (se HANDOFF). Ogranskade av
// Kasper (reviewed: false). Id `sak-ptN-MM`: tenta N, plats MM i tentan.
// Varje fråga har `why` (varför den troligen kommer, visas efter
// inlämningen) och `anchor` (Visa i kompendiet). NOTES i delfilerna är
// källkontrollen per fråga och visas inte.
import { QUESTIONS as DEL1 } from "./del1.js";
import { QUESTIONS as DEL2 } from "./del2.js";
import { QUESTIONS as DEL3A } from "./del3a.js";
import { QUESTIONS as DEL3B } from "./del3b.js";

export const provtentaQuestions = [...DEL1, ...DEL2, ...DEL3A, ...DEL3B].sort((a, b) => a.id.localeCompare(b.id));

// Sannolikhetsbedömningen, så att den går att granska.
export const BEDOMNING = `
Del 1, varianter (25 platser, 26 grundfrågor). Ordning efter hur många av
förra årets tre tentor grundfrågan fanns på: alla tre (14 frågor) i
Provtenta 1–3, två (6) i 3–4, en (6) i 5. Frågor vars svar står nästan
ordagrant på bilderna i föreläsning 2 eller gästföreläsningen, eller som
hör till lärarens fokusämnen, ligger först inom sin grupp. Med 25 platser
och kravet att alla grundfrågor utom högst en ska finnas med blir det ingen
plats för upprepningar. Utelämnad: frågan om Cloud Security Alliances
molnhot (en tenta, inget fokuskapitel, inte på bilderna).
  1: RTO, säkerhetspolicyns syfte, RBAC, publik nyckel, vad brandväggen skyddar mot
  2: man-in-the-middle, file infector, DAC, symmetrisk nyckel, DoS
  3: incidentplanens första steg, zero-day, pentestets mål, IDS, confidentiality
  4: SQL injection-skydd, MFA, brandväggens syfte, Active Directory, vad som inte är en webbsårbarhet
  5: vad som inte är en fysisk kontroll, integrity, blind SQL injection, IT security management, virtual firewall

Del 2, föreläsningarna (25). Föreläsning 1 sju frågor, föreläsning 2 åtta,
gästföreläsningen sju, föreläsning 4 tre (högst en per tenta, ingen i
Provtenta 1 och 2: osäkert om den ingår). Provtenta 1 tar det mest frågbara
ur varje föreläsning: siffror, modeller och deras steg, vem som sa vad.

Del 3, boken (40). Lärarens nio fokusformuleringar, sju per tenta, var och
en 3–4 gånger över tentorna med olika delbegrepp, det mest centrala först.
Varje tenta utelämnar två: 1 public key och firewall (de prövas redan av
tentans varianter), 2 buffer overflow och physical security, 3 access
control och IT security management, 4 malware och security policy, 5
public key och network attacks. Den åttonde frågan kommer ur ett övrigt
kapitel, olika i varje tenta: 1 grundbegreppen (kapitel 1), 2 user
authentication (3), 3 databassäkerhet (5), 4 moln och IoT (13), 5 juridik
och etik (19).

Del 4, essäerna (10, ingen upprepning). 1: lärarens exempel och
säkerhetspolicy (fokus). 2: riskbedömning av en ny plattform (fokus) och
ransomware (ny, malware och incidenter). 3: molnmigrering och eget
serverrum (ny, fysisk säkerhet och brandvägg). 4: företagsfusion och
distansarbete. 5: generativ AI och AI-övervakning (föreläsning 4).
`;

// Delarnas rubrik, pool och poäng. Poängen är lärarens (manifestets
// yearExam; testet håller dem lika).
const PARTS = [
  { pool: "variant", title: "Del 1 · Liknar förra årets frågor", points: 3, penalty: 1 },
  { pool: "forelasning", title: "Del 2 · Från föreläsningarna", points: 3, penalty: 1 },
  { pool: "bok", title: "Del 3 · Från boken", points: 5, penalty: 1 },
];

// `covers` är raden på översikten om vad tentan täcker.
const META = [
  {
    number: 1,
    likely: "Mest sannolik",
    covers:
      "Förra årets vanligaste frågor (RTO, säkerhetspolicy, RBAC, publik nyckel, brandväggen), föreläsningarnas siffror och modeller, och boken om MAC, maskar, DoS, buffer overflow, riskbedömning, ansvaret för IT-säkerheten och fysiska hot. Essäer: lärarens exempel och en säkerhetspolicy.",
    essays: ["sak-e8", "sak-e7"],
  },
  {
    number: 2,
    covers:
      "Man-in-the-middle, file infector, DAC, symmetrisk nyckel och DoS; CIA, privacy, data center-modellen, attackens sista steg och XSS; boken om digitala signaturer, salt, ACL, rootkits, supply chain-attacker, stateful firewall, riskbehandling och AUP. Essäer: riskbedömning och ransomware.",
    essays: ["sak-e6", "sak-e14"],
  },
  {
    number: 3,
    covers:
      "Incidentplanens första steg, zero-day, pentest, IDS och confidentiality; Castells, konsekvensskalan, red team, broken access control och datoretikens början; boken om certifikat, inference, virusets faser, SYN-attacker, brandväggens kontroller, säkra språk, kontrolltyper och fysisk åtkomst. Essäer: molnmigrering och ett eget serverrum.",
    essays: ["sak-e9", "sak-e15"],
  },
  {
    number: 4,
    covers:
      "SQL injection, MFA, brandväggens syfte, Active Directory och webbsårbarheter; phishing, Straub & Welke, red team och AREA; boken om Diffie–Hellman, ABAC, Slowloris, värdbaserad brandvägg, run-time-skydd, PaaS, riskvärdering och redundans. Essäer: företagsfusion och distansarbete.",
    essays: ["sak-e12", "sak-e11"],
  },
  {
    number: 5,
    covers:
      "Kryptering som kontroll, integrity, blind SQL injection, IT security management och virtual firewall; informationens hastighet, världsekonomin, privacy, NIST och transparens; boken om åtkomstkontroll, botnät, intern brandvägg, shellcode, riskregistret, obligatorisk semester, integrerad passerkontroll och patent. Essäer: generativ AI och AI-övervakning.",
    essays: ["sak-e10", "sak-e13"],
  },
];

// Tentorna i pastExams-form (lib/choiceExam.js). `generated` gör att
// ChoiceExam rättar dem som provtentor i årets format, med essäerna i
// totalen och betyget (lib/yearExam.js); `fixed` att de är handskrivna.
// Alternativen visas i frågans egen ordning.
export const provtentor = META.map((meta) => {
  let no = 0;
  const sections = PARTS.map((part) => ({
    title: part.title,
    pool: part.pool,
    parts: provtentaQuestions
      .filter((question) => question.exam === meta.number && question.part === part.pool)
      .map((question) => {
        no += 1;
        return {
          no: String(no),
          points: part.points,
          penalty: part.penalty,
          question: question.id,
          order: question.options.map((_, index) => index),
        };
      }),
  }));
  const essays = meta.essays.map((essay) => {
    no += 1;
    return { no: String(no), essay };
  });
  return {
    id: `sak-provtenta-${meta.number}`,
    number: meta.number,
    title: `Provtenta ${meta.number}`,
    dateLabel: meta.likely || "",
    likely: meta.likely || null,
    covers: meta.covers,
    fixed: true,
    generated: true,
    sections: [...sections, { title: "Del 4 · Essäer", parts: essays }],
  };
});
