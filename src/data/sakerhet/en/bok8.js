// Engelska versionen av Bokens kapitel 8 (bok8) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok8",
  label: "Book chapter 8",
  examArea: "Book questions",
  title: "Intrusion detection",
  lead: "Who the intruders are and how they attack, how an IDS is built and where it looks, why it gives false alarms, the difference between anomaly and signature detection, and what a honeypot is for.",
  sources: ["Stallings & Brown ch. 8 (pp. 417–480)"],
  body: `
## The core {#kärnan}

- **Intrusion detection** gathers and analyzes information from computers and networks to identify possible intrusions. An IDS detects and raises an alert, but it does not stop the attack; that is what an IPS does.
- **An IDS has three components:** sensors that collect data, analyzers that determine whether an intrusion has occurred, and a user interface. {#tre-delar}
- **It can look in three places:** on a single host (host-based), at the traffic in the network (network-based), or at both at the same time (distributed or hybrid).
- **Two analysis approaches:** anomaly detection compares with normal behavior and can find unknown attacks; signature/heuristic detection compares with known attacks.
- **No IDS is exact.** Intruders and ordinary users partly behave in the same way, so there are both false alarms (false positives) and missed intrusions (false negatives).
- **A honeypot** is a decoy with no real use, so all traffic to it is suspect.

## Intruders and how they attack {#intruders-och-hur-de-går-till-väga}

The book divides **intruders** into four classes according to what motivates them:

| Class | Motivated by | Typical attacks |
|---|---|---|
| **Cyber criminals** | financial reward; individuals or organized crime | identity theft, data theft, corporate espionage and data ransoming |
| **Activists** (hacktivists) {#activists} | social or political causes; their skill level may be low | website defacement, denial of service and leaked data that harms the target |
| **State-sponsored organizations** | espionage or sabotage on behalf of a government | covert attacks over a long period; also known as APT (see the chapter on malicious software) |
| **Others** | technical challenge and reputation among other hackers | classic hackers and hobby hackers with ready-made attack toolkits |

Skill levels range from **beginners** (script-kiddies who use ready-made tools) through **skilled** hackers to **experts**, who discover brand new categories of vulnerabilities.

An intrusion often follows the same steps:

| Step | What the attacker does |
|---|---|
| **Target acquisition and information gathering** | maps the target with publicly available information and network exploration tools |
| **Initial access** | gets in, for example through a vulnerability, guessed passwords or malware |
| **Privilege escalation** | gains higher privileges on the system |
| **Information gathering or system exploit** | reads or modifies data, or moves on to other systems with captured credentials |
| **Maintaining access** | installs backdoors or adds covert authentication credentials so that the attacker can come back |
| **Covering tracks** | edits logs and hides files, for example with rootkits |

The guest lecture showed a similar chain of eight steps. The book also highlights two growing threats:

- In a **supply-chain attack**, the attacker first breaks into a supplier of software or services and then reaches the customers through it. In the SolarWinds attack, a backdoor was spread through software updates to more than 18,000 customers. Such attacks are hard to detect, because they exploit the customers' trust in the supplier.
- In **business e-mail compromise (BEC)**, the attacker takes over an e-mail account and impersonates a trusted supplier to trick victims into making payments. The e-mails often contain no malicious links or attachments and slip past spam filters.

IDSs and IPSs work reasonably well against known, less sophisticated attacks, but less well against targeted attacks that use zero-day exploits. They must therefore be part of **defense in depth**, together with encryption, audit trails and strong authentication, among other things.

## Security intrusion and intrusion detection {#security-intrusion-och-intrusion-detection}

- **Security intrusion:** in the book's words, an "unauthorized act of bypassing the security mechanisms of a system".
- **Intrusion detection:** a hardware or software function that gathers and analyzes information from various areas within a computer or a network to identify possible security intrusions.

An **intrusion detection system (IDS)** implements that function and has three logical components:

| Component | What it does |
|---|---|
| **Sensors** | collect data that may contain evidence of an intrusion, for example network packets, log files and system call traces, and forward it |
| **Analyzers** | receive input from sensors or other analyzers and determine whether an intrusion has occurred; can include evidence and suggest actions |
| **User interface** | lets a user view the output and control the system; sometimes called a manager or console |

An IDS provides three benefits: the sooner an intrusion is detected, the less damage is caused and the faster the recovery; an IDS can serve as a deterrent; and it collects information about intrusion techniques, which helps strengthen the protection.

**An IDS detects, logs and raises alerts, but it does not stop the attack.** That was the answer to one of last year's exam questions. A system that also attempts to block is an **intrusion prevention system (IPS)**; see the chapter on firewalls and intrusion prevention. In Lecture 2, IDS/IPS is in the network layer of the data center model, and in the guest lecture, monitoring belongs to the Detect function, where purple team exercises check that the alerts work. {#ids-larmar}

## Host-based, network-based and distributed IDS {#host-based-network-based-och-distributed-ids}

IDSs are classified by the data they analyze:

| Type | Monitors | Strength and weakness |
|---|---|---|
| **Host-based IDS (HIDS)** {#hids} | events on a single host: system calls, log files, changes to critical files (file integrity checksums) and, on Windows, the registry | detects both external and internal intrusions, which neither a NIDS nor a firewall can do |
| **Network-based IDS (NIDS)** | the traffic at selected points on the network, packet by packet, in the network-, transport- and application-level protocols | usually sits at the perimeter, in or next to the firewall, and looks for external intrusion attempts; sees less and less of the content as more traffic is encrypted |
| **Distributed or hybrid IDS** | data from many sensors, both on hosts and in the network, combined in a central analyzer | sees more than a single sensor; when many sensors see the same thing, it can raise an alert early with little risk of a false alarm |

A HIDS is mainly installed on vulnerable or sensitive systems, such as database servers. A distributed solution can be built on **security information and event management (SIEM)**, software that imports and analyzes data from many sources and products.

## False positives, false negatives and the base-rate fallacy {#false-positives-false-negatives-och-base-rate-fallacy}

Intrusion detection is based on the assumption that an intruder behaves differently from an authorized user in ways that can be quantified. But the behaviors overlap, so the errors go in two directions:

| Error | What happens | Becomes more common when |
|---|---|---|
| **False positive** | a false alarm: an authorized user is identified as an intruder | the IDS uses a loose interpretation of intruder behavior to catch more intruders |
| **False negative** {#false-negative} | a real intruder is not detected | the IDS uses a tight interpretation to avoid false alarms |

The goal is a high **detection rate** (the share of attacks that are detected) and a low **false alarm rate**. If too few intrusions are detected, the system gives a false sense of security. If there are too many false alarms, the administrators begin to ignore them.

The **base-rate fallacy** explains why this is so difficult: actual intrusions are few compared with all legitimate use. The false alarm rate will then be high, unless the test is extremely discriminating between intruders and users. {#base-rate}

It is also harder to detect an **insider**, an authorized user who does something unauthorized, because the difference from normal behavior is small.

## Anomaly detection and signature/heuristic detection {#anomaly-detection-och-signatureheuristic-detection}

| | **Anomaly detection** | **Signature or heuristic detection** |
|---|---|---|
| Starts from | the normal behavior of legitimate users | known malicious patterns (signatures) or rules for known attacks (heuristics) |
| How | a model of normal behavior is built in a training phase; in a detection phase, current behavior is compared with the model | current behavior is compared with the patterns and rules |
| Unknown attacks {#okanda-attacker} | can detect zero-day attacks | detects only attacks that it has patterns or rules for |
| Drawback | the data are hard to collect and analyze, and there are many false alarms | new signatures must constantly be created for new malware |

Signature/heuristic detection is also known as **misuse detection**. It is fast and cheap to run and is therefore widely used, for example in anti-virus products (see the chapter on malicious software) and in NIDSs.

Anomaly detection can classify the behavior in three ways:

- **Statistical:** statistical models of observed metrics; simple and cheap.
- **Knowledge based:** an expert system with rules for legitimate behavior, usually written by hand.
- **Machine learning:** a classification model is derived automatically from training data; flexible but resource-intensive.

The second approach has two variants. **Signature detection** matches stored data or network traffic against a large collection of known malicious patterns. **Rule-based heuristic identification** uses rules that identify known penetrations or attacks that exploit known weaknesses.

A NIDS uses both: signatures for known attacks on the protocols and for policy violations, and anomaly detection for denial-of-service attacks, scanning and worms.

## Network sensors: inline and passive {#sensorer-i-nätet-inline-och-passive}

| Sensor | How it is deployed | Consequence |
|---|---|---|
| **Inline sensor** {#inline-sensor} | the traffic must pass through it; it is either built into another device, such as a firewall, or stand-alone | can block an attack and then performs both intrusion detection and intrusion prevention |
| **Passive sensor** | monitors a copy of the traffic, for example through a tap on the cable | most common; more efficient because it does not delay the traffic, but cannot stop anything |

The placement determines what the sensor sees. A common location is just inside the external firewall, where it sees attacks that get past the firewall. Outside the firewall, it sees all unfiltered traffic, and on internal networks it also sees authorized users doing unauthorized things.

The book's example is **Snort**, an open source IDS that can be host-based or network-based and recognizes attacks with rules that the administrator writes. If Snort runs as an inline sensor, it can also stop traffic.

## Honeypots {#honeypots}

A **honeypot** is a decoy, a system that is designed to:

1. lure the attacker away from the critical systems
2. collect information about the attacker's activity
3. keep the attacker on the system long enough for the administrators to respond

A honeypot has no production value, so no authorized user has any reason to use it. Any contact with it is therefore most likely a probe, a scan or an attack, and if the honeypot itself starts to send outbound traffic, it has probably been compromised.

| Type | What it is | Advantages and disadvantages |
|---|---|---|
| **Low-interaction honeypot** | software that emulates particular services or systems well enough to provide a realistic initial interaction, without executing them in full | less realistic, but enough to identify intruders in the early stages of the attack and to warn, often as a component of a distributed IDS |
| **High-interaction honeypot** {#high-interaction} | a real system with an operating system, services and applications, instrumented with monitoring | more realistic and can occupy the attacker for a long time, but requires more resources and, if compromised, can be used to attack other systems |

Outside the external firewall, the honeypot does not increase the risk for the internal network, but it can hardly catch insiders. Inside the internal network, it catches internal attacks, but a compromised honeypot can then attack other internal systems. It can also be placed in the DMZ.
`,
};

export const topic = {
  id: "bok8-ids",
  name: "Intrusion detection",
  summary: "Intruders are cyber criminals, activists, state-sponsored organizations and others, and an intrusion often follows the same steps. An IDS gathers and analyzes data to identify possible intrusions, with sensors, analyzers and a user interface, on a host, in the network or both. It detects and raises alerts but does not stop the attack. Anomaly detection can find unknown attacks but gives more false alarms; signature/heuristic detection finds only known ones. The trade-off between false positives and false negatives makes it difficult, and honeypots lure attackers to a decoy.",
  keyPoints: [
    "Security intrusion: an unauthorized act of bypassing the security mechanisms of a system; intrusion detection is the function that looks for such intrusions.",
    "Intrusion detection system (IDS): sensors, analyzers and a user interface; detects and raises alerts but does not stop the attack, which is what an IPS does.",
    "HIDS, NIDS and distributed/hybrid IDS: a single host, the traffic in the network, or data from both combined in a central analyzer.",
    "False positive and false negative: a false alarm about an authorized user, and an intruder who is not detected.",
    "Base-rate fallacy: when intrusions are few compared with legitimate use, the false alarm rate is high.",
    "Anomaly detection: compares with a model of normal behavior; can find zero-day attacks but gives many false alarms.",
    "Signature/heuristic detection: compares with known patterns and rules; fast and cheap but finds only known attacks.",
    "Inline and passive sensor: the inline sensor sits in the traffic flow and can block; the passive sensor sees a copy.",
    "Honeypot: a decoy with no production value; a low-interaction honeypot emulates services, a high-interaction honeypot is a real system.",
  ],
  pitfalls: [
    "An IDS detects and raises alerts; it is an IPS, or an inline sensor, that can stop the traffic.",
    "A false positive is a false alarm about an authorized user; a false negative is an intruder who is not detected.",
    "It is anomaly detection that can find zero-day attacks; signature/heuristic detection requires the attack to be known already.",
    "A HIDS can detect both internal and external intrusions; a NIDS at the perimeter mainly sees attacks from outside.",
    "A low-interaction honeypot emulates services; it is a high-interaction honeypot that is a real system and can be used against other systems if it is compromised.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Intruder":
    "Someone who breaks into a system, often referred to as a hacker or cracker. The book divides intruders into cyber criminals, activists, state-sponsored organizations and others.",
  "Supply-chain attack":
    "An attack in which the attacker first breaks into a supplier of software or services and then reaches the supplier's customers through it, as in the SolarWinds attack.",
  "Security intrusion":
    "An unauthorized act of bypassing the security mechanisms of a system.",
  "Intrusion detection":
    "A hardware or software function that gathers and analyzes information from a computer or a network to identify possible security intrusions.",
  "Intrusion detection system (IDS)":
    "A system that implements intrusion detection, with three logical components: sensors, analyzers and a user interface. It detects and raises alerts but does not stop the attack itself.",
  "Host-based IDS (HIDS)":
    "An IDS that monitors events on a single host, for example system calls, log files and changes to files. It can detect both external and internal intrusions.",
  "Network-based IDS (NIDS)":
    "An IDS that monitors the traffic at selected points on a network, packet by packet, and analyzes the network, transport and application protocols.",
  "False positive":
    "A false alarm: the IDS identifies an authorized user or harmless activity as an intrusion.",
  "False negative":
    "An actual intrusion that the IDS does not detect.",
  "Base-rate fallacy":
    "When actual intrusions are few compared with legitimate use, the false alarm rate is high, unless the test is extremely discriminating between intruders and users.",
  "Anomaly detection":
    "Detection that compares current behavior with a model of the normal behavior of legitimate users. It can find unknown zero-day attacks but often gives many false alarms.",
  "Signature detection":
    "Detection that matches data against a collection of known malicious patterns (signatures). Together with rule-based heuristic identification, it is known as misuse detection, and it finds only known attacks.",
  "Inline sensor":
    "A NIDS sensor that the traffic must pass through. It can block an attack and then also performs intrusion prevention.",
  "Passive sensor":
    "A NIDS sensor that monitors a copy of the traffic. It does not delay the traffic but cannot stop it, and it is the most common type.",
  "Honeypot":
    "A decoy with no production value, designed to lure attackers away from critical systems and collect information about them. It comes in low-interaction and high-interaction variants.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // A company installs an intrusion detection system (IDS) on its database servers. What will the IDS mainly do?
  "sak-bok8-v15": [
    // Block every attack it finds before any harm is done
    "Blocking attacks is what an IPS does. The main task of an IDS is to detect, log and raise alerts.",
    // Filter traffic to the servers by address and port
    "Letting traffic through or stopping it by address and port is what a firewall does, for example a packet filter.",
    // Lure attackers away to a decoy full of fake data
    "That is a honeypot, a decoy with no production value.",
    // Detect possible intrusions, log them and alert
    "An IDS gathers and analyzes data to identify possible intrusions, logs suspicious events and raises alerts. It does not stop the traffic itself.",
  ],
  // Which three logical components make up an intrusion detection system?
  "sak-bok8-01": [
    // Signatures, heuristics and anomaly models
    "These are ways in which an IDS analyzes data, not its components.",
    // Sensors, analyzers and a user interface
    "The sensors collect data, the analyzers determine whether an intrusion has occurred, and the user interface lets a user view the output and control the system.",
    // Host-based, network-based and hybrid parts
    "These are types of IDS, classified by the data they analyze.",
    // Inline sensors, passive sensors and taps
    "These are ways of connecting a NIDS sensor to the network, not the logical components of an IDS.",
  ],
  // An administrator tightens the IDS's definition of intruder behavior to cut down on false alarms. What is the likely side effect?
  "sak-bok8-02": [
    // More real intruders slip through as false negatives
    "A tight interpretation gives fewer false alarms but more false negatives, that is, intruders who are not detected.",
    // More legitimate users are flagged as false positives
    "That happens with a loose interpretation of intruder behavior, not a tight one.",
    // Zero-day attacks become easier for the IDS to spot
    "A tighter interpretation means that fewer attacks are detected, not more. Only anomaly detection can find unknown attacks.",
    // The IDS starts to block traffic instead of alerting
    "Blocking requires an IPS or an inline sensor; it has nothing to do with how intruder behavior is interpreted.",
  ],
  // What does the base-rate fallacy imply for intrusion detection?
  "sak-bok8-03": [
    // New attacks have no signatures, so they are missed
    "That is the weakness of signature detection against zero-day attacks, not the base-rate fallacy.",
    // Insiders act too much like normal users to be caught
    "It is true that insiders are hard to detect, but that is because their behavior resembles normal behavior, not because of the base-rate fallacy.",
    // Rare intrusions lead to a high rate of false alarms
    "When actual intrusions are few compared with legitimate use, the false alarm rate is high, unless the test is extremely discriminating.",
    // Encryption hides most packet content from the NIDS
    "That is a limitation of NIDSs, but it concerns what the sensor can see, not the base-rate fallacy.",
  ],
  // What is the main advantage of anomaly detection over signature or heuristic detection?
  "sak-bok8-04": [
    // It is cheaper to run in time and resources
    "On the contrary, low cost in time and resources is the advantage of signature detection.",
    // It gives fewer false alarms in daily use
    "On the contrary, anomaly detection often gives many false alarms, which is its major drawback.",
    // It needs no training on normal behavior
    "Anomaly detection first builds a model of normal behavior in a training phase.",
    // It can detect unknown, zero-day attacks
    "Because it starts from normal behavior and looks for deviations, it can find attacks for which no signature exists.",
  ],
  // What can a host-based IDS (HIDS) do that a network-based IDS or a firewall cannot?
  "sak-bok8-05": [
    // Inspect all traffic at the network perimeter
    "Monitoring the traffic at the perimeter is what a NIDS does, often in or next to the firewall.",
    // Detect both external and internal intrusions
    "According to the book, this is the primary benefit of a HIDS: it sees what happens on the host, whether the attacker comes from outside or inside.",
    // Block attacks by dropping packets inline
    "Dropping packets in the traffic flow requires an IPS or an inline sensor, not a HIDS.",
    // Find zero-day attacks using known signatures
    "Signatures exist only for known attacks, so they cannot find zero-day attacks, whatever the type of IDS.",
  ],
  // What can an inline NIDS sensor do that a passive sensor cannot?
  "sak-bok8-06": [
    // Watch a copy of the traffic without delaying it
    "That is the passive sensor, which sees a copy of the traffic and therefore does not delay it.",
    // Use both anomaly and signature detection
    "A NIDS can use both approaches, no matter how the sensor is connected.",
    // Block an attack, as traffic passes through it
    "The traffic must pass through the inline sensor, so it can stop an attack and then also performs intrusion prevention.",
    // Read the content of all encrypted traffic
    "Encryption hides the content from all NIDS sensors, inline or passive.",
  ],
  // Which is a drawback of a high-interaction honeypot compared with a low-interaction one?
  "sak-bok8-07": [
    // If compromised, it can be used to attack others
    "If an attacker takes over a real system, it can be used to attack other systems. It also requires more resources.",
    // It is a less realistic target for the attacker
    "That applies to the low-interaction honeypot, which only emulates services. A real system is more realistic.",
    // It only spots attackers in the early attack stages
    "That describes the low-interaction honeypot, which is enough to warn in the early stages of an attack.",
    // Real users often reach it as part of normal work
    "A honeypot has no production value, so no authorized user has any reason to use it. That is why all traffic to it is suspect.",
  ],
  // Which of the book's classes of intruders is mainly driven by social or political causes?
  "sak-bok8-08": [
    // Cyber criminals and organized crime
    "They are driven by financial reward: identity theft, data theft and data ransoming.",
    // State-sponsored organizations
    "They attack on behalf of a government, for espionage or sabotage, often over a long period (APT).",
    // Hobby hackers seeking status
    "The Others class: classic hackers and hobby hackers who are driven by technical challenge and reputation.",
    // Activists, also called hacktivists
    "They are driven by social or political causes and use attacks such as website defacement, denial of service and leaked data.",
  ],
};
