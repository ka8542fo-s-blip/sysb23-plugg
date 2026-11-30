// Ämnen för Säkerhet i informationssystem: ett per kapitel.
//
// Ansvarsfördelning som i de andra delkurserna: HÄR ägs de korta punkterna
// (keyPoints, pitfalls), reading.js äger löptexten och ordlistan.
// Kärnpunkternas form: ett begrepp per punkt, "Begrepp: förklaring".
// Fallgroparna är de förväxlingar distraktorerna i Öva bygger på.
// Bokkapitlens ämnen ligger i bok/<id>.js och läggs till sist.
// Punkterna finns också på engelska i kompendiet (en/<kapitel>.js, `boxes`):
// ändras en punkt här eller i bok/<id>.js ändras den engelska i samma commit.
import { BOOK_CHAPTERS } from "./bok/index.js";

const lectureTopics = [
  {
    id: "digitalt",
    name: "Informationssäkerhet i det digitala samhället",
    chapter: "fo1",
    examWeight: "hög",
    summary: "Samhället har blivit digitalt på djupet (Castells), tekniken accelererar och utmaningarna växer: informationsöverflöd, övervakningskapitalism, cyberattacker och AI-agenter. Insatserna är enorma, och därför behövs informationssäkerhet, som delas in i CIA-triaden.",
    keyPoints: [
      "Castells tre förändringar: the networked society, informational capitalism och the Internet som ny kultur.",
      "De växande utmaningarna: information overload (Dean & Webb), surveillance capitalism (Zuboff), cyber attacks (Siponen) och autonoma AI-agenter.",
      "Dyraste bransch per dataintrång: Healthcare, i snitt 6,64 miljoner dollar.",
      "Cyberbrottens kostnad: 10,5 biljoner dollar 2025, 15,63 biljoner 2029.",
      "Internetanvändare: 6,15 miljarder, 73,9 % av befolkningen.",
      "CIA-triaden (Wylder 2004): confidentiality, integrity och availability.",
      "Composition VIII: utmaningarna hänger ihop och måste hanteras som en helhet.",
    ],
    pitfalls: [
      "Trillion är biljon: 10,5 trillion dollar är 10,5 biljoner, inte miljarder.",
      "Världsekonomin anges i euro, cyberbrotten i dollar.",
      "Bara Healthcare har en siffra på bilden; de andra branscherna är distraktorer.",
      "Övervakningskapitalism är Zuboff, informationsöverflöd är Dean & Webb, cyberattacker är Siponen.",
    ],
  },
  {
    id: "risk-privacy",
    name: "Risk, tillit, privacy och zero trust",
    chapter: "fo2",
    examWeight: "hög",
    summary: "Säkerhet är riskhantering i fyra steg. Online fungerar inte våra sinnen för privatliv, och det privata blir offentligt. Organisationer behöver därför en planeringsmodell, en säkerhetspolicy, standarder, en konsekvensskala och skydd i lager, från data center-modellen till zero trust.",
    keyPoints: [
      "Riskbedömningens fyra steg: asset identification, threat modeling, vulnerability evaluation, mitigation strategy.",
      "Schneier: security is a feeling vs. security is a reality; attack och försvar driver varandra (evolutionary trust).",
      "Introna (1997), privacy: ingen åtkomst till personen, kontroll över personlig information, frihet från andras granskning.",
      "Acquisti m.fl. (2022): offline skyddar sinnena privatlivet, online hjälper de inte.",
      "ATS: automatisk riskpoäng för resenärer, konfidentiell och nästan omöjlig att ifrågasätta.",
      "The Hack Apocalyps: cyberbrott vore världens tredje största ekonomi, efter USA och Kina.",
      "Säkerhetspolicyns tre delar: access management (MFA, RBAC), data encryption, incident response.",
      "Countermeasure matrix (Straub & Welke): deterrence, prevention, detection, remedies.",
      "Konsekvensskalan: 1 Insignificant, 2 Minor, 3 Moderate, 4 Major, 5 Catastrophic, 6 Doomsday.",
      "Data center-modellen: data, network, physical och site security.",
      "Zero trust, utifrån och in: perimeter, network, endpoint, application, data, critical assets.",
    ],
    pitfalls: [
      "Kryptering är en kontroll i datalagret, inte en fysisk kontroll.",
      "Mantrap-entréer och stängsel är site security på bilden; biometriska läsare och serverburar är physical security. Bokens fyrlagermodell (kapitel 5) lägger mantrap under physical security, alltså själva datacentret.",
      "NIS2 är EU-lagstiftning; ISO 27005 och ISO 31000 är standarder för riskhantering.",
      "Detection and Analysis kommer först i incidenthanteringen, före containment, eradication och recovery. NIST (SP 800-61 rev. 2) har också Preparation, som görs innan en incident inträffar. Bilden och tentan räknar Detection and Analysis som första steget i själva hanteringen.",
      "Virus i Excel-filer är macro virus i boken, även om bilden kallar dem file infector.",
    ],
  },
  {
    id: "offensiv",
    name: "Offensiv säkerhet",
    chapter: "alm",
    examWeight: "hög",
    summary: "Säkerhetsarbete följer NIST:s sex funktioner, och en angripares tänkande förbättrar försvaret i var och en. Attacker följer åtta steg. Pentester täcker webbapplikationer, interna nät byggda kring Active Directory och molnet, och sker alltid med tillstånd.",
    keyPoints: [
      "NIST:s sex funktioner: Govern (i mitten), Identify, Protect, Detect, Respond, Recover.",
      "Offensiva aktiviteter: threat modeling (Identify), pentesting (Protect), purple team (Detect), tabletop (Recover), red team (alla).",
      "Pentestets mål: hitta svagheter som faktiskt går att utnyttja innan angriparna gör det.",
      "En attacks åtta steg: external reconnaissance, resource development, initial access, persistence, internal reconnaissance, privilege escalation, lateral movement, actions on objectives.",
      "Broken access control: kontrollera behörigheten på servern för varje anrop.",
      "SQL injection: prepared statements och en allowlist för indata.",
      "XSS: validera indata och encode output.",
      "Active Directory: hanterar användare, enheter, grupper och behörigheter med central autentisering.",
      "Molnet: cloud security is identity security.",
    ],
    pitfalls: [
      "Ett pentest hittar sårbarheter som går att utnyttja; det åtgärdar dem inte och mäter inte prestanda.",
      "Purple team hör till Detect, tabletop till Recover, threat modeling till Identify.",
      "Buffer overflow är ett minnesfel i program, inte en av de vanliga webbsårbarheterna.",
      "Persistence är att behålla åtkomsten; privilege escalation är att få mer.",
    ],
  },
  {
    // Föreläsning 4 (25 nov 2026). Låg vikt: osäkert om den ingår i tentan.
    id: "etik",
    name: "Digital etik",
    chapter: "fo4",
    examWeight: "låg",
    summary: "Digital etik handlar om teknikens moraliska följder för samhället och för mänskliga rättigheter som privatliv. Frågan har flyttat från om något går att bygga till vilka följder det får. Sex fall visar vad som står på spel, fyra principer ska göra utvecklingen ansvarsfull, tre ramverk styr AI globalt, och AREA är ett praktiskt arbetssätt.",
    keyPoints: [
      "Digital etik: relationen mellan teknik och etik, och teknikens påverkan på mänskliga rättigheter som privatliv (social rättvisa).",
      "Historiken: 1940–1960-tal cybernetics (Wiener), 1970–1980-tal ACM Code of Ethics, 1990-tal cyber ethics, 2000-tal surveillance capitalism och samtycke, 2010-tal–nu AI-etik.",
      "Shift in ethical inquiry: från om något går att bygga till vilka moraliska och samhälleliga följder det får.",
      "Fallen: Cambridge Analytica (samtycke, demokrati), Amanda Todd (nätmobbning, anonymitet), COMPAS (bias, explainability), deepfakes (sanning, manipulation), ChatGPT (felinformation), självkörande bilar (vem som bär ansvaret).",
      "Transparency (explainable AI): att de som berörs kan förstå hur algoritmer fattar beslut.",
      "Fairness & non-discrimination: algoritmer som inte för bias vidare; kräver granskning av träningsdata.",
      "Privacy by design: dataskydd från början och i varje steg.",
      "Accountability & auditability: ansvar för AI-systemen, granskning av besluten och möjlighet till upprättelse.",
      "EU AI Act: riskbaserad reglering med risknivåer och strängare krav för högrisksystem.",
      "OECD AI Principles: för regeringar och organisationer; inkluderande tillväxt, hållbar utveckling, välbefinnande och internationell samordning.",
      "IEEE Ethically Aligned Design: riktlinjer för teknikerna; mänskligt välbefinnande och samhällets värderingar.",
      "AREA: Anticipate (följderna), Reflect (värderingar och antaganden), Engage (intressenterna), Act (åtgärderna).",
    ],
    pitfalls: [
      "EU AI Act är EU:s reglering med risknivåer; OECD:s principer vänder sig till regeringar och organisationer (internationell samordning); IEEE vänder sig till teknikerna själva.",
      "AREA-stegen: Reflect gäller värderingar och antaganden, Engage gäller intressenterna och olika röster. Anticipate är följderna, Act åtgärderna.",
      "Cambridge Analytica gäller samtycke och demokrati, COMPAS bias och explainability, deepfakes sanning och manipulation, Amanda Todd nätmobbning och anonymitet.",
      "Privacy by design bygger in dataskyddet från början; accountability & auditability gäller vem som ansvarar och att besluten går att granska och överklaga i efterhand.",
      "Huvudtanken är inte att tekniken ska stoppas, utan att följderna ska bedömas och inte bara om den går att bygga.",
    ],
  },
];

export const topics = [...lectureTopics, ...BOOK_CHAPTERS.map((b) => b.topic)];
