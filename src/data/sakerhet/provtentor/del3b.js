// Provtentornas del 3, skribent B2 (boken, 5 p per fråga): lärarens
// fokusformuleringar F–I (buffer overflow, IT security management och
// riskbedömning, säkerhetspolicy, fysisk säkerhet) och de fem övriga
// kapitlen (1, 3, 5, 13, 19), enligt platstabellen. Skrivna 30 nov 2026 mot
// boken, ogranskade av Kasper.
export const QUESTIONS = [
  // ── Provtenta 1 ──────────────────────────────────────────────────────────
  { id: "sak-pt1-11", exam: 1, part: "bok", chapter: "bok1",
    anchor: "bok1#passiva-och-aktiva-attacker",
    why: "Bokfrågan ur ett övrigt kapitel. Förra årets tentor tog två frågor ur grundkapitlet, och passiva och aktiva attacker är dess andra kärnbegrepp efter CIA.",
    question: "An attacker on the network captures a customer's valid funds-transfer message and sends an exact copy to the bank an hour later, so the money is moved twice. How does the book classify this attack, and what is the main way to deal with it?",
    options: [
      { text: "Replay, a passive attack: mainly prevent it with encryption", explain: "Uppfångandet är passivt, men att skicka kopian igen för att få en obehörig effekt gör replay till en aktiv attack. Det är de passiva attackerna som främst förebyggs med kryptering." },
      { text: "Traffic analysis, a passive attack: mainly prevent it", explain: "Traffic analysis är att iaktta vem som kommunicerar, hur ofta och hur mycket, utan att ändra något. Här skickas ett meddelande igen." },
      { text: "Replay, an active attack: mainly detect it and recover", explain: "Replay är att fånga upp data och skicka dem igen för att få en obehörig effekt. Aktiva attacker är svåra att förhindra helt, så målet är att upptäcka dem och återhämta sig." },
      { text: "Denial of service, an active attack: mainly detect it", explain: "Denial of service hindrar normal användning av kommunikationen, till exempel genom överbelastning. Här fungerar tjänsten, men en överföring görs två gånger." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt1-15", exam: 1, part: "bok", chapter: "bok10", focus: "Introduction to Buffer Overflow",
    anchor: "bok10#vad-en-buffer-overflow-är",
    why: "Lärarens fokus: Introduction to Buffer Overflow. Bokens första exempel visar vad en buffer overflow gör.",
    question: "A C program reads a user's input with gets() into an 8-byte buffer. The variable right next to it in memory holds the value that the input is later compared with to grant access. What can a carefully chosen, overlong input achieve?",
    options: [
      { text: "Overwrite the adjacent variable so that the comparison succeeds", explain: "gets() kontrollerar inte hur mycket som kopieras, så tecknen rinner över i grannvariabeln. Med rätt avvägd indata blir de två lika, och angriparen kommer in utan att kunna det rätta värdet." },
      { text: "Nothing, since gets() stops reading when the buffer is full", explain: "gets() läser hela raden fram till radbrytningen utan att kontrollera buffertens storlek. Det är just därför funktionen räknas som osäker." },
      { text: "Only a crash, since writing past a buffer always stops the program", explain: "En krasch är en möjlig följd, men här skrivs bara en variabel över, och programmet fortsätter som om jämförelsen hade lyckats." },
      { text: "Change the program's code in memory so the check is skipped", explain: "Det som skrivs över är data intill bufferten, här grannvariabeln. Programkoden ligger på ett annat ställe i minnet och ändras inte." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt1-16", exam: 1, part: "bok", chapter: "bok14", focus: "IT Security Management and Risk Assessment",
    anchor: "bok14#combined",
    why: "Lärarens fokus: IT Security Management and Risk Assessment. De fyra angreppssätten och vilket boken rekommenderar är kapitlets mest frågbara punkt.",
    question: "An organization applies standard baseline controls to all its systems, uses a high-level analysis to pick out its most critical systems, and then gives those a formal, detailed analysis. Which approach is this, according to the book?",
    options: [
      { text: "Baseline approach, since standard controls cover all systems", explain: "Baseline stannar vid en grundnivå av kontroller och tar ingen hänsyn till organisationens egen riskexponering. Här analyseras de viktigaste systemen dessutom vidare." },
      { text: "Detailed risk analysis, since it ends in a formal analysis", explain: "Detailed risk analysis gör en formell analys av alla system. Här får bara de system som den översiktliga analysen pekat ut en detaljerad analys." },
      { text: "Informal approach, since the first analysis is only high-level", explain: "Informal approach är en pragmatisk analys av experter utan formell process. Här slutar arbetet i en formell, detaljerad analys." },
      { text: "Combined approach, since it mixes elements of the other three", explain: "Combined approach blandar baseline, informell och detaljerad analys: grundskydd överallt först, sedan djupare analys där risken är störst. ISO 13335 anser att det är mest kostnadseffektivt för de flesta organisationer." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt1-17", exam: 1, part: "bok", chapter: "bok14", focus: "Security policy in an organisation",
    anchor: "bok14#ledningens-stöd",
    why: "Lärarens fokus: Security policy in an organisation. Vem som bär ansvaret för IT-säkerheten står i bokens avsnitt om säkerhetspolicyn.",
    question: "According to the book, to whom should overall responsibility for an organization's IT security be assigned?",
    options: [
      { text: "Every department manager, each for their own systems", explain: "Boken varnar för att delat ansvar ger ojämn säkerhet och att den centrala uppföljningen går förlorad. Därför ska en person ha det övergripande ansvaret." },
      { text: "A single person, the organizational IT security officer", explain: "Standarderna rekommenderar starkt att en person har det övergripande ansvaret. Hen leder processen, håller kontakten med högsta ledningen och samordnar bland annat incidenthantering och utbildning." },
      { text: "The IT project security officers of the major systems", explain: "IT project security officers finns i större organisationer för viktiga projekt och system. De sköter säkerheten där, men det övergripande ansvaret ligger hos en organizational IT security officer." },
      { text: "An external auditor who checks its IT security every year", explain: "Boken lägger ansvaret inom organisationen, hos en egen IT security officer. En extern granskare kan kontrollera säkerheten men bär inte ansvaret för den." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt1-18", exam: 1, part: "bok", chapter: "bok16", focus: "Physical security control types",
    anchor: "bok16#förebyggande-och-begränsande-åtgärder",
    why: "Lärarens fokus: Physical security control types. Bokens åtgärder är ordnade efter hotens tre kategorier, och här prövas om rätt åtgärd hör till rätt hot.",
    question: "Which pairing of a physical threat and the countermeasure the book recommends for it is correct?",
    options: [
      { text: "Long blackouts and brownouts: a UPS on each device", explain: "En UPS håller strömmen i några minuter och är skyddet vid korta avbrott. Vid längre avbrott och brownouts behövs reservkraft, till exempel en generator." },
      { text: "Electromagnetic interference: filters and shielding", explain: "Mot elektromagnetisk störning (EMI) rekommenderar boken en kombination av filter och skärmning. EMI räknas till technical threats." },
      { text: "Leaking water pipes: smoke detectors under the floor", explain: "Rökdetektorer under upphöjda golv skyddar mot rök. Mot vatten rekommenderar boken vattensensorer på golvet och under upphöjda golv som slår av strömmen automatiskt." },
      { text: "Dust in the computer room: a generator for backup power", explain: "En generator skyddar mot längre strömavbrott. Mot damm hjälper filterunderhåll och regelbunden städning av datorrummet." },
    ],
    correct: 1, reviewed: false },

  // ── Provtenta 2 ──────────────────────────────────────────────────────────
  { id: "sak-pt2-12", exam: 2, part: "bok", chapter: "bok3",
    anchor: "bok3#hashade-lösenord-och-salt",
    why: "Bokfrågan ur ett övrigt kapitel. Förra årets tentor tog multifactor authentication ur samma kapitel; salt är kapitlets kärnbegrepp för lagrade lösenord.",
    question: "Two users happen to choose the same password on a system that stores salted password hashes. What does an attacker who copies the password file see?",
    options: [
      { text: "Two identical hash values, since the passwords are the same", explain: "Så blir det utan salt. Med salt får de två lösenorden nästan säkert olika saltvärden, och då blir hashvärdena olika." },
      { text: "Both passwords in plaintext, since the salt is stored in plaintext", explain: "Saltet ligger i klartext i filen, men lösenorden gör det inte. Där finns bara hashvärdet av lösenordet och saltet tillsammans." },
      { text: "No hash values at all, since the salt encrypts the whole file", explain: "Saltet krypterar inte filen. Det blandas med varje lösenord innan hashningen, och hashvärdet och saltet sparas sedan i filen." },
      { text: "Two different hash values, so the shared password does not show", explain: "Det är saltets första syfte enligt boken: dubbletter syns inte i filen. Saltet gör också offline dictionary attacks mycket svårare." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt2-17", exam: 2, part: "bok", chapter: "bok14", focus: "IT Security Management and Risk Assessment",
    anchor: "bok14#bedöma-och-behandla-riskerna",
    why: "Lärarens fokus: IT Security Management and Risk Assessment. Riskbehandlingens fem alternativ är lätta att pröva med ett exempel.",
    question: "A risk assessment shows that letting customers pay by phone creates a high risk of card fraud. The company decides to stop offering phone payments, even though some customers will be lost. Which risk treatment alternative is this?",
    options: [
      { text: "Risk avoidance", explain: "Risk avoidance är att inte fortsätta med verksamheten eller systemet som skapar risken. Förlusten av en användbar funktion, här kunderna som försvinner, vägs mot den lägre risken." },
      { text: "Risk acceptance", explain: "Risk acceptance är att ledningen godtar en högre risk än vanligt, oftast för att åtgärden kostar för mycket, och tar ansvaret om den inträffar. Här tas verksamheten i stället bort." },
      { text: "Risk transfer", explain: "Risk transfer är att dela ansvaret med en tredje part, till exempel genom försäkring eller avtal. Här finns ingen tredje part." },
      { text: "Reduce likelihood", explain: "Reduce likelihood är att införa kontroller som gör sårbarheten svårare att utnyttja, som brandväggar och lösenordsregler. Här införs ingen kontroll; verksamheten läggs ner." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt2-18", exam: 2, part: "bok", chapter: "bok17", focus: "Security policy in an organisation",
    anchor: "bok17#acceptable-use-policy",
    why: "Lärarens fokus: Security policy in an organisation. Acceptable use policy är den del av policyn som varje anställd skriver under.",
    question: "As a condition of employment, every employee signs a document that says how they may use the organization's systems, e-mail and social media, what is not allowed, and what happens if the rules are broken. What is it?",
    options: [
      { text: "A nondisclosure agreement, which keeps company information secret", explain: "Sekretessavtalet ingår i anställningsavtalet och gäller att inte lämna ut konfidentiell information. Det reglerar inte hur systemen, e-posten och sociala medier får användas." },
      { text: "An IT security plan, which assigns controls and resources", explain: "En IT security plan anger vilka kontroller som ska införas, med vilka resurser och av vem. Den skrivs inte under av varje anställd." },
      { text: "An acceptable use policy, which defines acceptable behavior", explain: "En AUP beskriver hur användarna får använda organisationens tillgångar, vad som är tillåtet och inte och vad det får för följder att bryta mot den. Att skriva under den bör vara ett villkor för anställningen." },
      { text: "A security awareness program, which keeps staff informed", explain: "Awareness-programmet riktar uppmärksamheten mot säkerhetsfrågor och pågår hela tiden. Det är inget dokument med regler och påföljder som var och en skriver under." },
    ],
    correct: 2, reviewed: false },

  // ── Provtenta 3 ──────────────────────────────────────────────────────────
  { id: "sak-pt3-12", exam: 3, part: "bok", chapter: "bok5",
    anchor: "bok5#inference-definition",
    why: "Bokfrågan ur ett övrigt kapitel. Förra årets tentor tog SQL injection ur samma kapitel; inference är kapitlets andra stora hot mot databaser.",
    question: "In the book's example, a clerk may read employee names and, separately, salaries, but only an administrator may see who earns what. A start-date column is added to the salary table. Since start dates are easy to find out, the clerk can now link salaries to names. How does the book remove this inference channel?",
    options: [
      { text: "Move the start date to the table with names and addresses", explain: "Anställningsdatumet är inte känsligt i sig, men i lönetabellen blir det en väg till vems lönen är. Bredvid namnen avslöjar det ingenting om lönen." },
      { text: "Use prepared statements for every query the clerk sends", explain: "Prepared statements skyddar mot SQL injection. Här ställer Clerk bara frågor hen har rätt att ställa, så det finns inget att injicera." },
      { text: "Encrypt the link table that only the administrator may read", explain: "Kopplingstabellen mellan anställd och lön är redan skyddad, och läckan går inte genom den utan genom anställningsdatumet i lönetabellen." },
      { text: "Turn off detailed error messages in the database", explain: "Felmeddelanden hör till SQL injection-attacker. Inference bygger på svaren på frågor man har rätt att ställa, inte på fel." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt3-16", exam: 3, part: "bok", chapter: "bok10", focus: "Introduction to Buffer Overflow",
    anchor: "bok10#varför-den-uppstår",
    why: "Lärarens fokus: Introduction to Buffer Overflow. Varför felet finns i C men inte i Java och Python hör till avsnittets början.",
    question: "According to the book, why are programs written in strongly typed languages such as Java or Python not exposed to buffer overflows, and what does this cost?",
    options: [
      { text: "The OS makes their stack nonexecutable, which slows every call", explain: "En nonexecutable stack är ett run-time-försvar i operativsystemet, inte en egenskap hos språket. Skyddet i Java och Python ligger i språket självt." },
      { text: "Their compilers insert canaries, which breaks most debuggers", explain: "Canaries är stack protection för C-program, till exempel Stackguard, och kan ge problem med debuggers. Java och Python behöver dem inte." },
      { text: "The language checks buffer limits, at a cost in run-time resources", explain: "Språket släpper inte in mer data i en buffer än det finns plats för. Kontrollerna kostar resurser vid kompilering och körning, och åtkomsten till hårdvaran blir sämre, så till exempel drivrutiner skrivs ofta i C." },
      { text: "They keep all data on the heap, where no overflow can happen", explain: "Buffer overflow kan ske också på heapen (heap overflow). Skyddet i Java och Python är gränskontrollen, inte var data ligger." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt3-17", exam: 3, part: "bok", chapter: "bok15", focus: "Security policy in an organisation",
    anchor: "bok15#tre-klasser",
    why: "Lärarens fokus: Security policy in an organisation. Policyn är en management control, och de tre klasserna är lätta att blanda ihop.",
    question: "A company does three things: (1) management approves its security policy, (2) all staff attend security awareness training, and (3) its servers record every login in an audit log. Which classes of control are these, in order?",
    options: [
      { text: "Operational, management, technical", explain: "Policyn är en management control, och utbildningen är operational eftersom den utförs av människor. Loggningen är rätt placerad som technical." },
      { text: "Management, operational, technical", explain: "Enligt bokens definition hör säkerhetspolicyer till management controls. I bokens tabell över NIST SP 800-53 hör awareness and training till operational och audit and accountability till technical." },
      { text: "Management, technical, operational", explain: "Utbildning är en operational control, en rutin som utförs av människor. Loggning bygger på säkerhetsfunktioner i hårdvara och mjukvara och är technical." },
      { text: "Technical, operational, management", explain: "En policy är ingen teknisk funktion utan en management control, och loggningen är technical, inte management." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt3-18", exam: 3, part: "bok", chapter: "bok16", focus: "Physical security control types",
    anchor: "bok16#fastbultning",
    why: "Lärarens fokus: Physical security control types. Physical access control är bokens svar på hoten från människor, med steg som ska kombineras.",
    question: "The book lists ways to restrict physical access to equipment, which can be combined. What is the weakness of only restricting access to the building where the equipment is housed?",
    options: [
      { text: "It deters theft, but not vandalism or misuse of the equipment", explain: "Det är bokens förbehåll för ett annat steg i listan: att bulta fast utrustningen i något som är svårt att flytta." },
      { text: "It works only if each machine is also bolted down", explain: "Stegen kan kombineras, men inget av dem kräver ett annat. Fastbultning är inget villkor för att begränsa tillträdet till byggnaden." },
      { text: "It only protects against environmental threats", explain: "Physical access control är bokens svar på hoten från människor, inte på environmental threats som brand och vatten." },
      { text: "It keeps outsiders out, but not unauthorized insiders", explain: "Ett begränsat tillträde till byggnaden stoppar utomstående, men inte anställda som saknar behörighet till just den resursen. Därför kombineras det med till exempel låsta rum och skåp." },
    ],
    correct: 3, reviewed: false },

  // ── Provtenta 4 ──────────────────────────────────────────────────────────
  { id: "sak-pt4-15", exam: 4, part: "bok", chapter: "bok10", focus: "Introduction to Buffer Overflow",
    anchor: "bok10#försvaren",
    why: "Lärarens fokus: Introduction to Buffer Overflow. Försvaren hör till samma kapitel, och skillnaden mellan compile-time och run-time går att pröva med ett exempel.",
    question: "A company must keep running old C programs that it cannot change or recompile. Which buffer overflow defense can still protect them?",
    options: [
      { text: "Adding canary checks to each function with Stackguard", explain: "Stackguard är ett compile-time-försvar: alla program som ska skyddas måste kompileras om." },
      { text: "Rewriting the programs in a strongly typed language", explain: "Ett säkert språk är ett compile-time-försvar och kräver att programmen skrivs om, vilket inte går här." },
      { text: "Making the stack nonexecutable through an OS update", explain: "Run-time-försvar ändrar processens minneshantering och kan levereras som uppdateringar av operativsystemet. Boken räknar nonexecutable stack och heap till de bästa sätten att skydda befintliga program." },
      { text: "Having the compiler insert bounds checks for arrays", explain: "Gränskontroller som kompilatorn lägger in är ett compile-time-försvar och kräver att programmen kompileras om med den nya kompilatorn." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt4-16", exam: 4, part: "bok", chapter: "bok13",
    anchor: "bok13#tjänstemodellerna-saas-paas-och-iaas",
    why: "Bokfrågan ur ett övrigt kapitel. Förra årets tentor tog molnhoten ur samma kapitel; tjänstemodellerna är kapitlets grund.",
    question: "A company's developers build their own web application and deploy it on a provider's cloud, which supplies the programming tools and run-time environment. The company does not manage the operating systems or servers. Which cloud service model is this?",
    options: [
      { text: "Platform as a service (PaaS)", explain: "PaaS ger en plattform där kunden kör egna applikationer, med utvecklingsverktyg och körmiljöer; i praktiken ett operativsystem i molnet. Kunden sköter applikationerna, leverantören resten." },
      { text: "Software as a service (SaaS)", explain: "I SaaS använder kunden leverantörens färdiga applikationer, till exempel e-post i webbläsaren. Här är applikationen företagets egen." },
      { text: "Infrastructure as a service (IaaS)", explain: "I IaaS hyr kunden virtuella maskiner, lagring och nät och sköter själv operativsystem och applikationer. Här sköter leverantören operativsystemen." },
      { text: "Community cloud deployment model", explain: "Community cloud är en driftsmodell, där flera organisationer med liknande behov delar ett moln, inte en tjänstemodell." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt4-17", exam: 4, part: "bok", chapter: "bok14", focus: "IT Security Management and Risk Assessment",
    anchor: "bok14#likelihood-consequence-och-risknivå",
    why: "Lärarens fokus: IT Security Management and Risk Assessment. Att följden bedöms oberoende av sannolikheten är en poäng boken själv betonar.",
    question: "In a detailed risk analysis, a threat is rated Rare, but if it happened the whole organization could be ruined. How should the analysis treat it, according to the book?",
    options: [
      { text: "Drop it, since only threats rated Likely or higher are analyzed", explain: "Boken säger tvärtom att hot som bedöms som Rare eller Unlikely ska tas med just när följderna är så allvarliga att de inte går att bortse från." },
      { text: "Lower its consequence rating to match its low likelihood", explain: "Consequence bedöms skilt från och oberoende av likelihood. Följden ska spegla vad som händer med organisationen om hotet inträffar." },
      { text: "Rate it Low, since a rare threat always gives a low risk level", explain: "I bokens tabell ger Rare med följden Doomsday risknivån Extreme. Ett sällsynt hot kan alltså ge den högsta risknivån." },
      { text: "Keep it, since consequence is judged apart from likelihood", explain: "Även ett sällsynt hot är en risk om följden blir svår, och då måste åtgärder övervägas. I bokens tabell ger Rare med följden Doomsday risknivån Extreme." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt4-18", exam: 4, part: "bok", chapter: "bok16", focus: "Physical security control types",
    anchor: "bok16#redundans",
    why: "Lärarens fokus: Physical security control types. Redundans är det viktigaste vid återställning, och bokens förbehåll om confidentiality går att pröva med ett exempel.",
    question: "Thieves steal a server holding customer records. The company has an up-to-date encrypted backup off site. According to the book, what does this redundancy achieve?",
    options: [
      { text: "The breach is undone, since the company still has all the data", explain: "Redundans ångrar inte ett brott mot confidentiality. Tjuvarna har fortfarande kunduppgifterna." },
      { text: "Lost data can be restored, but the confidentiality breach stays", explain: "Boken kallar redundans det viktigaste vid återställning: förlorade data kan återställas, men en stöld av data eller dokument går inte att ångra." },
      { text: "The thieves cannot read the stolen data, since the backup is encrypted", explain: "Krypteringen skyddar kopian i backupen, inte uppgifterna på den stulna servern." },
      { text: "Nothing, since redundancy only helps against fire and water damage", explain: "Redundans gör att förlorade data kan återställas oavsett orsak, också vid stöld." },
    ],
    correct: 1, reviewed: false },

  // ── Provtenta 5 ──────────────────────────────────────────────────────────
  { id: "sak-pt5-14", exam: 5, part: "bok", chapter: "bok10", focus: "Introduction to Buffer Overflow",
    anchor: "bok10#stack-smashing",
    why: "Lärarens fokus: Introduction to Buffer Overflow. Stack overflow med shellcode är avsnittets huvudexempel.",
    question: "In a stack buffer overflow attack that makes the program run the attacker's own code, what does the overlong input usually contain?",
    options: [
      { text: "Shellcode, plus a return address that points into the buffer", explain: "Angriparens maskinkod, shellcode, ligger ofta i själva bufferten, och den överskrivna returadressen pekar dit. När funktionen återvänder körs koden med programmets behörigheter." },
      { text: "Only shellcode, which runs as soon as the buffer overflows", explain: "Koden körs inte bara för att den hamnat i minnet. Programmet måste ledas dit, och det gör den överskrivna returadressen när funktionen återvänder." },
      { text: "Only random bytes, so that the program crashes at once", explain: "Slumpmässig indata som kraschar programmet kallar boken den grundläggande stack overflow-attacken, en form av denial of service. Men då körs ingen kod; för det måste returadressen peka på angriparens kod." },
      { text: "SQL code, which the program then forwards to its database", explain: "Det är SQL injection, ett fel i hur indata tolkas. En buffer overflow beror på att indata är större än bufferten." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt5-15", exam: 5, part: "bok", chapter: "bok14", focus: "IT Security Management and Risk Assessment",
    anchor: "bok14#likelihood-consequence-och-risknivå",
    why: "Lärarens fokus: IT Security Management and Risk Assessment. Risk register är en av kapitlets nyckeltermer och slutar riskanalysen.",
    question: "After its risk analysis, an organization lists each asset with its threat and vulnerability, existing controls, likelihood, consequence and level of risk, sorted with the highest level first. What is this, and what is it for?",
    options: [
      { text: "An IT security plan, saying who implements which controls", explain: "Säkerhetsplanen kommer efter att kontrollerna valts och anger resurser, ansvariga och datum. Tabellen här beskriver riskerna, inte åtgärderna." },
      { text: "A baseline, listing the standard controls for all systems", explain: "Baseline är en grundnivå av kontroller ur standarder och bästa praxis. Den bygger inte på en analys av organisationens egna risker." },
      { text: "A risk register, giving management a basis for decisions", explain: "Resultatet av riskanalysen dokumenteras i ett risk register, oftast med den högsta risknivån först. Det ger ledningen underlag för att besluta hur riskerna ska hanteras." },
      { text: "A compliance audit, checking that the security plan is followed", explain: "Security compliance är en granskning i efterhand av att säkerhetsplanen följs. Den listar inte riskerna med sannolikhet och följd." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt5-16", exam: 5, part: "bok", chapter: "bok17", focus: "Security policy in an organisation",
    anchor: "bok17#separation-of-duties",
    why: "Lärarens fokus: Security policy in an organisation. Personalprinciperna under anställningen hör till policyn och prövas här med obligatorisk semester.",
    question: "A bank requires staff in positions of financial trust to take a vacation of at least five consecutive workdays every year. What is the security purpose, according to the book?",
    options: [
      { text: "To give each employee only the access their job requires", explain: "Det är least privilege, som begränsar hur mycket åtkomst var och en får." },
      { text: "So that two employees must approve each other's work", explain: "Det är two-person control, en variant av dual operator policy." },
      { text: "To keep one person from both using and auditing access", explain: "Det är separation of duties: den som granskar missbruk ska inte själv kunna missbruka och sopa igen spåren." },
      { text: "To help expose staff involved in fraud or embezzlement", explain: "Det är mandatory vacations. När den anställda är borta minst fem arbetsdagar i följd kan bedrägeri eller förskingring komma fram." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt5-17", exam: 5, part: "bok", chapter: "bok16", focus: "Physical security control types",
    anchor: "bok16#fysisk-och-logisk-säkerhet-tillsammans",
    why: "Lärarens fokus: Physical security control types. Integrationen av fysisk och logisk access control är kapitlets sista del.",
    question: "An organization integrates physical and logical access control, with one ID card and a central ID-management system. An employee is dismissed. What does the integration make possible, according to the book?",
    options: [
      { text: "Door access ends at once, but system accounts must be closed one by one", explain: "Med en central plats för ID-hanteringen behöver kontona inte stängas ett i taget; all åtkomst kan dras in på en gång." },
      { text: "All the person's access, to doors and systems, can be revoked at once", explain: "En central ID-hantering gör att behörigheten till alla resurser kan dras in direkt och i realtid, och registrering och avslut sker i ett steg i alla register." },
      { text: "System accounts close at once, but the card opens doors until it expires", explain: "Samma kort och samma register styr både dörrar och system, så kortets dörrbehörighet dras in samtidigt." },
      { text: "Nothing changes, since physical and logical access stay separate", explain: "Poängen med integrationen är just att fysisk och logisk access control styrs gemensamt, från samma ID-hantering." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt5-18", exam: 5, part: "bok", chapter: "bok19",
    anchor: "bok19#ger-rätt",
    why: "Bokfrågan ur ett övrigt kapitel. De tre typerna av immateriella rättigheter är ett av kapitlets kärnbegrepp.",
    question: "From 1983 to 2000, RSA Security was entitled to a fee for every implementation of the RSA public-key algorithm, even when others wrote their own code. Which form of intellectual property made this possible?",
    options: [
      { text: "A copyright, which covers every program using the algorithm", explain: "Copyright skyddar det fasta uttrycket, till exempel en viss programkod, inte idén. Den som skriver egen kod gör inte intrång i någon annans copyright." },
      { text: "A trademark, which protects the RSA name used in trade", explain: "Ett varumärke skyddar namnet eller symbolen som visar var en vara kommer ifrån, inte själva algoritmen." },
      { text: "A patent, which lets the holder exclude others from using it", explain: "Ett patent ger rätt att hindra andra från att tillverka, använda eller sälja uppfinningen. RSA är bokens exempel: patentet gällde 1983–2000 och gav en avgift per implementation." },
      { text: "A DRM license, which controls how buyers may use the content", explain: "DRM styr hur köpare får använda digitalt innehåll som musik och film. Det är teknik och licenser, inte en av de tre typerna av immateriella rättigheter." },
    ],
    correct: 2, reviewed: false },
];

// Källkontroll per fråga (visas inte): fil, sida/rad, vad som står.
// Sidor är PDF-markeringarna "Page N of 1641"; rader gäller textfilerna i
// kursmaterial-sakerhet/bok (del1 = s1-500, del2 = s500-1000, del3 = s1000-1641).
export const NOTES = `
PLAN (delbegrepp per plats; det mest centrala i den lägsta tentan)
F Introduction to Buffer Overflow (10.1 med försvaren i 10.2): grunderna (vad som skrivs över), orsaken (C mot starkt typade språk), försvaren (compile-time/run-time), stack overflow med shellcode. Webb eller inte är förra årets fråga och prövas inte (tenta 4 har den som variant).
G IT Security Management and Risk Assessment: de fyra angreppssätten, riskbehandlingens fem alternativ, likelihood och consequence, risk register. Definitionen av IT security management (tenta 5:s variant) och Plan-Do-Check-Act (stegen saknas i textfilen) är inte med; riskbedömningens steg undveks eftersom föreläsning 2 har sina egna steg (sak-pt1-08).
H Security policy in an organisation: vem som bär ansvaret (14.2), acceptable use policy (17.3), policyn bland kontrollklasserna (15.2), personalprinciperna (17.2). Policyns syfte (tenta 1:s variant) och incidenthantering (tenta 3:s variant) är inte med.
I Physical security control types: åtgärd mot rätt hot (16.3), physical access control (16.3), redundans vid återställning (16.4), integration av fysisk och logisk access control (16.6). "Vilken är inte fysisk" (tenta 5:s variant) och mantrap (bok och bilder säger olika) är inte med.
sak-pt1-11: bok1, passiva och aktiva attacker: replay är aktiv, och aktiva attacker upptäcks och åtgärdas
sak-pt1-15: F, grunderna: överskriven grannvariabel (bokens första exempel), gets() utan gränskontroll
sak-pt1-16: G, de fyra angreppssätten: combined approach och varför ISO 13335 rekommenderar det
sak-pt1-17: H, ansvaret: en organizational IT security officer (inte policyns syfte)
sak-pt1-18: I, åtgärd per hot: EMI mot filter och skärmning (UPS, generator, vattensensorer som fel par)
sak-pt2-12: bok3, salt: två lika lösenord ger olika hashvärden (MFA prövas i tenta 4:s variant)
sak-pt2-17: G, riskbehandling: risk avoidance
sak-pt2-18: H, acceptable use policy: vad dokumentet är
sak-pt3-12: bok5, inference: bokens Clerk-exempel och hur inference channel tas bort (inte SQLi, som tenta 4 och 5 har som varianter)
sak-pt3-16: F, orsaken: starkt typade språk kontrollerar gränserna, till en kostnad
sak-pt3-17: H, kontrollklasserna: policy = management, utbildning = operational, loggning = technical (inte incidenthantering)
sak-pt3-18: I, physical access control: tillträde till byggnaden stoppar utomstående men inte obehöriga insiders
sak-pt4-15: F, försvaren: run-time-försvar skyddar befintliga program som inte kan kompileras om (inte "webb eller inte")
sak-pt4-16: bok13, tjänstemodellerna: PaaS (inte webb-API)
sak-pt4-17: G, likelihood och consequence: ett sällsynt hot med svår följd är ändå en risk
sak-pt4-18: I, återställning: redundans återställer data men ångrar inte ett brott mot confidentiality
sak-pt5-14: F, stack overflow: shellcode i bufferten och returadressen som pekar dit
sak-pt5-15: G, risk register (inte definitionen av IT security management)
sak-pt5-16: H, personalprinciper: mandatory vacations
sak-pt5-17: I, integration av fysisk och logisk access control: all åtkomst dras in på en gång (inte "vilken är inte fysisk")
sak-pt5-18: bok19, immateriella rättigheter: patent (RSA-exemplet); etik och privacy undveks eftersom tentan har föreläsning 4 och en privacy-fråga ur föreläsning 2

KÄLLKONTROLL
sak-pt1-11: del1 s. 58, rad 1917–1947: passiva attacker är svåra att upptäcka men går att förebygga, oftast med kryptering; aktiva attacker är replay, masquerade, modification of messages och DoS; "Replay involves the passive capture of …" (rad 1926); aktiva attacker är svåra att förhindra helt, så målet är att upptäcka dem och återhämta sig. Masquerade och modification of messages är medvetet inte distraktorer: boken säger att masquerade ofta bygger på replay, och modification omfattar fördröjda meddelanden, så båda kunde ses som också sanna.
sak-pt1-15: del2 s. 545–548, rad 1066–1170: definitionen (data skrivs utanför bufferten och skriver över intilliggande minne, andra variabler eller styrdata); exemplet med str1/str2 på 8 byte och gets(), som "does not include any checking on …" (rad 1140); med indata som BADINPUTBADINPUT blir värdena lika och jämförelsen lyckas (rad 1163), programmet fortsätter som om rätt värde lästs, och om värdet vore ett lösenord kommer angriparen in utan att kunna det. Programkoden skrivs inte över (den ligger i ett eget område av processens adressrum, s. 553–554 och Figure 10.4).
sak-pt1-16: del2 s. 802, rad 8150–8183: combined approach börjar med baseline på alla system, pekar ut kritiska system i en översiktlig analys, kanske en informell analys och sedan detaljerade analyser av dem; "ISO 13335 considers that for most …" (rad 8180). Baseline (s. 799), informal (s. 800) och detailed (s. 801) kontrollerade för distraktorernas förklaringar. Granskning: rätt alternativ var det enda utan "since" ("most cost-effective for most organizations") och stack ut bland de tre andra; skrivet om till samma form, "mixes elements of the other three" (s. 802, rad 8152: "combines elements of the baseline, informal, …"). ISO 13335 står kvar i förklaringen.
sak-pt1-17: del2 s. 795–796, rad 7972–8019: delat ansvar ger "a risk of inconsistent implementation of …" (rad 7999); standarderna rekommenderar att det övergripande ansvaret läggs på en person, the organizational IT security officer, med uppgifterna tillsyn, kontakt med högsta ledningen, policyer, incidentsamordning och utbildning; större organisationer har dessutom IT project security officers för stora projekt och system. Revisorn är inte nämnd i 14.2; förklaringen säger bara att boken lägger ansvaret inom organisationen. Granskning: revisorsalternativet sa förut "reviews the security policy" och är omskrivet till "checks its IT security", så att samma tentas fråga om policyns syfte (sak-pt1-02, ett dokument om mål och vem som ansvarar) inte får ordet "security policy" här.
sak-pt1-18: del2 s. 884–885, rad 10488–10534: rökdetektorer i datorrum, under upphöjda golv och ovanför undertak (rad 10490); vattensensorer på golvet och under upphöjda golv som slår av strömmen (rad 10505); damm: filterunderhåll och städning (rad 10514); UPS för korta avbrott, i minuter; "For longer blackouts or brownouts ... …" (rad 10526); "To deal with electromagnetic interference, a …" (rad 10531). Låg fukt användes inte som distraktor, eftersom boken säger att elförsörjningen är huvudkravet också för temperatur och fukt (s. 883).
sak-pt2-12: del1 s. 142, rad 4002–4011: saltets tre syften; det första: "It prevents duplicate passwords from being …" (rad 4003). Saltet sparas i klartext tillsammans med hashvärdet (s. 141, rad 3991).
sak-pt2-17: del2 s. 818, rad 8661–8665: "Risk avoidance: Not proceeding with the …"; acceptance, transfer (försäkring, avtal, partnerskap) och reduce likelihood (kontroller som brandväggar, access tokens, lösenordsregler) på s. 818–819.
sak-pt2-18: del2 s. 923–924, rad 11410–11483: en AUP beskriver hur användarna får använda organisationens tillgångar, vad som är tillåtet och inte; den gäller alla anställda med åtkomst till tillgångar, och att skriva under den bör vara "a condition of employment"(rad 11416); policyn har syfte och …"consequences for non-compliance"; e-post, bloggar och sociala medier ingår i SANS-mallen. Sekretessavtalet hör till anställningsavtalet (s. 919, rad 11321), IT security plan till kap. 15 (s. 847–850), awareness till 17.1.
sak-pt3-12: del1 s. 271–273, rad 7515–7590: inference är att ställa tillåtna frågor och dra slutsatser om skyddade data; exemplet med Employees, Salaries och Emp-Salary där Clerk ser namn och löner men bara Administrator kopplingen; start-date i Salaries ger en inference channel, och "A straightforward way to remove the …" (rad 7584). Frågan förutsätter bokens tre tabeller; "link table" i distraktorn är Emp-Salary.
sak-pt3-16: del2 s. 549, rad 1210–1225: Java, ADA, Python "do not suffer from buffer overflows …" (rad 1213); "this flexibility and safety comes at …" (rad 1218), och åtkomsten till hårdvaran går förlorad (drivrutiner). Canaries och debuggers: s. 579; nonexecutable stack: s. 580 (där Javas just-in-time-kompilator tvärtom behöver körbar kod på stacken); heap overflow: 10.3.
sak-pt3-17: del2 s. 833, rad 9137–9155: management controls "Focus on security policies, planning, guidelines, and standards"; operational controls utförs främst av människor; technical controls är säkerhetsfunktioner i hårdvara och mjukvara. Table 15.1 (s. 836): Operational Awareness and Training (rad 9201), Technical Audit and Accountability (rad 9211), Management Planning/Program Management. Att nyare NIST SP 800-53 inte längre märker familjerna med klass spelar ingen roll: boken är källan. Granskning: tabellen har ingen familj som heter security policy (Management-raderna är bl.a. Planning, Program Management, Risk Assessment), så rätt alternativs förklaring säger nu att policyn är management enligt bokens definition (rad 9137) och att de två andra står i tabellen.
sak-pt3-18: del2 s. 886, rad 10535–10560: "Physical contact with a resource is …" (rad 10541–10543); fastbultning "will deter theft but not vandalism, …" (rad 10548); "These methods can be used in combination"; physical access control är "the general approach to human-caused physical threats".
sak-pt4-15: del2 s. 574, rad 1985–1990: compile-time defenses härdar nya program, run-time defenses skyddar befintliga och kan levereras som uppdateringar av operativsystemet; s. 578–579: språkutvidgningar och Stackguard kräver att programmen kompileras om; s. 580, rad 2217: nonexecutable stack och heap är "one of the best methods for …". Safe libraries (Libsafe skyddar befintliga program utan omkompilering trots att boken räknar dem som compile-time) och address space randomization (också run-time, alltså också rätt) är medvetet inte alternativ.
sak-pt4-16: del2 s. 729–730, rad 6385–6402: PaaS låter kunden driftsätta egna eller köpta applikationer med utvecklingsverktyg och körmiljöer, "In effect, PaaS is an operating …" (rad 6391); i IaaS har kunden "control over operating systems, deployed applications" (rad 6401–6402); SaaS är leverantörens applikationer via till exempel webbläsaren. Community cloud är en driftsmodell (s. 733, rad 6477).
sak-pt4-17: del2 s. 812, rad 8480–8497: consequence "is distinct from and not related …" (rad 8490); "Even if a threat is regarded …"; Rare och Unlikely tas med när följderna är så allvarliga att de måste beaktas (rad 8486); Table 14.4 (s. 815): Rare + Doomsday = E. Konsekvensskalans namn (föreläsning 2) prövas inte; stammen säger "ruined" i stället för Doomsday, så att frågan inte blir en fråga om skalan.
sak-pt4-18: del2 s. 888, rad 10581–10590: "The most essential element of recovery …"; krypterade backuper off site nämns i samma stycke.
sak-pt5-14: del2 s. 564, rad 1613–1620: shellcode är kod som angriparen för in, "often saved in the buffer being overflowed"; s. 558: returadressen skrivs över så att programmet hoppar dit angriparen vill; s. 581, rad 2224: i "the classic stack overflow attack" används den förutsagda adressen som returadress för att föra kontrollen till shellcoden. Skräp i returadressen kraschar programmet (s. 556). Granskning: distraktorn "function pointer next to a heap buffer" var samma som en distraktor i Övas fråga om vad som skrivs över i en klassisk stack overflow (sak-bok10-04), och förklaringen sa felaktigt att varje överskriven funktionspekare är en heap overflow (boken visar samma sak i global data, s. 591). Ersatt med "Only shellcode, which runs as soon …": koden körs först när returadressen leder dit, "when the attacked function returns" (s. 559–560, rad 1484–1490). Boken kallar på s. 556 just slumpmässig indata som kraschar programmet "the basic stack overflow attack"; därför säger stammen "that makes the program run the …" i stället för "classic", så att distraktorn om slumpbyte inte blir också sann.
sak-pt5-15: del2 s. 815–816, rad 8589–8600: "The results of the risk analysis …" med Table 14.5 (Asset, Threat/Vulnerability, Existing Controls, Likelihood, Consequence, Level of Risk, Risk Priority); riskerna sorteras "in decreasing order of level"; syftet är att ge högsta ledningen underlag för beslut. IT security plan och implementation plan (kap. 15, s. 847–850) har valda kontroller, resurser, ansvariga och datum, vilket stammen saknar.
sak-pt5-16: del2 s. 921, rad 11382–11386: "Mandatory vacation policies help expose employees …"; anställda i förtroendeställning, som aktiehandlare och bankanställda, ska ta minst fem arbetsdagar i följd. Least privilege, separation of duties och dual operator/two-person control på samma sida. Limited reliance on key employees är medvetet inte distraktor, eftersom en obligatorisk semester också kunde sägas pröva att verksamheten klarar sig utan personen.
sak-pt5-17: del2 s. 890, rad 10630: "Single-step user/card enrollment and termination across …"; s. 894, rad 10710–10713: en central plats för ID-hanteringen "allows for immediate and real-time authorization …". Bob-exemplet (rad 10639) användes inte, eftersom andra förklaringar (fel i passersystemet, någon som smiter in bakom en kollega) kunde verka lika rimliga.
sak-pt5-18: del3 s. 1005–1006, rad 98–165: copyright skyddar "the tangible or fixed expression of …" (rad 98); ett patent ger "the right to exclude others from …" uppfinningen (rad 138); RSA-patentet gällde 1983–2000, och RSA Security "was entitled to receive a fee …" (rad 153); trademark hindrar förväxlingsbara märken men inte att andra gör samma vara (rad 162). "Even when others wrote their own code" är min förtydligande slutsats ur "each implementation". DRM (s. 1010) är inte en av bokens tre typer.

OSÄKERT
- F: läraren skrev "10.1 Introduction to Buffer Overflow"; i 5:e upplagan heter 10.1 "Stack Overflows". Frågorna följer sajtens tolkning (10.1 med försvaren i 10.2). sak-pt4-15 bygger på 10.2.
- sak-pt1-17: bilderna i föreläsning 2 säger att policyn anger mål och ansvar men nämner ingen IT security officer; ingen motsägelse, men svaret står bara i boken.
- sak-pt3-17: frågan förutsätter bokens tabell över NIST SP 800-53:s klasser. Den som tänker "säkerhetspolicy = dokument, alltså inte en kontroll" kan tveka, men boken räknar policyer till management controls.
- sak-pt2-18: AUP och sekretessavtal skrivs båda under vid anställningen; stammen säger e-post, sociala medier och påföljder för att skilja dem åt.
`;
