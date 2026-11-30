// Provtentornas del 1 (varianter av förra årets frågor, 3 p per fråga): fem
// per tenta enligt platstabellen, en per grundfråga i examBank.js
// (`variantOf`). Varje variant prövar samma begrepp som grundfrågan men med
// ny vinkel, ny formulering och nya distraktorer, och skiljer sig från Övas
// variant av samma fråga. Skrivna 30 nov 2026 mot boken och bilderna,
// ogranskade av Kasper.
export const QUESTIONS = [
  // ── Provtenta 1 ──────────────────────────────────────────────────────────
  { id: "sak-pt1-01", exam: 1, part: "variant", variantOf: "sak-04", chapter: "fo2",
    anchor: "fo2#rto",
    why: "Variant av förra årets fråga om RTO, som fanns på alla tre tentorna. Begreppet står på en bild i föreläsning 2.",
    question: "A company decides that its payment service must be running again at most four hours after any outage. What is this four-hour limit called?",
    options: [
      { text: "Recovery Point Objective (RPO)", explain: "RPO anger hur mycket data man högst får förlora, räknat bakåt i tid från avbrottet, och styr hur ofta man tar backup. Hur snabbt tjänsten ska vara igång igen är RTO." },
      { text: "Mean Time To Repair (MTTR)", explain: "MTTR är ett genomsnitt av hur lång tid reparationerna tar, räknat över många fel. Fyratimmarsgränsen är ett mål som gäller varje avbrott, inte ett snitt." },
      { text: "Recovery Time Objective (RTO)", explain: "RTO är den längsta tid en tjänst får vara nere efter ett avbrott innan den måste vara återställd, här fyra timmar. Begreppet hör till kontinuitetsplaneringen." },
      { text: "Mean Time Between Failures (MTBF)", explain: "MTBF är den genomsnittliga tiden mellan två fel, ett mått på hur pålitligt systemet är, inte på hur snabbt det ska återställas." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt1-02", exam: 1, part: "variant", variantOf: "sak-07", chapter: "fo2",
    anchor: "fo2#policyns-syfte",
    why: "Variant av förra årets fråga om säkerhetspolicyns syfte, som fanns på alla tre tentorna. Föreläsning 2 har en bild om organisationens säkerhetspolicy.",
    question: "A new security manager writes a document for the whole organization that states which information assets must be protected, what the security goals are and who is responsible for what. What has she written?",
    options: [
      { text: "The security policy", explain: "Säkerhetspolicyn anger vad som ska skyddas, vilka målen är och vem som ansvarar. Åtgärder som utbildning och tekniska skydd följer sedan av den." },
      { text: "The incident response plan", explain: "Incidentresponsplanen beskriver hur man upptäcker, begränsar och återställer efter en incident. Policyn tar upp incidenthantering som ett av sina ämnen, men planen anger inte målen och ansvaret för all säkerhet." },
      { text: "The business continuity plan", explain: "Kontinuitetsplanen ska hålla verksamheten igång under och efter en katastrof. Policyn nämner kontinuitetsplanering som ett ämne, men planen anger inte säkerhetsmålen och ansvaret för hela organisationen." },
      { text: "The penetration test report", explain: "En pentestrapport beskriver de sårbarheter testarna kunde utnyttja. Den anger varken mål eller vem som ansvarar." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt1-03", exam: 1, part: "variant", variantOf: "sak-13", chapter: "bok4",
    anchor: "bok4#roll-arbetsuppgift",
    why: "Variant av förra årets fråga om rollbaserad åtkomst (RBAC), som fanns på alla tre tentorna. Grundfrågans svar, roller som användarna har i organisationen, står nästan ordagrant på en bild i föreläsning 2.",
    question: "A company that uses role-based access control (RBAC) hires one more accountant for its accounting team. How should she get the access the job requires?",
    options: [
      { text: "The owner of each file grants her access as they choose", explain: "Så fungerar discretionary access control (DAC), där ägaren bestämmer. I RBAC tilldelar administratören roller i stället." },
      { text: "A new role is created just for her, with her own rights", explain: "En roll är en arbetsuppgift som många kan ha, och rollerna ändras sällan. En egen roll per person vore att knyta rättigheterna till individen igen." },
      { text: "A colleague's rights are copied to her own account", explain: "Då sitter rättigheterna på hennes konto, som i system där de knyts till personen. I RBAC sitter de på rollen." },
      { text: "She is assigned the existing Accountant role", explain: "I RBAC knyts rättigheterna till roller, alltså arbetsuppgifter i organisationen, och användarna tilldelas roller efter sitt ansvar. Hon får rollen och därmed dess rättigheter." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt1-04", exam: 1, part: "variant", variantOf: "sak-16", chapter: "bok2",
    anchor: "bok2#publik-nyckel",
    why: "Variant av förra årets fråga om den publika nyckeln, som fanns på alla tre tentorna. Public key är också ett av lärarens fokusområden.",
    question: "Eve copies Alice's public key from a public directory. What can Eve do with it?",
    options: [
      { text: "Decrypt the messages others send to Alice", explain: "Det som krypteras med Alices publika nyckel kan bara dekrypteras med hennes privata nyckel, och den har bara Alice." },
      { text: "Encrypt a message that only Alice can read", explain: "Den publika nyckeln får alla känna till och används för att kryptera till ägaren. Därför gör det inget att Eve har den." },
      { text: "Sign messages so they seem to come from Alice", explain: "En digital signatur görs med den privata nyckeln. Med den publika kan Eve bara kontrollera Alices signaturer." },
      { text: "Work out Alice's private key from it", explain: "Ett krav på public-key-kryptering är att det ska vara praktiskt omöjligt att räkna fram den privata nyckeln ur den publika." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt1-05", exam: 1, part: "variant", variantOf: "sak-10", chapter: "bok9",
    anchor: "bok9#obehoriga-utanfor",
    why: "Variant av förra årets fråga om vad brandväggen skyddar mot, som fanns på alla tre tentorna. Brandväggens funktion är ett av lärarens fokusområden.",
    question: "Which of these threats is a firewall at the network perimeter mainly designed to stop?",
    options: [
      { text: "An employee misusing the access they already have inside", explain: "En insider är redan innanför brandväggen. Boken räknar interna hot till brandväggens begränsningar." },
      { text: "Attacks over an internal PC's own mobile broadband link", explain: "Trafiken går förbi brandväggen, och angrepp som går förbi den kan den inte stoppa." },
      { text: "Outsiders on the internet trying to reach internal servers", explain: "Brandväggen ska hålla obehöriga utifrån borta från det privata nätet, vid en enda choke point. Det är dess huvuduppgift." },
      { text: "An intruder getting in through a poorly secured wireless LAN", explain: "Ett dåligt skyddat trådlöst nät kan nås utifrån utan att trafiken passerar brandväggen. Det är en av brandväggens begränsningar." },
    ],
    correct: 2, reviewed: false },

  // ── Provtenta 2 ──────────────────────────────────────────────────────────
  { id: "sak-pt2-01", exam: 2, part: "variant", variantOf: "sak-08", chapter: "bok2",
    anchor: "bok2#man-in-the-middle",
    why: "Variant av förra årets fråga om man-in-the-middle, som fanns på alla tre tentorna. Nätverksattacker är ett av lärarens fokusområden.",
    question: "In a café, an attacker runs a fake Wi-Fi hotspot, passes the guests' traffic on to the internet, and reads and changes it on the way. What type of attack is this?",
    options: [
      { text: "A passive eavesdropping attack", explain: "Passiv avlyssning läser bara. Här ändrar angriparen också trafiken, och det gör attacken aktiv." },
      { text: "A man-in-the-middle attack", explain: "Angriparen sitter mellan gästerna och webbplatserna, som tror att de kommunicerar direkt med varandra, och kan läsa och ändra allt som skickas." },
      { text: "A drive-by-download attack", explain: "En drive-by-download utnyttjar en sårbarhet i webbläsaren när någon besöker en kapad webbsida. Här sitter angriparen i själva förbindelsen." },
      { text: "A DNS reflection attack", explain: "En reflection-attack är en DoS-attack: förfrågningar med offrets förfalskade adress gör att servrar som DNS översvämmar offret med svar. Ingen trafik läses eller ändras." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt2-02", exam: 2, part: "variant", variantOf: "sak-11", chapter: "bok6",
    anchor: "bok6#file-infector",
    why: "Variant av förra årets fråga om file infector-virus, som fanns på alla tre tentorna. Begreppet står också på en bild i föreläsning 2.",
    question: "A file infector virus is hidden in a program on a PC. What typically makes the virus run and spread?",
    options: [
      { text: "The PC is booted from an infected disk", explain: "Så sprids ett boot sector infector, som sitter i master boot record och körs när datorn startar från disken." },
      { text: "An attacker sends it commands remotely", explain: "Att ta emot order på distans är vad en bot gör; enligt boken är det fjärrstyrningen som skiljer en bot från en mask. Ett virus körs när den infekterade koden körs." },
      { text: "It scans the network for hosts to break into", explain: "Att själv söka upp nya maskiner är vad en mask gör. Ett virus behöver att någon kör den infekterade koden." },
      { text: "A user starts the infected program", explain: "Ett file infector virus infekterar körbara filer och körs i hemlighet när värdprogrammet startas, och kan då infektera fler program. Virus i dokumentens makron kallar boken i stället macro virus." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt2-03", exam: 2, part: "variant", variantOf: "sak-14", chapter: "bok4",
    anchor: "bok4#discretionary",
    why: "Variant av förra årets fråga om vem som bestämmer i DAC, som fanns på alla tre tentorna. Access control är ett av lärarens fokusområden.",
    question: "A file server uses discretionary access control (DAC). Lisa created a report there, and her colleague Omar wants to read it. Who decides?",
    options: [
      { text: "Lisa, as the owner, by her own choice", explain: "I DAC bestämmer ägaren, ofta den som skapade filen, efter eget gottfinnande vem som får åtkomst. Därav namnet discretionary." },
      { text: "The system, by comparing labels and clearances", explain: "Det är MAC. Där kan inte ens den som har åtkomst släppa in någon annan på eget initiativ." },
      { text: "The administrator, by giving Omar a role", explain: "Det är RBAC, där rättigheterna sitter på roller som administratören delar ut." },
      { text: "Omar's manager, who approves all requests", explain: "Chefens godkännande ingår inte i DAC. Där är det den som har rättigheten, oftast ägaren, som avgör." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt2-04", exam: 2, part: "variant", variantOf: "sak-17", chapter: "bok2",
    anchor: "bok2#delad-nyckel",
    why: "Variant av förra årets fråga om nyckeln i symmetrisk kryptering, som fanns på alla tre tentorna. Kryptering är ett av lärarens fokusområden.",
    question: "Alice and Bob use a symmetric cipher for all their messages. Eve steals the key from Bob's laptop. What can Eve now read?",
    options: [
      { text: "Only the messages Alice sent to Bob", explain: "Så vore det om Eve stal Bobs privata nyckel i public-key-kryptering. Med symmetrisk kryptering används samma nyckel åt båda hållen." },
      { text: "Nothing without Alice's half of the key", explain: "Nyckeln delas inte i halvor. Alice och Bob har var sin kopia av samma hemliga nyckel." },
      { text: "All their messages, in both directions", explain: "Sändare och mottagare delar samma hemliga nyckel. Boken säger att den som får tag i nyckeln kan läsa all kommunikation som använder den." },
      { text: "Only the messages Bob sent to Alice", explain: "Bob och Alice krypterar och dekrypterar med samma nyckel, så Eve kan läsa båda riktningarna." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt2-05", exam: 2, part: "variant", variantOf: "sak-18", chapter: "bok7",
    anchor: "bok7#syn-spoofing",
    why: "Variant av förra årets fråga om DoS, som fanns på alla tre tentorna. Nätverksattacker är ett av lärarens fokusområden.",
    question: "Which of these attacks is a denial-of-service attack?",
    options: [
      { text: "Injecting SQL into a search field to read the customer data", explain: "Det är SQL injection, som här hotar confidentiality. Målet är att läsa data, inte att stoppa tjänsten." },
      { text: "Filling a server's connection table with fake TCP requests", explain: "Det är SYN spoofing: tabellen över påbörjade anslutningar blir full, så riktiga användare avvisas. Att göra tjänsten otillgänglig är målet med en DoS-attack." },
      { text: "Hiding a keylogger in a free game to steal passwords", explain: "En trojan med keylogger stjäl information. Tjänsterna fungerar som vanligt." },
      { text: "Reading colleagues' e-mail on a shared office network", explain: "Avlyssning är en passiv attack mot confidentiality. Ingen tjänst slutar fungera." },
    ],
    correct: 1, reviewed: false },

  // ── Provtenta 3 ──────────────────────────────────────────────────────────
  { id: "sak-pt3-01", exam: 3, part: "variant", variantOf: "sak-05", chapter: "fo2",
    anchor: "fo2#incidentstegen",
    why: "Variant av förra årets fråga om incidentresponsplanens första steg, som fanns på två av tre tentorna. Svaret står på en bild i föreläsning 2.",
    question: "Monitoring raises an alert that a file server may have been compromised. Under the incident response plan, what should the team do first?",
    options: [
      { text: "Isolate the server from the rest of the network", explain: "Att isolera servern är containment, steget efter detection and analysis. Först måste man veta vad som händer." },
      { text: "Rebuild the server from a clean backup copy", explain: "Återställning (recovery) kommer sist, efter containment och eradication." },
      { text: "Write up lessons learned and update the risk analysis", explain: "Dokumentation och lärdomar kommer när incidenten är hanterad, inte först." },
      { text: "Analyse the alert to confirm what is happening", explain: "Detection and Analysis är det första steget: man tar reda på om det är en incident och hur allvarlig den är innan man begränsar den." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt3-02", exam: 3, part: "variant", variantOf: "sak-09", chapter: "bok6",
    anchor: "bok6#zero-day",
    why: "Variant av förra årets fråga om zero-day exploits, som fanns på alla tre tentorna. Malware är ett av lärarens fokusområden.",
    question: "Why is a zero-day exploit so hard to defend against?",
    options: [
      { text: "No patch or attack signature exists for the flaw yet", explain: "Sårbarheten är okänd för leverantören och försvararna tills attacken upptäcks. Därför finns varken patch eller signatur, och signaturbaserad detektering missar den." },
      { text: "A patch exists, but few users have installed it yet", explain: "Då är sårbarheten redan känd och åtgärdad. Ett zero-day exploit utnyttjar en sårbarhet som ingen patch finns för." },
      { text: "It copies itself to new hosts without user action", explain: "Att sprida sig själv är vad en mask gör. Zero-day säger något om sårbarheten, inte om hur koden sprids." },
      { text: "It rewrites its own code each time it infects a file", explain: "Det är ett polymorphic eller metamorphic virus, som döljer sig genom att byta utseende. Det har inget med zero-day att göra." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt3-03", exam: 3, part: "variant", variantOf: "sak-12", chapter: "alm",
    anchor: "alm#pentestets-mål",
    why: "Variant av förra årets fråga om pentestets mål, som fanns på alla tre tentorna. Svaret står nästan ordagrant på en bild i gästföreläsningen.",
    question: "Which of these is the kind of result a penetration test is meant to deliver?",
    options: [
      { text: "A record that all staff have finished their security training", explain: "Utbildningsstatistik hör till arbetet med awareness, inte till ett pentest." },
      { text: "A signed policy naming who is responsible for security", explain: "Policyn anger mål och ansvar. Ett pentest prövar om skydden håller i praktiken." },
      { text: "Evidence that testers got in and reached customer data", explain: "Ett pentest ska hitta svagheter som faktiskt går att utnyttja, innan riktiga angripare gör det. Ett lyckat intrång är just ett sådant fynd." },
      { text: "An alert each time someone logs in from an unusual country", explain: "Larm vid misstänkta inloggningar är övervakning och detektering, som till exempel en IDS sköter." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt3-04", exam: 3, part: "variant", variantOf: "sak-15", chapter: "bok8",
    anchor: "bok8#ids-larmar",
    why: "Variant av förra årets fråga om vad en IDS ska göra, som fanns på alla tre tentorna. Intrusion detection hör till lärarens fokusområde om nätverksattacker.",
    question: "Which of these outcomes shows an intrusion detection system (IDS) doing its main job?",
    options: [
      { text: "A port scan is dropped before it reaches the server", explain: "Att stoppa trafik gör en IPS eller en brandvägg. En IDS upptäcker och larmar men blockerar inte själv." },
      { text: "An analyst is warned about a burst of failed logins", explain: "En IDS samlar in och analyserar data för att hitta möjliga intrång och larmar om dem. Varningen till analytikern är just det." },
      { text: "Stolen backup tapes stay unreadable thanks to encryption", explain: "Det är kryptering, som skyddar confidentiality. En IDS skyddar inga data i sig." },
      { text: "Users must scan a fingerprint before they can log in", explain: "Det är autentisering med biometri, inte intrångsdetektering." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt3-05", exam: 3, part: "variant", variantOf: "sak-20", chapter: "bok1",
    anchor: "bok1#privacy",
    why: "Variant av förra årets fråga om vilket säkerhetsmål som också omfattar privacy, som fanns på alla tre tentorna.",
    question: "In the book, the security objective confidentiality covers two related concepts. Which two?",
    options: [
      { text: "Data integrity and system integrity", explain: "Det är de två delarna av integrity." },
      { text: "Authenticity and accountability", explain: "Det är de två mål boken lägger till utöver CIA-triaden." },
      { text: "Availability and reliability", explain: "Availability är ett eget mål i CIA-triaden. Reliability nämns i definitionen av IT security management, inte som en del av confidentiality." },
      { text: "Data confidentiality and privacy", explain: "Data confidentiality är att privat eller konfidentiell information inte lämnas ut till obehöriga. Privacy är att individen styr vad som samlas in och lämnas ut om hen." },
    ],
    correct: 3, reviewed: false },

  // ── Provtenta 4 ──────────────────────────────────────────────────────────
  { id: "sak-pt4-01", exam: 4, part: "variant", variantOf: "sak-01", chapter: "bok5",
    anchor: "bok5#prepared-statements",
    why: "Variant av förra årets fråga om skydd mot SQL injection, som fanns på två av tre tentorna. Gästföreläsningen visade samma skydd, prepared statements, på en bild.",
    question: "A login page builds its SQL query by pasting the user's input straight into the query text. Which change stops SQL injection here?",
    options: [
      { text: "Use a prepared statement with placeholders for input", explain: "Frågans struktur anges först och värdena skickas för sig, så indata aldrig kan tolkas som SQL-kod. Boken kallar det parameterized query insertion." },
      { text: "Encrypt the connection to the database server with TLS", explain: "TLS skyddar trafiken på vägen, men den injicerade koden kommer fram och körs ändå." },
      { text: "Store the passwords in the users table as salted hashes", explain: "Saltade hashar skyddar lösenorden om tabellen läcker, men hindrar inte att indata ändrar frågan." },
      { text: "Lock the account after five failed login attempts", explain: "En spärr stoppar lösenordsgissning. En injektion kan lyckas redan på första försöket." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt4-02", exam: 4, part: "variant", variantOf: "sak-02", chapter: "bok3",
    anchor: "bok3#multifactor-authentication",
    why: "Variant av förra årets fråga om multifactor authentication, som fanns på två av tre tentorna.",
    question: "A bank's login asks for a password and then a code from an app on the customer's phone. Why does this count as multifactor authentication?",
    options: [
      { text: "It asks for two different secrets the user knows", explain: "Två saker man vet är samma kategori och ger ingen MFA. Koden kommer från telefonen, alltså något man har." },
      { text: "It checks the login against two separate servers", explain: "Antalet servrar spelar ingen roll. MFA handlar om att bevisen kommer ur olika kategorier." },
      { text: "It pairs something the user knows with something they have", explain: "Lösenordet är något du vet och telefonen med appen något du har. Två kategorier ger MFA, som i bokens exempel med internetbanken." },
      { text: "It pairs something the user knows with something they are", explain: "Något du är betyder biometri, som fingeravtryck. En kod från en app är något du har." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt4-03", exam: 4, part: "variant", variantOf: "sak-03", chapter: "bok9",
    anchor: "bok9#sakerhetsdomaner",
    why: "Variant av förra årets fråga om brandväggens syfte, som fanns på två av tre tentorna. Brandväggens funktion är ett av lärarens fokusområden.",
    question: "Why does an organization put a firewall at the boundary of its network instead of relying only on security in each host?",
    options: [
      { text: "It finds and removes malware already on the hosts", explain: "Att leta upp och ta bort skadlig kod på datorerna gör antivirus. Brandväggen filtrerar trafik vid gränsen." },
      { text: "One choke point controls traffic for the whole network", explain: "Brandväggen är en gräns mellan säkerhetsdomäner och ger en enda choke point där skydd och loggning kan samlas, i stället för att varje dator ska klara sig själv." },
      { text: "It also stops employees who misuse their access from inside", explain: "Insiders är redan innanför gränsen. Boken räknar dem till brandväggens begränsningar." },
      { text: "It encrypts all data stored on the servers behind it", explain: "Kryptering av lagrade data är en kontroll på servrarna eller i databasen, inte brandväggens uppgift." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt4-04", exam: 4, part: "variant", variantOf: "sak-21", chapter: "alm",
    anchor: "alm#active-directory",
    why: "Variant av förra årets fråga om Active Directory, som fanns på två av tre tentorna. Svaret står nästan ordagrant på en bild i gästföreläsningen.",
    question: "An attacker inside an internal network takes over an administrator account in Active Directory. Why is this so serious?",
    options: [
      { text: "AD keeps the only copy of all the organization's backups", explain: "Backup sköts av egna system. Active Directory är en katalogtjänst för konton och behörigheter." },
      { text: "AD filters all e-mail that enters the organization", explain: "E-post filtreras av e-postservern eller ett spamfilter, inte av Active Directory." },
      { text: "AD decides which events the IDS should raise alarms on", explain: "Vad som ger larm bestäms av IDS:ens egna regler och profiler, inte av Active Directory." },
      { text: "AD manages users, groups and permissions network-wide", explain: "Active Directory hanterar användare, enheter, grupper och behörigheter centralt. Gästföreläsningen sa att ett enda kapat konto kan bli bred åtkomst." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt4-05", exam: 4, part: "variant", variantOf: "sak-22", chapter: "alm",
    anchor: "alm#tre-vanliga-webbsårbarheter",
    why: "Variant av förra årets fråga om vad som inte är en webbsårbarhet, som fanns på två av tre tentorna. Gästföreläsningen visade de tre vanliga webbsårbarheterna på bilder.",
    question: "A security test finds four flaws. Which one is NOT a typical web application vulnerability?",
    options: [
      { text: "An over-long input overwrites the stack of a C program", explain: "Det är en buffer overflow, ett minnesfel i program skrivna i språk utan gränskontroll, som C. Den hör inte till de vanliga webbsårbarheterna." },
      { text: "Changing the user name in a URL opens the admin pages", explain: "Det är broken access control, en av de tre webbsårbarheter gästföreläsningen visade." },
      { text: "A script placed in a URL runs in the visitor's browser", explain: "Det är cross-site scripting (XSS), en av de vanliga webbsårbarheterna." },
      { text: "Adding '-- to a URL parameter cuts off part of the SQL query", explain: "Det är SQL injection, som i gästföreläsningens exempel där '-- gör resten av frågan till en kommentar." },
    ],
    correct: 0, reviewed: false },

  // ── Provtenta 5 ──────────────────────────────────────────────────────────
  { id: "sak-pt5-01", exam: 5, part: "variant", variantOf: "sak-06", chapter: "fo2",
    anchor: "fo2#kryptering-datalagret",
    why: "Variant av förra årets fråga om vad som inte är en fysisk kontroll, som fanns på en av tre tentorna. Svaret står på bilden om data center-modellen i föreläsning 2.",
    question: "In the lecture's data center security model, which layer does AES-256 encryption of stored data belong to?",
    options: [
      { text: "Physical security", explain: "Det fysiska lagret begränsar åtkomsten till hårdvaran, med biometriska läsare, serverburar och CCTV. Kryptering är ingen fysisk kontroll." },
      { text: "Data security", explain: "Datalagret skyddar data mot obehörig åtkomst och manipulation, med AES-256, RBAC, Database Activity Monitoring och HSM." },
      { text: "Network security", explain: "Nätverkslagret skyddar data i transit, till exempel med TLS 1.3, och delar upp nätet. Kryptering av lagrade data hör till datalagret." },
      { text: "Site security", explain: "Site security är anläggningens yttre skydd: stängsel, vakter, pollare och mantrap-entréer." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt5-02", exam: 5, part: "variant", variantOf: "sak-19", chapter: "bok1",
    anchor: "bok1#fips-integrity",
    why: "Variant av förra årets fråga om vad integrity betyder, som fanns på en av tre tentorna.",
    question: "A clerk who may read but not change the student grade database secretly alters several grades. Which security objective is violated?",
    options: [
      { text: "Confidentiality of the grade data", explain: "Tjänstemannen får läsa betygen, så inget lämnas ut till obehöriga." },
      { text: "Availability of the grade data", explain: "Databasen går fortfarande att använda. Det är innehållet som är fel." },
      { text: "Privacy of the students' data", explain: "Privacy gäller vad som samlas in och lämnas ut om studenterna. Här lämnas inget ut." },
      { text: "Integrity of the grade data", explain: "Integrity betyder att data bara ändras på ett behörigt sätt. En obehörig ändring är enligt FIPS 199 en förlust av integrity." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt5-03", exam: 5, part: "variant", variantOf: "sak-23", chapter: "bok5",
    anchor: "bok5#blind-sql-injection",
    why: "Variant av förra årets fråga om blind SQL injection, som fanns på en av tre tentorna.",
    question: "Through a web form, an attacker asks the database true/false questions, such as whether the admin password starts with 'a'. No errors are shown, but the page changes when the answer is false. Which technique is this?",
    options: [
      { text: "Piggybacked queries", explain: "Piggybacked queries lägger till extra frågor efter den riktiga, och resultatet visas direkt. Här får angriparen bara sant eller falskt." },
      { text: "A tautology attack", explain: "En tautology gör villkoret alltid sant, så att alla rader visas på sidan. Här visas inga data alls." },
      { text: "Blind SQL injection", explain: "Angriparen drar slutsatser om datan av hur sidan beter sig på sant/falskt-frågor, även när systemet inte visar några felmeddelanden." },
      { text: "An out-of-band attack", explain: "I en out-of-band attack hämtas data via en annan kanal, till exempel ett mejl. Här läser angriparen av svaret på själva sidan." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt5-04", exam: 5, part: "variant", variantOf: "sak-25", chapter: "fo2",
    anchor: "fo2#it-security-management",
    why: "Variant av förra årets fråga om vad IT security management är, som fanns på en av tre tentorna. Svaret är bokens definition.",
    question: "Besides confidentiality, integrity and availability, which properties does the book's definition of IT security management say must be preserved?",
    options: [
      { text: "Accountability, authenticity and reliability", explain: "Definitionen räknar upp sex egenskaper: confidentiality, integrity, availability, accountability, authenticity och reliability." },
      { text: "Privacy, safety and non-repudiation", explain: "Ingen av dem står i definitionen. Privacy hör till confidentiality, och non-repudiation räknar FIPS 199 till integrity." },
      { text: "Usability, scalability and regulatory compliance", explain: "Inget av detta står i definitionen. Lagkraven tas upp i säkerhetspolicyn men är ingen av egenskaperna som ska bevaras." },
      { text: "Anonymity, efficiency and resilience", explain: "Inget av detta står i definitionen. Resilience är lätt att förväxla med reliability, som finns med." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt5-05", exam: 5, part: "variant", variantOf: "sak-26", chapter: "bok9",
    anchor: "bok9#virtual-firewall",
    why: "Variant av förra årets fråga om virtual firewall, som fanns på en av tre tentorna. Brandväggens funktion är ett av lärarens fokusområden.",
    question: "A cloud provider runs many customers' virtual machines on one physical server and wants to filter the traffic between them without sending it out to a hardware firewall. What should it use?",
    options: [
      { text: "A packet filter in the data center's edge router", explain: "Trafiken mellan virtuella maskiner på samma server når aldrig kantroutern, så filtret där ser den inte." },
      { text: "A DMZ placed between two physical firewalls", explain: "En DMZ är ett nätsegment mellan fysiska brandväggar. Trafiken skulle då behöva skickas ut ur servern." },
      { text: "A virtual firewall, for example in the hypervisor", explain: "En virtual firewall filtrerar trafiken mellan system i en virtualiserad miljö utan att den måste ut till en fysiskt separat brandvägg. Den kan till exempel byggas in i hypervisorn." },
      { text: "A personal firewall on each customer's own laptop", explain: "En personlig brandvägg skyddar bara den egna datorn, inte trafiken mellan maskinerna i molnet." },
    ],
    correct: 2, reviewed: false },
];

// Källkontroll per fråga (visas inte): fil, sida/rad, vad som står. Bokens
// sidor är PDF-sidorna i textfilerna ("Page N of 1641"); rad är radnumret i
// kursmaterial-sakerhet/bok/stallings-5e-*.txt. Lärarens svar är
// grundfrågans rätta alternativ i examBank.js.
export const NOTES = `
sak-pt1-01 (RTO): fo2-avskrift-och-forskning.md rad 27: bilden "The Hack Apocalypse" nämner Recovery Time Objective (RTO). reading.js fo2#rto: längsta tid en tjänst får vara nere innan den måste vara återställd. Lärarens svar: Recovery Time Objective. Boken har inte RTO, RPO, MTTR eller MTBF (grep utan träff); distraktorernas förklaringar är vedertagna definitioner utanför kursmaterialet. Granskning: ingen distraktor passar beskrivningen ("at most four hours after any outage" är en övre gräns per avbrott som bestäms i förväg; MTTR är ett genomsnitt, RPO gäller dataförlust, MTBF tiden mellan fel). MTTR:s förklaring skärpt till genomsnitt mot gräns per avbrott.
sak-pt1-02 (policyns syfte): del2 s. 794 (rad 7934–7955): organizational security policy beskriver mål och strategier och processen för att nå dem; ämnena omfattar bl.a. "assignment of responsibilities". fo2-avskrift rad 39–42: Organizational Security Policy som ramverk för att skydda informationstillgångar. Lärarens svar: "outline the goals and responsibilities for …". Obs: boken räknar kontinuitetsplanering och incidenthantering till policyns ämnen (rad 7955–7956), men planerna själva är inte policyn. Granskning: frågan säger nu "for the whole organization", så att planerna (smalare dokument för ett område) inte kan försvaras, och deras förklaringar nämner att policyn tar upp ämnet men inte är planen.
sak-pt1-03 (RBAC): del1 s. 211 (rad 5961–5976): RBAC bygger på roller i stället för användarens identitet, en roll är en job function, rättigheterna tilldelas roller och användare tilldelas roller efter sitt ansvar; rollerna är relativt fasta, användarna och tilldelningen ändras. DAC (traditionellt rättigheter per användare, ägaren ger åtkomst av egen vilja): rad 5482–5486 och 5961. fo2-avskrift rad 22 ("Defining roles that users have within an organization"). Lärarens svar: roles within an organization. Granskning: frågan var ordagrant samma som bokfrågan om RBAC i Provtenta 2 (sjuksköterskan som byter jobb, del3a.js), så den skrevs om till en nyanställd i ett befintligt team; distraktorerna är nu ägarens val (DAC), en egen roll per person och kopierade rättigheter på kontot.
sak-pt1-04 (publik nyckel): del1 s. 104–105 (rad 3058–3077): publika nyckeln görs offentlig, privata känd bara av ägaren; Bob krypterar med Alices publika, bara Alice kan dekryptera med sin privata. Rad 3078–3080 och 3087–3091: kryptering med den egna privata nyckeln ger autentisering (signatur). s. 107 (rad 3120–3121): omöjligt att ur publika nyckeln räkna fram den privata. Lärarens svar: "known by everyone and used to encrypt messages".
sak-pt1-05 (vad brandväggen skyddar mot): del1 s. 486 (rad 13096–13100): single choke point som håller obehöriga utanför det skyddade nätet; rad 13110–13123: begränsningar: angrepp som går förbi (mobilt bredband till ISP), interna hot, dåligt skyddat trådlöst LAN, smittade bärbara enheter. Lärarens svar: "Unauthorized access to a private network". Öva-varianten frågar om det brandväggen INTE skyddar mot (smittad laptop); här är det omvänt med de tre andra begränsningarna som distraktorer.
sak-pt2-01 (man-in-the-middle): del3 s. 1137–1138 (rad 3112–3140): Darth fångar upp utbytet, båda tror att de delar nyckel med varandra, Darth kan avlyssna eller ändra. del3 s. 1195 (rad 4333–4335): angriparen ställer sig emellan och agerar klient mot servern och server mot klienten. Passiv mot aktiv: del1 rad 1900–1925. Drive-by-download: del1 rad 8266. Reflection: del1 s. 398 (rad 10801–10817), DNS bland de utnyttjade tjänsterna. Lärarens svar: "intercepts communication between two legitimate parties".
sak-pt2-02 (file infector): del1 s. 313 (rad 8652–8662): boot sector infector sprids när systemet startas från disken; file infector infekterar filer som OS räknar som körbara; macro virus infekterar makro-/skriptkod. s. 307 (rad 8458–8459): virus som fäster vid ett program körs i hemlighet när värdprogrammet körs. Mask: s. 315 (rad 8698) söker aktivt upp nya maskiner. Bot: rad 9386, fjärrstyrningen (remote control facility) skiljer en bot från en mask. Lärarens svar: file infector. KONFLIKT: bilden i föreläsning 2 (fo2-avskrift rad 26) ger Excel som exempel på file infector; boken säger macro virus. Granskning: distraktorn "A user opens a document whose macros run" togs bort, eftersom den som läst bilden (Excel) kunde försvara den; ersatt med fjärrstyrning (bot). Rätt svars förklaring nämner att virus i dokumentens makron är macro virus i boken.
sak-pt2-03 (DAC): del1 s. 194 (rad 5482–5486): discretionary eftersom den som har rättigheter av egen vilja kan ge andra åtkomst; MAC (rad 5487–5492) där man inte kan det; RBAC rad 5493–5495. s. 195 (rad 5517): ägaren kan vara den som skapat filen. s. 201 (rad 5699–5700): ägaren kan ge andra rättigheter till objektet. Lärarens svar: the resource owner.
sak-pt2-04 (symmetrisk nyckel): del1 s. 83 (rad 2603–2606): sändare och mottagare måste ha fått kopior av den hemliga nyckeln och hålla den hemlig; "all communication using this key is readable" om någon får tag i den. Lärarens svar: "Shared between the sender and receiver".
sak-pt2-05 (DoS): del1 s. 375 (rad 10269–10279): DoS är en attack på availability, NIST:s definition "prevents or impairs the authorized use …". s. 381 (rad 10450–10456): SYN spoofing fyller tabellerna för TCP-anslutningar så att riktiga användare nekas. Lärarens svar: Denial of Service. Distraktorerna (SQLi, keylogger, avlyssning) är medvetet andra än grundfrågans phishing/MITM/spoofing.
sak-pt3-01 (incidentplanens första steg): fo2-avskrift rad 27 (Detection and Analysis i incidentresponsplanen på bilden); reading.js fo2#incidentstegen: Detection and Analysis först, sedan containment, eradication, recovery. Boken: del2 s. 928–930 (rad 11580 Detecting Incidents, rad 11628 Triage) och bok17#dokumentera (dokumentation sist). Lärarens svar: Detection and analysis.
sak-pt3-02 (zero-day): del1 s. 324 (rad 8995–8997): okänd sårbarhet som omvärlden upptäcker först när masken släpps. s. 437 (rad 11936–11939): signaturer kan inte upptäcka zero-day-attacker "for which no signatures exist"; s. 433 (rad 11834). Mask: rad 8698. Polymorphic/metamorphic: s. 313–314 (rad 8676–8690). Lärarens svar: "known to attackers but unknown to the vendor".
sak-pt3-03 (pentestets mål): gastforelasning-alm-offense-in-defense.pdf, bilden "Protect; pentesting" (pdftotext rad 104–107): "Find exploitable weaknesses before attackers do", och därtill att pröva om kontrollerna fungerar i praktiken och åtgärda de viktigaste svagheterna. Därför ingen distraktor om att åtgärda svagheter. Lärarens svar: "identify exploitable vulnerabilities". Rätt alternativ formulerat utan webbexempel, eftersom Provtenta 3:s föreläsningsdel har en fråga om broken access control.
sak-pt3-04 (IDS): del1 s. 427 (rad 11692–11700): intrusion detection samlar in och analyserar information för att identifiera möjliga intrång. del2 s. 516 (rad 282–296): IPS är en IDS som också försöker blockera. Lärarens svar: "Detect and alert on suspicious activities".
sak-pt3-05 (confidentiality och privacy): del1 s. 39 (rad 1196–1206): confidentiality omfattar data confidentiality och privacy; integrity omfattar data integrity och system integrity. s. 40 (rad 1236–1248): authenticity och accountability som tillägg. Reliability: del2 s. 790 (rad 7843–7846), ITSM-definitionen. Lärarens svar: Confidentiality.
sak-pt4-01 (SQLi-skydd): del1 s. 262 (rad 7300–7303): parameterized query insertion anger frågans struktur och skickar värdena separat så att indata inte kan ändra strukturen. Gästföreläsningen (pdftotext rad 297–309): "Use prepared statements". Lärarens svar: prepared statements.
sak-pt4-02 (MFA): del1 s. 134 (rad 3788–3796): de fyra sätten (knows, possesses, is, does). s. 135 (rad 3808–3813): bankens exempel lösenord (know) plus SMS-kod till mobilen (possess); rad 3822–3823: allmänheten får kod via SMS eller autentiseringsapp. Lärarens svar: smartcard and fingerprint (två kategorier).
sak-pt4-03 (brandväggens syfte): del1 s. 483 (rad 13025–13041): skydd i varje värd räcker inte alltid och kräver att alla patchas; brandväggen är alternativ eller komplement, "a boundary system that separates different security domains", "single choke point where security and …". Insiders: s. 486 (rad 13115–13117). Lärarens svar: boundary system mellan säkerhetsdomäner. Obs: rätt alternativ använder choke point; om bokfrågan om brandväggens funktion i Provtenta 4 också gäller choke point eller designmålen krockar de.
sak-pt4-04 (Active Directory): gästföreläsningen, bilderna om interna nät (pdftotext rad 326–340): interna nät byggs ofta kring Active Directory, som hanterar användare, enheter, grupper och behörigheter med central autentisering; ett enda kapat konto kan bli bred åtkomst. Lärarens svar: Microsoft Active Directory.
sak-pt4-05 (inte en webbsårbarhet): gästföreläsningen (pdftotext rad 283–321): broken access control (user=erik byts mot user=root), SQLi ('-- i adressen), XSS (script i adressen). Buffer overflow: del2 s. 545 (rad 1069–1079), mer indata än bufferten rymmer skriver över intilliggande minne. Lärarens svar: Buffer Overflow.
sak-pt5-01 (kryptering är ingen fysisk kontroll): fo2-avskrift rad 57–61: Data security med AES-256, RBAC, DAM, HSM; Network security med TLS 1.3 m.m.; Physical security med biometri, serverburar, CCTV; Site security med stängsel, vakter, pollare, mantrap. Boken: del1 s. 282 (rad 7793–7803), samma fyra lager. Lärarens svar: Encryption (inte fysisk). Frågan anger "stored data" eftersom TLS (kryptering i transit) ligger i nätverkslagret.
sak-pt5-02 (integrity): del1 s. 39 (rad 1203–1205): data integrity är att information ändras bara på specificerat och behörigt sätt. s. 40 (rad 1230–1232): FIPS 199, förlust av integrity är obehörig ändring eller förstörelse. Privacy rad 1200–1202. Lärarens svar: skydd mot obehörig ändring, korrekt och fullständig data. Authenticity utelämnad som distraktor eftersom FIPS 199 räknar den till integrity.
sak-pt5-03 (blind SQLi): del1 s. 261 (rad 7240–7281): inband (tautology, end-of-line comment, piggybacked queries; resultat direkt på sidan), inferential (illegal/logically incorrect queries, blind SQL injection med sant/falskt-frågor utan felmeddelanden), out-of-band (annan kanal, t.ex. mejl). Lärarens svar: "infer the data ... even when …". End-of-line comment undviks som distraktor eftersom en blind injektion ofta använder --.
sak-pt5-04 (IT security management): del2 s. 790 (rad 7843–7846): definitionen, en formell process som tar fram och upprätthåller "appropriate levels" av säkerhet genom att bevara confidentiality, integrity, availability, accountability, authenticity och reliability. Non-repudiation under integrity: del1 s. 40 (rad 1230–1231). Lärarens svar: samma definition. Står inte på bilderna i föreläsning 2 (bara rubriken "Security management & risk"), därför säger why "bokens definition". Varianten tar de sex egenskaperna; Öva-varianten tar "appropriate levels".
sak-pt5-05 (virtual firewall): del2 s. 702 (rad 5739–5742): firewall capabilities för trafiken mellan system i en virtualiserad miljö eller i molnet utan att den måste routas ut till ett fysiskt separat nät; rad 5759–5760: hypervisor firewall. s. 503 (rad 69–74): brandväggsfunktioner kan finnas i hypervisorn. Personal firewall: s. 504 (rad 78–79). DMZ: rad 144. Lärarens svar: samma definition som s. 702.
`;
