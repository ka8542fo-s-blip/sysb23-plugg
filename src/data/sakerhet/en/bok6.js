// Kompendiet på engelska: kapitlet bok6 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok6",
  title: "Malicious software: viruses, worms and payloads",
  lead: "How malicious code reaches its target and what it does once it is there: viruses, worms and Trojans, payloads from ransomware to rootkits, and what makes an APT persistent.",
  body: `
## The core {#kärnan}

- **Malware** is a program that is inserted into a system, usually covertly, with the intent of compromising confidentiality, integrity or availability.
- The book classifies malware in two ways: **how it spreads** (three mechanisms) and **what it does** on the target (four kinds of payload).
- **Three propagation mechanisms:** infected content (viruses), vulnerability exploit (worms) and social engineering (spam and Trojans).
- **Four kinds of payload:** system corruption, attack agent, information theft and stealthing.
- **Viruses are classified along two axes:** what they infect and how they conceal themselves.
- **An APT is not a separate type of malware** but persistent, well-resourced attacks on selected targets.

## Two classifications: propagation and payload {#två-indelningar-spridning-och-nyttolast}

The terms for malware overlap, so the book sorts them in two steps. First **propagation**, how malware reaches its target:

| Propagation mechanism | Typical examples |
|---|---|
| **Infected content** | viruses that attach to executable content |
| **Vulnerability exploit** | worms and drive-by-downloads that exploit vulnerabilities |
| **Social engineering** | spam and Trojans that trick the user into helping |

Then **payload**, what malware does once it has arrived:

| Payload | Examples | Mainly threatens |
|---|---|---|
| **System corruption** {#system-corruption} | destroyed data, ransomware, physical damage | integrity |
| **Attack agent** | the computer becomes a bot (zombie) in a botnet | integrity and availability |
| **Information theft** {#information-theft} | keyloggers, phishing, spyware | confidentiality |
| **Stealthing** | backdoors and rootkits that hide the intrusion | integrity |

Two older classifications also appear: whether malware needs a **host program** (viruses) or is independent (worms, Trojans, bots), and whether it **replicates itself** (viruses, worms) or not (Trojans, spam).

Today's malware is often a **blended attack**, which combines several propagation mechanisms and payloads. With an **attack kit** (crimeware), even novices can put together their own.

## Viruses: parts and phases {#virus-delar-och-faser}

A **virus** is code that attaches itself to something executable: a program, the code that boots the computer or the macros in a document. When the host runs, the virus runs secretly. It can then do anything the user is permitted to do, and make further copies of itself.

A virus has **three parts**:

| Part | What it is |
|---|---|
| **Infection mechanism** (infection vector) | how the virus spreads and replicates |
| **Trigger** | the event or condition that determines when the payload is delivered; sometimes called a logic bomb |
| **Payload** | what the virus does besides spreading, from a harmless message to destroyed files |

A virus goes through **four phases**:

1. **Dormant:** the virus is idle and waits for an event, for example a date. Not all viruses have this phase.
2. **Propagation:** the virus places copies of itself into other programs or system areas. The copies need not be identical.
3. **Triggering:** the virus is activated.
4. **Execution:** the payload is executed.

Worms go through the same four phases.

## How viruses are classified {#hur-virus-klassas}

The book classifies viruses along two orthogonal (independent) axes. The first is the **target**, that is, what the virus infects:

| Type | Infects |
|---|---|
| **Boot sector infector** {#boot-sector} | a master boot record or boot record; spreads when the computer is booted from the infected disk |
| **File infector** {#file-infector} | files that the operating system considers executable, that is, programs |
| **Macro virus** | macro or scripting code in documents, for example Word, Excel and PDF files |
| **Multipartite virus** | several types of files in several ways, so every site of infection must be cleaned |

File infector was the answer to one of last year's exam questions: the virus attaches to a legitimate program and spreads when the program runs. The slide on The Hack Apocalyps (see Lecture 2) gives Excel as an example of a file infector, but according to the book, viruses in documents such as Excel files are **macro viruses**. Follow the book on the exam.

In the mid-1990s, macro viruses became the most common type of virus. They are particularly threatening: they work on every platform where the application runs, spread with documents that are shared all the time (often by e-mail), are easy to write and are not stopped by ordinary access control: users are, after all, expected to modify their documents.

The second axis is **how the virus conceals itself**:

| Type | How |
|---|---|
| **Encrypted virus** | encrypts most of itself with a new random key for each copy, so there is no constant bit pattern |
| **Stealth virus** | designed to hide the entire virus from anti-virus software, for example with compression or rootkit techniques |
| **Polymorphic virus** | makes copies that are functionally equivalent but have different bit patterns, so the signature varies; the part that transforms the code is called the mutation engine |
| **Metamorphic virus** | rewrites itself completely at each infection and can change both its appearance and its behavior |

A polymorphic virus thus changes its **appearance** but does the same thing. A metamorphic virus can change **both appearance and behavior**. {#poly-meta}

## Worms and drive-by-downloads {#maskar-och-drive-by-downloads}

A **worm** is an independent program that **actively seeks out** new computers to infect. Each infected computer becomes a launching pad for new attacks. The worm exploits vulnerabilities in client or server programs and spreads via the network, e-mail, shared files and USB drives, remote login or remote execution. The search for new targets is called **scanning**.

| | Virus | Worm |
|---|---|---|
| Host program | needed; the virus is parasitic | not needed; the worm runs independently |
| Propagation {#mask-mot-virus} | when someone runs the infected code | the worm seeks out new machines itself |

**Zero-day exploit:** to achieve maximum surprise, the worm exploits an unknown vulnerability that the wider network community discovers only when the worm is launched. Nobody has then had time to protect against it. This was the answer to one of last year's exam questions. Stuxnet, which was detected in 2010 and attacked industrial control systems, used four zero-day exploits. {#zero-day}

**Drive-by-download:** code on a compromised website exploits a vulnerability in the browser or a plugin and installs malware when the page is viewed, without the user's knowledge. The difference from a worm: a drive-by-download does not actively propagate but **waits** for users to visit the page. A **watering-hole attack** is a targeted variant in which the attacker compromises sites that the selected victims tend to visit.

## Social engineering: spam and Trojans {#social-engineering-spam-och-trojaner}

The third propagation mechanism tricks the user into helping.

- **Spam** is unsolicited bulk e-mail, today mostly sent by botnets. It can carry attachments containing malware, Trojans or links to phishing sites.
- A **Trojan horse** is a program that is, or appears to be, useful but contains hidden code that does something unwanted when it runs (see Lecture 2). A common example is a program that claims to be anti-virus software. The Trojan can keep the program's function and do something harmful on the side, modify the function or replace it completely.

A Trojan can install itself through a vulnerability, like a worm, but **Trojans do not replicate themselves**. On mobile phones, most malicious software spreads as Trojan apps. The defense against social engineering is mainly awareness and training. {#trojan-kopierar-inte}

## The payloads {#nyttolasterna}

**System corruption:**

- **Ransomware** encrypts the user's data and demands payment for the key. WannaCry (2017) spread as a worm to more than 150 countries and demanded a ransom in Bitcoin. Without good backups and an incident response plan, the data can rarely be recovered.
- **Real-world damage:** Stuxnet replaced the control code in industrial equipment so that the equipment was driven outside its normal operating range and failed.
- **Logic bomb:** code in malware that "explodes" when a condition is met, for example a date, the presence or absence of a certain file, or a particular user running the program.

**Attack agent:** the computer becomes a **bot** (zombie) that the attacker uses for attacks that are difficult to trace. Many bots controlled together form a **botnet**. It is used for DDoS attacks, spam, click fraud and spreading malware further. What distinguishes a bot from a worm is the remote control facility: the worm propagates and activates itself, while the bot is controlled from a **command-and-control (C&C) server**.

**Information theft:**

| Term | What it does |
|---|---|
| **Keylogger** | captures keystrokes, often only around words such as "login" and "password" |
| **Spyware** | monitors more: browsing, redirection to fake sites, modified data |
| **Phishing** | e-mail that masquerades as coming from a trusted source and lures the user to a fake login page; sent widely to many recipients, often via botnets |
| **Spear-phishing** {#spear-phishing} | the same scam, but the recipient is carefully researched and the e-mail is crafted specifically for them; used in espionage and fraud |

So the difference between phishing and spear-phishing is about **who** the target is. When data is transferred out without authorization, this is called **data exfiltration**.

**Stealthing:**

- A **backdoor** (trapdoor) is a secret entry point that bypasses the usual security checks. Developers have used backdoors for debugging (maintenance hook); today a backdoor is often a network service on a non-standard port.
- A **rootkit** is a set of programs that gives covert access with administrator or root privileges and hides its traces as far as possible. Rootkits have moved further and further down: **user mode**, **kernel mode**, **virtual machine based** and **external mode** (BIOS or UEFI). The lower the level, the harder it is to detect. A rootkit can also be **persistent** (activates each time the system boots) or **memory based** (gone after a reboot but harder to find).

## APT and countermeasures {#apt-och-motåtgärder}

An **advanced persistent threat (APT)** means well-resourced, persistent attacks that use many different techniques and kinds of malware against selected targets, usually business or political ones. State-sponsored organizations are often behind them. The name, word by word:

| Word | Meaning |
|---|---|
| **Advanced** | a wide range of intrusion technologies and malware, custom-made if needed; the components are carefully selected for the target but not necessarily technically advanced |
| **Persistent** {#apt-persistent} | the attacks are applied with determination over a long period against the chosen target, until they succeed |
| **Threat** | the attackers are organized, capable and well-funded, and people are actively involved |

Typical techniques are spear-phishing, drive-by-downloads from compromised sites and supply chain attacks.

**Countermeasures.** The ideal is to stop malware before it gets in. According to NIST, prevention has four elements: policy, awareness, vulnerability mitigation and threat mitigation. In practice: patch the systems, restrict access and train the users. If that fails, what follows is **detection** (find the infection), **identification** (which malware?) and **removal** (remove all traces, or restore from a clean backup).

Protection can be located in three places: on each computer (host-based anti-virus), at the network perimeter (firewall and IDS, both of which appear in the data center model in Lecture 2) and in distributed systems that gather data from many sensors. Anti-virus software has evolved through four generations:

| Generation | How it finds malware |
|---|---|
| 1. Simple scanners | known signatures (bit patterns) |
| 2. Heuristic scanners | rules for probable malware, and integrity checking with checksums |
| 3. Activity traps | what the program does, not what it looks like |
| 4. Full-featured protection | several techniques combined, plus access control |
`,
  boxes: {
    "bok6-malware": {
      keyPoints: [
        "Three propagation mechanisms: infected content (viruses), vulnerability exploit (worms), social engineering (spam, Trojans).",
        "Four kinds of payload: system corruption (including ransomware), attack agent (bots), information theft, stealthing (backdoors, rootkits).",
        "The three parts of a virus: infection mechanism, trigger and payload.",
        "The four phases of a virus: dormant, propagation, triggering and execution; worms have the same ones.",
        "Viruses by target: boot sector infector, file infector, macro virus and multipartite virus.",
        "Polymorphic versus metamorphic: a new bit pattern but the same behavior, or completely rewritten code that can behave differently.",
        "Worm: an independent program that seeks out new machines to infect on its own.",
        "Zero-day exploit: exploits a vulnerability that is unknown until the attack starts.",
        "APT: advanced (carefully selected tools), persistent (with determination over a long period), threat (organized, well-funded attackers).",
      ],
      pitfalls: [
        "Viruses in documents such as Excel files are macro viruses in the book, not file infectors, even though the slide in Lecture 2 says so.",
        "A virus needs a host program and spreads when someone runs it; a worm seeks out new machines itself; a bot is controlled from a C&C server.",
        "Polymorphic changes its bit pattern but does the same thing; metamorphic rewrites itself completely and can change its behavior; encrypted encrypts itself with a new key for each copy.",
        "Persistent in APT means determined attacks over a long period; a persistent rootkit is one that activates each time the system boots.",
        "Phishing goes out widely to many, often via botnets; spear-phishing is tailored to carefully researched recipients.",
      ],
    },
  },
};
