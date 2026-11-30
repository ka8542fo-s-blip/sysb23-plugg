// Provtentornas del 3a (bokfrågor ur lärarens fokusformuleringar A–E:
// public key, access control, malware, network attacks, firewall). Skrivna
// 30 nov 2026 mot boken, ogranskade av Kasper.

const A = "Public key in Cryptography / Encryption";
const B = "Access control / Access control mechanisms";
const C = "Malicious Software / Types of malware";
const D = "Understand types of network attacks";
const E = "Function of firewall";

export const QUESTIONS = [
  // ── A: Public key in Cryptography / Encryption (bok2) ──
  { id: "sak-pt2-11", exam: 2, part: "bok", chapter: "bok2", focus: A,
    anchor: "bok2#digital-signatur",
    why: "Lärarens fokus: Public key in Cryptography / Encryption. Digitala signaturer är nyckelparets andra stora användning.",
    question: "Bob signs a contract with a digital signature and e-mails it to Alice without encrypting it. Alice checks the signature with Bob's public key, and it is valid. What does this tell her?",
    options: [
      { text: "It is from Bob, and no one else could read it on the way", explain: "En digital signatur ger ingen confidentiality. För att ingen annan ska kunna läsa avtalet måste det också krypteras, med Alices publika nyckel." },
      { text: "It is from Bob and unchanged, but others may have read it", explain: "Bara Bob har sin privata nyckel, så bara han kan ha signerat, och avtalet kan inte ändras utan att signaturen slutar stämma. Men det skickades okrypterat och kan ha lästs på vägen." },
      { text: "No one else could read it, but it may have been altered", explain: "Tvärtom: signaturen visar just att avtalet inte har ändrats, men den hindrar ingen från att läsa det." },
      { text: "It is unchanged, but anyone with Bob's public key could sign it", explain: "Med den publika nyckeln kan man bara kontrollera signaturen. För att signera krävs Bobs privata nyckel, som bara han har." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt3-11", exam: 3, part: "bok", chapter: "bok2", focus: A,
    anchor: "bok2#certifikat",
    why: "Lärarens fokus: Public key in Cryptography / Encryption. Certifikatet är bokens svar på att vem som helst kan sprida en falsk publik nyckel.",
    question: "Anyone can publish a public key and claim that it is Bob's. Alice gets Bob's key in a certificate from a certificate authority (CA). How does she check that the certificate is genuine?",
    options: [
      { text: "She checks the CA's signature with the CA's private key", explain: "CA:ns privata nyckel har bara CA:n. Den används för att skapa signaturen, inte för att kontrollera den." },
      { text: "She decrypts the certificate with Bob's private key", explain: "Bobs privata nyckel har bara Bob. Certifikatet är dessutom inte krypterat utan signerat." },
      { text: "She checks Bob's own signature with Bob's public key", explain: "En förfalskare kan signera en falsk nyckel med den nyckelns egen privata halva och kalla sig Bob. Därför måste en betrodd tredje part, CA:n, signera." },
      { text: "She checks the CA's signature with the CA's public key", explain: "CA:n signerar certifikatet (Bobs publika nyckel och id) med sin privata nyckel. Alla kan kontrollera signaturen med CA:ns publika nyckel, och stämmer den vet Alice att nyckeln är Bobs." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt4-11", exam: 4, part: "bok", chapter: "bok2", focus: A,
    anchor: "bok2#public-key-kryptering",
    why: "Lärarens fokus: Public key in Cryptography / Encryption. Boken räknar upp vad RSA, Diffie–Hellman och DSS klarar var för sig.",
    question: "Alice and Bob have never met but want to agree on a shared secret key for symmetric encryption. Which algorithm is limited to this task and can neither encrypt messages nor sign them?",
    options: [
      { text: "RSA public-key algorithm", explain: "RSA är den mest använda public-key-algoritmen och klarar mer än nyckelutbytet: den kan också kryptera och ge digitala signaturer." },
      { text: "Digital Signature Standard", explain: "DSS ger bara digitala signaturer. Till skillnad från RSA kan den inte användas för kryptering eller nyckelutbyte." },
      { text: "Diffie–Hellman key exchange", explain: "Diffie–Hellman låter två parter komma överens om en gemensam hemlig nyckel för symmetrisk kryptering. Boken säger att algoritmen är begränsad till just nyckelutbytet." },
      { text: "Advanced Encryption Standard", explain: "AES är en symmetrisk block cipher som krypterar själva meddelandena när nyckeln väl finns. Den hjälper inte parterna att komma överens om nyckeln." },
    ],
    correct: 2, reviewed: false },

  // ── B: Access control / Access control mechanisms (bok4) ──
  { id: "sak-pt1-12", exam: 1, part: "bok", chapter: "bok4", focus: B,
    anchor: "bok4#mac-policy",
    why: "Lärarens fokus: Access control mechanisms. MAC är en av bokens fyra policyer, den där systemet och inte ägaren bestämmer.",
    question: "A system enforces mandatory access control (MAC). Maria has Secret clearance and owns a Secret report. Can she let her colleague Tom, who is cleared only for Confidential, read it?",
    options: [
      { text: "Yes: as its owner she may grant access to anyone she chooses", explain: "Så fungerar discretionary access control (DAC). I MAC är det systemets regler, inte ägaren, som bestämmer." },
      { text: "Yes, if she first copies the text into a file labelled Confidential", explain: "Det förbjuder no write down: hemlig information får inte flyttas till ett objekt med lägre klassning, där fler kan läsa den." },
      { text: "No: his clearance is below its label, and she cannot override that", explain: "I MAC jämförs rapportens etikett med Toms clearance, och Tom får inte läsa uppåt (no read up). Ägaren kan inte på eget initiativ släppa in någon; systemets regler går före hennes val." },
      { text: "Yes, but he may only read it and must never write to it", explain: "Tvärtom. Bell-LaPadula förbjuder Tom att läsa uppåt men tillåter att han skriver uppåt, till ett objekt med högre klassning." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt2-13", exam: 2, part: "bok", chapter: "bok4", focus: B,
    anchor: "bok4#acl-capability",
    why: "Lärarens fokus: Access control mechanisms. Skillnaden mellan access control list och capability ticket är en av bokens kontrollfrågor till kapitlet.",
    question: "After a data leak, an administrator must list every user who is allowed to read or change one particular file, whether or not they have ever opened it. Which of these gives this list directly?",
    options: [
      { text: "The capability tickets held by each user", explain: "Capability tickets är access matrix uppdelad per rad, en användare i taget. De visar lätt vad en viss användare får göra, men för att hitta alla som når en viss fil måste man gå igenom allas biljetter." },
      { text: "The protection domains of running processes", explain: "En protection domain är en rad i matrisen: en mängd objekt med rättigheter för en användare eller process. Den visar vad den får nå, inte vilka som når en viss fil." },
      { text: "The audit log of who has opened the file", explain: "Loggen visar vilka som faktiskt har använt filen, inte vilka som har rätt till den. Den som har rättigheten men aldrig öppnat filen syns inte där." },
      { text: "The access control list kept for that file", explain: "En ACL är access matrix uppdelad per kolumn: för ett objekt listas alla användare och deras rättigheter. Därför är den bekväm när man vill veta vilka som har åtkomst till en viss resurs." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt4-12", exam: 4, part: "bok", chapter: "bok4", focus: B,
    anchor: "bok4#abac",
    why: "Lärarens fokus: Access control mechanisms. Streamingtjänsten är bokens eget exempel på när ABAC passar bättre än RBAC.",
    question: "A streaming service lets each user watch films according to the user's age and whether the user pays for premium. Why does the book find ABAC a better fit here than RBAC?",
    options: [
      { text: "A rule compares user and film attributes, so roles do not multiply", explain: "Med RBAC behövs en roll för varje kombination (vuxen premium, barn vanlig och så vidare), och antalet växer exponentiellt med fler villkor. ABAC klarar sig med regler som jämför användarens ålder och kundtyp med filmens åldersgräns och typ." },
      { text: "RBAC cannot control access by age at all, not even with roles", explain: "Det kan RBAC, med roller som Adult, Juvenile och Child. Problemet är att rollerna blir många när fler villkor läggs till." },
      { text: "ABAC checks no attributes per request, so it runs faster than RBAC", explain: "Tvärtom: ABAC prövar attributen vid varje åtkomst, och prestandan är dess främsta nackdel." },
      { text: "ABAC lets each film's owner grant viewing rights as they wish", explain: "Att ägaren själv ger andra åtkomst är discretionary access control (DAC)." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt5-11", exam: 5, part: "bok", chapter: "bok4", focus: B,
    anchor: "bok4#där-access-control-passar-in",
    why: "Lärarens fokus: Access control. Kapitlet börjar med hur access control skiljer sig från authentication och audit.",
    question: "A user has logged in, and her password was accepted. She now asks to delete a file on the server. Which function decides whether this particular request is allowed?",
    options: [
      { text: "Authentication, which checks her credentials once again", explain: "Authentication kontrollerar att credentials är giltiga, och det är redan gjort. Den avgör om hon får komma in alls, inte vad hon får göra med en viss fil." },
      { text: "Audit, which reviews the records of what users have done", explain: "Audit granskar loggar och aktiviteter i efterhand. Den avgör inte om en begäran ska släppas igenom." },
      { text: "Access control, which consults an authorization database", explain: "Efter autentiseringen avgör access control-funktionen om just den begärda åtkomsten är tillåten. Den slår upp i en authorization database som administratören sköter." },
      { text: "Identity federation, which trusts another organization", explain: "Identity federation gör att en organisation kan lita på identiteter som en annan har utfärdat. Den beslutar inte om enskilda åtkomster." },
    ],
    correct: 2, reviewed: false },

  // ── C: Malicious Software / Types of malware (bok6) ──
  { id: "sak-pt1-13", exam: 1, part: "bok", chapter: "bok6", focus: C,
    anchor: "bok6#maskar-och-drive-by-downloads",
    why: "Lärarens fokus: Types of malware. Masken är en av bokens grundtyper, bredvid virus och trojaner.",
    question: "Malware gets into a server through a flaw in a network service. From there it scans for other vulnerable servers and copies itself to them, without any user doing anything. What type of malware is this?",
    options: [
      { text: "A computer worm", explain: "En mask är ett fristående program som själv söker upp nya maskiner, ofta genom sårbarheter i nätverkstjänster. Varje smittad dator blir en språngbräda för nästa angrepp." },
      { text: "A file infector", explain: "Ett file infector virus fäster vid ett program och sprids när någon kör programmet. Här behövs varken värdprogram eller användare." },
      { text: "A Trojan horse", explain: "En trojan ser användbar ut och kräver att användaren luras att köra den. Den kopierar sig inte själv." },
      { text: "A drive-by-download", explain: "En drive-by-download utnyttjar också en sårbarhet, men i webbläsaren, och sprider sig inte aktivt. Den väntar på att användare besöker en kapad sida." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt2-14", exam: 2, part: "bok", chapter: "bok6", focus: C,
    anchor: "bok6#nyttolasterna",
    why: "Lärarens fokus: Types of malware. Rootkits hör till nyttolasten stealthing och är en av kapitlets kontrollfrågor.",
    question: "An attacker with administrator rights on a server installs software that changes how the system lists processes and files, so that his own programs never show up. What is this?",
    options: [
      { text: "A rootkit", explain: "Ett rootkit ger dold åtkomst med administratörs- eller root-rättigheter och döljer sina spår genom att ändra det som visar processer, filer och registret. I boken hör det till nyttolasten stealthing." },
      { text: "A logic bomb", explain: "En logic bomb ligger vilande tills ett villkor uppfylls, till exempel ett datum, och skadar då data. Den döljer inte angriparens program." },
      { text: "A keylogger", explain: "En keylogger fångar tangenttryckningar för att stjäla lösenord. Den hör till information theft, inte till att dölja ett intrång." },
      { text: "A Trojan", explain: "En trojan är ett program som ser användbart ut och lurar användaren att köra det. Här installerar angriparen själv programmet, och det som beskrivs är att det döljer sig." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt3-13", exam: 3, part: "bok", chapter: "bok6", focus: C,
    anchor: "bok6#virus-delar-och-faser",
    why: "Lärarens fokus: Malicious Software. Virusets fyra faser är en av bokens kontrollfrågor till kapitlet.",
    question: "A virus copies itself into other programs and then waits. When the computer's clock reaches 1 April, the virus is activated, and it then erases the user's files. In which phase are the files erased?",
    options: [
      { text: "The triggering phase", explain: "Triggering är när viruset aktiveras, här när datumet inträffar. Själva raderingen kommer i nästa fas." },
      { text: "The propagation phase", explain: "Propagation är när viruset lägger kopior av sig själv i andra program, alltså innan det börjar vänta." },
      { text: "The execution phase", explain: "I execution-fasen utförs det viruset är till för, här att radera filerna. Det kan också vara något ofarligt, som ett meddelande på skärmen." },
      { text: "The dormant phase", explain: "Dormant är väntan, när viruset vilar tills datumet kommer. Alla virus har inte den fasen." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt5-12", exam: 5, part: "bok", chapter: "bok6", focus: C,
    anchor: "bok6#nyttolasterna",
    why: "Lärarens fokus: Types of malware. Boken säger uttryckligen vad som skiljer en bot från en mask.",
    question: "Thousands of home PCs carry malware that stays quiet until it receives orders, then sends spam or joins attacks. According to the book, what sets such a bot apart from a worm?",
    options: [
      { text: "It copies itself to new hosts without any action by the user", explain: "Det gör masken: den sprider och startar sig själv. Det är alltså inte det som skiljer boten från masken." },
      { text: "It waits for a set date or condition before it does anything", explain: "Att vänta på ett villkor, som ett datum, är en logic bomb eller ett virus i sin dormant-fas. Maskar har samma faser, så det skiljer dem inte åt." },
      { text: "It hides its files by changing how the system lists them", explain: "Att dölja filer på det sättet gör ett rootkit (stealthing). Både maskar och bots kan försöka gömma sig, så det skiljer dem inte åt." },
      { text: "It is controlled remotely through a command-and-control network", explain: "Enligt boken är fjärrstyrningen det som skiljer en bot från en mask: masken sprider och startar sig själv, boten styrs från en command-and-control-server (C&C). Många bots bildar ett botnet." },
    ],
    correct: 3, reviewed: false },

  // ── D: Understand types of network attacks (bok7, bok8) ──
  { id: "sak-pt1-14", exam: 1, part: "bok", chapter: "bok7", focus: D,
    anchor: "bok7#ddos-botnet-och-zombies",
    why: "Lärarens fokus: Understand types of network attacks. Vad en DDoS-attack är och varför den använder många datorer hör till bokens kontrollfrågor.",
    question: "An attacker floods a large company's server from a single PC, but the link to the server is never filled, and the attack is soon traced back to him. What does a DDoS attack change?",
    options: [
      { text: "Normal public servers send the replies, so no host is hijacked", explain: "Det beskriver en reflection attack, där vanliga servrar som fungerar normalt skickar svaren till målets förfalskade adress. I DDoS är mellanhänderna kapade datorer." },
      { text: "A small stream of forged requests fills the connection table", explain: "Det är SYN spoofing, som tömmer serverns tabell över påbörjade TCP-anslutningar med lite trafik och därför fungerar från en enda dator." },
      { text: "One malformed packet triggers a bug that crashes the server", explain: "Det är en poison packet, som angriper systemresurser genom en bugg i nätverkskoden. Den kräver inga fler datorer." },
      { text: "Many hijacked hosts add up the traffic and hide the attacker", explain: "En enda dator kan bara skicka en begränsad mängd trafik och är lätt att spåra. I DDoS skickar många kapade datorer (zombies) trafiken samtidigt, och mellanleden gör angriparen svårare att hitta." },
    ],
    correct: 3, reviewed: false },

  { id: "sak-pt2-15", exam: 2, part: "bok", chapter: "bok8", focus: D,
    anchor: "bok8#intruders-och-hur-de-går-till-väga",
    why: "Lärarens fokus: Understand types of network attacks. En av bokens kontrollfrågor till kapitlet ber en definiera och beskriva en supply-chain attack.",
    question: "Attackers break into a software vendor and plant a backdoor in a regular product update, which then reaches thousands of the vendor's customers. Why does the book say that such supply-chain attacks are hard to prevent and detect?",
    options: [
      { text: "Their e-mails look genuine and carry no malicious links", explain: "Det gäller business e-mail compromise (BEC), där mejl från ett kapat konto ser äkta ut och slinker förbi antivirus och spamfilter." },
      { text: "They spread from customer to customer with no user action", explain: "Att sprida sig själv mellan datorer gör en mask. Här når koden varje kund genom leverantörens egen uppdatering." },
      { text: "They abuse customers' trust in the vendor and its updates", explain: "Attacken utnyttjar förtroendet mellan leverantör och kund och de automatiska uppdateringarna. Koden kommer från en källa kunden litar på, som i SolarWinds-attacken." },
      { text: "They only hit small firms with less advanced IT security", explain: "Boken säger att business e-mail compromise ofta riktas mot små och medelstora företag. Leverantörskedjeattacker är tvärtom urskillningslösa och når alla som använder programmet." },
    ],
    correct: 2, reviewed: false },

  { id: "sak-pt3-14", exam: 3, part: "bok", chapter: "bok7", focus: D,
    anchor: "bok7#syn-spoofing",
    why: "Lärarens fokus: Understand types of network attacks. Två attacker med nästan samma namn som boken själv ställer mot varandra.",
    question: "Both a SYN spoofing attack and a TCP SYN flood send TCP connection requests to a server. What is the difference between them?",
    options: [
      { text: "Spoofing fills the server's table of connections; a flood fills the link", explain: "SYN spoofing angriper systemresurser: förfalskade förfrågningar fyller tabellen över påbörjade TCP-anslutningar, och det räcker med lite trafik. I en SYN flood är det den totala mängden paket som ska fylla länken." },
      { text: "Spoofing needs a fast link; a flood can be sent over home broadband", explain: "Tvärtom. SYN spoofing klarar sig med lite trafik, så även en vanlig bredbandsanvändare kan slå ut en stor server. Det är flooding som kräver mycket kapacitet." },
      { text: "Spoofing is run from zombies; a flood comes from one single machine", explain: "Båda kan skickas från en enda dator. SYN spoofing från en enda dator var en av de vanligaste tidiga DoS-attackerna." },
      { text: "Only the SYN flood forges the source addresses of its requests", explain: "Tvärtom: SYN spoofing bygger på förfalskade avsändaradresser som aldrig svarar. En SYN flood kan använda riktiga eller förfalskade adresser." },
    ],
    correct: 0, reviewed: false },

  { id: "sak-pt4-13", exam: 4, part: "bok", chapter: "bok7", focus: D,
    anchor: "bok7#application-based-bandwidth-attacks",
    why: "Lärarens fokus: Understand types of network attacks. Slowloris är bokens exempel på en attack som går förbi signaturbaserade skydd.",
    question: "A Slowloris attack opens many connections to a web server and keeps every HTTP request unfinished, until no connections are left for real users. Why do signature-based IDS and IPS usually miss it?",
    options: [
      { text: "It exploits a bug found in only one web server product", explain: "Tvärtom. Boken betonar att Slowloris inte bygger på buggar i en viss webbserver, utan på att servern håller en tråd öppen per förfrågan." },
      { text: "It floods the link faster than the sensors can inspect it", explain: "Slowloris översvämmar inte länken. Den håller många anslutningar öppna och skickar bara lite trafik i taget." },
      { text: "Its requests are bounced off normal reflector servers", explain: "Det beskriver en reflection attack. Slowloris har egna anslutningar direkt till webbservern." },
      { text: "Its traffic is valid HTTP, with no bad requests to match", explain: "Slowloris använder giltig HTTP-trafik och inga särskilda felaktiga förfrågningar. Signaturbaserad upptäckt har därför inget mönster att känna igen." },
    ],
    correct: 3, reviewed: false },

  // ── E: Function of firewall (bok9) ──
  { id: "sak-pt2-16", exam: 2, part: "bok", chapter: "bok9", focus: E,
    anchor: "bok9#stateful",
    why: "Lärarens fokus: Function of firewall. Skillnaden mellan paketfilter och stateful inspection är en av bokens kontrollfrågor.",
    question: "A PC on the inside opens a web connection from a temporary port above 1023. How does a stateful inspection firewall decide whether to let the server's replies in?",
    options: [
      { text: "It keeps all ports above 1023 open, as a plain packet filter must", explain: "Så måste ett enkelt paketfilter göra, eftersom det bedömer varje paket för sig. Det är just den svagheten stateful inspection rättar till." },
      { text: "It lets them in only if they match an entry in its connection table", explain: "Den stateful brandväggen för en tabell över etablerade utgående TCP-förbindelser och släpper bara in trafik till höga portar om den passar en av dem." },
      { text: "It splits the session into two TCP connections and relays the data", explain: "Det gör en circuit-level gateway, som förmedlar data mellan två förbindelser utan att granska innehållet." },
      { text: "It drops them, since inbound traffic to high ports is never allowed", explain: "Då skulle inga TCP-förbindelser inifrån fungera, eftersom svaren kommer till klientens höga port. Brandväggen måste släppa in svaren, men bara de rätta." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt3-15", exam: 3, part: "bok", chapter: "bok9", focus: E,
    anchor: "bok9#designmål-och-access-policy",
    why: "Lärarens fokus: Function of firewall. Vad en brandväggs regler kan filtrera på är en av bokens kontrollfrågor.",
    question: "A firewall policy lets requests through only during office hours and limits how fast any one host may send them, to detect scanning. Which of the filtering characteristics listed in NIST SP 800-41 does it use?",
    options: [
      { text: "Application protocol data", explain: "Application protocol granskar innehållet i applikationstrafiken, till exempel e-post efter spam. Det gör en application-level gateway." },
      { text: "Network activity patterns", explain: "Network activity styr åtkomsten efter tidpunkt, takt eller andra mönster, till exempel bara kontorstid eller en gräns för hur fort förfrågningar får komma, för att upptäcka skanning." },
      { text: "Identity of the user", explain: "User identity styr efter vem användaren är, när hen har identifierat sig med säker autentisering." },
      { text: "IP addresses and port numbers", explain: "IP address and protocol values styr efter adresser, portar och riktning, som i ett paketfilter eller en stateful brandvägg." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt4-14", exam: 4, part: "bok", chapter: "bok9", focus: E,
    anchor: "bok9#var-brandväggen-sitter",
    why: "Lärarens fokus: Function of firewall. Varför host-based firewalls är användbara är en av bokens kontrollfrågor.",
    question: "A company already has a network firewall but also installs a host-based firewall on each of its servers. What does this add, according to the book?",
    options: [
      { text: "No more need for the stand-alone network firewall", explain: "Tvärtom. Boken beskriver den host-baserade brandväggen som ett extra lager tillsammans med den fristående brandväggen." },
      { text: "Rules tailored to each server, which inside attacks must pass too", explain: "Reglerna kan anpassas efter varje server, och skyddet beror inte på var i nätet angriparen finns: både interna och externa attacker måste passera brandväggen." },
      { text: "Filtering of the traffic between virtual machines in the hypervisor", explain: "Brandväggsskydd i hypervisorn är en form av virtual firewall för virtualiserade miljöer, inte en host-based firewall på en server." },
      { text: "A hardened platform that runs the proxies for the whole network", explain: "Det beskriver en bastion host, ett härdat system som ofta är plattform för application- eller circuit-level gateways." },
    ],
    correct: 1, reviewed: false },

  { id: "sak-pt5-13", exam: 5, part: "bok", chapter: "bok9", focus: E,
    anchor: "bok9#dmz-extern-och-intern-brandvägg",
    why: "Lärarens fokus: Function of firewall. Skillnaden mellan intern och extern brandvägg är en av bokens kontrollfrågor.",
    question: "A company has a DMZ between an external and an internal firewall. Which of these is a task of the internal firewall?",
    options: [
      { text: "Shield the inside from DMZ servers taken over by malware", explain: "Den interna brandväggen skyddar åt båda hållen mot DMZ:n: det interna nätet mot en DMZ-server som tagits över av skadlig kod, och DMZ:n mot attacker inifrån." },
      { text: "Give outside users access to the public web and DNS servers", explain: "Att ge systemen i DMZ:n det skydd som passar deras behov av att nås utifrån är den externa brandväggens uppgift." },
      { text: "Sit at the edge, just inside the router to the internet", explain: "Där sitter den externa brandväggen. Den interna skyddar huvuddelen av nätet bakom DMZ:n." },
      { text: "Filter less strictly than the external one, to save time", explain: "Tvärtom: den interna brandväggen filtrerar hårdare än den externa, för att skydda servrar och arbetsstationer." },
    ],
    correct: 0, reviewed: false },
];

// Källkontroll per fråga (visas inte): fil, sida/rad, vad som står.
// Sidnumren är textfilernas "Page N of 1641"; del1 = stallings-5e-del1-s1-500.txt,
// del2 = stallings-5e-del2-s500-1000.txt.
export const NOTES = `
Plan: delbegrepp per plats (det mest centrala i den lägsta tentan; krockarna i plan.md undvikna).
A Public key (bok2)
  sak-pt2-11: digital signatur, vad den ger och inte ger (inte symmetrisk nyckel, inte MITM)
  sak-pt3-11: public-key certificate, hur det kontrolleras med CA:ns publika nyckel
  sak-pt4-11: användningar och algoritmer: Diffie–Hellman bara nyckelutbyte, RSA allt, DSS bara signatur
B Access control (bok4)
  sak-pt1-12: MAC mot ägarens val (scenario med clearance, Bell-LaPadula); inte RBAC
  sak-pt2-13: ACL mot capability ticket (vilken struktur visar vilka som når en viss fil); inte DAC:s vem bestämmer, inte RBAC (Provtenta 1:s variant)
  sak-pt4-12: ABAC mot RBAC (bokens streamingexempel, rollerna växer exponentiellt)
  sak-pt5-11: access control-funktionen mot authentication och audit (authorization database)
C Malware (bok6)
  sak-pt1-13: mask (sprider sig själv via sårbarhet) mot virus, trojan, drive-by-download
  sak-pt2-14: rootkit (stealthing); inte file infector
  sak-pt3-13: virusets fyra faser (triggering mot execution); inte zero-day
  sak-pt5-12: bot mot mask (fjärrstyrning via C&C)
D Network attacks (bok7, bok8)
  sak-pt1-14: DDoS mot flooding från en enda dator (bok7)
  sak-pt2-15: supply-chain attack, varför svår att upptäcka (bok8; inte DoS, inte MITM)
  sak-pt3-14: SYN spoofing mot SYN flood (bok7; inte IDS)
  sak-pt4-13: Slowloris, application-based attack som signaturbaserad IDS/IPS missar (bok7)
E Firewall (bok9)
  sak-pt2-16: stateful inspection mot paketfilter (höga portar, förbindelsetabell)
  sak-pt3-15: NIST SP 800-41:s filteregenskaper (network activity)
  sak-pt4-14: host-based firewall, vad den tillför; inte brandväggens syfte
  sak-pt5-13: intern mot extern brandvägg i DMZ-uppställningen; inte virtual firewall
  Intern/extern brandvägg är mer central än host-based men ligger i tenta 5, eftersom tenta 4:s
  variant om brandväggens syfte (gräns mellan säkerhetsdomäner, även inom en organisation) annars
  kunde ligga för nära.

Källor:
sak-pt2-11: del1 s. 111–112 (rad ~3199–3236): signaturen visar "origin authentication, data integrity, and signatory non-repudiation"; s. 112: "does not provide confidentiality", meddelandet är "safe from alteration but not safe from eavesdropping". Signering kräver avsändarens privata nyckel (s. 111).
sak-pt3-11: del1 s. 113–114 (rad ~3241–3285): vem som helst kan förfalska en publik nyckel i Bobs namn; lösningen är ett certifikat signerat av en betrodd tredje part (CA). Steg 4b: CA signerar med sin privata nyckel; steg 8b: användaren kontrollerar signaturen med CA:ns publika nyckel.
sak-pt4-11: del1 s. 108 (rad ~3150–3165): Diffie–Hellman "is limited to the exchange of the keys"; DSS ger bara signaturer och "Unlike RSA, it cannot be used …". AES är symmetrisk (s. 2.1). Table 2.3 saknas i textfilen; svaret bygger på löptexten. Granskningen tog bort "public-key" ur frågan, så att AES (chiffret som ska använda nyckeln) inte faller bort på frågetexten utan är fel för att den krypterar meddelanden och inte gör upp nycklar; RSA:s förklaring säger inte längre "alla tre användningarna", eftersom bokens tre är signatur, symmetric key distribution och encryption of secret keys. Ankaret är rubriken Public-key-kryptering, där kompendiet säger att Diffie–Hellman bara klarar nyckelutbytet (inget eget ankare finns).
sak-pt1-12: del1 s. 194 (rad ~5488–5492): MAC kallas mandatory för att den som har clearance "may not, just by its own …". s. 209–210 (rad ~5910–5928): no read up, no write down (skriva uppåt tillåtet), ds-property: ägaren får ge åtkomst "constrained by the MAC rules ... …".
sak-pt2-13 (omskriven vid granskningen; den förra RBAC-frågan hade samma frågetext som Provtenta 1:s RBAC-variant): del1 s. 197–198 (rad ~5566–5592): matrisen delad per kolumn ger ACL:er, "For each object, an ACL lists …"; ACL:er är bekväma för att se vilka som har vilka rättigheter till en viss resurs. Delad per rad ger capability tickets, där det är "more difficult to determine the list …". s. 203 (rad ~5731): en protection domain är en rad i matrisen. s. 192 (rad ~5465): audit "monitors and keeps a record of user accesses", alltså vad som har gjorts, inte vem som har rätt. Review Question 4.6 (rad 6739) frågar efter skillnaden mellan ACL och capability ticket.
sak-pt4-12: del1 s. 222–224 (rad ~6255–6305): streamingexemplet; ABAC "eliminates the definition and management of static roles"; med fler attribut växer antalet roller och rättigheter i RBAC exponentiellt. s. 217: ABAC:s nackdel är prestandan, attributen prövas vid varje åtkomst.
sak-pt5-11: del1 s. 192 (rad ~5447–5466): authentication verifierar credentials, "the access control function determines if …" och konsulterar en authorization database; audit granskar i efterhand. Identity federation s. ~229 (kap. 4.8).
sak-pt1-13: del1 s. 315 (rad 8698): "A worm is a program that …", via sårbarheter i nätverkstjänster; s. 327 (rad ~9053): drive-by-download "does not actively propagate as a …"; s. 332: trojan; s. 300 (rad ~8318): virus behöver värdprogram.
sak-pt2-14: del1 s. 349 (rad ~9580–9590): rootkit ger dold åtkomst med root-rättigheter och "hides by subverting the mechanisms that …". Logic bomb s. 339, keylogger s. ~344, trojan s. 332.
sak-pt3-13: del1 s. 308 (rad ~8489–8503): dormant (idle, väntar på t.ex. ett datum; alla virus har den inte), propagation (kopior i andra program), triggering ("activated to perform the function"), execution ("The function is performed ... such …").
sak-pt5-12: del1 s. 342 (rad ~9387): "The remote control facility is what …" Maskar har samma fyra faser som virus (s. 316); maskar kan också dölja sig (s. 316).
sak-pt1-14: del1 s. 388 (rad ~10607–10617): en enda dator begränsar trafikmängden och gör angriparen lättare att spåra; många system skalar upp trafiken och gör angriparen svårare att hitta. s. 389: zombies/botnet. Reflection s. 397, SYN spoofing s. 382–384, poison packet s. 376.
sak-pt2-15: del1 s. 425 (rad ~11637–11663): supply-chain attack, SolarWinds; "hard to prevent and detect, as …"; de är "indiscriminate". BEC s. 425–426: mejlen ser äkta ut, saknar skadliga länkar och bilagor, riktas ofta (inte bara) mot små och medelstora företag; förklaringen till alternativ 4 säger nu "ofta". Review Question 8.4 (rad 12852): "Define and briefly describe a supply-chain attack", så frågan hör till kapitlets kärna; why byggde tidigare på att begreppet var nytt i upplagan, vilket textfilen inte visar.
sak-pt3-14: del1 s. 383–384 (rad ~10493–10520): SYN spoofing fyller tabellen över TCP-anslutningar, kräver låg trafikvolym och ingen snabb förbindelse; ofta från en enda dator. s. 388 (rad ~10597–10603): i SYN flood "it is the total volume of …"; riktiga eller förfalskade adresser.
sak-pt4-13: del1 s. 395–396 (rad ~10745–10773): Slowloris håller förfrågningar ofullständiga tills alla anslutningar är upptagna; trafiken är legitim HTTP och utnyttjar inga buggar i en viss server, därför känner signaturbaserade IDS/IPS inte igen den. Ankaret är rubriken Application-based bandwidth attacks, där Slowloris står.
sak-pt2-16: del1 s. 494 (rad ~13296–13318): ett enkelt paketfilter måste släppa in trafik till alla höga portar; stateful inspection för en katalog över utgående TCP-förbindelser och släpper bara in det som passar en post. Circuit-level gateway s. ~498.
sak-pt3-15: del1 s. 485–486 (rad ~13072–13096): NIST SP 800-41:s egenskaper; Network Activity: "time of request (e.g., only in …". Granskningen strök "web access" ur frågan: att välja ut webbtrafik görs med portar eller applikationsprotokoll, så IP address and protocol values hade gått att försvara.
sak-pt4-14: del2 s. 501 (rad ~43–60): host-based firewall: regler anpassade efter värden, "Protection is provided independent of topology. …", används tillsammans med fristående brandväggar som ett extra lager. Bastion host s. 500, hypervisorbrandvägg s. 503 och kap. 12.8. Ankaret är rubriken Var brandväggen sitter, där tabellen över basing står.
sak-pt5-13: del2 s. 507–509 (rad ~137–170): extern brandvägg vid kanten innanför routern, skydd för DMZ:n efter dess behov av att nås utifrån; den interna filtrerar hårdare, skyddar åt båda hållen mot DMZ:n (mot "worms, rootkits, bots, or other malware …") och kan skydda delar av nätet från varandra. Ankaret är rubriken, där de tre uppgifterna står (#dmz pekar bara på DMZ-raden).
`;
