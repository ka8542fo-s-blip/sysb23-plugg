// Engelska versionen av Bokens kapitel 15 (bok15) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok15",
  label: "Book chapter 15",
  examArea: "Book questions",
  title: "Security controls, plans and procedures",
  lead: "What happens after the risk assessment: what kinds of controls there are, how to select them and write a security plan, and how the work is followed up once the controls are in place.",
  sources: ["Stallings & Brown ch. 15 (pp. 831–866)"],
  body: `
## The core {#kärnan}

- **A security control** (also **safeguard** or **countermeasure**) is a measure that reduces risk: it prevents a security violation, limits the harm or discovers and reports the violation.
- **Controls are selected after the risk assessment.** The chapter covers the later stages of IT security management: selecting controls, writing a plan, implementing it and following it up.
- **Two classifications:** three classes (management, operational, technical) and three functions (supportive, preventative, detection and recovery).
- **The selection is a trade-off** between cost and risk reduction. The risk that remains is called **residual risk**, and management must decide on it.
- **The selected controls** are written into an **IT security plan**, implemented together with training and followed up through maintenance, security compliance, change and configuration management, and incident handling.

## Where the controls come in {#var-kontrollerna-kommer-in}

The book's definition of IT security management lists the steps of the process (see Lecture 2; the definition was the answer to one of last year's exam questions). The chapter on IT security management and risk assessment covers the first steps: objectives, strategies and policy, and the risk assessment itself. This chapter covers the rest:

| Step | What happens |
|---|---|
| Selecting controls | for each risk needing treatment, controls are selected that give cost-effective protection |
| Writing the plan | an IT security plan states what will be done, with which resources and by whom |
| Implementing | the controls are put in place, together with training and security awareness |
| Following up | the controls are maintained and reviewed, changes are checked and incidents are handled |

The process is cyclic. Implementation is the do stage of the plan-do-check-act model, and the follow-up can lead back to earlier stages. For example, if computers are infected by a virus, the risk assessment, the choice of controls and the way they were implemented may need to be reviewed.

## What a security control is {#vad-en-security-control-är}

The book defines a control as an "action, device, procedure, or other measure" that reduces risk in one of three ways: {#control-definition}

1. it eliminates or prevents a security violation
2. it minimizes the harm the violation can cause
3. it discovers and reports the violation, so that corrective action can be taken

The terms control, safeguard and countermeasure are used interchangeably. Some controls address several risks at the same time, which makes them particularly cost-effective.

Lists of controls are found in standards such as **ISO 27002**, which is generally regarded as the primary list, and **NIST SP 800-53**.

The book classifies controls in two ways at once: by class and by function.

## Three classes {#tre-klasser}

| Class | Concerned with | Examples of control families in NIST SP 800-53 |
|---|---|---|
| **Management controls** {#management} | security policies, planning, guidelines and standards that influence the selection of operational and technical controls; issues that management needs to address | risk assessment, planning, program management, supply chain risk management |
| **Operational controls** {#operational} | the correct implementation and use of policies and standards, consistency in security operations and the correction of deficiencies; procedures carried out mainly by **people**, not by systems | awareness and training, configuration management, contingency planning, incident response, maintenance, personnel security, physical and environmental protection |
| **Technical controls** {#technical} | the correct use of the security capabilities in **hardware and software** | access control, identification and authentication, audit and accountability, system and communications protection |

One way to tell them apart:

- **Management** governs what is to be protected and how controls are selected, for example through the security policy.
- **Operational** is what the staff do, for example training and incident handling.
- **Technical** is what the systems do, for example access control and logging.

A control can have features of several classes. Note that physical and environmental protection counts as operational in the NIST list, while encryption belongs to system and communications protection, that is, the technical controls. That encryption is not a physical control was the answer to one of last year's exam questions (see Lecture 2).

## Three functions {#tre-funktioner}

Each class can include controls with three different functions:

| Function | What it does |
|---|---|
| **Supportive controls** {#supportive} | pervasive, generic, underlying technical capabilities that are interrelated with and used by many other controls |
| **Preventative controls** | prevent security breaches from occurring, by inhibiting attempts to violate security policy or exploit a vulnerability |
| **Detection and recovery controls** | respond to a breach: they warn of violations or attempted violations and provide means to restore the resources that were lost |

- There are three functions, not four: detection and recovery form a single category.
- The book has no deterrence category, unlike the countermeasure matrix in Lecture 2 (deterrence, prevention, detection, remedies).
- Class and function are different things. A technical control can be preventative, and an operational control can be detection and recovery.

## Selecting controls and residual risk {#att-välja-kontroller-och-residual-risk}

For each risk needing treatment, the risk assessment produces a list of recommended controls (see the chapter on IT security management and risk assessment). They must be compatible with the organization's systems and policies, and legal requirements may guide the selection. Each control is assessed in two ways:

| Assessment | The question |
|---|---|
| **Feasibility** | Can it be implemented? Is it technically compatible with existing systems, what is its operational impact, and will users accept it? |
| **Effectiveness** | What does it cost compared with how much it reduces the risk? |

A new or enhanced control reduces the risk in three ways:

- lower **likelihood** through fewer vulnerabilities in the system
- lower **likelihood** through reduced capability and motivation of the threat source
- lower **consequence** through less harm if the threat occurs anyway

There are rarely enough resources for everything. Management therefore conducts a **cost-benefit analysis**, qualitative or quantitative, which must show that the cost is justified by the reduction in risk. It considers the impact of implementing the control, the impact of not implementing it, and what the control costs. Four rules of thumb guide the selection:

| If the control ... | ... do this |
|---|---|
| reduces the risk more than needed | choose a less expensive alternative |
| costs more than the risk reduction is worth | choose a different alternative |
| does not reduce the risk enough | use more or different controls |
| reduces the risk enough and is the most cost-effective | use it |

**Residual risk** is the risk that remains once the selected controls are in place. The goal is an acceptable level of risk, not zero risk. The cost of a control is easy to work out, but the cost of not implementing it is unclear. The final choice is therefore a business decision, in which management also decides on the remaining risk. {#residual-risk}

## Plan and implementation {#plan-och-implementering}

An **IT security plan** is a document that states what will be done, what resources are needed and who will be responsible. The goal is to correct the deficiencies in the organization's risk profile in a timely manner. According to NIST SP 800-30, the plan should include: {#security-plan}

- the risks (asset/threat/vulnerability combinations)
- recommended controls from the risk assessment
- the priority of each risk
- selected controls, based on the cost-benefit analysis
- the resources needed
- responsible personnel
- start and end dates
- maintenance requirements and other comments

These details are summarized in an **implementation plan**, one table per risk. In the book's example, the risk is a hacker attack on the Internet router. The selected controls are neither costly nor difficult to implement, for example disabling external telnet access and requiring strong admin passwords, and the staff are trained in the new procedures.

The responsible personnel then carry out the plan: they change configurations, upgrade, install new systems and write new procedures. Even technical controls need procedures to be used correctly.

The organization's **security officer** checks that

- costs and resources stay within the set bounds
- the controls are implemented as the plan specifies, so that the intended reduction in risk is achieved
- the controls are operated and administered as they should be

When everything is complete, management authorizes the system for operational use, either informally or, especially in government organizations, through a formal **accreditation** in which an external body verifies the system.

**Security awareness and training** is an essential part of implementation: general security awareness for all personnel and specific training for those who work with particular systems and controls.

## Follow-up {#uppföljning}

The process does not end when the controls are in place. Without monitoring, the likelihood of a security breach increases greatly. Yet the follow-up is often the stage that receives the least attention. It has four aspects:

| Aspect | What it does |
|---|---|
| **Maintenance** | the controls are reviewed periodically to verify that they function as intended, upgraded when new requirements arise and protected against the effects of system changes; new threats and vulnerabilities are watched for. Log analysis gives a baseline of normal activity to compare against when handling incidents. |
| **Security compliance** | an **audit** that checks that the security plan is followed: that policies and plans exist, that suitable controls were chosen and that they are maintained and used correctly. Done internally or externally, often using checklists. |
| **Change and configuration management** | reviews changes to the systems and keeps track of their configuration (see the next section) |
| **Incident handling** | the procedures for responding to a security incident |

The goal of maintenance is that the organization's risk exposure remains as chosen. Someone must be responsible, and usually the organization's security officer coordinates the work.

Incident handling is covered in Lecture 2 as the third part of the security policy. There, **Detection and Analysis** is the first step, which was the answer to one of last year's exam questions.

## Change management and configuration management {#change-management-och-configuration-management}

| | **Change management** | **Configuration management** |
|---|---|---|
| The question | what happens if we make this change? | what does each system look like, and what has changed? |
| What it does {#change-config-gör} | reviews proposed changes, before they are implemented, for their implications for both security and operations | keeps records of each system's configuration, with the hardware and software versions, and of the changes |
| Used for | approving, testing and documenting changes | restoring systems after a failure and seeing which patches and upgrades are relevant to a particular system |

Both are general systems administration processes that affect security. They therefore overlap IT security management and must interact with it.

Changes can result from, for example, user requests, new threats or patches from vendors. Two difficult situations:

- **Patches:** testing a patch first takes time and leaves the vulnerability open in the meantime. Installing it right away gives faster protection but can cause other parts of the system to stop working. Management must decide whether availability or security has higher priority. {#patchar}
- **Changes that reduce security:** sometimes business needs require a change that makes the system less secure. In that case the reasons, the consequences for security and management's authorization must be documented.

In a formal process, every change is documented and tested before it is implemented, and the related documentation is updated.
`,
};

export const topic = {
  id: "bok15-kontroller",
  name: "Security controls, plans and procedures",
  summary: "A security control reduces risk by preventing a security violation, limiting the harm or discovering it. Controls are divided into three classes (management, operational, technical) and three functions (supportive, preventative, detection and recovery). They are selected through a trade-off between cost and risk reduction, written into an IT security plan, implemented with training and followed up with maintenance, security compliance, change and configuration management, and incident handling.",
  keyPoints: [
    "Security control: a measure that reduces risk by preventing a violation, limiting the harm or discovering and reporting it; also called a safeguard or countermeasure.",
    "Management controls: policies, planning, guidelines and standards that influence the selection of other controls.",
    "Operational controls: procedures carried out mainly by people, for example training and incident handling.",
    "Technical controls: security capabilities in hardware and software, for example access control and logging.",
    "The functions: supportive (a foundation that other controls build on), preventative (prevent breaches) and detection and recovery (warn and restore).",
    "Residual risk: the risk that remains after the selected controls; management chooses an acceptable level after a cost-benefit analysis.",
    "IT security plan: what will be done, with which resources, by whom and when, for each risk.",
    "The follow-up: maintenance, security compliance, change and configuration management, and incident handling.",
    "Change versus configuration management: the first reviews a change before it is made; the second records what each system looks like and what has changed.",
  ],
  pitfalls: [
    "Class and function are two different classifications: management, operational and technical are classes; supportive, preventative, and detection and recovery are functions.",
    "The book has three functions and no deterrence; the countermeasure matrix in Lecture 2 has four rows (deterrence, prevention, detection, remedies).",
    "Operational controls are carried out by people, technical controls by hardware and software. Physical and environmental protection counts as operational in the NIST list.",
    "Change management reviews a change before it is made; configuration management records what the systems look like and what has changed.",
    "Security compliance is an audit of whether the security plan is followed; maintenance keeps the controls working.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Security control (safeguard, countermeasure)":
    "An action, device, procedure, or other measure that reduces risk by preventing a security violation, limiting the harm or discovering and reporting it.",
  "Management control":
    "Controls that focus on security policies, planning, guidelines and standards and influence the selection of operational and technical controls, for example risk assessment and planning.",
  "Operational control":
    "Controls that ensure that policies and standards are correctly implemented and used, and that are carried out mainly by people, for example training, incident handling and physical protection.",
  "Technical control":
    "Controls that involve the correct use of the security capabilities in hardware and software, for example access control, authentication and logging.",
  "Supportive control":
    "Pervasive, generic, underlying technical capabilities that many other controls build on and use.",
  "Preventative control":
    "A control that prevents security breaches from occurring, by inhibiting attempts to violate security policy or exploit a vulnerability.",
  "Detection and recovery control":
    "A control that responds to a security breach: it warns of violations or attempted violations and provides means to restore lost resources.",
  "IT security plan":
    "A document that states what will be done to correct deficiencies in the risk profile, what resources are needed, who is responsible and when it will happen.",
  "Implementation plan":
    "A table that summarizes the security plan for each risk: level of risk, recommended and selected controls, priority, resources, responsible persons and dates.",
  "Security compliance":
    "An audit of whether the organization follows its security plan: that policies and plans exist, and that suitable controls were chosen and are maintained and used correctly.",
  "Change management":
    "The process that reviews proposed changes to systems, before they are implemented, for their implications for security and operations.",
  "Configuration management":
    "The process that keeps track of each system's configuration, with the hardware and software versions, and of the changes to it. Needed to restore systems and to know which patches are relevant.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // How does the book define a security control (safeguard)?
  "sak-bok15-01": [
    // A measure reducing risk by preventing, limiting or reporting a breach
    "A control is an action, device or procedure that prevents a violation, minimizes the harm or discovers and reports it.",
    // A document stating what will be done, with which resources and by whom
    "That is an IT security plan, which describes how the selected controls will be implemented.",
    // An audit that checks whether the organization follows its security plan
    "That is security compliance, one aspect of the follow-up.",
    // The level of risk that remains once the chosen measures are in place
    "That is residual risk, the risk that remains after the controls.",
  ],
  // What characterizes operational controls?
  "sak-bok15-02": [
    // Security functions built into the hardware and software in use
    "Those are technical controls, which rely on security capabilities in the systems.",
    // Policies and standards that guide the choice of other controls
    "Those are management controls, which influence the selection of operational and technical controls.",
    // Generic capabilities that many other controls are built upon
    "Those are supportive controls, a function and not a class.",
    // Procedures carried out mainly by people rather than by systems
    "Operational controls ensure that policies are correctly implemented and used, and they are carried out mainly by people.",
  ],
  // Access control, identification and authentication, and audit and accountability are control families in which class?
  "sak-bok15-03": [
    // Management controls
    "Management controls include, for example, risk assessment, planning and program management.",
    // Operational controls
    "Operational controls include, for example, awareness and training, incident response, and physical and environmental protection.",
    // Technical controls
    "All three rely on security capabilities in hardware and software and count as technical controls in NIST SP 800-53.",
    // Preventative controls
    "Preventative is a function found within all three classes, not a class in itself.",
  ],
  // In the book's categories, what is a supportive control?
  "sak-bok15-04": [
    // A control that blocks attempts to exploit a vulnerability
    "That is a preventative control, which prevents the breach from occurring.",
    // A generic capability that many other controls rely upon
    "Supportive controls are pervasive, underlying capabilities that are interrelated with and used by many other controls.",
    // A control that warns of a breach and restores lost resources
    "That is a detection and recovery control.",
    // A policy or standard that steers the choice of other controls
    "That describes management controls, a class and not a function.",
  ],
  // In the selection of controls, what is meant by residual risk?
  "sak-bok15-05": [
    // The risk level measured before any new controls are chosen
    "That is the starting point from the risk assessment. Residual risk is what remains after the controls.",
    // The risk that is shared with a third party such as an insurer
    "That is risk transfer, a different way of treating a risk than implementing controls.",
    // The risk remaining after the selected controls are in place
    "Management selects the controls that give an acceptable level of risk and decides on the risk that remains.",
    // The share of risk that a control removes when fully in place
    "That is the risk reduction, which is weighed against the cost in the cost-benefit analysis.",
  ],
  // According to the book, what does an IT security plan document?
  "sak-bok15-06": [
    // What will be done, the resources needed and who is responsible
    "The plan also covers the risks, priority, selected controls, dates and maintenance requirements.",
    // The hardware and software versions installed on each system
    "That is configuration management, one aspect of the follow-up.",
    // Whether the organization's controls follow its security plan
    "That is checked in security compliance, an audit carried out afterwards.",
    // How incidents are detected, analysed, contained and recovered from
    "Those are the steps of incident response (see Lecture 2), not the contents of an IT security plan.",
  ],
  // What is configuration management concerned with?
  "sak-bok15-07": [
    // Reviewing proposed changes for their effect on systems
    "That is change management, which reviews a change before it is implemented.",
    // Tracking each system's configuration and the changes to it
    "Configuration management records hardware and software versions, so that systems can be restored and the relevant patches can be found.",
    // Auditing whether the organization follows its security plan
    "That is security compliance.",
    // Checking periodically that controls still work as intended
    "That is maintenance of the controls.",
  ],
  // If patches are applied without testing them first, what must management weigh, according to the book?
  "sak-bok15-08": [
    // Whether confidentiality or integrity has the higher priority
    "The question is not about those two. Untested patches can make other things stop working, while testing leaves the vulnerability open longer.",
    // Whether to accept the risk or to transfer it to an insurer
    "Risk acceptance and risk transfer are ways of treating a risk (see the chapter on IT security management and risk assessment), not the patch issue.",
    // Whether to use technical or operational controls instead
    "The choice of class is not the issue; a patch is a change that change management reviews.",
    // Whether availability or security has the higher priority
    "Installing right away gives faster protection but can cause failures and loss of functionality, so management decides which has higher priority.",
  ],
  // Security policies, planning, guidelines and standards that steer the choice of other controls belong to which class of control?
  "sak-bok15-09": [
    // Management controls
    "Management controls concern the issues that management needs to address, such as the security policy, and they influence the selection of operational and technical controls.",
    // Operational controls
    "Operational controls are procedures carried out mainly by people, such as training and incident handling.",
    // Technical controls
    "Technical controls rely on security capabilities in hardware and software, such as access control and logging.",
    // Supportive controls
    "Supportive is a function, not a class: underlying technical capabilities that other controls build on.",
  ],
};
