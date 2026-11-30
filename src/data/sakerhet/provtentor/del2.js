// Provtentornas del 2 (föreläsningarna, 3 p per fråga): fem frågor per
// tenta ur föreläsning 1, föreläsning 2, gästföreläsningen och föreläsning 4
// enligt platstabellen. Skrivna 30 nov 2026 mot avskrifterna och bilderna,
// ogranskade av Kasper.
export const QUESTIONS = [
  // ── Provtenta 1 ──────────────────────────────────────────────────────────
  { id: "sak-pt1-06", exam: 1, part: "forelasning", chapter: "fo1",
    anchor: "fo1#vad-står-på-spel",
    why: "Står bland siffrorna under \"What is at Stake?\" i föreläsning 1, samma bild som lärarens exempelfråga, som visar att siffror på bilderna kan bli tentafrågor.",
    question: "According to the lecture's figures for October 2026, about how many people use generative AI every month?",
    options: [
      { text: "About 6.15 billion, 73.9 % of the population", explain: "Det är antalet internetanvändare i oktober 2026." },
      { text: "About 0.32 billion, 3.9 % of the population", explain: "En tiondel av siffran på bilden, som är 3,24 miljarder eller 38,9 %." },
      { text: "About 3.24 billion, 38.9 % of the population", explain: "Bilden (DataReportal, oktober 2026) anger 3,24 miljarder aktiva användare av generativ AI per månad, 38,9 % av världens befolkning." },
      { text: "About 5.81 billion, 69.9 % of the population", explain: "Det är antalet identiteter i sociala medier." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt1-07", exam: 1, part: "forelasning", chapter: "fo1",
    anchor: "fo1#cyberbrottens-kostnad",
    why: "Står på bilden \"What is at Stake?\", samma bild som lärarens exempelfråga.",
    question: "According to the lecture, what will cybercrime cost the global economy?",
    options: [
      { text: "$10.5 trillion in 2025, rising to $15.63 trillion by 2029", explain: "Bilden säger 10,5 biljoner dollar 2025 och 15,63 biljoner 2029. Engelskans trillion är svenskans biljon." },
      { text: "$10.5 billion in 2025, rising to $15.63 billion by 2029", explain: "Siffrorna stämmer men enheten är fel: det är biljoner (trillion), inte miljarder (billion)." },
      { text: "$1.05 trillion in 2025, rising to $1.563 trillion by 2029", explain: "En tiondel av beloppen på bilden, som är 10,5 och 15,63 biljoner dollar." },
      { text: "$10.5 trillion in 2025, rising to $108 trillion by 2029", explain: "2025 stämmer, men cirka 108 biljoner euro är hela världsekonomin per år, inte cyberbrottens kostnad 2029." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt1-08", exam: 1, part: "forelasning", chapter: "fo2",
    anchor: "fo2#riskstegens-ordning",
    why: "Riskbedömningens fyra steg är den första modellen i föreläsning 2 och står på en egen bild.",
    question: "In the lecture's four-step risk assessment, which step maps out possible attack routes and the attackers most likely to use them?",
    options: [
      { text: "Step 1, asset identification", explain: "Steg 1 katalogiserar systematiskt all hårdvara, mjukvara och data." },
      { text: "Step 3, vulnerability evaluation", explain: "Steg 3 skannar och testar systemen efter kända svagheter och brister." },
      { text: "Step 4, mitigation strategy", explain: "Steg 4 inför tekniska kontroller som sänker den samlade riskexponeringen." },
      { text: "Step 2, threat modeling", explain: "Threat modeling är steg 2: attackvägar och hotaktörer, med SQL injection och cross-site scripting som exempel på bilden." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt1-09", exam: 1, part: "forelasning", chapter: "fo2",
    anchor: "fo2#zero-trust",
    why: "Zero trust-cirkeln är en av modellerna i föreläsning 2, med lagren i en bestämd ordning.",
    question: "In the lecture's zero trust \"circle of trust\", which layer lies between network security and application security?",
    options: [
      { text: "Perimeter security", explain: "Perimeter security är det yttersta lagret, utanför network security." },
      { text: "Endpoint security", explain: "Lagren går utifrån och in: perimeter, network, endpoint, application, data och i mitten critical assets." },
      { text: "Data security", explain: "Data security ligger innanför application security, närmast de kritiska tillgångarna." },
      { text: "Site security", explain: "Site security är ett lager i data center-modellen, inte i zero trust-cirkeln." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt1-10", exam: 1, part: "forelasning", chapter: "alm",
    anchor: "alm#de-sex-funktionerna",
    why: "NIST:s sex funktioner bär upp hela gästföreläsningen och står på en egen bild.",
    question: "In the six NIST functions shown in the guest lecture, what does Respond do?",
    options: [
      { text: "Prepares how to resume business as usual after an incident", explain: "Det är Recover, som förbereder återgången till normal drift." },
      { text: "Monitors assets for suspicious and malicious behavior", explain: "Det är Detect, som övervakar tillgångarna." },
      { text: "Creates and exercises processes for eradicating threats", explain: "Respond skapar och övar rutiner för att hantera och utrota hot." },
      { text: "Sets the overall strategy for cybersecurity risk management", explain: "Det är Govern, som står i mitten av de sex funktionerna och sätter strategin för riskhanteringen." },
    ],
    correct: 2, reviewed: false },

  // ── Provtenta 2 ──────────────────────────────────────────────────────────
  { id: "sak-pt2-06", exam: 2, part: "forelasning", chapter: "fo1",
    anchor: "fo1#därför-cia-triaden",
    why: "Vem som sa vad: CIA-triaden är kursens grundbegrepp och står med källa i föreläsning 1.",
    question: "Which source does the lecture cite for classifying information security into confidentiality, integrity and availability?",
    options: [
      { text: "Castells (1996)", explain: "Castells står för de tre förändringarna: nätverkssamhället, informationskapitalismen och internet." },
      { text: "Siponen (2013)", explain: "Siponen står för cyberattackerna bland de växande utmaningarna." },
      { text: "Kushner (2015)", explain: "Kushner står för grafen över informationens hastighet." },
      { text: "Wylder (2004)", explain: "Bilden säger att informationssäkerhet kan delas in i CIA-triaden (Wylder, 2004)." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt2-07", exam: 2, part: "forelasning", chapter: "fo2",
    anchor: "fo2#vad-privacy-betyder",
    why: "Vem som sa vad: Intronas tre betydelser av privacy står på en egen bild i föreläsning 2.",
    question: "Who does the lecture cite for the view that privacy means no access to the person, control over personal information and freedom from scrutiny?",
    options: [
      { text: "Introna (1997)", explain: "Introna (1997) ger privacy de tre betydelserna." },
      { text: "Schneier (2012)", explain: "Schneier står för \"security is a feeling vs. security is a reality\" och figuren om evolutionary trust." },
      { text: "Zuboff (2020)", explain: "Zuboff står för övervakningskapitalismen och Big Other." },
      { text: "Wylder (2004)", explain: "Wylder står för CIA-triaden i föreläsning 1." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt2-08", exam: 2, part: "forelasning", chapter: "fo2",
    anchor: "fo2#data-center-security-model",
    why: "Data center-modellen står som tabell i föreläsning 2, med fokus och kontroller per lager.",
    question: "In the lecture's data center security model, what is the focus of the network security layer?",
    options: [
      { text: "Protecting data assets from unauthorized access and tampering", explain: "Det är data security, med AES-256, RBAC, Database Activity Monitoring och HSM." },
      { text: "Securing data in transit and segmenting the infrastructure", explain: "Network security skyddar data i transit och delar upp nätet, med NGFW, mikrosegmentering, IDS/IPS, TLS 1.3 och DDoS-skydd." },
      { text: "Restricting access to hardware, servers and storage media", explain: "Det är physical security, med biometriska läsare, serverburar, CCTV och märkning av utrustning." },
      { text: "Hardening the facility perimeter and external entry points", explain: "Det är site security, med stängsel, vakter, pollare och mantrap-entréer." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt2-09", exam: 2, part: "forelasning", chapter: "alm",
    anchor: "alm#en-attacks-anatomi",
    why: "En attacks åtta steg är en av gästföreläsningens modeller.",
    question: "In the guest lecture's anatomy of a cyber attack, what does the attacker do in the last step, actions on objectives?",
    options: [
      { text: "The attacker moves toward the objective", explain: "Det är lateral movement, steg 7." },
      { text: "The attacker maps users, systems and data", explain: "Det är internal reconnaissance, steg 5." },
      { text: "The attacker steals, disrupts or extorts", explain: "Steg 8 är att stjäla, störa eller utpressa. I hans exempel visades vilken skada ransomware kunde ha gjort." },
      { text: "The attacker prepares the attack", explain: "Det är resource development, steg 2." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt2-10", exam: 2, part: "forelasning", chapter: "alm",
    anchor: "alm#tre-vanliga-webbsårbarheter",
    why: "En av de tre webbsårbarheterna i gästföreläsningen, med åtgärden på bilden.",
    question: "Which countermeasure did the guest lecture give against cross-site scripting (XSS)?",
    options: [
      { text: "Validate and sanitize input, and encode output", explain: "Bilden om XSS säger \"Validate and sanitize input\" och \"Encode output\"." },
      { text: "Use prepared statements for all database queries", explain: "Prepared statements är åtgärden mot SQL injection." },
      { text: "Check permissions server-side for every request", explain: "Det är åtgärden mot broken access control." },
      { text: "Segment the internal network into separate zones", explain: "Segmentering prövas när interna nät granskas; det är ingen åtgärd mot XSS." },
    ],
    correct: 0, reviewed: false },

  // ── Provtenta 3 ──────────────────────────────────────────────────────────
  { id: "sak-pt3-06", exam: 3, part: "forelasning", chapter: "fo1",
    anchor: "fo1#tre-decennier-av-förändring",
    why: "Vem som sa vad: Castells tre förändringar inleder föreläsning 1.",
    question: "Castells describes three big changes of the last three decades. What does he call the new economy?",
    options: [
      { text: "Surveillance capitalism", explain: "Övervakningskapitalism är Zuboffs begrepp och hör till de växande utmaningarna, inte till Castells." },
      { text: "Informational capitalism", explain: "Enligt Castells (1996, 2009) är den nya ekonomin informational capitalism." },
      { text: "The networked society", explain: "Nätverkssamhället är Castells nya sociala struktur, inte ekonomin." },
      { text: "The Internet culture", explain: "Internet är Castells nya kultur, inte ekonomin." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt3-07", exam: 3, part: "forelasning", chapter: "fo2",
    anchor: "fo2#konsekvensskalan",
    why: "Står på bilden om konsekvensskalan i föreläsning 2.",
    question: "On the lecture's risk consequence scale, what does rating 4, Major, describe?",
    options: [
      { text: "Limited systematic breaches with up to two weeks' impact", explain: "Det är 3, Moderate." },
      { text: "A breach in one or two areas with up to one week's impact", explain: "Det är 2, Minor." },
      { text: "Breaches leading to political debate, three months or more", explain: "Det är 5, Catastrophic, som också kan leda till brottsutredningar." },
      { text: "Ongoing systematic breaches with up to two months' impact", explain: "4, Major, är pågående systematiska intrång med upp till två månaders påverkan." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt3-08", exam: 3, part: "forelasning", chapter: "alm",
    anchor: "alm#en-attacks-anatomi",
    lengthFlag: "Alternativen är attackstegens namn och kan inte längdbalanseras.",
    why: "En attacks åtta steg, tillämpade på gästföreläsarens eget red team-exempel.",
    question: "In Alm's red team example, a remote access tool started whenever the user opened Teams. Which attack step was that?",
    options: [
      { text: "Persistence", explain: "Steg 4, persistence, är att behålla åtkomsten över tid. På bilden är det just verktyget som startar med Teams." },
      { text: "Initial access", explain: "Initial access, steg 3, var mejlen som fick användaren att ladda ner filen." },
      { text: "Resource development", explain: "I resource development, steg 2, byggdes den skadliga Teams-filen, men den kördes inte än." },
      { text: "Lateral movement", explain: "Lateral movement, steg 7, var att hitta en adminnyckel till säkerhetsverktyget på en adminserver." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt3-09", exam: 3, part: "forelasning", chapter: "alm",
    anchor: "alm#tre-vanliga-webbsårbarheter",
    why: "En av de tre webbsårbarheterna i gästföreläsningen, med åtgärden på bilden.",
    question: "In the guest lecture's broken access control example, user=erik was swapped for user=root to reach the admin page. What fix did he give?",
    options: [
      { text: "Use prepared statements and allowlist the input", explain: "Det är åtgärderna mot SQL injection." },
      { text: "Encode the output before it is shown on the page", explain: "Det är åtgärden mot cross-site scripting (XSS)." },
      { text: "Enforce authorization server-side on every request", explain: "Bilden säger \"Enforce authorization server-side\" och \"Check permissions for every request\"." },
      { text: "Hide the admin page behind a secret, unlisted address", explain: "Att gömma sidan skyddar inte; föreläsningen kräver att servern kontrollerar behörigheten vid varje anrop." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt3-10", exam: 3, part: "forelasning", chapter: "fo4",
    anchor: "fo4#wiener",
    why: "Föreläsning 4 om digital etik; osäkert om den ingår, därför högst en fråga per provtenta.",
    question: "Whose work on cybernetics does the lecture name as the start of computing ethics in the 1940s–1960s?",
    options: [
      { text: "Shoshana Zuboff", explain: "Zuboff står för övervakningskapitalismen, som föreläsningen lägger på 2000-talet." },
      { text: "Tim Berners-Lee", explain: "Berners-Lee syns i föreläsning 2 med sin vision om en pro-human web, inte i etikens historik." },
      { text: "Manuel Castells", explain: "Castells beskriver nätverkssamhället i föreläsning 1." },
      { text: "Norbert Wiener", explain: "Bilden om 1940–1960-talet: datoretiken växer fram med Norbert Wieners arbete om cybernetics och teknikens sociala följder." },
    ],
    correct: 3, reviewed: false },

  // ── Provtenta 4 ──────────────────────────────────────────────────────────
  { id: "sak-pt4-06", exam: 4, part: "forelasning", chapter: "fo1",
    anchor: "fo1#de-växande-utmaningarna",
    why: "Vem som sa vad: de växande utmaningarna står med sina källor i föreläsning 1.",
    question: "Which author does the lecture cite for cyber attacks as one of the rising challenges?",
    options: [
      { text: "Dean & Webb (2011)", explain: "Dean & Webb står för informationsöverflödet." },
      { text: "Siponen (2013)", explain: "Bilden säger \"Cyber Attacks (Siponen, 2013)\"." },
      { text: "Eagleman (2015)", explain: "Eagleman står för att vi har tagit stora kliv digitalt (sensorvästen)." },
      { text: "Wylder (2004)", explain: "Wylder står för CIA-triaden." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt4-07", exam: 4, part: "forelasning", chapter: "fo2",
    anchor: "fo2#the-hack-apocalyps",
    why: "Står på bilden \"The Hack Apocalyps\" i föreläsning 2, som också har svaren på flera av förra årets frågor.",
    question: "On the lecture's \"Hack Apocalyps\" slide, which kind of damage is linked to phishing attacks?",
    options: [
      { text: "Theft of intellectual property", explain: "Bilden kopplar stöld av immateriella rättigheter till phishing (där stavat \"fishing\")." },
      { text: "Stolen money through infected executables", explain: "Det är file infector-virus som fäster vid körbara filer." },
      { text: "Destruction of data by disguised malware", explain: "Det är skadlig kod som utger sig för att vara legitim mjukvara, som en Trojan horse." },
      { text: "Disruption that slows recovery after attacks", explain: "Det är störningarna efter attacken, som försvårar Detection and Analysis och RTO." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt4-08", exam: 4, part: "forelasning", chapter: "fo2",
    anchor: "fo2#kan-medvetenhet-hjälpa",
    why: "Straub & Welkes modell står på bilden om medvetenhet i föreläsning 2, med faserna i ordning.",
    question: "In Straub & Welke's security planning model, which phase comes directly after risk analysis?",
    options: [
      { text: "Problem recognition", explain: "Recognition of security problem or need är fas I och kommer före riskanalysen." },
      { text: "Planning decision", explain: "Planning decision är fas IV, efter alternatives generation." },
      { text: "Alternatives generation", explain: "Faserna är I recognition, II risk analysis, III alternatives generation, IV planning decision och V security implementation." },
      { text: "Security implementation", explain: "Security implementation är den sista fasen, V." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt4-09", exam: 4, part: "forelasning", chapter: "alm",
    anchor: "alm#offense-informs-defense",
    why: "Gästföreläsningens övningar, där red team prövar alla funktioner på en gång.",
    question: "According to the guest lecture, what does a red team exercise measure?",
    options: [
      { text: "Whether the security tools generate alerts that are useful", explain: "Det kontrollerar en purple team exercise, under Detect." },
      { text: "Whether continuity and recovery decisions hold up in a crisis", explain: "Det prövar en cyber crisis tabletop, under Recover." },
      { text: "Which weaknesses attackers could exploit before they strike", explain: "Det letar ett pentest efter, under Protect." },
      { text: "Whether the attacker is stopped before reaching the objective", explain: "En red team exercise efterliknar en realistisk motståndare i en fullskalig attack och mäter om organisationen stoppar angriparen innan målet nås." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt4-10", exam: 4, part: "forelasning", chapter: "fo4",
    anchor: "fo4#area-ansvarsfull-innovation",
    why: "Föreläsning 4 om digital etik; osäkert om den ingår, därför högst en fråga per provtenta.",
    question: "What do the four letters of the AREA framework for responsible innovation stand for?",
    options: [
      { text: "Assess, Regulate, Evaluate, Audit", explain: "Orden börjar på rätt bokstäver, men inget av dem är ett AREA-steg." },
      { text: "Anticipate, Reflect, Engage, Act", explain: "Förutse följderna, reflektera över värderingarna, engagera intressenterna och handla för etiska resultat." },
      { text: "Analyze, Review, Educate, Adapt", explain: "Orden börjar på rätt bokstäver, men stegen är Anticipate, Reflect, Engage och Act." },
      { text: "Anticipate, Regulate, Enforce, Audit", explain: "Bara Anticipate stämmer; de andra stegen är Reflect, Engage och Act." },
    ],
    correct: 1, reviewed: false },

  // ── Provtenta 5 ──────────────────────────────────────────────────────────
  { id: "sak-pt5-06", exam: 5, part: "forelasning", chapter: "fo1",
    anchor: "fo1#tekniken-går-allt-fortare",
    why: "Vem som sa vad: grafen över informationens hastighet står med källa i föreläsning 1.",
    question: "Whose graph does the lecture use to show the speed of information over time, from walking messengers to smartphones?",
    options: [
      { text: "Kushner (2015)", explain: "Grafen över informationens hastighet är Kushners (2015)." },
      { text: "Eagleman (2015)", explain: "Eagleman står för det digitala språnget och sensorvästen." },
      { text: "Sagan (1994)", explain: "Sagan (och Miller) står för de tidiga förväntningarna på rymden, som Mars One." },
      { text: "Castells (1996)", explain: "Castells står för de tre förändringarna under tre decennier." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt5-07", exam: 5, part: "forelasning", chapter: "fo1",
    anchor: "fo1#vad-står-på-spel",
    why: "Står på bilden \"What is at Stake?\", samma bild som lärarens exempelfråga.",
    question: "According to the lecture's \"What is at Stake?\" slide, about how large is the world economy per year?",
    options: [
      { text: "About $10.5 trillion", explain: "Det är vad cyberbrotten kostade världen 2025." },
      { text: "About €8.32 trillion", explain: "8,32 miljarder är världens befolkning, inte ekonomin." },
      { text: "About $15.63 trillion", explain: "Det är prognosen för cyberbrottens kostnad 2029." },
      { text: "About €108 trillion", explain: "Cirka 108 biljoner euro per år, enligt IMF:s World Economic Outlook 2026 på bilden." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt5-08", exam: 5, part: "forelasning", chapter: "fo2",
    anchor: "fo2#vad-privacy-betyder",
    why: "Acquistis citat om privatliv offline och online står på en egen bild i föreläsning 2.",
    question: "According to Acquisti et al. (2022), quoted in the lecture, why do our privacy instincts fail online?",
    options: [
      { text: "People simply care less about privacy once they are online", explain: "Citatet säger inte att vi bryr oss mindre, utan att signalerna vi brukar lita på saknas." },
      { text: "Online tracking is always visible, so people get used to it", explain: "Tvärtom: vi ser inte Google luta sig över axeln när vi söker." },
      { text: "The sensory cues we rely on offline are missing online", explain: "Offline sänker vi rösten och täcker papper. Online ser vi inte Google luta sig över axeln, men vi är troligen byggda för att lita på just de signalerna." },
      { text: "Our senses warn us too often online, so we ignore them", explain: "Tvärtom: enligt citatet kan sinnena inte hjälpa oss alls online." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt5-09", exam: 5, part: "forelasning", chapter: "alm",
    anchor: "alm#offense-informs-defense",
    why: "Gästföreläsningen kopplar varje offensiv aktivitet till en av NIST:s funktioner.",
    question: "Which of the six NIST functions did the guest lecture connect to penetration testing?",
    options: [
      { text: "Identify", explain: "Identify hör ihop med threat modeling." },
      { text: "Protect", explain: "\"Protect; pentesting\": hitta svagheter som går att utnyttja och pröva om kontrollerna fungerar i praktiken." },
      { text: "Detect", explain: "Detect hör ihop med purple team exercise." },
      { text: "Recover", explain: "Recover hör ihop med cyber crisis tabletop." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt5-10", exam: 5, part: "forelasning", chapter: "fo4",
    anchor: "fo4#transparency",
    why: "Föreläsning 4 om digital etik; osäkert om den ingår, därför högst en fråga per provtenta.",
    question: "According to the lecture, what does transparency (explainable AI) mean?",
    options: [
      { text: "Stakeholders can understand how algorithms make decisions", explain: "De som berörs kan förstå hur algoritmer fattar beslut; explainable AI gör processerna begripliga och bygger förtroende." },
      { text: "Data protection is built into the technology from the outset", explain: "Det är Privacy by Design." },
      { text: "Governments align their AI policies through cooperation", explain: "Det är OECD AI Principles, som vägleder internationellt samarbete och samordnad politik." },
      { text: "Technologists align innovations with societal values", explain: "Det är IEEE Ethically Aligned Design." },
    ],
    correct: 0, reviewed: false },
];

// Källkontroll per fråga (visas inte): fil, sida/rad, vad som står.
export const NOTES = `
PLAN (ämne per plats; Provtenta 1 tar det mest frågbara per föreläsning)
sak-pt1-06: fo1, användare av generativ AI per månad (3,24 miljarder, 38,9 %; bytt vid granskningen)
sak-pt1-07: fo1, cyberbrottens kostnad 2025 och 2029 (10,5 och 15,63 biljoner USD)
sak-pt1-08: fo2, riskbedömningens fyra steg: vilket steg är threat modeling
sak-pt1-09: fo2, zero trust-cirkelns lager (endpoint mellan network och application)
sak-pt1-10: alm, NIST:s sex funktioner: vad Respond gör
sak-pt2-06: fo1, vem: CIA-triaden (Wylder 2004)
sak-pt2-07: fo2, vem: privacy i tre betydelser (Introna 1997)
sak-pt2-08: fo2, data center-modellen: fokus för network security
sak-pt2-09: alm, attackens åtta steg: vad som sker i actions on objectives
sak-pt2-10: alm, webbsårbarheter: åtgärden mot XSS
sak-pt3-06: fo1, vem/begrepp: Castells nya ekonomi (informational capitalism)
sak-pt3-07: fo2, konsekvensskalan: vad 4 Major betyder
sak-pt3-08: alm, attackens åtta steg i red team-exemplet (persistence)
sak-pt3-09: alm, webbsårbarheter: åtgärden mot broken access control
sak-pt3-10: fo4, historiken: Wiener och cybernetics (1940–1960-tal)
sak-pt4-06: fo1, vem: cyberattacker som växande utmaning (Siponen 2013)
sak-pt4-07: fo2, The Hack Apocalyps: skadan som kopplas till phishing
sak-pt4-08: fo2, Straub & Welkes planeringsmodell: fasen efter risk analysis
sak-pt4-09: alm, offense informs defense: vad red team mäter
sak-pt4-10: fo4, AREA-ramverkets fyra steg
sak-pt5-06: fo1, vem: informationens hastighet (Kushner 2015)
sak-pt5-07: fo1, världsekonomins storlek (cirka 108 biljoner euro per år)
sak-pt5-08: fo2, Acquisti m.fl. (2022): varför sinnena inte hjälper online
sak-pt5-09: alm, offense informs defense: pentesting hör till Protect
sak-pt5-10: fo4, principerna: vad transparency (explainable AI) betyder

Krockar som undvikits: tenta 1 inget om RTO, policy eller RBAC och inget om
Hack Apocalyps-bilden (där RTO står); tenta 2 inget om file infector (samma
bild) och inget om DoS/MITM; tenta 3 inget om incidentsteg, pentestets mål
eller privacy/confidentiality (Introna ligger i tenta 2); tenta 4 inget om
webbsårbarheter, AD, SQLi, MFA (säkerhetspolicyn), moln (bok13) eller
fysiska lager; tenta 5 inget om data center-modellen eller CIA. Data
center-modellen ligger i tenta 2, den enda utan fysisk-kontroll-variant och
utan fokus I. Konsekvensskalan ligger i tenta 3, den enda utan fokus G
(bokens Table 14.3 har samma skala). Schneier valdes bort i tenta 5 eftersom
hans bild också har rubriken "Speed of information", som pt5-06 frågar om.

KÄLLKONTROLL
sak-pt1-06: fo1-kajtazi-avskrift.md rad 57 (DataReportal "Essential digital headlines", oktober 2026, under "What is at Stake?"): monthly active generative AI users 3,24 mdr (38,9 %); individuals using the internet 6,15 mdr (73,9 %); social media user identities 5,81 mdr (69,9 %). 0,32 mdr/3,9 % är en tiondel av rätt siffra. Kompendiet har siffran i tabellen under fo1#vad-står-på-spel; raden har inget eget ankare, så ankaret är rubriken. Bytt vid granskningen 30 nov: den förra frågan (sjukvården dyrast, 6,64 MUSD) prövade samma fakta som lärarens exempelfråga och två Öva-frågor (bransch respektive belopp), och rätt alternativ gick att gissa eftersom det delade bransch med ett alternativ och belopp med ett annat. Ingen annan fråga i del 2 prövar siffran; del 1 och del 3 fanns inte än vid granskningen.
sak-pt1-07: fo1-avskrift rad 53: "$10.5 trillion in 2025, rising to …". Världsekonomin €108 trillion rad 52.
sak-pt1-08: fo2-PDF s. 5 (RISK_ASSESSMENT_V2.0): "[02] THREAT MODELING – Modeling potential …"; [01] cataloging of hardware, software and data; [03] scanning and testing for known weaknesses; [04] technical controls to reduce risk exposure. fo2-avskrift rad 10–14. Möjlig närhet till fokus G (bok14) i samma tenta; bok14 jämför själv med föreläsningens fyra steg. Frågan prövar föreläsningens egen modell. Frågetexten omskriven vid granskningen: den förra ("models potential attack vectors and identifies …") gav svaret genom orden "models" och "threat".
sak-pt1-09: fo2-PDF s. 28 (Zero Trust Methodology): Perimeter, Network, Endpoint, Application, Data security, Critical assets i mitten. Site security finns bara i data center-modellen (s. 26).
sak-pt1-10: alm-PDF s. 10 (The 6 functions): Respond "Create and exercise processes for responding …"; Recover "Prepare for how to resume business …"; Detect "Monitor assets for suspicious and malicious behavior"; Govern "Set the strategy, policies, and responsibilities …". Govern-alternativet förkortat vid granskningen till bara strategin, så att det inte ställer "policies" bredvid "responsibilities" i samma tenta som varianten om säkerhetspolicyns syfte (svaret där: mål och ansvar).
sak-pt2-06: fo1-avskrift rad 39: "Information Security may be broadly classified …". Castells rad 24, Siponen rad 48, Kushner rad 42.
sak-pt2-07: fo2-PDF s. 11: "Introna's (1997) view what privacy means: …" Schneier s. 8, Zuboff s. 7 och 29, Wylder fo1 rad 39.
sak-pt2-08: fo2-PDF s. 26 (Data Center Security Model): Network Security "Securing data in transit and segmenting internal infrastructure" (NGFWs, Micro-segmentation, IDS/IPS, TLS 1.3, DDoS Mitigation); Data "Protection of data assets from unauthorized …"; Physical "Restricting access to hardware, servers, and storage media"; Site "Hardening the facility perimeter and external entry points".
sak-pt2-09: alm-PDF s. 17 (The anatomy of a cyber attack): 08 Actions on objectives "Steal, disrupt, or extort"; 07 Lateral movement "Move toward the objective"; 05 Internal reconnaissance "Map users, systems, data"; 02 Resource development "Prepare the attack". Exemplet s. 21: 08 "Demonstrate ransomware impact".
sak-pt2-10: alm-PDF s. 32 (XSS): "Validate and sanitize input / Encode output". Prepared statements s. 31 (SQLi), server-side-kontroll s. 30 (broken access control), segmentering s. 36 (Assessing internal networks: "Network segmentation and segregation validation").
sak-pt3-06: fo1-avskrift rad 24: "(i) a new social structure (the …". Zuboff (surveillance capitalism) rad 46. Alternativet "The Internet culture" är min formulering av "a new culture (Internet)".
sak-pt3-07: fo2-PDF s. 27 (The Risk Consequence Likelihood): 4 Major "Ongoing systematic security breaches. Up to …"; 3 Moderate "Limited systematic security breaches. Up to …"; 2 Minor "A result of a security breach …"; 5 Catastrophic "Catastrophic security breach, up to a …"
sak-pt3-08: alm-PDF s. 21 (An example from my work): under 04 Persistence "Remote access tool started whenever user starts Teams"; 03 Initial access "Send emails back and forth with …"; 02 Resource development "Build a Teams DLL hijacking payload"; 07 Lateral movement "Find an admin API token for …". Kompendiet (alm#en-attacks-anatomi) räknar upp exemplet i stegordning men utan stegnamn; stegnamnen står på bilden. lengthFlag: alternativen är stegens namn.
sak-pt3-09: alm-PDF s. 30 (Broken access control, user=erik/user=root): "Enforce authorization server-side / Check permissions …". SQLi-åtgärderna s. 31, XSS-åtgärden s. 32. Att gömma adminsidan nämns inte och är ingen åtgärd enligt bilden.
sak-pt3-10: fo4-PDF s. 5 (1940s–1960s): "The emergence of early computing ethics, …". Surveillance capitalism på 2000-talsbilden s. 8; Berners-Lee fo2-PDF s. 9; Castells fo1 rad 24.
sak-pt4-06: fo1-avskrift rad 48: "Cyber Attacks (Siponen, 2013)". Dean & Webb rad 45, Eagleman rad 35, Wylder rad 39.
sak-pt4-07: fo2-PDF s. 12 (The Hack Apocalyps): "Theft of intellectual property, e.g. through fishing attacks" (bilden stavar fishing); "Stolen money e.g. through file infector …"; "Damage and destruction of data through …"; "Post-attack disruption, complicating both Detection and …". Inga variantkrockar i tenta 4 (RTO, file infector och incidentsteg ligger i tenta 1–3).
sak-pt4-08: fo2-PDF s. 21 (Can Interventions with Awareness help?, Straub & Welke): Phase I Recognition of Security Problem or Need, II Risk Analysis, III Alternatives Generation, IV Planning Decision, V Security Implementation, med feedback-loop. fo2-avskrift rad 38. "Problem recognition" är en förkortning av fas I:s namn för att hålla längdkvoten.
sak-pt4-09: alm-PDF s. 16 (red team): "Measure whether the organization can stop …". Purple team s. 14 ("Verify that security tools generate useful alerts"), tabletop s. 15 ("Tests business continuity and recovery decisions"), pentest s. 13 ("Find exploitable weaknesses before attackers do").
sak-pt4-10: fo4-PDF s. 34 (AREA Framework: anticipating impacts, reflecting on underlying values, engaging stakeholders, taking action) och s. 35 (Anticipate, Reflect, Engage, Act med en fråga var). Distraktorerna har samma begynnelsebokstäver men finns inte på bilderna.
sak-pt5-06: fo1-avskrift rad 42: "Our technological progress, looks much like this:" – grafen över informationens hastighet (gående → häst → båt → flyg → tv → smartphone) (Kushner, 2015). Eagleman rad 35, Sagan/Miller rad 32, Castells rad 24.
sak-pt5-07: fo1-avskrift rad 52: "Approx. €108 trillion / yr. World …". Cyberbrott 10,5/15,63 biljoner USD rad 53, befolkning 8,322 mdr rad 51.
sak-pt5-08: fo2-PDF s. 19, citat ur Acquisti et al. (2022) i Science: offline sänker vi rösten och täcker dokument; online "the evolutionary mechanisms... cannot help us: …"; människor är troligen "wired to rely in part on …". fo2-avskrift rad 37. Ankaret fo2#vad-privacy-betyder är rubriken där kompendiet förklarar Acquisti.
sak-pt5-09: alm-PDF s. 13 "Protect; pentesting" (Find exploitable weaknesses before attackers do; test whether controls work in practice). Identify = threat modeling s. 12, Detect = purple team s. 14, Recover = tabletop s. 15. Tenta 3 har pentestets mål som variant; här ligger frågan i tenta 5.
sak-pt5-10: fo4-PDF s. 26: "Transparency in AI refers to the …" Privacy by Design s. 28 ("integrates data protection into technology development …"), OECD s. 32 (framework for governments and organizations; international cooperation and policy alignment), IEEE s. 33 (guiding technologists to align their innovations with societal values).

Osäkert/att granska:
- pt1-08 (riskbedömningens steg) och fokus G i samma tenta: bok14 jämför själv med föreläsningens fyra steg. Om G-frågan i tenta 1 gäller samma modell bör en av dem bytas.
- pt1-06 bedömdes vid granskningen för nära lärarens exempelfråga och Övas två frågor om samma bild, och byttes mot siffran för generativ AI (internetanvändarna har redan en Öva-fråga, Castells ligger i tenta 3).
- pt4-07: bilden stavar "fishing attacks"; frågan använder "phishing", som avskriften och kompendiet.
`;
