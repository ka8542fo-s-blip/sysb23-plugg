// Kartan i Säkerhet (30 nov 2026): hela kursen som en modell med sju
// stationer, röda trådar, NIST-lagret och essäreceptet. Kartan i Läs och
// receptet i Essä läser allt härifrån. Varje påstående är kontrollerat mot
// kompendiet (reading.js och bok/) och boken; det som ändrades mot
// uppdragstexten står i CHANGES sist i filen (se HANDOFF).
import { CHECKLIST_HEADINGS, TEACHER_EXAMPLE } from "./essays.js";

export const CORE =
  "Informationssäkerhet är att skydda det som är värdefullt mot det som kan gå fel, så mycket som risken motiverar, och att kunna hantera det som ändå händer.";

// Sambandet: delar i ordning; `concept` gör ordet klickbart.
export const LINK = [
  { text: "Ett " },
  { text: "hot", en: "threat", concept: "hot" },
  { text: " utnyttjar en " },
  { text: "sårbarhet", en: "vulnerability", concept: "sarbarhet" },
  { text: " hos en " },
  { text: "tillgång", en: "asset", concept: "tillgang" },
  { text: ". Det ger en " },
  { text: "risk", concept: "risk" },
  { text: ". En " },
  { text: "kontroll", en: "control", concept: "tre-uppgifter" },
  { text: " minskar risken." },
];

// Stationerna i ordning 1–7. `concepts` är begreppens id i visningsordning.
// Station 5 har i stället `columns` (tre kolumner) plus `concepts` för
// punkterna under kolumnerna. Station 7 har `base: true`.
export const STATIONS = [
  {
    id: "varlden",
    number: 1,
    name: "Världen",
    question: "Varför spelar det roll?",
    sources: "Föreläsning 1 och 2",
    concepts: ["digitalt-samhalle", "utmaningar", "insatser", "kansla-verklighet", "privatliv-online"],
    essay: "En eller två meningar i inledningen om varför scenariot är viktigt.",
    english: "In today's digital society, this change matters because almost everything the company does depends on its data.",
    example: "Företaget flyttar sina data till nya plattformar, och nästan hela verksamheten hänger på dem. Därför måste säkerheten följa med i flytten.",
  },
  {
    id: "mal",
    number: 2,
    name: "Tillgångarna och målen",
    question: "Vad ska skyddas, och vad betyder \"skyddat\"?",
    sources: "Bokens kapitel 1, Föreläsning 1",
    concepts: ["tillgang", "confidentiality", "integrity", "availability", "authenticity", "accountability"],
    essay: "Fråga för varje tillgång i scenariot: vilket av målen hotas? Då får du dina risker.",
    english: "The most important assets here are …, and the change threatens their confidentiality, integrity and availability.",
    example: "Kunddata och affärsdata. Alla tre målen hotas under flytten, inte bara confidentiality: data kan läcka, ändras eller försvinna.",
  },
  {
    id: "hot",
    number: 3,
    name: "Hoten",
    question: "Vad kan gå fel, och varför går det?",
    sources: "Bokens kapitel 5, 6, 7, 8, 10, 14, 16 och 17, gästföreläsningen",
    concepts: ["hot", "malware", "social-engineering", "dos", "fel-i-program", "fysiska-hot", "sarbarhet", "attack-steg"],
    essay: "Hot och sårbarhet är svaret på \"varför uppstår risken?\". Leta efter det som ändras i scenariot: där finns sårbarheterna.",
    english: "This risk arises because …, which creates a vulnerability that a threat such as … can exploit.",
    example: "Data finns på två ställen samtidigt, och kopior och testmiljöer hamnar utanför skydden. Gamla behörigheter följer med, nya API:er och leverantörer tillkommer, och tidspressen skjuter säkerheten till efteråt.",
  },
  {
    id: "risk",
    number: 4,
    name: "Risken",
    question: "Hur allvarligt är det, och vad tar vi först?",
    sources: "Bokens kapitel 14 och 15, Föreläsning 2",
    concepts: ["risk", "riskbedomning", "konsekvensskala", "riskniva", "riskbehandling", "residual-risk"],
    essay: "Här är ditt eget resonemang. Välj den största risken och motivera varför. Räkna inte upp alla.",
    english: "The most serious risk in this scenario is …, because …",
    example: "Störst risk just under själva övergången. Gör en riskbedömning före flytten och välj hur varje stor risk ska behandlas.",
  },
  {
    id: "skydd",
    number: 5,
    name: "Skyddet",
    question: "Vad gör vi åt det?",
    sources: "Bokens kapitel 15, 1–5, 8, 9, 16 och 17, Föreläsning 2, gästföreläsningen",
    columns: [
      {
        id: "organisation",
        title: "Organisation",
        en: "management controls",
        concepts: ["policy", "sakerhetsplan", "iso-27002", "ansvar", "pentest"],
      },
      {
        id: "manniskor",
        title: "Människor och rutiner",
        en: "operational controls",
        concepts: ["awareness", "borjar-slutar", "fysisk", "patchning", "saker-kod"],
      },
      {
        id: "teknik",
        title: "Teknik",
        en: "technical controls",
        concepts: ["kryptering", "mfa", "atkomst", "brandvagg", "ids"],
      },
    ],
    concepts: ["lager", "tre-uppgifter"],
    essay: "Ge minst en åtgärd ur varje kolumn. Det är det enklaste sättet att visa djup.",
    english: "To reduce this risk, the company should combine management, operational and technical controls, for example …",
    example: "Organisation: riskbedömning och en plan före flytten. Människor och rutiner: change management och utbildning i den nya plattformen. Teknik: kryptering in transit och at rest, RBAC med least privilege, MFA för administratörer, och gamla konton tas bort.",
  },
  {
    id: "hantering",
    number: 6,
    name: "När det ändå händer",
    question: "Hur upptäcker, hanterar och återställer vi?",
    sources: "Bokens kapitel 8, 16 och 17, Föreläsning 2",
    concepts: ["upptacka", "incidenthantering", "csirt", "backup", "rto", "lar-av-det"],
    essay: "Visar att du vet att allt inte går att förhindra.",
    english: "Since not every incident can be prevented, the company must also be able to detect, respond and recover, for example with …",
    example: "Backup och en plan för att gå tillbaka, med ett RTO som säger hur länge verksamheten tål att stå still. Kontrollera att data kommit fram oförändrade.",
  },
  {
    id: "styrning",
    number: 7,
    base: true,
    name: "Styrning och ansvar",
    question: "Vem bestämmer, vem ansvarar, vilka regler gäller?",
    sources: "Gästföreläsningen, bokens kapitel 13, 14 och 19, Föreläsning 2 och 4",
    concepts: ["govern", "pdca", "lagar", "iso-27001", "etik", "leverantorer"],
    essay: "Slutsatsen och begränsningen hämtas här.",
    english: "However, not every risk can be removed: the residual risk must be accepted by management, and …",
    example: "GDPR gäller även under flytten, och för vissa verksamheter NIS2. Residual risk blir kvar. Motargument: den nya plattformen kan vara säkrare än den gamla. Arbetet fortsätter efter flytten (Plan-Do-Check-Act).",
  },
];

// Ett begrepp per id (unika). `station` är stationens id. `term` är det
// som står på kartan (svenska, med engelska i parentes där det finns),
// `short` en enradsförklaring (högst ~90 tecken), `text` förklaringen i
// panelen (2–4 korta meningar, klartext). `chapter` + `anchor` är stället
// i kompendiet ("Läs i kompendiet"): `chapter` ett kapitel-id som finns
// (fo1, fo2, alm, fo4, bok1 … bok19), `anchor` ett id som finns i det
// kapitlets text (rubrikslug eller {#markör}). `lecture4: true` på det som
// bara kommer från föreläsning 4 (visas diskret som osäkert för
// flervalsdelen).
export const CONCEPTS = [
  // 1. Världen
  {
    id: "digitalt-samhalle", station: "varlden",
    term: "Digitalt samhälle (networked society)",
    short: "Nästan allt vi gör går via nätet, och nästan alla är uppkopplade.",
    text: "På trettio år har samhället blivit digitalt på djupet. Castells kallar den nya sociala strukturen the networked society. Ungefär tre av fyra människor i världen använder internet (73,9 %, oktober 2026). Därför spelar informationssäkerhet roll för nästan alla.",
    chapter: "fo1", anchor: "tre-decennier-av-förändring",
  },
  {
    id: "utmaningar", station: "varlden",
    term: "Växande utmaningar (growing challenges)",
    short: "Informationsöverflöd, övervakning, cyberattacker och AI-agenter.",
    text: "Framstegen ger nya problem som växer. Föreläsning 1 nämner fyra: informationsöverflöd (information overload), övervakningskapitalism (surveillance capitalism, Zuboff), cyberattacker och AI-agenter som själva tar sig in i andra organisationers system. Utmaningarna hänger ihop och måste hanteras som en helhet.",
    chapter: "fo1", anchor: "de-växande-utmaningarna",
  },
  {
    id: "insatser", station: "varlden",
    term: "Vad som står på spel (the stakes)",
    short: "Cyberbrott kostade 10,5 biljoner dollar 2025. Sjukvården har dyrast intrång.",
    text: "Cyberbrott kostade världen 10,5 biljoner dollar 2025 (på engelska 10.5 trillion). Mätt som ett land vore cyberbrott världens tredje största ekonomi, efter USA och Kina. Dyrast per dataintrång är sjukvården (healthcare), i snitt 6,64 miljoner dollar.",
    chapter: "fo1", anchor: "cyberbrottens-kostnad",
  },
  {
    id: "kansla-verklighet", station: "varlden",
    term: "Känsla och verklighet (feeling vs. reality)",
    short: "Man kan känna sig säker utan att vara det. Attack och försvar driver varandra.",
    text: "Schneier skiljer på att känna sig säker och att vara säker. De två behöver inte följas åt. Föreläsningens bild The Evolutionary Trust visar ett kretslopp: angriparna blir bättre, då blir försvararna bättre, och så vidare.",
    chapter: "fo2", anchor: "security-is-a-feeling-vs-security-is-a-reality",
  },
  {
    id: "privatliv-online", station: "varlden",
    term: "Privatliv online (privacy online)",
    short: "Sinnena som skyddar privatlivet offline hjälper oss inte på nätet.",
    text: "Offline skyddar vi privatlivet med sinnena: vi sänker rösten och täcker ett papper. Online fungerar det inte: vi ser inte Google luta sig över axeln när vi söker (Acquisti m.fl. 2022). Därför behöver organisationer struktur och regler i stället.",
    chapter: "fo2", anchor: "vad-privacy-betyder",
  },

  // 2. Tillgångarna och målen
  {
    id: "tillgang", station: "mal",
    term: "Tillgång (asset)",
    short: "Det som är värt något och ska skyddas: data, program, hårdvara, nätverk.",
    text: "En tillgång är allt som har värde för organisationen. Boken nämner hårdvara, mjukvara, data och kommunikationsnät. Kapitlet om riskbedömning lägger till dokumentation och människor. Börja alltid med att fråga vilka tillgångar scenariot handlar om.",
    chapter: "bok1", anchor: "grundtermerna",
  },
  {
    id: "confidentiality", station: "mal",
    term: "Konfidentialitet (confidentiality)",
    short: "Bara de som får, kan se informationen. Hit hör också privacy.",
    text: "Information når inte obehöriga. Boken räknar också privacy hit: att individen själv styr vilken information om hen som samlas in och vem som får se den. En läcka eller en stöld av data är ett brott mot confidentiality.",
    chapter: "bok1", anchor: "privacy",
  },
  {
    id: "integrity", station: "mal",
    term: "Riktighet (integrity)",
    short: "Bara de som får, kan ändra. Data och system är korrekta.",
    text: "Information ändras inte obehörigt och förblir korrekt och fullständig. Boken skiljer på data integrity (data ändras bara på godkänt sätt) och system integrity (systemet gör det det ska). Ändrade, förfalskade eller förstörda data är ett brott mot integrity.",
    chapter: "bok1", anchor: "fips-integrity",
  },
  {
    id: "availability", station: "mal",
    term: "Tillgänglighet (availability)",
    short: "Systemen och informationen fungerar när de behövs.",
    text: "Behöriga användare kommer åt system och information när de behöver dem. En överbelastningsattack (DoS) angriper just availability. Inga data läcker, men tjänsten går inte att använda.",
    chapter: "bok7", anchor: "availability",
  },
  {
    id: "authenticity", station: "mal",
    term: "Äkthet (authenticity)",
    short: "Det är äkta: rätt person, rätt avsändare.",
    text: "Något är äkta och går att kontrollera. Användaren är den hen säger sig vara, och indata kommer från en betrodd källa. Authenticity är ett av två mål som boken lägger till CIA-triaden.",
    chapter: "bok1", anchor: "säkerhetsmålen",
  },
  {
    id: "accountability", station: "mal",
    term: "Spårbarhet (accountability)",
    short: "Det går att se vem som gjorde vad, tack vare loggar.",
    text: "Varje handling går att spåra till den som utförde den. Därför måste systemet logga vad som händer. Då kan ett intrång utredas och knytas till en ansvarig, och ingen kan förneka vad hen gjort (nonrepudiation).",
    chapter: "bok1", anchor: "accountability",
  },

  // 3. Hoten
  {
    id: "hot", station: "hot",
    term: "Hot och angripare (threat, threat source)",
    short: "Det som kan skada en tillgång, och vem eller vad som ligger bakom.",
    text: "Ett hot (threat) är möjligheten att något skadar en tillgång, och bakom står en hotkälla (threat source). Boken delar in angriparna i cyberkriminella (cyber criminals), aktivister (activists), statliga grupper (state-sponsored organizations, ofta kallade APT) och andra. Hotet kan också komma inifrån (insiders), från vanliga misstag eller från naturen, som brand och översvämning.",
    chapter: "bok8", anchor: "intruders-och-hur-de-går-till-väga",
  },
  {
    id: "malware", station: "hot",
    term: "Skadlig kod (malware)",
    short: "Virus, maskar, trojaner och ransomware.",
    text: "Program som förs in i ett system, oftast i smyg, för att skada. Ett virus fäster vid ett program, en mask (worm) sprider sig själv och en trojan låtsas vara ett vanligt, nyttigt program. Ransomware krypterar filerna och kräver lösen för nyckeln.",
    chapter: "bok6", anchor: "två-indelningar-spridning-och-nyttolast",
  },
  {
    id: "social-engineering", station: "hot",
    term: "Lura människor (social engineering)",
    short: "Phishing och spear-phishing: någon luras att lämna ut uppgifter.",
    text: "Angriparen lurar en människa i stället för att bryta sig in tekniskt. Phishing är mejl som ser ut att komma från en betrodd källa och lockar till en falsk inloggningssida. Spear-phishing är samma sak, men riktat mot en noga utvald person. Phishing och stulna inloggningsuppgifter är angriparnas två vanligaste vägar in.",
    chapter: "bok6", anchor: "spear-phishing",
  },
  {
    id: "dos", station: "hot",
    term: "Överbelastning (DoS, DDoS)",
    short: "Tjänsten dränks i trafik och slutar fungera. Slår mot availability.",
    text: "En denial-of-service-attack (DoS) tömmer en resurs som tjänsten behöver, till exempel bandbredd. I en DDoS kommer trafiken från många kapade datorer på en gång, ett botnet. Ingenting läcker, men tjänsten går inte att använda.",
    chapter: "bok7", anchor: "vad-en-dos-attack-är",
  },
  {
    id: "fel-i-program", station: "hot",
    term: "Fel i program (software vulnerabilities)",
    short: "SQL injection, XSS, broken access control och buffer overflow.",
    text: "Programmet litar på det användaren skriver in. Vid SQL injection ändrar indata databasfrågan, och vid cross-site scripting (XSS) körs ett skript på sidan. Vid broken access control räcker det att byta ett namn i adressen för att komma åt mer. Buffer overflow är ett minnesfel i program, inte en webbsårbarhet.",
    chapter: "alm", anchor: "tre-vanliga-webbsårbarheter",
  },
  {
    id: "fysiska-hot", station: "hot",
    term: "Fysiska hot (physical threats)",
    short: "Brand, vatten, strömavbrott, stöld och obehöriga i lokalen.",
    text: "Boken delar in dem i tre slag. Miljön (environmental threats): brand, vatten, värme och fukt. Tekniken (technical threats): strömavbrott och störningar i elen. Människor (human-caused threats): obehörigt tillträde, stöld och vandalism.",
    chapter: "bok16", anchor: "hoten-i-tre-kategorier",
  },
  {
    id: "sarbarhet", station: "hot",
    term: "Sårbarhet (vulnerability)",
    short: "Svagheten som hotet utnyttjar: i tekniken, hos människor eller i rutinerna.",
    text: "En sårbarhet är en brist i hur något är byggt eller sköts, som ett hot kan utnyttja. Den kan finnas i tekniken (ett system som inte är patchat eller är felinställt), hos människor (någon klickar på en länk) eller i rutinerna (gamla behörigheter som ingen tagit bort). En sårbarhet skadar inte i sig: det är hot och sårbarhet tillsammans som ger en risk.",
    chapter: "bok14", anchor: "den-detaljerade-riskanalysen",
  },
  {
    id: "attack-steg", station: "hot",
    term: "En attack i steg (anatomy of an attack)",
    short: "Spana, ta sig in, stanna kvar, skaffa mer åtkomst, nå målet.",
    text: "Gästföreläsningen visar åtta steg. Angriparen lär sig om målet och förbereder sig (external reconnaissance, resource development). Hen tar sig in (initial access), stannar kvar (persistence) och kartlägger nätet inifrån (internal reconnaissance). Sedan skaffar hen mer åtkomst (privilege escalation), rör sig mot målet (lateral movement) och stjäl, stör eller utpressar (actions on objectives).",
    chapter: "alm", anchor: "en-attacks-anatomi",
  },

  // 4. Risken
  {
    id: "risk", station: "risk",
    term: "Risk = sannolikhet × konsekvens (likelihood × consequence)",
    short: "Hur troligt det är, vägt mot hur illa det blir.",
    text: "Boken definierar risk som sannolikheten att ett hot utnyttjar en sårbarhet, kombinerad med hur allvarliga följderna blir. Exakta siffror går sällan att få fram. Därför används skalor, och målet är att rangordna riskerna. Ett ovanligt hot med svåra följder är också en risk.",
    chapter: "bok14", anchor: "risk-definition",
  },
  {
    id: "riskbedomning", station: "risk",
    term: "Riskbedömning i fyra steg (risk assessment)",
    short: "Tillgångar, hot, sårbarheter, åtgärder: i den ordningen.",
    text: "Föreläsning 2 har fyra steg i en bestämd ordning: asset identification (vad har vi: hårdvara, mjukvara, data), threat modeling (vem kan angripa, och hur), vulnerability evaluation (var är vi svaga) och mitigation strategy (vilka kontroller sänker risken). Ordningen är logisk. Man måste veta vad man har innan man kan fråga vem som vill åt det.",
    chapter: "fo2", anchor: "riskbedömningens-fyra-steg",
  },
  {
    id: "konsekvensskala", station: "risk",
    term: "Konsekvensskalan (consequence scale)",
    short: "Sex steg, från 1 Insignificant till 6 Doomsday.",
    text: "Föreläsning 2 och boken graderar hur illa ett intrång blir i sex steg: Insignificant, Minor, Moderate, Major, Catastrophic och Doomsday. Sannolikheten har en egen skala, från Rare till Almost Certain. Konsekvensen bedöms av tillgångarnas ägare och ledningen.",
    chapter: "fo2", anchor: "konsekvensskalan",
  },
  {
    id: "riskniva", station: "risk",
    term: "Risknivå och risk register (level of risk)",
    short: "Low, Medium, High eller Extreme, samlat i ett risk register.",
    text: "En tabell väger ihop sannolikhet och konsekvens till en risknivå: Low, Medium, High eller Extreme. Varje risk får en rad i ett risk register, med de högsta riskerna först. Men prioriteten är till slut ledningens beslut: i bokens exempel kom en risk som kunde kosta liv först, fast den inte hade högst nivå.",
    chapter: "bok14", anchor: "likelihood-consequence-och-risknivå",
  },
  {
    id: "riskbehandling", station: "risk",
    term: "Fem sätt att behandla en risk (risk treatment)",
    short: "Acceptera, undvika, flytta över, minska konsekvensen, minska sannolikheten.",
    text: "En för hög risk kan accepteras (acceptance), undvikas genom att man avstår från det som skapar den (avoidance) eller delas med någon annan, till exempel genom försäkring eller avtal (transfer). Man kan också minska skadan om det händer (reduce consequence), till exempel med backup på annan plats. Eller göra det mindre troligt (reduce likelihood), till exempel med brandväggar och lösenordsregler.",
    chapter: "bok14", anchor: "bedöma-och-behandla-riskerna",
  },
  {
    id: "residual-risk", station: "risk",
    term: "Kvarvarande risk (residual risk)",
    short: "Risken som blir kvar när skydden är på plats. Ledningen avgör vad som duger.",
    text: "Ingen kontroll tar bort all risk. Det som blir kvar kallas residual risk. Målet är en acceptabel risknivå, inte noll risk. Ledningen väger kostnaden för skyddet mot nyttan och tar ställning till den risk som blir kvar.",
    chapter: "bok15", anchor: "residual-risk",
  },

  // 5. Skyddet: Organisation (management controls)
  {
    id: "policy", station: "skydd",
    term: "Säkerhetspolicy (security policy)",
    short: "Vad som ska skyddas, vilka målen är och vem som ansvarar.",
    text: "Policyn är grunden. Den säger vad som ska skyddas, vilka målen är och vem som ansvarar. Utbildning och tekniska skydd är åtgärder som följer av den. Policyn behöver fullt stöd från högsta ledningen.",
    chapter: "fo2", anchor: "policyns-syfte",
  },
  {
    id: "sakerhetsplan", station: "skydd",
    term: "Säkerhetsplan (IT security plan)",
    short: "Riskbedömningen blir en plan: vad som ska göras, med vad och av vem.",
    text: "Riskbedömningen pekar ut vilka risker som ska åtgärdas. Planen säger vilka kontroller som väljs, vilka resurser som behövs, vem som ansvarar och när det ska vara klart. Både riskbedömning och planering är management controls i bokens indelning.",
    chapter: "bok15", anchor: "security-plan",
  },
  {
    id: "iso-27002", station: "skydd",
    term: "Standarder för kontroller (ISO 27002)",
    short: "Färdiga listor med beprövade kontroller att välja ur.",
    text: "Man behöver inte hitta på skydden själv. ISO 27002 är en code of practice med beprövade säkerhetskontroller, och boken kallar den den viktigaste listan. NIST SP 800-53 är en annan. Standarder hör till management controls.",
    chapter: "bok15", anchor: "vad-en-security-control-är",
  },
  {
    id: "ansvar", station: "skydd",
    term: "Ansvar och uppföljning (follow-up)",
    short: "En person har ansvaret, och någon kontrollerar att planen följs.",
    text: "Det övergripande ansvaret bör ligga på en person, en IT security officer. Arbetet slutar inte när skydden är införda. Någon kontrollerar regelbundet att planen följs och att kontrollerna fungerar (security compliance). Utan uppföljning ökar risken kraftigt.",
    chapter: "bok15", anchor: "uppföljning",
  },
  {
    id: "pentest", station: "skydd",
    term: "Testa skyddet (penetration testing)",
    short: "Någon angriper med lov för att hitta svagheterna innan angriparna gör det.",
    text: "I ett pentest angriper någon systemet, alltid med tillstånd, för att hitta svagheter som faktiskt går att utnyttja. Det visar om kontrollerna fungerar i praktiken. Boken räknar penetration testing till management controls (familjen Assessment, Authorization, and Monitoring).",
    chapter: "alm", anchor: "pentestets-mål",
  },

  // 5. Skyddet: Människor och rutiner (operational controls)
  {
    id: "awareness", station: "skydd",
    term: "Medvetenhet och utbildning (awareness and training)",
    short: "Alla lär sig känna igen hoten, till exempel phishing.",
    text: "Security awareness når alla anställda och riktar uppmärksamheten mot hoten. Training lär ut färdigheter för en viss roll, till exempel att känna igen phishing och rapportera incidenter. Programmet ska pågå hela tiden, och målet är en säkerhetskultur.",
    chapter: "bok17", anchor: "awareness",
  },
  {
    id: "borjar-slutar", station: "skydd",
    term: "När någon börjar och slutar (personnel security)",
    short: "Kontrollera den som anställs, och ta bort all åtkomst när någon slutar.",
    text: "Vid rekryteringen kontrolleras bakgrunden, och den anställda skriver under ett sekretessavtal. När någon slutar tas personen bort från alla listor över behörig åtkomst, och kort och utrustning lämnas tillbaka. Gamla behörigheter som ingen tar bort blir annars en sårbarhet.",
    chapter: "bok17", anchor: "anställningens-tre-skeden",
  },
  {
    id: "fysisk", station: "skydd",
    term: "Fysisk säkerhet (physical security)",
    short: "Lås, passerkort, brand- och vattensensorer, UPS och reservkraft.",
    text: "Skyddar hårdvaran, lokalerna, elen och personalen. Tillträdet begränsas med lås och passerkort, och sensorer varnar för brand och vatten. En UPS är ett batteri som håller strömmen i några minuter, och en generator tar längre avbrott. NIST räknar fysiskt skydd till operational controls, men kryptering är ingen fysisk kontroll.",
    chapter: "bok16", anchor: "förebyggande-och-begränsande-åtgärder",
  },
  {
    id: "patchning", station: "skydd",
    term: "Patchning och ändringar (change management)",
    short: "Rätta kända fel i tid, och pröva varje ändring innan den görs.",
    text: "Program har fel som tillverkarna rättar med patchar. Att testa en patch först tar tid, men att installera direkt kan få annat att sluta fungera. Change management prövar varje ändring innan den görs. Boken räknar rättning av fel (flaw remediation) och configuration management till operational controls.",
    chapter: "bok15", anchor: "patchar",
  },
  {
    id: "saker-kod", station: "skydd",
    term: "Säker kod (defensive coding)",
    short: "Koden skrivs så att det användaren skriver in inte kan ändra den.",
    text: "Mycket SQL injection beror på osäker programmering. Med prepared statements skickas frågans form och värdena var för sig, så att indata inte kan ändra frågan. Indata kontrolleras också mot det som är tillåtet (allowlist). Boken räknar kontroll av indata (input validation) till operational controls.",
    chapter: "bok5", anchor: "prepared-statements",
  },

  // 5. Skyddet: Teknik (technical controls)
  {
    id: "kryptering", station: "skydd",
    term: "Kryptering (encryption)",
    short: "Ingen obehörig kan läsa data, varken lagrade eller på väg.",
    text: "Kryptering gör data oläsliga för den som saknar nyckeln. Känsliga data krypteras både när de lagras (at rest) och när de skickas (in transit). Nycklarna måste skötas väl, till exempel i en hardware security module (HSM). Kryptering hör till de tekniska kontrollerna, inte till fysisk säkerhet.",
    chapter: "bok2", anchor: "kryptering-av-lagrade-data",
  },
  {
    id: "mfa", station: "skydd",
    term: "Autentisering och MFA (authentication)",
    short: "Vem är du? Flera faktorer av olika slag ger starkare skydd.",
    text: "Autentisering prövar att användaren är den hen säger sig vara. Multifactor authentication (MFA) kräver bevis av olika slag, till exempel något du vet (lösenord) och något du har (mobilen). Två saker du vet räknas inte som MFA. Med MFA räcker inte ett stulet lösenord.",
    chapter: "bok3", anchor: "multifactor-authentication",
  },
  {
    id: "atkomst", station: "skydd",
    term: "Åtkomstkontroll (access control, RBAC)",
    short: "Vad får du göra? Behörigheter efter roll, och bara det jobbet kräver.",
    text: "Åtkomstkontroll avgör vem som får använda vad, och hur. I RBAC knyts behörigheterna till roller, och användarna får roller efter sina arbetsuppgifter. Least privilege betyder bara den åtkomst jobbet kräver, och separation of duties att den som kontrollerar missbruk inte själv kan missbruka. Boken räknar alla tre till access control, en teknisk kontroll.",
    chapter: "bok4", anchor: "rbac",
  },
  {
    id: "brandvagg", station: "skydd",
    term: "Brandvägg och DMZ (firewall)",
    short: "Gränsen mot omvärlden: bara tillåten trafik släpps igenom.",
    text: "En brandvägg står mellan det egna nätet och internet, och bara tillåten trafik släpps igenom. I en DMZ, mellan en yttre och en inre brandvägg, står det som måste nås utifrån, som webbplatsen. Brandväggen stoppar inte allt, till exempel inte en smittad dator som bärs in.",
    chapter: "bok9", anchor: "dmz",
  },
  {
    id: "ids", station: "skydd",
    term: "Loggar, IDS och IPS (intrusion detection)",
    short: "Loggar sparar vad som händer. En IDS larmar, en IPS kan också blockera.",
    text: "Loggar visar vem som gjorde vad. Ett intrusion detection system (IDS) letar efter intrång, loggar och larmar, men stoppar inte. Ett intrusion prevention system (IPS) kan också blockera. Båda är säkerhetsfunktioner i hård- och mjukvara.",
    chapter: "bok8", anchor: "ids-larmar",
  },

  // 5. Skyddet: under kolumnerna
  {
    id: "lager", station: "skydd",
    term: "Skydd i lager (defense in depth)",
    short: "Ett skydd räcker aldrig. Lager på lager, utifrån och in.",
    text: "Flera överlappande skydd gör att inget enskilt fel lämnar systemet oskyddat. Föreläsning 2 visar det som zero trust: lager från perimeter, network, endpoint, application och data in till de kritiska tillgångarna i mitten. Skyddet vid gränsen räcker inte, eftersom hotet redan kan vara innanför, som en insider eller en smittad dator.",
    chapter: "fo2", anchor: "zero-trust",
  },
  {
    id: "tre-uppgifter", station: "skydd",
    term: "Kontrollens tre uppgifter (prevent, detect, recover)",
    short: "En kontroll förebygger, upptäcker eller hjälper oss att återställa.",
    text: "En kontroll (control) är en åtgärd som minskar risk. Helst förebygger den (prevent), annars upptäcker den (detect) och hjälper oss att återställa (recover). I bokens kapitel 15 heter funktionerna supportive, preventative och detection and recovery. Föreläsning 2 lägger till avskräcka (deterrence).",
    chapter: "bok15", anchor: "tre-funktioner",
  },

  // 6. När det ändå händer
  {
    id: "upptacka", station: "hantering",
    term: "Upptäcka (detect)",
    short: "Loggar, IDS och anställda som rapporterar det som verkar konstigt.",
    text: "Det första steget är att märka att något har hänt. Automatiska verktyg som logganalys, IDS och IPS slår larm. Lika viktigt är att personalen vet vart de ska rapportera fel och konstigt beteende. Annars kommer första signalen från användare som klagar.",
    chapter: "bok17", anchor: "incidenthanteringens-fyra-steg",
  },
  {
    id: "incidenthantering", station: "hantering",
    term: "Incidenthantering (incident response)",
    short: "Detection and Analysis, Containment, Eradication, Recovery.",
    text: "Föreläsning 2 har fyra steg. Först upptäcka och förstå (Detection and Analysis). Sedan begränsa skadan (Containment), ta bort orsaken (Eradication) och återställa (Recovery). NIST har också Preparation, som görs innan något händer.",
    chapter: "fo2", anchor: "incidentstegen",
  },
  {
    id: "csirt", station: "hantering",
    term: "Incidentteamet (CSIRT)",
    short: "Gruppen som tar hand om incidenter.",
    text: "Ett computer security incident response team (CSIRT) hanterar incidenterna i stora och medelstora organisationer. Teamet ska upptäcka snabbt, begränsa skadan, åtgärda svagheten och återställa tjänsterna. Rutinerna ska vara klara i förväg, så att ingen får panik.",
    chapter: "bok17", anchor: "säkerhetsincidenter-och-csirt",
  },
  {
    id: "backup", station: "hantering",
    term: "Backup och redundans (backup, redundancy)",
    short: "Kopior på annan plats gör att förlorade data går att få tillbaka.",
    text: "Redundans är det viktigaste för att komma igen. Viktiga data bör finnas på annan plats (off site), och i de mest kritiska fallen finns en reservanläggning som kan ta över direkt (hot site). Backup ångrar inte en läcka, men förlorade data kan återställas. Utan bra backup går data sällan att få tillbaka efter ransomware.",
    chapter: "bok16", anchor: "redundans",
  },
  {
    id: "rto", station: "hantering",
    term: "Längsta tillåtna stopp (RTO)",
    short: "Hur länge en tjänst längst får vara nere innan den måste vara igång igen.",
    text: "Recovery Time Objective (RTO) är den längsta tid en tjänst får vara nere efter ett avbrott innan den måste vara återställd. Den hör till kontinuitetsplaneringen. I en essä visar RTO att du har tänkt på hur länge verksamheten tål att stå still.",
    chapter: "fo2", anchor: "rto",
  },
  {
    id: "lar-av-det", station: "hantering",
    term: "Lär av det (documenting)",
    short: "Skriv ner vad som hände och gå tillbaka till riskbedömningen.",
    text: "Efter incidenten tar man reda på vilken sårbarhet som låg bakom och skriver ner vad som hände. Sedan ses riskbedömningen och kontrollerna över. En incident visar ofta att riskbilden har ändrats. Så börjar loopen om (Plan-Do-Check-Act).",
    chapter: "bok17", anchor: "dokumentera",
  },

  // 7. Styrning och ansvar
  {
    id: "govern", station: "styrning",
    term: "Styrning (govern, NIST)",
    short: "Ledningen sätter strategi, policy och ansvar. Ligger i mitten av NIST:s hjul.",
    text: "NIST Cybersecurity Framework har sex funktioner. Govern ligger i mitten och sätter strategi, policyer och ansvar för riskhanteringen. De andra fem är Identify, Protect, Detect, Respond och Recover. Därför ligger Styrning som en grund under kartans andra stationer.",
    chapter: "alm", anchor: "govern",
  },
  {
    id: "pdca", station: "styrning",
    term: "Säkerhet som loop (Plan-Do-Check-Act)",
    short: "Säkerhetsarbetet blir aldrig klart, det börjar hela tiden om.",
    text: "Plan: gör riskbedömningen och planera skydden. Do: inför kontrollerna. Check: övervaka och håll planen aktuell. Act: förbättra efter incidenter, granskningar och förändringar. Sedan börjar cykeln om, eftersom tekniken och hoten hela tiden ändras.",
    chapter: "bok14", anchor: "plan-do-check-act",
  },
  {
    id: "lagar", station: "styrning",
    term: "Lagar: GDPR, NIS2 och EU AI Act",
    short: "GDPR för personuppgifter, NIS2 för cybersäkerhet, AI Act för AI.",
    text: "GDPR är EU:s lag om personuppgifter. Den kräver bland annat att bara nödvändiga uppgifter behandlas och att intrång snabbt anmäls till myndigheten. NIS2 är EU-gemensam lagstiftning om cybersäkerhet (Föreläsning 2). EU AI Act delar in AI-system i risknivåer (Föreläsning 4).",
    chapter: "bok19", anchor: "privacy-lagar-och-organisationens-ansvar",
  },
  {
    id: "iso-27001", station: "styrning",
    term: "Standarder (ISO 27001 och ISO 27005)",
    short: "ISO 27001: ledningssystemet för säkerhet. ISO 27005: riskhantering.",
    text: "ISO 27001 ställer kraven på ett ledningssystem för informationssäkerhet (information security management system, ISMS): hur det införs, drivs, övervakas och förbättras. ISO 27005 ger riktlinjer för riskhantering och tillämpar Plan-Do-Check-Act. Revisorer kräver allt oftare att standarderna följs.",
    chapter: "bok14", anchor: "iso-27001",
  },
  {
    id: "etik", station: "styrning",
    term: "Digital etik (digital ethics)",
    short: "Inte bara om något går att bygga, utan vilka följder det får.",
    text: "Frågan har flyttat från om något går att bygga till vilka följder det får. Fyra principer ska göra tekniken ansvarsfull: transparency, fairness, privacy by design och accountability. AREA ger ett skelett: Anticipate (förutse följderna), Reflect (vilka värderingar), Engage (vilka berörs) och Act (vad vi gör).",
    chapter: "fo4", anchor: "shift",
    lecture4: true,
  },
  {
    id: "leverantorer", station: "styrning",
    term: "Leverantörer och moln (cloud computing)",
    short: "Man kan lägga ut driften, men inte ansvaret.",
    text: "I molnet sköter leverantören plattformen, och kunden sin konfiguration, sina data och sina behörigheter. Kunden lämnar alltså ifrån sig kontroll men behåller ansvaret (accountability). Gästföreläsningen säger det kort: \"cloud security is identity security\".",
    chapter: "bok13", anchor: "tjänstemodellerna-saas-paas-och-iaas",
  },
];

// Röda trådar: en hel berättelse per tråd, i fyra steg som följer
// stationerna 3 → 2 → 5 → 6: vad som händer (hotet), vad som står på spel
// (målet som hotas), hur vi skyddar oss och vad vi gör om det ändå händer
// (rubrikerna är THREAD_STEPS i lib/mapLayout.js). `cells` är stegens text
// per station-id, hela meningar för en nybörjare; i skyddet står inom
// parentes vilken kolumn på station 5 åtgärden hör till, som på kartan.
// `essayFit` är raden "Passar i en essä om". `concepts` är de begrepp som
// tänds (måste finnas i CONCEPTS). Texterna är Kaspers (30 nov), kontrollerade
// mot kompendiet; det som ändrades står i CHANGES.
export const THREADS = [
  {
    id: "phishing", name: "Phishing",
    cells: {
      hot: "Någon får ett mejl som ser äkta ut och skriver in sitt lösenord på en falsk inloggningssida. Sårbarheten är människan, inte tekniken.",
      mal: "Confidentiality. Angriparen kan logga in som den anställde och läsa allt som den personen kommer åt.",
      skydd: "Awareness: utbildning så att folk känner igen falska mejl (människor och rutiner). MFA: ett stulet lösenord räcker inte ensamt för att logga in (teknik).",
      hantering: "Den anställde rapporterar direkt, så att incidenthanteringen kan begränsa skadan (containment).",
    },
    essayFit: "distansarbete, nya system med nya inloggningar, eller många nya användare.",
    concepts: ["social-engineering", "confidentiality", "awareness", "mfa", "upptacka", "incidenthantering"],
  },
  {
    id: "ransomware", name: "Ransomware",
    cells: {
      hot: "Skadlig kod kommer in, ofta via en bilaga i ett mejl eller en sårbarhet som inte har rättats, och krypterar filerna. Angriparen kräver pengar för nyckeln.",
      mal: "Availability och integrity. Verksamheten kommer inte åt sina data och kan stå helt still.",
      skydd: "Patchning rättar kända fel i tid (människor och rutiner). Least privilege gör att koden inte når allt (teknik). Awareness minskar risken att någon öppnar bilagan (människor och rutiner).",
      hantering: "Smittade system kopplas bort, så att skadan begränsas (containment). Backup gör att data kan återställas. RTO säger hur länge verksamheten tål att stå still.",
    },
    essayFit: "verksamheter som inte får stå still, till exempel sjukvård, eller om backup och kontinuitet.",
    concepts: ["malware", "availability", "integrity", "patchning", "atkomst", "awareness", "backup", "rto", "incidenthantering"],
  },
  {
    id: "sql-injection", name: "SQL injection",
    cells: {
      hot: "En angripare skriver databaskod där webbsidan väntar sig vanlig text, och sidan skickar den vidare till databasen. Sårbarheten är kod som litar på det användaren skriver in.",
      mal: "Confidentiality och integrity. Angriparen kan läsa ut kunddata, och ändra eller ta bort data.",
      skydd: "Prepared statements: det användaren skriver kan aldrig bli en del av databasfrågan (människor och rutiner: säker kod). Ett pentest hittar felet innan en angripare gör det (organisation).",
      hantering: "Loggar och IDS kan visa de konstiga frågorna. Sedan rättas felet i koden (eradication).",
    },
    essayFit: "nya webbtjänster, e-handel, eller integration mellan system.",
    concepts: ["fel-i-program", "confidentiality", "integrity", "saker-kod", "pentest", "ids", "upptacka"],
  },
  {
    id: "ddos", name: "DDoS",
    cells: {
      hot: "Tusentals kapade datorer (ett botnet) skickar trafik samtidigt, så att tjänsten inte hinner svara riktiga användare.",
      mal: "Availability. Inga data läcker eller ändras, men tjänsten ligger nere.",
      skydd: "Filtrering av trafiken (teknik), och kopior av servrarna på flera platser. Det går inte att förhindra helt.",
      hantering: "En färdig plan tillsammans med internetleverantören, som kan filtrera trafiken innan den når fram. Räcker inte det går man över till reservservrar.",
    },
    essayFit: "tjänster som kunderna måste nå, eller som begränsning: allt går inte att förebygga.",
    concepts: ["dos", "availability", "brandvagg", "backup", "incidenthantering"],
  },
  {
    id: "insider", name: "Insider och gamla behörigheter",
    cells: {
      hot: "En anställd, eller någon som har slutat, har mer åtkomst än den behöver. Det kan missbrukas med avsikt eller av misstag.",
      mal: "Confidentiality och integrity. Personen kan läsa eller ändra sådant som den inte ska.",
      skydd: "RBAC och least privilege: man får bara det som rollen kräver (teknik). Separation of duties: den som kontrollerar ska inte själv kunna missbruka (teknik). Behörigheterna tas bort när någon slutar (människor och rutiner).",
      hantering: "Loggar visar vem som gjorde vad (accountability), så att det går att utreda.",
    },
    essayFit: "migrering där gamla konton följer med, företagsfusion, eller personalsäkerhet.",
    concepts: ["hot", "sarbarhet", "confidentiality", "integrity", "atkomst", "borjar-slutar", "accountability", "upptacka"],
  },
  {
    id: "avlyssning", name: "Avlyssning när data flyttas",
    cells: {
      hot: "Data skickas över nätet utan skydd, och någon på vägen läser med. Det är en passiv attack: inget ändras, så den är svår att upptäcka.",
      mal: "Confidentiality. Den som lyssnar kan läsa allt som skickas.",
      skydd: "Kryptering in transit: det som skickas är oläsligt för den som lyssnar (teknik). Passiva attacker ska förebyggas, eftersom de sällan upptäcks.",
      hantering: "Avlyssning märks sällan, så det finns lite att hantera efteråt. Därför ligger tyngden på att förebygga.",
    },
    essayFit: "migrering av data mellan plattformar, eller distansarbete.",
    concepts: ["sarbarhet", "confidentiality", "kryptering", "tre-uppgifter"],
  },
  {
    id: "strom-brand", name: "Strömavbrott eller brand",
    cells: {
      hot: "Allt står i ett enda serverrum. Ett strömavbrott, en brand eller en vattenläcka slår ut det.",
      mal: "Availability. Vid en brand kan data dessutom gå förlorade för gott.",
      skydd: "UPS för korta avbrott och generator för långa. Branddetektorer, släckning och vattensensorer (människor och rutiner: fysisk säkerhet).",
      hantering: "Redundans: data som också finns på en annan plats (off site) kan läsas tillbaka. I kritiska fall finns en hot site som kan ta över direkt.",
    },
    essayFit: "eget serverrum mot moln, eller fysisk säkerhet.",
    concepts: ["fysiska-hot", "sarbarhet", "availability", "fysisk", "backup"],
  },
  {
    id: "molnflytt", name: "Molnflytt",
    cells: {
      hot: "Företaget flyttar data till en molntjänst. Då uppstår nya vägar in: osäkra API:er och konton som kan kapas.",
      mal: "Alla tre målen. Data kan läcka, ändras eller bli oåtkomliga.",
      skydd: "MFA och styrning av identiteter och behörigheter (IAM), eftersom identiteten är gränsen i molnet (teknik). Kryptering där kunden själv har nyckeln (teknik).",
      hantering: "Leverantören sköter plattformen, men ansvaret för konfigurationen, data och policyerna ligger kvar hos kunden. Kunden måste själv märka misstänkt aktivitet.",
    },
    essayFit: "lärarens exempel (digital transition), molnmigrering, eller nya leverantörer.",
    concepts: ["leverantorer", "sarbarhet", "confidentiality", "integrity", "availability", "mfa", "atkomst", "kryptering", "upptacka"],
  },
];

// NIST-lagret: gästföreläsningens funktioner över stationerna.
export const NIST = [
  { id: "identify", name: "Identify", stations: ["mal", "hot", "risk"] },
  { id: "protect", name: "Protect", stations: ["skydd"] },
  { id: "detect-respond-recover", name: "Detect, Respond, Recover", stations: ["hantering"] },
  { id: "govern", name: "Govern", stations: ["styrning"] },
];

// Essäreceptet.
export const RECIPE = {
  // Lärarens sex krav, i samma ordning och med exakt samma rubriker som
  // CHECKLIST_HEADINGS, och hur kartan ger vart och ett.
  requirements: [
    {
      heading: CHECKLIST_HEADINGS[0],
      how: "Gå från station 2 till station 3: vilken tillgång hotas, vilket mål (confidentiality, integrity, availability) och av vilket hot? Välj 2–3 risker.",
      stations: ["mal", "hot"],
    },
    {
      heading: CHECKLIST_HEADINGS[1],
      how: "Station 3: hot och sårbarhet. Leta efter det som ändras i scenariot, där finns sårbarheterna.",
      stations: ["hot"],
    },
    {
      heading: CHECKLIST_HEADINGS[2],
      how: "Station 5 och 6: en åtgärd ur varje kolumn (organisation, människor och rutiner, teknik), och vad som görs om det ändå händer. Gärna före, under och efter.",
      stations: ["skydd", "hantering"],
    },
    {
      heading: CHECKLIST_HEADINGS[3],
      how: "Varje station har begrepp. Strö in 6–8 av dem genom hela texten och säg var de kommer ifrån: föreläsningen eller bokens kapitel.",
      stations: ["varlden", "mal", "hot", "risk", "skydd", "hantering", "styrning"],
    },
    {
      heading: CHECKLIST_HEADINGS[4],
      how: "Station 4: ta ställning. Vilken risk är störst, och varför? Prioritera i stället för att räkna upp allt.",
      stations: ["risk"],
    },
    {
      heading: CHECKLIST_HEADINGS[5],
      how: "Station 7 och spänningarna nedan: vad som inte går att lösa (residual risk), vad skyddet kostar och ett motargument.",
      stations: ["styrning"],
    },
  ],
  // Essäns delar i ordning (tabellen i uppdragstexten), med ett ordförslag.
  outline: [
    { part: "Inledning", write: "Vad scenariot handlar om och varför det är viktigt, och din huvudtanke i en mening.", stations: ["varlden"], words: 60 },
    { part: "Risker", write: "2–3 risker. Säg vilken tillgång och vilket mål (confidentiality, integrity, availability) som hotas.", stations: ["mal", "hot"], words: 130 },
    { part: "Varför", write: "Vad i scenariot som skapar sårbarheten: det som ändras.", stations: ["hot"], words: 100 },
    { part: "Åtgärder", write: "En åtgärd ur varje kolumn: organisation, människor och rutiner, teknik. Gärna före, under och efter.", stations: ["skydd", "hantering"], words: 200 },
    { part: "Eget resonemang", write: "Vilken risk som är störst och varför. Prioritera.", stations: ["risk"], words: 100 },
    { part: "Begränsning eller motargument, och slutsats", write: "Vad som inte går att lösa och vad det kostar. Avsluta med ett svar på frågan.", stations: ["styrning"], words: 110 },
  ],
  wordsNote: "Ordantalen är ett förslag för 700 ord, inget krav. Tentan sätter bara taket: högst 700 ord.",
  conceptsNote: "Kursbegrepp är inget eget stycke. Strö in 6–8 begrepp genom hela texten, och säg var de kommer ifrån: föreläsningen eller bokens kapitel.",
  // Fem frågor att ställa till varje scenario (det som ändras).
  questions: [
    "Vilka data flyttas eller skapas?",
    "Var finns de under tiden? Ofta på två ställen samtidigt.",
    "Vilka nya kopplingar och leverantörer tillkommer?",
    "Vem får åtkomst som inte hade det förut?",
    "Vem ansvarar under övergången?",
  ],
  // Spänningar: färdiga motargument och begränsningar, bara de med stöd i
  // kompendiet, med ankare dit.
  tensions: [
    {
      id: "anvandbarhet", title: "Säkerhet mot användbarhet",
      text: "För krångliga skydd gör att folk går runt dem. Boken kallar principen psychological acceptability: skyddet får inte störa arbetet i onödan, annars stänger användarna av det. En säkerhetspolicy väger säkerheten mot användbarhet och kostnad.",
      chapter: "bok1", anchor: "designprinciperna",
    },
    {
      id: "kostnad", title: "Säkerhet mot kostnad",
      text: "Allt går inte att skydda. Skydden kostar tid och pengar, och målet är en acceptabel risknivå, inte noll risk. Det som blir kvar är residual risk, och ledningen tar ställning till den.",
      chapter: "bok15", anchor: "residual-risk",
    },
    {
      id: "privatliv", title: "Säkerhet mot privatliv",
      text: "Övervakning för säkerhetens skull samlar uppgifter om människor. Föreläsning 2: gränsmyndigheternas Automated Targeting System ger alla resenärer en riskpoäng som ingen får se eller ifrågasätta. Boken ställer nyttan av stora dataanalyser mot individens rätt till privacy (kapitel 19).",
      chapter: "fo2", anchor: "det-digitala-rummet-och-big-other",
    },
    {
      id: "manniska", title: "Teknik mot människa",
      text: "Det bästa tekniska skyddet faller om någon klickar på fel länk. Phishing och stulna inloggningsuppgifter är angriparnas två vanligaste vägar in. De flesta allvarliga datorbrott begås av någon som har, eller nyss har haft, behörig åtkomst.",
      chapter: "bok17", anchor: "varför-människor-är-en-risk",
    },
    {
      id: "ansvar", title: "Kontroll mot ansvar",
      text: "I molnet lämnar man ifrån sig kontroll men behåller ansvaret (accountability). Samtidigt kan en stor leverantör ha mer resurser för säkerhet än företaget självt, vilket är ett bra motargument.",
      chapter: "bok13", anchor: "tjänstemodellerna-saas-paas-och-iaas",
    },
    {
      id: "kansla", title: "Känsla mot verklighet",
      text: "Att känna sig säker är inte att vara det (Schneier). Ett företag kan tro att skydden räcker, medan angriparna hela tiden blir bättre.",
      chapter: "fo2", anchor: "security-is-a-feeling-vs-security-is-a-reality",
    },
  ],
  // Lärarens exempelfråga. Raderna station för station står på stationerna
  // (`example`) och bygger på checklistan till sak-e8 i essays.js.
  example: {
    question: TEACHER_EXAMPLE,
    note: "Lärarens exempelfråga, genomgången station för station. Raderna står på varje station och bygger på checklistan till Essä 1, lärarens exempel.",
  },
};

// Vad som ändrades mot uppdragstexten efter kontrollen mot källorna (visas
// inte; underlag för rapporten och HANDOFF).
export const CHANGES = [
  "Station 1, Känsla och verklighet: Schneier står för känsla mot verklighet. Kretsloppet där attack och försvar driver varandra är föreläsningens bild The Evolutionary Trust, och texten skiljer nu på dem (källa: Föreläsning 2).",
  "Station 2, Tillgång: boken räknar upp hårdvara, mjukvara, data och kommunikationsnät, och kapitel 14 lägger till dokumentation och människor. \"System\" blev mjukvara (källa: bokens kapitel 1 och 14).",
  "Station 3: hotet och \"Vem\" är ett begrepp, Hot och angripare, så att sambandets ord \"hot\" har ett begrepp. Angriparna följer bokens fyra klasser (cyber criminals, activists, state-sponsored organizations/APT, others), plus insiders, misstag och naturen (källa: bokens kapitel 8, 1, 17 och 14).",
  "Station 3, En attack i steg: förenklingen börjar nu med att angriparen spanar på målet (steg 1–2), och texten har alla åtta steg med engelska namn (källa: gästföreläsningen).",
  "Station 4, Risk = sannolikhet × konsekvens: står kvar, men texten säger som boken att exakta värden sällan går att få fram, så man använder skalor och en tabell (källa: bokens kapitel 14).",
  "Station 4: konsekvensskalan och risknivån är två begrepp. Skalan 1–6 finns i Föreläsning 2 och boken; risknivåerna Low–Extreme och risk register bara i boken. Residual risk kommer ur bokens kapitel 15, som lagts till i stationens källor (källa: Föreläsning 2, bokens kapitel 14 och 15).",
  "Station 5, Teknik: least privilege och separation of duties flyttade från Människor och rutiner till Teknik, ihop med RBAC. Table 15.3 lägger båda i familjen Access Control, som Table 15.1 räknar till technical controls (kapitel 17 nämner dem också som principer för personalen) (källa: bokens kapitel 15).",
  "Station 5, Människor och rutiner: \"Säker kod och patchning\" flyttade från Teknik hit och blev två begrepp. Table 15.3 lägger rättning av fel (Flaw Remediation) och kontroll av indata (Information Input Validation) i System and Information Integrity, och change management (Configuration Management) har en egen familj; Table 15.1 räknar båda familjerna till operational controls (källa: bokens kapitel 15).",
  "Station 5: backup ligger bara i station 6 (Backup och redundans), inte i två stationer. I Table 15.1 hör backup (Contingency Planning) till operational controls (källa: bokens kapitel 15 och 16).",
  "Station 5, Organisation: \"Standarder (ISO 27001)\" blev ISO 27002, bokens viktigaste lista med kontroller. ISO 27001 (ledningssystemet) står kvar i station 7 (källa: bokens kapitel 14 och 15).",
  "Station 5, Organisation: \"Riskbedömning och säkerhetsplan\" blev Säkerhetsplan (IT security plan), eftersom riskbedömningen redan är ett begrepp i station 4 (källa: bokens kapitel 15).",
  "Station 5, Organisation: pentest ur trådtabellen blev ett begrepp här. Table 15.3 lägger Penetration Testing i Assessment, Authorization, and Monitoring, som Table 15.1 räknar till management controls (källa: bokens kapitel 15, gästföreläsningen).",
  "Station 5, Teknik: IDS och IPS står kvar. Table 15.1 nämner dem inte, och boken beskriver intrusion detection som en funktion i hård- eller mjukvara, vilket är bokens definition av technical controls. Loggar (Audit and Accountability) lades till här; de är technical enligt Table 15.1 (källa: bokens kapitel 8 och 15).",
  "Station 5, under kolumnerna: \"Zero trust: lita inte på något bara för att det är innanför\" står inte i kompendiet. Begreppet heter Skydd i lager: bokens layering (defense in depth), Föreläsning 2:s zero trust-cirkel och att gränsskyddet inte räcker eftersom hotet kan vara innanför (källa: bokens kapitel 1 och 9, Föreläsning 2).",
  "Station 5, Tre uppgifter: förebygga, upptäcka, återställa har stöd i bokens kapitel 1. Texten nämner också kapitel 15:s tre funktioner (supportive, preventative, detection and recovery) och Föreläsning 2:s deterrence, och begreppet är sambandets ord \"kontroll\" (källa: bokens kapitel 1 och 15, Föreläsning 2).",
  "Station 7: Lagar är ett begrepp för GDPR (bokens kapitel 19), NIS2 (Föreläsning 2) och EU AI Act (Föreläsning 4). Bokens kapitel 13 lades till i stationens källor för Leverantörer och moln (källa: bokens kapitel 13 och 19, Föreläsning 2 och 4).",
  "Tråden Phishing: \"spärra kontot\" finns inte i kompendiet. Hanteringen är nu att rapportera direkt så att incidenthanteringen kan begränsa skadan (containment) (källa: bokens kapitel 17, Föreläsning 2).",
  "Tråden Ransomware: boken räknar ransomware till system corruption, som främst hotar integrity. Målet är nu availability och integrity (källa: bokens kapitel 6).",
  "Tråden SQL injection: \"indata ändrar databasfrågan\" står kvar; prepared statements är begreppet Säker kod och pentest begreppet Testa skyddet (källa: bokens kapitel 5, gästföreläsningen).",
  "Tråden DDoS: filtreringen sker hos internetleverantören (uppströms), och redundansen är servrar på flera platser. Planen med internetleverantören har bokens steg: identifiera, filtrera, byt plats (källa: bokens kapitel 7).",
  "Tråden Avlyssning: \"upptäcka, byta nycklar\" har inget stöd. Boken säger att passiva attacker är svåra att upptäcka och att försvaret är att förebygga, oftast med kryptering (källa: bokens kapitel 1).",
  "Tråden Strömavbrott eller brand: redundans (off site, hot site) flyttade från Skydd till Om det händer, eftersom boken lägger den under återställning. Skyddet är UPS, generator och brandskydd (källa: bokens kapitel 16).",
  "Tråden Molnflytt: \"Om det händer\" säger nu att kunden har kvar ansvaret och själv måste märka misstänkt aktivitet (källa: bokens kapitel 13, gästföreläsningen).",
  "Spänningen Säkerhet mot privatliv: att övervakning \"inkräktar på de anställda\" har inget stöd i kompendiet. Texten bygger på ATS (Föreläsning 2) och big data mot privacy (bokens kapitel 19).",
  "Exemplet, station 1: \"data är det mest värdefulla de har\" har inget stöd. Raden säger i stället att verksamheten hänger på data (källa: Föreläsning 1).",
  "Exemplet, station 5: change management står under Människor och rutiner (operational), inte Organisation, och \"behörigheter prövas om\" blev RBAC med least privilege och att gamla konton tas bort, som i checklistan till sak-e8 (källa: bokens kapitel 15, essays.js).",
  // Trådarnas berättelser (cc-prompt-sakerhet-kartan-tradar.md, 30 nov):
  "Trådarna, kolumnerna: parentesen i skyddet följer kartans station 5 (bokens Table 15.1 och 15.3), inte uppdragstexten: patchning och säker kod (prepared statements) står under Människor och rutiner, least privilege och separation of duties under Teknik.",
  "Tråden Phishing: 'Kontot spärras och lösenordet byts' saknar stöd i kompendiet. Steget säger att den anställde rapporterar direkt, så att incidenthanteringen kan begränsa skadan (föreläsning 2: containment; bokens kapitel 17: upptäckten börjar med att personalen rapporterar).",
  "Tråden Ransomware: målet är availability och integrity (boken: system corruption). 'Utan att betala' är struket; kompendiet säger bara att data sällan går att få tillbaka utan bra backup. 'Isoleras' blev 'kopplas bort', som bokens exempel i kapitel 17.",
  "Tråden SQL injection: 'i ett formulärfält' blev 'där webbsidan väntar sig vanlig text'. Gästföreläsningens exempel ligger i adressen, och boken säger indata.",
  "Tråden DDoS: 'redundans med flera servrar och förbindelser' blev bokens 'kopior av servrarna på flera platser', och planen fick bokens sista steg: gå över till reservservrar.",
  "Tråden Insider: separation of duties förklaras som boken gör (den som kontrollerar missbruk ska inte själv kunna missbruka), inte som 'ingen kan göra allt ensam'.",
  "Tråden Avlyssning: 'Byt nycklar och lösenord som kan ha läckt' (Kaspers tillägg) saknar stöd i kompendiet och är struket. Steget säger att avlyssning sällan märks, så tyngden ligger på att förebygga (bokens kapitel 1).",
  "Tråden Strömavbrott eller brand: redundans står under 'Om det ändå händer', där boken har den (återställning). Skyddet är UPS, generator, branddetektorer, släckning och vattensensorer.",
  "Tråden Molnflytt: 'Det måste stå klart i avtalet vem som gör vad vid en incident' (Kaspers tillägg) saknar stöd i kompendiet och är struket. Steget säger att ansvaret för konfigurationen, data och policyerna ligger kvar hos kunden (bokens kapitel 13, gästföreläsningen).",
];
