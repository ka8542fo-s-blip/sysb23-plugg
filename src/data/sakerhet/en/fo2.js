// Kompendiet på engelska: kapitlet fo2 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "fo2",
  title: "Risk, trust, privacy and zero trust",
  lead: "Security as risk management, why our sense of privacy does not work online, and how an organization plans and builds its protection in layers.",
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

- **Detection and Analysis** is the first step in an incident response plan. Then come containment (limiting the incident), eradication (removing the cause) and recovery (restoring the systems). NIST (SP 800-61 rev. 2) also has Preparation, which is done before an incident happens. The slide and the exam count Detection and Analysis as the first step of the handling itself. {#incidentstegen}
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
  boxes: {
    "risk-privacy": {
      keyPoints: [
        "The four steps of risk assessment: asset identification, threat modeling, vulnerability evaluation, mitigation strategy.",
        "Schneier: security is a feeling vs. security is a reality; attack and defense keep driving each other forward (evolutionary trust).",
        "Introna (1997), privacy: no access to the person, control over personal information, freedom from scrutiny by others.",
        "Acquisti et al. (2022): offline our senses protect our privacy, online they do not help.",
        "ATS: an automatic risk score for travelers, confidential and nearly impossible to challenge.",
        "The Hack Apocalyps: cybercrime would be the world's third largest economy, after the U.S. and China.",
        "The three parts of the security policy: access management (MFA, RBAC), data encryption, incident response.",
        "Countermeasure matrix (Straub & Welke): deterrence, prevention, detection, remedies.",
        "The consequence scale: 1 Insignificant, 2 Minor, 3 Moderate, 4 Major, 5 Catastrophic, 6 Doomsday.",
        "The data center security model: data, network, physical and site security.",
        "Zero trust, from the outside in: perimeter, network, endpoint, application, data, critical assets.",
      ],
      pitfalls: [
        "Encryption is a control in the data layer, not a physical control.",
        "Mantrap entries and fencing are site security on the slide; biometric scanners and server cages are physical security. The book's four-layer model (chapter 5) puts the mantrap under physical security, that is, the data center itself.",
        "NIS2 is EU legislation; ISO 27005 and ISO 31000 are standards for risk management.",
        "Detection and Analysis comes first in incident response, before containment, eradication and recovery. NIST (SP 800-61 rev. 2) also has Preparation, which is done before an incident happens. The slide and the exam count Detection and Analysis as the first step of the handling itself.",
        "Viruses in Excel files are macro viruses in the book, even though the slide calls them file infectors.",
      ],
    },
  },
};
