// Engelska versionen av Bokens kapitel 1 (bok1) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok1",
  label: "Book chapter 1",
  examArea: "Book questions",
  title: "Basic concepts: CIA, threats and attacks",
  lead: "The book's first chapter lays the foundation: what computer security should protect, how serious a loss is, what kinds of threats and attacks there are, and which principles guide how the protection is built.",
  sources: ["Stallings & Brown ch. 1 (pp. 37–79)"],
  body: `
## The core {#kärnan}

- **Computer security has three key objectives:** confidentiality, integrity and availability. The book splits each of the first two into two parts and adds authenticity and accountability.
- **FIPS 199 rates a loss of security** on three impact levels: low, moderate and high.
- **Threats lead to four kinds of threat consequences** according to RFC 4949: unauthorized disclosure, deception, disruption and usurpation.
- **Attacks are passive or active.** Passive attacks eavesdrop and should be prevented. Active attacks alter something and should be detected.
- **Design principles** such as least privilege and fail-safe defaults guide how the protection is built.
- **Attack surface and attack tree** map the threats: where the system can be attacked, and how an attack goal can be reached.

## The security objectives {#säkerhetsmålen}

You will recognize the CIA triad from Lecture 1. The book defines **computer security** as the measures and controls that ensure the confidentiality, integrity and availability of the information in a computer system. It then divides two of the objectives further:

| Objective | Concept | Meaning |
|---|---|---|
| Confidentiality | **data confidentiality** | private or confidential information is not disclosed to unauthorized individuals |
| {#privacy} | **privacy** | individuals control what information about them is collected and stored, and who may see it |
| Integrity | **data integrity** | information and programs are changed only in a specified and authorized manner |
| | **system integrity** | the system performs its intended function, free from deliberate or inadvertent unauthorized manipulation |
| Availability | – | systems work promptly, and service is not denied to authorized users |

Two of last year's exam questions were about the objectives. The answer to one was that integrity means protection against unauthorized modification, so that data remain accurate and complete. The answer to the other was that confidentiality also covers privacy.

The standard **FIPS 199** describes the objectives in terms of what a loss means:

| Loss of | Means |
|---|---|
| confidentiality | unauthorized disclosure of information |
| integrity {#fips-integrity} | unauthorized modification or destruction of information |
| availability | disruption of access to information or a system |

**Two more objectives.** Some feel that CIA is not enough and add:

- **Authenticity:** the property of being genuine and able to be verified. Users are who they say they are, and input comes from a trusted source. FIPS 199 includes authenticity under integrity.
- **Accountability:** every action can be traced uniquely to the entity that performed it. The system must therefore log what happens, so that a security breach can be investigated and traced to a responsible party. Among other things, this supports **nonrepudiation**: no one can deny what they have done. {#accountability}

Both are part of the definition of IT security management; see Lecture 2.

## How serious is the loss? {#hur-allvarlig-är-förlusten}

FIPS 199 uses three levels to rate the harm that a loss of confidentiality, integrity or availability can cause:

| Level | Effect | Characteristics |
|---|---|---|
| **Low** | limited | the organization can perform its primary functions, but noticeably less effectively; minor damage and losses |
| **Moderate** | serious | the primary functions are performed, but significantly less effectively; significant damage, but no loss of life |
| **High** {#fips-high} | severe or catastrophic | the organization cannot perform one or more of its primary functions; major damage, and people may die or be seriously injured |

The book's examples:

| Requirement for | High | Moderate | Low |
|---|---|---|---|
| Confidentiality | student grade information | student enrollment information | lists of students and faculty, which are often already public |
| Integrity | patients' allergy information | a discussion forum for registered users | an anonymous poll on a news website |
| Availability | an authentication service for critical systems | the university's public website | an online telephone directory |

Do not confuse these levels with the consequence scale in Lecture 2, which has six steps from Insignificant to Doomsday. FIPS 199 has only three.

## The basic terms {#grundtermerna}

The book builds on three questions: what assets need to be protected, how are they threatened, and what can be done about it?

| Term | Meaning |
|---|---|
| **Asset** (system resource) | what needs to be protected: hardware, software, data, and communication facilities and networks |
| **Vulnerability** | a weakness that a threat can exploit |
| **Threat** | a potential harm, something that can adversely impact the organization through the information system |
| **Attack** | a threat that is carried out |
| **Adversary** (threat agent) | whoever attacks or intends to attack |
| **Countermeasure** | what is done against an attack: ideally prevent it, otherwise detect it and recover |
| **Risk** | the extent to which an asset is threatened, depending on how severe the harm would be and how likely it is |

The vulnerabilities follow CIA. A system can be **corrupted** and give wrong answers (integrity), **leak** information to unauthorized users (confidentiality), or become **unavailable or slow** (availability).

Attacks are also classified by where they originate:

- **Inside attack:** initiated by an insider, who is authorized but uses that authorization in a way that has not been approved.
- **Outside attack:** initiated by an unauthorized user outside the perimeter. Such attackers range from amateurs to organized criminals and hostile governments.

## Four threat consequences according to RFC 4949 {#fyra-hotkonsekvenser-enligt-rfc-4949}

A **threat consequence** is what a successful attack leads to. Each consequence is caused by certain **threat actions**:

| Consequence | What happens | Threatens | Threat actions |
|---|---|---|---|
| **Unauthorized disclosure** | an entity gains unauthorized access to data | confidentiality | exposure, interception, inference, intrusion |
| **Deception** {#deception} | an authorized entity receives false data and believes it to be true | system integrity or data integrity | masquerade, falsification, repudiation |
| **Disruption** | system services are interrupted or hindered | availability or system integrity | incapacitation, corruption, obstruction |
| **Usurpation** | an unauthorized entity takes control of system services | system integrity | misappropriation, misuse |

The threat actions that are easiest to confuse:

- **Exposure:** sensitive data are released directly, either deliberately or by mistake.
- **Interception:** someone reads data that are traveling between two parties, for example on a shared network.
- **Inference:** someone draws conclusions indirectly, for example through **traffic analysis** or repeated queries to a database.
- **Intrusion:** someone circumvents the system's access control protections.
- **Masquerade:** someone poses as an authorized user, for example with stolen login credentials. A Trojan horse also belongs here.
- **Falsification:** data are altered or forged, as when a student changes their grades.
- **Repudiation:** someone denies having sent or received something.
- **Corruption:** the system's functions are modified, for example with a backdoor. Falsification alters data, while corruption alters how the system works.
- **Misappropriation:** someone takes unauthorized control of resources, for example computers that are used in a distributed denial of service attack.

## Passive and active attacks {#passiva-och-aktiva-attacker}

| | **Passive attack** | **Active attack** |
|---|---|---|
| What the attacker does | eavesdrops or monitors, alters nothing | modifies the data stream or creates a false stream |
| Types | release of message contents, traffic analysis | replay, masquerade, modification of messages, denial of service |
| Hard to {#svår-att-upptäcka} | detect | prevent completely |
| The defense | prevent, usually with encryption | detect and recover |

The types one by one:

- **Release of message contents:** the attacker learns the contents of a telephone conversation, an e-mail or a file.
- **Traffic analysis:** the contents are encrypted, but the attacker sees who is communicating, how often and how long the messages are, and can guess what the communication is about.
- **Replay:** data are captured and retransmitted later to produce an unauthorized effect. The capture is passive, but the attack is active.
- **Masquerade:** one entity pretends to be another, usually with the help of another active attack, such as a replay of a login.
- **Modification of messages:** part of a message is altered, or messages are delayed or reordered.
- **Denial of service:** the normal use of communication facilities is hindered, for example by overloading the network. DoS attacks availability and was the answer to one of last year's exam questions.

## The design principles {#designprinciperna}

The book lists thirteen fundamental security design principles. The first eight are the classic ones:

| Principle | Means |
|---|---|
| **Economy of mechanism** | the protection should be as simple and small as possible; it is then easier to test and has fewer flaws |
| **Fail-safe defaults** {#fail-safe-defaults} | access decisions are based on permission rather than exclusion: the default is no access |
| **Complete mediation** | every access is checked, instead of relying on a cached access decision |
| **Open design** | the design is open to scrutiny, as with encryption algorithms; only the keys are kept secret |
| **Separation of privilege** | multiple conditions are required for access, such as a password plus a smart card (MFA, see Lecture 2) |
| **Least privilege** | every user and process gets only the privileges the task requires, and only when they are needed; RBAC is the book's example (see Lecture 2) |
| **Least common mechanism** | users should share as few functions as possible |
| **Psychological acceptability** | the protection must not interfere unduly with the users' work; otherwise users will turn it off |

Fail-safe defaults make sense because of how mistakes show up. A mistake in a mechanism that gives explicit permission causes someone to be refused access, and that is noticed quickly. A mistake in a mechanism that only excludes certain users lets someone in, and that may go unnoticed for a long time.

The five newer principles:

- **Isolation:** public access systems are kept apart from critical resources, users' processes from one another, and the security mechanisms from everything else.
- **Encapsulation:** a form of isolation based on object-oriented functionality.
- **Modularity:** security functions are built as separate modules that can be replaced individually.
- **Layering:** multiple overlapping protections, so that no single failure leaves the system unprotected. Also called **defense in depth**.
- **Least astonishment:** the system should respond in the way that is least likely to astonish the user.

## Attack surface and attack tree {#attack-surface-och-attack-tree}

| | **Attack surface** | **Attack tree** |
|---|---|---|
| What it is {#attack-surface} | the vulnerabilities in a system that an attacker can reach and exploit | a hierarchy of the ways to reach an attack goal |
| Breakdown | network, software and human attack surface | the root is the goal, the branches are subgoals, the leaves are ways to initiate the attack |
| Used to | see where protection is needed and make the surface smaller | document attacks in a structured way and choose countermeasures |

Examples of attack surfaces are open ports on servers, services on the inside of a firewall, code that processes incoming data, web forms, and an employee who can be tricked through social engineering. Attack surface reduction and layering complement each other.

In an attack tree, each node other than a leaf is either an **AND-node**, where all subgoals must be achieved, or an **OR-node**, where one is enough. The book's example is a tree whose root is to compromise a user's Internet banking account.

## The strategy {#strategin}

The book concludes the chapter with a security strategy in three parts:

1. **Policy:** what is the protection supposed to do? A **security policy** is a formal statement of rules and practices for how the system or organization provides security. It balances security against ease of use and cost.
2. **Mechanisms:** how does the protection do it?
3. **Assurance:** does it really work? **Assurance** is the degree of confidence that the system enforces the policy, never a formal proof. **Evaluation** is the examination of a product or system against certain criteria.
`,
};

export const topic = {
  id: "bok1-grunder",
  name: "Basic concepts: CIA, threats and attacks",
  summary: "The book defines computer security through the CIA objectives. It divides confidentiality into data confidentiality and privacy, and integrity into data integrity and system integrity, and it adds authenticity and accountability. FIPS 199 rates a loss as low, moderate or high. Threats lead to four threat consequences according to RFC 4949. Attacks are passive or active. Design principles, the attack surface and the attack tree help to build and review the protection.",
  keyPoints: [
    "Confidentiality: data confidentiality and privacy, where privacy means that individuals control what is collected and disclosed about them.",
    "Integrity: data integrity (data are changed only in an authorized manner) and system integrity (the system works without unauthorized manipulation).",
    "Accountability: every action can be traced to the entity that performed it, which requires logging.",
    "FIPS 199: three levels, low (limited), moderate (serious) and high (severe or catastrophic).",
    "RFC 4949: unauthorized disclosure threatens confidentiality, deception threatens integrity, disruption threatens availability or system integrity, and usurpation threatens system integrity.",
    "Passive attack: release of message contents and traffic analysis; hard to detect, prevented with encryption.",
    "Active attack: replay, masquerade, modification of messages and denial of service; hard to prevent, so they are detected instead.",
    "Fail-safe defaults: the default is no access; access requires explicit permission.",
    "Attack surface and attack tree: the surface shows where the system can be attacked, the tree how an attack goal can be reached.",
  ],
  pitfalls: [
    "Privacy belongs to confidentiality, not to integrity, and it is not an objective of its own.",
    "Traffic analysis is passive even though the contents are encrypted; replay is active even though it starts with eavesdropping.",
    "Passive attacks are prevented, while active attacks are detected and dealt with, not the other way around.",
    "Deception is the consequence; masquerade, falsification and repudiation are the threat actions that lead to it.",
    "FIPS 199 has three levels (low, moderate, high), not the lecture's six-step consequence scale with Major and Catastrophic.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Data integrity":
    "The assurance that information and programs are changed only in a specified and authorized manner. One of the two parts of integrity in the book; the other is system integrity.",
  "System integrity":
    "The assurance that a system performs its intended function, free from deliberate or inadvertent unauthorized manipulation.",
  "Authenticity":
    "The property of being genuine and able to be verified: users are who they say they are, and input comes from a trusted source. FIPS 199 includes it under integrity.",
  "Passive attack":
    "An attempt to learn or make use of information without affecting the system, such as release of message contents and traffic analysis. Hard to detect, and usually prevented with encryption.",
  "Active attack":
    "An attempt to alter the system or affect its operation: replay, masquerade, modification of messages and denial of service. Hard to prevent completely, so the goal is to detect it and recover.",
  "Traffic analysis":
    "A passive attack in which the attacker cannot read the contents but sees who is communicating, how often and how much. According to RFC 4949, it is an example of inference.",
  "Replay":
    "An active attack in which data are captured and retransmitted later to produce an unauthorized effect.",
  "Masquerade":
    "Posing as someone else, for example with stolen login credentials. Both an active attack and a threat action that leads to deception.",
  "Unauthorized disclosure":
    "A threat consequence in RFC 4949: an entity gains unauthorized access to data. It threatens confidentiality. The other three consequences are deception, disruption and usurpation.",
  "Usurpation":
    "A threat consequence in RFC 4949: an unauthorized entity takes control of system services or functions, through misappropriation or misuse. It threatens system integrity.",
  "Inside attack":
    "An attack by an insider, who is authorized but uses that authorization in a way that has not been approved. The opposite is an outside attack, by an unauthorized user outside the perimeter.",
  "Fail-safe defaults":
    "A design principle: the default is no access, and access is based on explicit permission. A mistake then leads to someone being refused access, not let in.",
  "Separation of privilege":
    "A design principle: multiple conditions are required for access, such as a password plus a smart card. The term also covers dividing a program so that each part has only the privileges it needs.",
  "Attack surface":
    "The vulnerabilities in a system that an attacker can reach and exploit. Divided into network, software and human attack surface.",
  "Attack tree":
    "A hierarchical structure of the ways to reach an attack goal: the root is the goal, the leaves are ways to initiate the attack, and the nodes in between are AND-nodes or OR-nodes.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // According to FIPS 199, what does a loss of integrity mean?
  "sak-bok1-v19": [
    // Unauthorized disclosure of information to outsiders
    "Unauthorized disclosure is a loss of confidentiality, not of integrity.",
    // Disruption of access to information or a system
    "Disruption of access is a loss of availability.",
    // Unauthorized modification or destruction of information
    "This is how FIPS 199 defines a loss of integrity. Integrity protects against exactly that, so that data remain accurate and complete.",
    // Inability to trace an action back to the person behind it
    "Being able to trace actions is accountability, one of the two objectives the book adds to CIA.",
  ],
  // In the book, privacy (individuals controlling what is collected and shared about them) is part of which security objective?
  "sak-bok1-v20": [
    // Confidentiality
    "The book divides confidentiality into data confidentiality and privacy.",
    // System integrity
    "System integrity means that the system works as intended without unauthorized manipulation. It is part of integrity.",
    // Accountability
    "Accountability means that actions can be traced to whoever performed them. It is an addition to CIA.",
    // Authenticity
    "Authenticity is the property of being genuine and able to be verified; FIPS 199 includes it under integrity.",
  ],
  // Which security goal requires that the actions of an entity can be traced uniquely to that entity?
  "sak-bok1-01": [
    // Authenticity
    "Authenticity is about users and input being genuine, not about tracing actions afterward.",
    // Availability
    "Availability means that systems work promptly and that authorized users are not denied service.",
    // Data integrity
    "Data integrity means that information and programs are changed only in a specified and authorized manner.",
    // Accountability
    "The system logs what happens, so that a security breach can be traced to a responsible party. The concept is also part of the definition of IT security management.",
  ],
  // Under FIPS 199, which impact level applies when a loss could leave an organization unable to perform one or more of its primary functions?
  "sak-bok1-02": [
    // The moderate impact level
    "At the moderate level, the organization can still perform its primary functions, but significantly less effectively.",
    // The high impact level
    "High is a severe or catastrophic effect: primary functions can no longer be performed, and people may die or be seriously injured.",
    // The low impact level
    "At the low level, the organization can perform its primary functions, but noticeably less effectively.",
    // The major impact level
    "FIPS 199 has only low, moderate and high. Major is a step on the consequence scale in Lecture 2.",
  ],
  // In RFC 4949's terms, masquerade, falsification and repudiation are threat actions that lead to which threat consequence?
  "sak-bok1-03": [
    // Disruption
    "Disruption is caused by incapacitation, corruption and obstruction, and it threatens availability or system integrity.",
    // Usurpation
    "Usurpation, where an unauthorized entity takes control of the system, is caused by misappropriation and misuse.",
    // Deception
    "An authorized entity receives false data and believes it to be true. Deception threatens system integrity or data integrity.",
    // Exposure
    "Exposure is not a consequence but a threat action, and it leads to unauthorized disclosure.",
  ],
  // Which statement about passive and active attacks matches the book?
  "sak-bok1-04": [
    // Passive attacks are hard to detect, so the emphasis is on prevention
    "Passive attacks alter nothing, so they go unnoticed, but encryption can usually stop them.",
    // Active attacks are easy to prevent, so the emphasis is on prevention
    "The opposite is true: active attacks are hard to prevent completely. The goal is to detect them and recover.",
    // Traffic analysis is an active attack, since it alters the traffic
    "Traffic analysis is passive: the attacker observes the pattern of the traffic without altering anything.",
    // Replay is a passive attack, since it only reuses captured data
    "Replay is active: the data are captured passively but then retransmitted to produce an unauthorized effect.",
  ],
  // Which design principle says that access decisions should rest on permission rather than exclusion, so that the default is no access?
  "sak-bok1-05": [
    // Least privilege
    "Least privilege is about how much each user gets: only the privileges the task requires. Making no access the default is the principle of fail-safe defaults.",
    // Fail-safe defaults
    "A mistake in a mechanism that gives explicit permission causes someone to be refused access, which is safe and quickly noticed.",
    // Complete mediation
    "Complete mediation requires every access to be checked, not that the default is no access.",
    // Economy of mechanism
    "Economy of mechanism is about keeping the protection simple and small.",
  ],
  // What does the book mean by an attack surface?
  "sak-bok1-06": [
    // A hierarchy of the ways an attacker could reach the attack goal
    "That is an attack tree: the root is the attacker's goal, and the leaves are ways to initiate the attack.",
    // Several overlapping layers of protection placed around an asset
    "That is layering, or defense in depth. It complements a smaller attack surface, but it is something else.",
    // The set of assets that an organization needs to protect from attack
    "The assets are what needs to be protected; the attack surface is where the system can be attacked.",
    // Vulnerabilities in a system that an attacker can reach and exploit
    "For example, open ports, web forms and employees who can be tricked. The surface is divided into network, software and human attack surface.",
  ],
};
