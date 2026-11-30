// Kompendiet på engelska: kapitlet bok8 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok8",
  title: "Intrusion detection",
  lead: "Who the intruders are and how they attack, how an IDS is built and where it looks, why it gives false alarms, the difference between anomaly and signature detection, and what a honeypot is for.",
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
  boxes: {
    "bok8-ids": {
      keyPoints: [
        "Security intrusion: an unauthorized act of bypassing the security mechanisms of a system; intrusion detection is the function that looks for such acts.",
        "Intrusion detection system (IDS): sensors, analyzers and a user interface; detects and raises an alert but does not stop the attack, which is what an IPS does.",
        "HIDS, NIDS and distributed/hybrid IDS: a single host, the traffic in the network, or data from both combined in a central analyzer.",
        "False positive and false negative: a false alarm that flags an authorized user, and an intruder who is not detected, respectively.",
        "Base-rate fallacy: when intrusions are few compared with legitimate use, the false alarm rate becomes high.",
        "Anomaly detection: compares with a model of normal behavior; can detect zero-day attacks but gives many false alarms.",
        "Signature/heuristic detection: compares with known patterns and rules; fast and cheap but detects only known attacks.",
        "Inline and passive sensor: the inline sensor sits in the traffic flow and can block, the passive one sees a copy.",
        "Honeypot: a decoy with no production value; low-interaction emulates services, high-interaction is a real system.",
      ],
      pitfalls: [
        "An IDS detects and raises an alert; it is an IPS, or an inline sensor, that can stop the traffic.",
        "A false positive is a false alarm that flags an authorized user; a false negative is an intruder who is not detected.",
        "It is anomaly detection that can detect zero-day attacks; signature/heuristic detection requires the attack to be known already.",
        "A HIDS can detect both internal and external intrusions; a NIDS at the perimeter mainly sees attacks from outside.",
        "A low-interaction honeypot emulates services; it is a high-interaction honeypot that is a real system and, if compromised, can be used to attack other systems.",
      ],
    },
  },
};
