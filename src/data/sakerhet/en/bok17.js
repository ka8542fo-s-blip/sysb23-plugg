// Kompendiet på engelska: kapitlet bok17 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok17",
  title: "Human resources security: awareness, training and incidents",
  lead: "People are both a major risk and part of the protection. The chapter covers how an organization trains, hires and manages its staff, and how it handles a security incident once one occurs.",
  body: `
## The core {#kärnan}

- **People are a major security risk.** Most serious computer crimes are committed by someone who has, or has recently had, legitimate access.
- **Learning has four levels**, from security awareness for all employees to education and certification for those with specific security responsibilities.
- **Employment has three stages**, each with its own security objective: the hiring process, the time during employment and the termination of employment.
- **An acceptable use policy (AUP)** states how employees may use the organization's assets, including e-mail, the Internet and social media.
- **A computer security incident response team (CSIRT)** handles incidents in four steps: detecting, sorting (triage), responding and documenting.

## Why people are a risk {#varför-människor-är-en-risk}

For many years, reports on data breaches have shown that employees are involved in a large share of incidents. The principal problems are social engineering and phishing, compromised or weak credentials, errors and omissions, fraud, and disgruntled employees. Phishing and compromised credentials are the two most common ways attackers gain access.

An employee can contribute to a security violation in two ways:

- **Unwittingly:** fails to follow procedures, forgets security considerations or does not realize that they are creating a vulnerability.
- **Knowingly:** violates controls on purpose.

Insiders can, for example, delete backups, hold data hostage or steal customer data. See also inside attack in the chapter on basic concepts.

## Awareness, training and education {#awareness-training-och-education}

Security awareness, training and education programs provide four benefits:

1. **Better behavior** among employees.
2. **Easier to hold employees accountable**, since no one can claim ignorance.
3. **Less liability for the organization**, which can show that it has exercised due care.
4. **Compliance with regulations and contracts.**

What an employee needs to learn depends on their role. The book describes a **learning continuum** with four levels, from the bottom up:

| Level | For whom | What it provides |
|---|---|---|
| **Security awareness** {#awareness} | all employees, including those who do not use IT | explains and promotes security, establishes accountability and informs the workforce of security news |
| **Cybersecurity basics and literacy** | everyone who uses IT systems in any way, including contractor employees | secure practices and a universal baseline of terms and concepts |
| **Role-based security training** | those who have a functional role in IT systems, not just a user role | knowledge and skills specific to that role |
| **Security education and certification** | those who have specific security responsibilities | a common body of knowledge and multidisciplinary understanding |

The two middle levels are training. The book compares the three kinds:

| | Awareness | Training | Education |
|---|---|---|---|
| Attribute | "What" | "How" | "Why" |
| Level | information | knowledge | insight |
| Objective | recognition | skill | understanding |
| Test measure | true/false, multiple choice | problem solving | essay |
| Impact timeframe | short term | intermediate | long term |

**The most significant difference between awareness and training:** awareness focuses a person's attention on an issue, while training teaches skills that allow a person to perform a specific function. {#awareness-training}

**Awareness** must reach everyone, since physical security, visitors, social media and social engineering concern all employees. The program must be ongoing and monitored, and the goal is a security culture throughout the organization. Lecture 2 shows a security awareness program around Straub & Welke's model, and in the chapter on security controls, plans and procedures, awareness and training are part of implementation.

**Role-based training** differs by role. General users learn to protect equipment and passwords, report incidents and recognize phishing. Developers learn how attackers exploit software and how to build security into the development life cycle. Managers learn to make trade-offs among risks, costs and benefits.

**Education and certification** is usually outside the organization's own programs and belongs to career development, for example college or university courses.

## The three stages of employment {#anställningens-tre-skeden}

The standard **ISO 27002**, a code of practice for information security, gives an objective for each stage. The objectives also apply to contractors and third-party users.

| Stage | The objective |
|---|---|
| **Hiring** | those hired understand their responsibilities and are suitable for the role, and the risk of theft, fraud and misuse is reduced |
| **During employment** | employees are aware of the threats and their responsibilities, can support the security policy in their normal work and make fewer errors |
| **Termination of employment** | the person exits in an orderly manner, all equipment is returned and all access rights are removed |

**Hiring.** **Background checks and screening** are difficult: many people inflate their resumes, and former employers often give only the dates of employment, for fear of a lawsuit. The employer should ask for a detailed employment and educational history, check it and have experienced staff members interview the candidates. For sensitive positions, a criminal record check and a credit check may be needed. Extra checks apply to anyone in a position of trust or with privileged access, including cleaning and maintenance personnel. In some jurisdictions, the employer can also be held liable for **negligent hiring** if an employee harms a third party while acting as an employee.

The employee signs an employment agreement that includes a **confidentiality and nondisclosure agreement** and a reference to the security policy. The job description states the security responsibilities of the role.

**During employment.** The foundation is a security policy with an AUP and an ongoing awareness and training program. In addition, five principles apply:

| Principle | What it means |
|---|---|
| **Least privilege** | each person gets the minimum access necessary to do their job, both logical and physical (see Lecture 2) |
| **Separation of duties** {#separation-of-duties} | those who check for inappropriate use should not be able to make such use themselves; if the same person has both security access and audit responsibilities, they can violate the policy and cover up the audit trail |
| **Limited reliance on key employees** | no one should have unique knowledge that the organization cannot do without |
| **Dual operator policy** | some tasks require two people; in **two-person control**, two employees approve each other's work |
| **Mandatory vacations** | mandatory vacations expose fraud and embezzlement; banks often require at least five consecutive workdays |

**On termination of employment**, the person is removed from all lists of authorized access, and for IT personnel, someone must check that no rogue admin accounts were created. Guards are told that the person is not allowed in. Codes, locks and access cards are changed if needed (see the chapter on physical and infrastructure security), and the employee ID and equipment are returned. {#upphör}

## Acceptable use policy {#acceptable-use-policy}

An **acceptable use policy (AUP)** describes how users are allowed to use the organization's assets: which behaviors are acceptable and which are not. It applies to all employees with access to any of the organization's assets, and signing a form stating that you have read and accept it should be a condition of employment.

Developing it follows five steps: conduct a risk assessment, create the policy, distribute it, monitor compliance and enforce it consistently and fairly. A clear policy that is enforced can mitigate the organization's liability if an employee violates it and customer data is exposed. {#aup-ansvar}

The policy specifies its purpose and scope, the rules and the consequences of non-compliance. E-mail, the Internet and social media are regulated here:

| Area | Examples |
|---|---|
| General use | protecting the company's information, exercising good judgment about personal use |
| Security | mobile devices comply with the BYOD policy, passwords comply with the password policy, extreme caution with e-mail attachments |
| Unacceptable use: system and network activities {#otillåtet-system} | copying copyrighted material, revealing your password or allowing others to use your account, circumventing authentication |
| Unacceptable use: e-mail | harassment, spamming, forged e-mail headers |
| Blogging and social media | acceptable if it is done professionally and does not interfere with work; it is prohibited to harm the company's reputation or to attribute personal opinions to the company |

## Security incidents and CSIRTs {#säkerhetsincidenter-och-csirt}

Most organizations will experience an incident sooner or later. Procedures developed in advance prevent panic.

A **security incident** is any action that threatens one or more of six security services: confidentiality, integrity, availability, accountability, authenticity or reliability, the same six as in the definition of IT security management (see Lecture 2). In short: a violation or imminent threat of violation of the security policy, an AUP or standard security practices.

In large and medium-sized organizations, incident handling is the job of a **computer security incident response team (CSIRT)**. The users and networks the team serves are called its **constituency**. The team should:

1. detect incidents rapidly
2. minimize loss and destruction
3. mitigate the weaknesses that were exploited
4. restore the services

According to NIST, an incident response capability gives four benefits: you respond systematically, recover more quickly with smaller losses, use what you learn to prepare for the next incident and deal properly with legal issues. NIST also divides incidents into five categories:

| Category | What it means |
|---|---|
| Denial of service | normal use of the systems is prevented |
| Malicious code | malicious code infects a host |
| Unauthorized access | someone gains unauthorized access to a system |
| Inappropriate usage | usage that violates the AUP |
| Multiple component | two or more of the above in a single incident |

## The four steps of incident handling {#incidenthanteringens-fyra-steg}

| Step | What happens |
|---|---|
| 1. **Detecting** | users and staff report malfunctions and anomalous behavior, or automated tools raise an alarm |
| 2. **Triage** | all reports are received in one place, sorted and prioritized |
| 3. **Responding** | the incident is handled according to documented procedures |
| 4. **Documenting** | what happened is recorded, and the lessons are fed back into risk management |

**Detecting.** Staff should know whom to report to. The automated tools are system integrity verification tools (which check that critical files have not been changed), log analysis tools, IDS and IPS (see the chapters on intrusion detection and on firewalls and intrusion prevention).

**Triage.** All reports, whether by e-mail, helpdesk or IDS, go to a single point of contact. If needed, triage requests more information, determines whether the incident is new or part of an ongoing one and passes it on in priority order. {#triage}

**Responding.** The procedures should describe how to identify the cause and recover with as little harm as possible, for example by filtering traffic, patching and rebuilding systems. They should also identify the managers who make the critical decisions, such as disconnecting the organization from the Internet when a worm spreads via e-mail. The organization decides in advance when an incident should be reported to the police or a **CERT** (computer emergency response team). If the evidence is to be used in court, its collection and storage must be documented.

**Documenting.** Afterward, the organization identifies which vulnerability led to the incident, records what happened and reviews the risk assessment and the controls. An incident may be just bad luck, but more often it shows that the risk profile has changed. IT security management is thus a cycle; in the chapter on security controls, plans and procedures, incident handling is part of the follow-up. {#dokumentera}

**The same order as in Lecture 2.** There, **Detection and Analysis** is the first step, followed by containment, eradication and recovery. That Detection and Analysis comes first was the answer to one of last year's exam questions. The book does not use those terms, but there too detection comes first, and the four tasks of the CSIRT follow roughly the same order: detecting, limiting the damage, mitigating the weakness and restoring. {#samma-ordning}
`,
  boxes: {
    "bok17-personal": {
      keyPoints: [
        "Insiders: most serious computer crimes are committed by someone who has, or has recently had, legitimate access.",
        "Security awareness: for all employees; focuses attention (what) and works in the short term.",
        "Training: teaches skills (how) to those who use IT or have a functional role in IT systems.",
        "Education and certification: for those with specific security responsibilities; provides understanding (why) in the long term.",
        "Hiring: background checks, confidentiality agreements and job descriptions that state security responsibilities.",
        "During employment: least privilege, separation of duties, dual operator policy and mandatory vacations.",
        "Termination of employment: all access rights are removed and all equipment is returned.",
        "Acceptable use policy (AUP): how employees may use the organization's assets, including e-mail and social media.",
        "CSIRT: detects, sorts (triage), responds to and documents incidents; detection comes first.",
      ],
      pitfalls: [
        "Awareness focuses attention and applies to everyone; training teaches skills for a role; education provides understanding and is for security specialists.",
        "Separation of duties separates those who check from those who could misuse; dual operator policy requires two people for a task; least privilege is about how much access each person gets.",
        "Background checks and confidentiality agreements belong to hiring; removing access rights belongs to the termination of employment.",
        "Triage sorts and prioritizes incoming reports; it is neither the detection itself nor the response.",
        "Incident handling starts when the incident is detected; documentation and feedback into the risk assessment come last.",
      ],
    },
  },
};
