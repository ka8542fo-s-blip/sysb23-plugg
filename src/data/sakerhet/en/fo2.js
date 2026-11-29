// Engelska versionen av Föreläsning 2 (fo2) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "fo2",
  label: "Lecture 2",
  examArea: "Lecture questions",
  title: "Risk, trust, privacy and zero trust",
  lead: "Security as risk management, why our sense of privacy does not work online, and how an organization plans and builds its protection in layers.",
  sources: ["Lecture 2 (Kajtazi), Security in the Digital Age – Trust, privacy, and zero-trust thinking"],
  body: `
## The core {#kärnan}

- **Security is risk management:** you identify assets, threats and vulnerabilities and choose countermeasures.
- **In the digital world, the private becomes public,** through surveillance capitalism, automated risk assessments and facial recognition.
- **Our senses do not help us online.** That is why organizations need structure: a planning model, a security policy, standards, a consequence scale and protection in layers.

## The four steps of risk assessment {#riskbedömningens-fyra-steg}

The lecture calls the process RISK_ASSESSMENT_V2.0, "standard framework for digital vulnerability assessment": {#riskstegens-ordning}

| Step | What you do |
|---|---|
| 1. **Asset identification** | Catalog all hardware, software and data. |
| 2. **Threat modeling** | Model potential attack vectors and identify the key threat actors, for example SQL injection or cross-site scripting. |
| 3. **Vulnerability evaluation** | Scan and test the systems for known weaknesses. |
| 4. **Mitigation strategy** | Implement technical controls that reduce the overall risk exposure. |

The order is logical: you must know what you have before you can ask who wants to get at it, where it is weak and what should be done.

Risk assessment is part of **IT security management**. The book's definition, which was the answer to one of last year's exam questions: the formal process used to develop and maintain *appropriate* levels of computer security for an organization's assets. It does this by preserving six properties: confidentiality, integrity, availability, accountability, authenticity and reliability. "Appropriate" means matched to the risk, not as high as possible. {#it-security-management}

## Security is a feeling vs. security is a reality {#security-is-a-feeling-vs-security-is-a-reality}

The heading (Schneier 2012) sets the feeling of security against actual security: the two do not have to go together. The figure **"The Evolutionary Trust"** shows a cycle:

- predators evolve better attacks, which increases the risk to the prey
- the prey evolves better defenses, which increases the risk to the predators
- and so on

So attack and defense keep driving each other forward.

## The digital realm and Big Other {#det-digitala-rummet-och-big-other}

**Zuboff:** the lecture moves from "The Physical Prison" to "The Digital Realm" and "The Fight to Control the Big Other". Big Other is Zuboff's image of digital surveillance. Later in the lecture: **"Surveillance Capitalism in ACTION – A future without secrets IS HERE TO STAY".**

**Automated Targeting System (ATS):** customs and border protection agencies use the system to automatically assign a risk score to everyone entering or leaving a country. The slide asks three questions:

| Question | Answer |
|---|---|
| Can you know what assessment you got? | No. |
| Can you know what score you got? {#ats-poäng} | No, it is confidential. |
| Can you challenge the system? | Nearly impossible, because the system is designed to operate with minimal transparency. |

**Tim Berners-Lee** (Web Summit) has a vision of a "pro-human web" with **data wallets**, where people hold their own data.

## What privacy means {#vad-privacy-betyder}

**Introna (1997)** gives privacy three meanings:

1. no access to the person or personal realm
2. control over personal information {#introna-kontroll}
3. freedom from judgement or scrutiny by others

**Acquisti et al. (2022) in Science:**

- **Offline** we protect our privacy with our senses: we lower our voice in intimate conversations and cover a document we are reading.
- **Online** these mechanisms do not help. We do not see Google leaning over our shoulder when we search.
- Yet we are probably wired to rely on those very cues when we judge what a behavior means for our privacy.

**From private to public:**

- An influencer who shares their children's lives on Instagram.
- Zuckerberg's call to replace "the metaverse" with "cyberspace".
- The "Zuckerberg files", which speak of privacy-enhancing technologies and privacy-safe personalized ads.

**Clearview AI:**

- **The company's own description:** public information only, "search, not surveillance", helps stop criminals.
- **Journalist Kashmir Hill calls it:** "an audacious attack on anonymity", facial recognition from a single picture against an enormous database.

**Privacy and security:** maintaining privacy is often one of the objectives of security measures, and techniques such as encryption safeguard privacy in both communications and data storage.

## The Hack Apocalyps {#the-hack-apocalyps}

According to Cybersecurity Ventures, cybercrime cost the world $10.5 trillion in 2025. Measured as a country, cybercrime would be **the world's third largest economy, after the U.S. and China**. The slide lists four kinds of damage: {#tredje-största-ekonomin}

| Damage | Example on the slide |
|---|---|
| Damage and destruction of data | malware that disguises itself as legitimate software, like a **Trojan horse** |
| Theft of intellectual property | **phishing** |
| Stolen money | **file infector viruses** that attach to executable files |
| Post-attack disruption | complicates both **Detection and Analysis** in incident response and the **Recovery Time Objective (RTO)** |

The slide gives Excel as an example of a file infector virus. **The book says something different:** a file infector virus infects executable programs, while viruses in documents, such as Excel files, are **macro viruses**. Follow the book on the exam; last year's exams had macro virus as a wrong option in the question on file infectors.

Two terms on the slide are answers from old exams:

- **Detection and Analysis** is the first step in an incident response plan. Then come containment (limiting the incident), eradication (removing the cause) and recovery (restoring the systems). {#incidentstegen}
- **Recovery Time Objective (RTO)** is the longest time a service may be down after an outage before it must be restored. RTO belongs to continuity planning. {#rto}

## Role-based access control {#rollbaserad-åtkomst}

The slide says that developing **role-based access control (RBAC)** is essential for organizations: you define the roles that users have within the organization and tie the access rights to the roles. That is the answer to one of last year's exam questions.

## The BankY exercise {#banky-övningen}

The scenario: you are the security team at BankY, a mid-sized bank targeted by cybercriminals who want to steal customer data and disrupt operations. Find at least four vulnerabilities in four areas:

| Area | Examples |
|---|---|
| Technical security | network security, encryption, malware threats |
| Human security | social engineering, phishing, weak passwords |
| Physical security | unauthorized access to servers, lack of surveillance |
| Policies and governance | lack of policies, poor incident response plans |

Each group worked on its own question: Confidentiality, Integrity, Availability, Access control, and Authentication & authorization.

## Can awareness help? {#kan-medvetenhet-hjälpa}

Under the heading "Can Interventions with Awareness help?", the lecture shows **Straub & Welke's** security planning model. Five phases with a feedback loop:

1. Recognition of security problem or need
2. Risk analysis
3. Alternatives generation
4. Planning decision
5. Security implementation

Around the phases are a Goodhue–Straub model, a Security Action Cycle, a Security Awareness Program and a **Countermeasure Matrix** with the rows **deterrence, prevention, detection and remedies**. {#countermeasure-matrix}

## The organizational security policy {#organisationens-säkerhetspolicy}

An **Organizational Security Policy** is a framework designed to protect information assets, ensure regulatory compliance and mitigate operational risks. The lecture gives it three parts:

| Part | Content |
|---|---|
| 1. Access management | MFA and RBAC, to enforce the principle of least privilege |
| 2. Data encryption | sensitive data is protected **at rest** and **in transit** with strong cryptographic protocols and hardware security modules (HSM) |
| 3. Incident response | formal procedures for detecting, reporting and responding to security breaches, to minimize impact and recovery time |

The policy states what to protect, the goals and who is responsible. Training and technical safeguards are measures that follow from it. {#policyns-syfte}

## Standards and frameworks {#standarder-och-ramverk}

| Standard | What it is according to the lecture |
|---|---|
| **ISO/IEC 27005** | guidance on information security risk management |
| **ISO 31000** | guidelines on managing risk faced by organizations |
| **NIST** | Cybersecurity Framework for critical infrastructure |
| **NIS2** {#nis2} | EU-wide legislation on cybersecurity |
| **SASN** | "Security Architecture for Smart Networks" on the slide |

The mini-task: a formal risk analysis is often driven by a **Detailed Risk Approach**, guided by ISO 27005, ISO 31000, NIST SP 800-30 and SASN13. The standards help the organization with everything from cost-benefit analysis to governance, compliance and awareness. (In the book, SASN13 refers to a handbook on security risks from Standards Australia and Standards New Zealand.)

## The consequence scale {#konsekvensskalan}

"The Risk Consequence Likelihood" rates the consequence of a security breach from 1 to 6:

| Rating | Consequence | Explanation |
|---|---|---|
| 1 | Insignificant | a minor security breach, several days of impact |
| 2 | Minor | a security breach in one or two areas, up to one week of impact |
| 3 | Moderate | limited systematic security breaches, up to two weeks |
| 4 | Major | ongoing systematic security breaches, up to two months |
| 5 | Catastrophic | a catastrophic security breach that can lead to political debate and criminal investigations, three months or more |
| 6 {#doomsday} | Doomsday | multiple and continuous security breaches, an internal criminal investigation affecting senior management, undetermined duration |

## Data center security model {#data-center-security-model}

| Layer | Focus | Controls |
|---|---|---|
| **Data security** | protect data from unauthorized access and tampering | AES-256 encryption, RBAC, Database Activity Monitoring, HSM |
| **Network security** | secure data in transit and segment the network | NGFW, micro-segmentation, IDS/IPS, TLS 1.3, DDoS mitigation |
| **Physical security** {#physical-security} | restrict access to hardware, servers and storage media | biometric scanners, server cages, CCTV, asset tagging |
| **Site security** {#site-security} | harden the facility perimeter and entry points | perimeter fencing, armed guards, bollards, mantrap entries |

So encryption is a control in the data layer, not a physical control. That was the answer to one of last year's exam questions. {#kryptering-datalagret}

**The mantrap is placed differently in the two sources.** The slide puts mantrap entries under site security. The book's four-layer model (chapter 5 of the book) puts the mantrap under physical security, that is, the protection of the data center itself. If the question is about the lecture's model, the answer is site security; if it is about the book's model, the answer is physical security.

## Zero trust {#zero-trust}

**Zero Trust Methodology** is shown as a "Circle of Trust" with layers of protection, from the outside in:

1. Perimeter security
2. Network security
3. Endpoint security
4. Application security
5. Data security
6. Critical assets (in the middle)

## Conclusion {#avslutningen}

"The New Mantra": *Live a completely open and transparent life, without secrets. But don't tell anyone.* The irony sums up the lecture: a life entirely without secrets cannot be combined with protecting yourself.
`,
};

export const topic = {
  id: "risk-privacy",
  name: "Risk, trust, privacy and zero trust",
  summary: "Security is risk management in four steps. Online, the senses we use to protect our privacy do not work, and the private becomes public. Organizations therefore need a planning model, a security policy, standards, a consequence scale and protection in layers, from the data center model to zero trust.",
  keyPoints: [
    "The four steps of risk assessment: asset identification, threat modeling, vulnerability evaluation, mitigation strategy.",
    "Schneier: security is a feeling vs. security is a reality; attack and defense drive each other (evolutionary trust).",
    "Introna (1997), privacy: no access to the person, control over personal information, freedom from scrutiny by others.",
    "Acquisti et al. (2022): offline our senses protect our privacy; online they do not help.",
    "ATS: an automated risk score for travelers, confidential and nearly impossible to challenge.",
    "The Hack Apocalyps: cybercrime would be the world's third largest economy, after the U.S. and China.",
    "The three parts of the security policy: access management (MFA, RBAC), data encryption, incident response.",
    "Countermeasure matrix (Straub & Welke): deterrence, prevention, detection, remedies.",
    "The consequence scale: 1 Insignificant, 2 Minor, 3 Moderate, 4 Major, 5 Catastrophic, 6 Doomsday.",
    "The data center model: data, network, physical and site security.",
    "Zero trust, from the outside in: perimeter, network, endpoint, application, data, critical assets.",
  ],
  pitfalls: [
    "Encryption is a control in the data layer, not a physical control.",
    "On the slide, mantrap entries and fencing are site security; biometric scanners and server cages are physical security. The book's four-layer model (chapter 5) puts the mantrap under physical security, that is, the data center itself.",
    "NIS2 is EU legislation; ISO 27005 and ISO 31000 are standards for risk management.",
    "Detection and Analysis comes first in incident response, before containment, eradication and recovery.",
    "In the book, viruses in Excel files are macro viruses, even though the slide calls them file infectors.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Risk assessment":
    "The lecture's process has four steps: asset identification, threat modeling, vulnerability evaluation and mitigation strategy.",
  "IT security management":
    "The formal process used to develop and maintain appropriate levels of computer security for an organization's assets, by preserving their confidentiality, integrity, availability, accountability, authenticity and reliability (the book's definition).",
  "Asset identification":
    "The first step of risk assessment: cataloging all hardware, software and data.",
  "Threat modeling":
    "Modeling potential attack vectors and identifying the key threat actors. In the guest lecture, it is the offensive activity within Identify.",
  "Mitigation strategy":
    "The last step of risk assessment: technical controls that reduce the overall risk exposure.",
  "Big Other":
    "Zuboff's image of digital surveillance, \"the fight to control the Big Other\".",
  "Automated Targeting System (ATS)":
    "A system that customs and border protection agencies use to automatically assign travelers a risk score. The score is confidential and nearly impossible to challenge.",
  "Privacy":
    "According to Introna (1997): no access to the person, control over personal information, and freedom from judgement or scrutiny by others.",
  "Trojan horse":
    "Malware that disguises itself as legitimate software.",
  "Phishing":
    "Tricking people into giving away information. In the lecture, an example of how intellectual property is stolen.",
  "File infector virus":
    "A virus that attaches to executable programs and spreads when the program runs. In the book, viruses in documents, such as Excel files, are called macro viruses.",
  "Detection and Analysis":
    "The first step in an incident response plan: detecting and understanding the incident. Containment, eradication and recovery follow.",
  "Recovery Time Objective (RTO)":
    "The longest time a service may be down after an outage before it must be restored. Part of continuity planning.",
  "Role-based access control (RBAC)":
    "Access control in which access rights are tied to roles in the organization and users are assigned roles.",
  "Principle of least privilege":
    "Each user gets only the access rights that are needed. In the lecture, the principle is enforced with MFA and RBAC.",
  "Multi-factor authentication (MFA)":
    "Authentication with factors of different kinds, for example something you have and something you are.",
  "Hardware security module (HSM)":
    "Dedicated hardware for cryptographic keys. Mentioned in the encryption part of the security policy and in the data layer of the data center model.",
  "Countermeasure matrix":
    "Part of Straub & Welke's planning model, with the rows deterrence, prevention, detection and remedies.",
  "Organizational security policy":
    "A framework for protecting information assets, ensuring regulatory compliance and mitigating operational risks. Three parts in the lecture: access management, data encryption and incident response.",
  "NIS2":
    "EU-wide legislation on cybersecurity.",
  "ISO/IEC 27005":
    "A standard with guidance on information security risk management.",
  "ISO 31000":
    "A standard with guidelines on how organizations manage risk.",
  "Detailed Risk Approach":
    "According to the lecture, the approach a formal risk analysis often follows, guided by ISO 27005, ISO 31000, NIST SP 800-30 and SASN13.",
  "Data center security model":
    "Four layers: data security, network security, physical security and site security, each with its own controls.",
  "Zero trust":
    "In the lecture, a \"circle of trust\" with layers of protection, from the outside in: perimeter, network, endpoint, application and data security around the critical assets.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // The lecture says post-attack disruption complicates the Recovery Time Objective (RTO). What does an RTO set?
  "sak-fo2-v04": [
    // How quickly an incident must be detected and fully analysed
    "That is Detection and Analysis, the first step of incident response.",
    // How often backups of critical data must be taken
    "RTO is about how long a service may be down, not how often you take backups.",
    // How long an attacker may stay hidden in the network
    "RTO concerns recovery after an outage, not the attacker.",
    // How long a service may be down before it must be restored
    "RTO is the longest time a service may be down before it must be restored.",
  ],
  // An incident has just been detected and analysed. Which step of the incident response plan comes next?
  "sak-fo2-v05": [
    // Recovery of the systems
    "Recovery comes last, after containment and eradication.",
    // Containment of the incident
    "After detection and analysis, you contain the incident; then you remove the cause and recover.",
    // Eradication of the cause
    "The cause is removed only once the incident is contained.",
    // A new round of risk analysis
    "Risk analysis belongs to planning, not to the steps of an ongoing incident.",
  ],
  // Which of these is a physical security control in the lecture's data center security model?
  "sak-fo2-v06": [
    // AES-256 encryption and HSMs
    "Encryption and HSMs belong to the data layer (data security), not the physical one.",
    // Micro-segmentation and TLS 1.3
    "These are controls in the network layer (network security).",
    // Server cages and CCTV
    "Server cages and camera surveillance restrict physical access to the hardware.",
    // Database Activity Monitoring
    "Monitoring of database activity belongs to the data layer.",
  ],
  // What is an organizational security policy mainly for?
  "sak-fo2-v07": [
    // Detecting intrusions while they happen in the network
    "That is what an IDS does. The policy states goals and responsibilities.",
    // Listing all the firewall rules that block attacks from outside
    "Firewall rules are a technical measure that follows from the policy, not the purpose of the policy.",
    // Replacing security training for new employees
    "Training is a measure that follows from the policy; the policy does not replace it.",
    // Stating what to protect, the goals and who is responsible
    "The policy states what to protect, the goals and who is responsible.",
  ],
  // IT security management aims to keep an organization's assets at which level of security?
  "sak-fo2-v25": [
    // Appropriate levels, matched to the risks
    "The book's definition says \"appropriate levels\", meaning security matched to the risk.",
    // The highest level that technology allows
    "Maximum security is not the goal; it costs more than the risk justifies.",
    // The minimum level that the law requires
    "Legal requirements are part of the context, but the goal is a level matched to the risk.",
    // Whatever level the IT department chooses
    "IT security management is a process for the whole organization, not the IT department's own choice.",
  ],
  // In which order do the four steps of the lecture's risk assessment process come?
  "sak-fo2-01": [
    // Threats, assets, mitigation, vulnerabilities
    "You must know which assets you have before you can model the threats against them.",
    // Assets, threats, vulnerabilities, mitigation
    "Asset identification, threat modeling, vulnerability evaluation, mitigation strategy.",
    // Vulnerabilities, threats, assets, mitigation
    "Assets come first; vulnerabilities come in step 3.",
    // Assets, vulnerabilities, mitigation, threats
    "Threats are modeled in step 2, and mitigation comes last.",
  ],
  // According to Introna (1997), which of these is one of the three meanings of privacy?
  "sak-fo2-02": [
    // Control over company information
    "Introna speaks of personal information, not company information.",
    // Control over personal information
    "The three meanings are no access to the person, control over personal information, and freedom from scrutiny by others.",
    // Freedom to share any data online
    "Privacy is freedom from scrutiny by others, not freedom to share everything.",
    // Access to other people's records
    "That is the opposite: the first meaning is that others have no access to the person.",
  ],
  // What does Schneier's "evolutionary trust" figure in the lecture show?
  "sak-fo2-03": [
    // Trust grows steadily as security tools get better
    "The figure shows a cycle, not steady growth.",
    // People always feel less safe than they really are
    "The heading sets feeling against reality, but the figure is about attack and defense.",
    // Security becomes real once users feel safe enough
    "The point is that the feeling and the reality do not have to go together.",
    // Attackers and defenders keep driving each other on
    "Predators evolve better attacks, prey evolves better defenses, and so on.",
  ],
  // Which layer of the lecture's data center security model includes mantrap entries and bollards?
  "sak-fo2-04": [
    // Site security
    "Site security hardens the facility perimeter and entry points — fencing, guards, bollards and mantrap entries. The question is about the lecture's model; the book puts the mantrap under physical security.",
    // Physical security
    "Physical security covers the hardware inside the facility: biometric scanners, server cages and CCTV. The book's four-layer model (chapter 5) does put the mantrap here, but the question is about the lecture's model.",
    // Network security
    "The network layer has NGFW, micro-segmentation and IDS/IPS.",
    // Data security
    "The data layer has encryption, RBAC and HSM.",
  ],
  // In the lecture's zero trust "circle of trust", what lies at the very centre?
  "sak-fo2-05": [
    // Data security
    "Data security is the layer closest to the middle, but not the middle itself.",
    // Perimeter security
    "The perimeter is the outermost layer.",
    // Endpoint security
    "Endpoint security lies in the middle of the layers, between network and application.",
    // Critical assets
    "The layers go from the outside in: perimeter, network, endpoint, application, data, and in the middle the critical assets.",
  ],
  // According to the lecture, what is NIS2?
  "sak-fo2-06": [
    // Guidance on information security risk management
    "That is ISO/IEC 27005.",
    // EU-wide legislation on cybersecurity
    "NIS2 is EU-wide legislation on cybersecurity.",
    // Guidelines on managing risks faced by organizations
    "That is ISO 31000.",
    // A cybersecurity framework for critical infrastructure
    "That is the NIST Cybersecurity Framework.",
  ],
  // If cybercrime were measured as a country, what would it be according to the lecture?
  "sak-fo2-07": [
    // The world's largest economy, well ahead of the U.S. and China
    "The slide says third largest, after the U.S. and China.",
    // The world's tenth largest economy, just after Japan
    "The slide says third largest.",
    // The world's third largest economy, after the U.S. and China
    "At $10.5 trillion in 2025, cybercrime would be the world's third largest economy.",
    // Larger than the whole world economy put together
    "The world economy is about €108 trillion; cybercrime is $10.5 trillion.",
  ],
  // On the lecture's risk consequence scale, which rating means "multiple and continuous security breaches" with undetermined duration?
  "sak-fo2-08": [
    // 4 – Major
    "Major is ongoing systematic security breaches, up to two months.",
    // 5 – Catastrophic
    "Catastrophic can lead to political debate and criminal investigations, three months or more.",
    // 6 – Doomsday
    "The highest rating on the scale, with a criminal investigation affecting senior management.",
    // 3 – Moderate
    "Moderate is limited systematic security breaches, up to two weeks.",
  ],
  // In Straub & Welke's model, which four categories make up the countermeasure matrix?
  "sak-fo2-09": [
    // Deterrence, prevention, detection and remedies
    "The rows of the matrix are deterrence, prevention, detection and remedies.",
    // Prevention, detection, response and recovery
    "This resembles the steps of incident response, but the matrix starts with deterrence and ends with remedies.",
    // Identify, protect, detect, respond and recover
    "These are the NIST functions from the guest lecture, without Govern.",
    // Avoidance, transfer, reduction and acceptance
    "These are ways of treating a risk, not the categories of the matrix.",
  ],
  // What can travellers find out about the risk score the Automated Targeting System (ATS) gives them?
  "sak-fo2-10": [
    // The score, but not how it was calculated
    "Not even the score is disclosed; it is confidential.",
    // Everything, since the system is built to be fully open
    "The opposite: the system is designed for minimal transparency.",
    // The score, after filing a formal request
    "The authorities do not share the score with travelers.",
    // Nothing: it is confidential and hard to challenge
    "You learn neither the assessment nor the score, and it is nearly impossible to challenge.",
  ],
};
