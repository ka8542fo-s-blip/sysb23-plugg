// Engelska versionen av Bokens kapitel 17 (bok17) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok17",
  label: "Book chapter 17",
  examArea: "Book questions",
  title: "Human resources security: awareness, training and incidents",
  lead: "People are both a major risk and part of the protection. The chapter covers how an organization trains, hires and manages its staff, and how it handles a security incident once one occurs.",
  sources: ["Stallings & Brown ch. 17 (pp. 903–941)"],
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
};

export const topic = {
  id: "bok17-personal",
  name: "Human resources security: awareness, training and incidents",
  summary: "Employees are involved in many incidents, knowingly or by mistake. The book builds learning in four levels, from awareness for everyone to education for security specialists. It gives each stage of employment a security objective and principles such as least privilege and separation of duties, and it regulates use with an acceptable use policy. Incidents are handled by a CSIRT in four steps: detecting, triage, responding and documenting.",
  keyPoints: [
    "Insiders: most serious computer crimes are committed by someone who has, or has recently had, legitimate access.",
    "Security awareness: for all employees; focuses attention (what) and has a short-term impact.",
    "Training: teaches skills (how) to those who use IT or have a functional role in IT systems.",
    "Education and certification: for those with specific security responsibilities; gives understanding (why) in the long term.",
    "Hiring: background checks, confidentiality and nondisclosure agreements, and job descriptions that state security responsibilities.",
    "During employment: least privilege, separation of duties, dual operator policy and mandatory vacations.",
    "Termination of employment: all access rights are removed and all equipment is returned.",
    "Acceptable use policy (AUP): how employees may use the organization's assets, including e-mail and social media.",
    "CSIRT: detects, sorts (triage), responds to and documents incidents; detection comes first.",
  ],
  pitfalls: [
    "Awareness focuses attention and applies to everyone; training teaches skills for a role; education gives understanding and is for security specialists.",
    "Separation of duties separates the person who checks from the person who could misuse the system; dual operator policy requires two people for a task; least privilege concerns how much access each person gets.",
    "Background checks and confidentiality agreements belong to hiring; removing access rights belongs to termination of employment.",
    "Triage sorts and prioritizes incoming reports; it is neither the detection itself nor the response.",
    "Incident handling starts with detecting the incident; documentation and feedback into the risk assessment come last.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Security awareness":
    "The lowest level of the learning continuum, for all employees: activities that explain and promote security, establish accountability and focus attention on security issues.",
  "Cybersecurity basics and literacy":
    "The level above awareness, for everyone who uses IT systems: secure practices and a universal baseline of terms and concepts that role-based training then builds on.",
  "Role-based security training":
    "Training for those who have a functional role in IT systems, for example developers and managers. Teaches skills specific to that role.",
  "Security education and certification":
    "The highest level of the learning continuum, for those with specific security responsibilities. Gives understanding and usually belongs to career development rather than to the organization's own programs.",
  "Acceptable use policy (AUP)":
    "A policy that describes how users are allowed to use the organization's assets, including e-mail, the Internet and social media. Employees sign a form stating that they will abide by it.",
  "Security incident":
    "An action that threatens confidentiality, integrity, availability, accountability, authenticity or reliability: a violation or imminent threat of violation of the security policy, an AUP or standard security practices.",
  "Incident response":
    "The procedures for responding to a security incident. The book describes four steps: detecting, sorting (triage), responding and documenting.",
  "Computer security incident response team (CSIRT)":
    "A team that handles security incidents for a defined group of users and networks (its constituency). It detects incidents, minimizes the damage, mitigates the weaknesses and restores the services.",
  "Triage":
    "The process of receiving, sorting and prioritizing information about incidents so that it is handled appropriately. Serves as the single point of contact for all reports.",
  "Separation of duties":
    "Dividing tasks among different people so that no one can bypass the process alone. Those who check for misuse should not themselves be able to commit it.",
  "Dual operator policy":
    "A personnel security principle under which certain tasks require two people. A related policy is two-person control, in which two employees approve each other's work.",
  "Mandatory vacations":
    "Compulsory vacation, in banks often at least five consecutive workdays, which helps expose employees involved in fraud or embezzlement.",
  "Negligent hiring":
    "The employer's liability, in some jurisdictions, when an employee harms a third party while acting as an employee. One reason to do thorough background checks.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // In the book's account of how an organization manages security incidents, which activity comes first?
  "sak-bok17-v05": [
    // Sorting and prioritizing the incoming reports
    "That is triage, which receives the reports once a potential incident has already been detected.",
    // Documenting the breach for future reference
    "Documentation comes last, once the incident has been handled, and the lessons are fed back into the risk assessment.",
    // Detecting the potential security incident
    "The incident must first be detected, by staff who report it or by tools such as IDS. This matches Lecture 2, where Detection and Analysis is the first step.",
    // Responding to the breach and restoring systems
    "The response, such as filtering traffic, patching and rebuilding systems, comes after detection and triage.",
  ],
  // Which level of the IT learning continuum must reach all employees, including those who do not use IT systems?
  "sak-bok17-01": [
    // Security awareness programs
    "Awareness must reach everyone, since topics such as physical security, visitors and social engineering concern all employees.",
    // Cybersecurity basics and literacy
    "Basics and literacy is for everyone who uses IT systems in any way, not for the employees who do not.",
    // Role-based security training
    "Role-based training is aimed at those who have a functional role in IT systems, for example developers and managers.",
    // Security education and certification
    "Education and certification is for those with specific security responsibilities and is usually outside the organization's own programs.",
  ],
  // According to the book, what is the most significant difference between security awareness and security training?
  "sak-bok17-02": [
    // Awareness teaches skills; training directs attention to issues
    "It is the other way around: training teaches skills, and awareness directs attention to issues.",
    // Awareness directs attention to issues; training teaches skills
    "Awareness directs attention to an issue (what); training teaches how to perform a specific task (how).",
    // Awareness is only for IT staff; training is for every employee
    "It is the other way around: awareness must reach all employees, while training is for those who use IT or have an IT role.",
    // Awareness builds long-term insight; training gives quick facts
    "Long-term insight (why) is education. Awareness has a short-term impact and training an intermediate one.",
  ],
  // Which personnel security principle says that one person should not have both security access and audit responsibilities?
  "sak-bok17-03": [
    // Least privilege
    "Least privilege gives each person the minimum access necessary to do their job. It does not divide checking and doing between people.",
    // Dual operator policy
    "Dual operator policy requires two people for certain tasks. It is about performing a task together, not about separating audit from access.",
    // Mandatory vacations
    "Mandatory vacations help expose fraud and embezzlement.",
    // Separation of duties
    "Those who check for misuse should not themselves be able to commit it. Otherwise the same person could violate the policy and cover up the audit trail.",
  ],
  // From a security point of view, which action belongs to the termination of employment?
  "sak-bok17-04": [
    // Removing the person from all authorized access lists
    "On termination of employment, all access rights are removed and all equipment is returned. For IT personnel, someone also checks that no rogue admin accounts were created.",
    // Checking the person's criminal and credit records
    "Criminal record and credit checks belong to hiring, and then only for sensitive positions.",
    // Signing a confidentiality and nondisclosure agreement
    "The confidentiality and nondisclosure agreement is part of the employment agreement and is signed when the person is hired.",
    // Requiring at least five consecutive days of vacation
    "Mandatory vacations are a principle during employment, to expose fraud.",
  ],
  // Which of these does a typical acceptable use policy (AUP) list as unacceptable use?
  "sak-bok17-05": [
    // Blogging in a professional and responsible way
    "Blogging is acceptable if it is done professionally and does not interfere with work. What is prohibited is harming the company's reputation.",
    // Personal use of systems within reasonable limits
    "Personal use is allowed as long as the employee exercises good judgment about what is reasonable.",
    // Opening e-mail attachments with great caution
    "Extreme caution with e-mail attachments is a requirement in the policy, not something prohibited.",
    // Letting a colleague log in with your own account
    "Revealing your password or allowing others to use your account is unacceptable use of systems and networks.",
  ],
  // In computer security incident handling, what does the triage function do?
  "sak-bok17-06": [
    // Scans critical system files for unauthorized changes
    "That is what system integrity verification tools do, one of the automated tools for detecting incidents.",
    // Receives, sorts and prioritizes all incoming reports
    "Triage is the single point of contact for all reports. It determines whether an incident is new or ongoing and passes it on in priority order.",
    // Is the group of users and networks a CSIRT serves
    "The users, sites and networks that a CSIRT serves are called its constituency.",
    // Collects evidence so that it is admissible in court
    "Collecting evidence is part of the response, and the collection must be carefully documented if the evidence is to be used in court.",
  ],
  // According to the book, what should happen after a security incident has been handled?
  "sak-bok17-07": [
    // Delete the collected evidence once systems are restored
    "The evidence may be needed if the incident is reported to the police, and then its collection and storage must be documented.",
    // Report every incident to the police and to a CERT
    "The organization decides in advance when a report to the police or a CERT is appropriate; not every incident is reported.",
    // Feed the lessons back into risk assessment and controls
    "The vulnerability behind the incident is identified, what happened is documented, and the risk assessment and controls are reviewed. IT security management is a cycle.",
    // Close the case, since most incidents are one-off events
    "An incident may be just bad luck, but more often it shows that the organization's risk profile has changed.",
  ],
  // According to the book, why should an organization enforce its acceptable use policy consistently and fairly?
  "sak-bok17-08": [
    // So that employees never need security awareness training
    "The AUP and awareness complement each other; the awareness program must be ongoing.",
    // Because the AUP fully replaces the organization's security policy
    "The AUP is part of the security policy, not a replacement for it.",
    // It can reduce the organization's liability if a breach occurs
    "A clear policy that is enforced can reduce the organization's liability if an employee violates it and, for example, customer data is exposed.",
    // So that only the IT department has to read and sign it
    "The AUP applies to all employees with access to the organization's assets, and signing it should be a condition of employment.",
  ],
};
