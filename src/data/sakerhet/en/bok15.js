// Kompendiet på engelska: kapitlet bok15 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok15",
  title: "Security controls, plans and procedures",
  lead: "What happens after the risk assessment: what kinds of controls there are, how to select them and write a security plan, and how the work is followed up once the controls are in place.",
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
  boxes: {
    "bok15-kontroller": {
      keyPoints: [
        "Security control: a measure that reduces risk by preventing a security violation, limiting the harm or discovering and reporting it; also called safeguard or countermeasure.",
        "Management controls: policies, planning, guidelines and standards that influence the selection of other controls.",
        "Operational controls: procedures carried out mainly by people, for example training and incident handling.",
        "Technical controls: security capabilities in hardware and software, for example access control and logging.",
        "The functions: supportive (a foundation other controls build on), preventative (prevent breaches) and detection and recovery (warn and restore).",
        "Residual risk: the risk that remains once the selected controls are in place; management chooses an acceptable level after a cost-benefit analysis.",
        "IT security plan: what will be done, with which resources, by whom and when, for each risk.",
        "Follow-up: maintenance, security compliance, change and configuration management, and incident handling.",
        "Change versus configuration management: one reviews a change before it is made, the other records what each system looks like and what has changed.",
      ],
      pitfalls: [
        "Class and function are two different classifications: management, operational and technical are classes; supportive, preventative and detection and recovery are functions.",
        "The book has three functions and no deterrence; the countermeasure matrix in Lecture 2 has four rows (deterrence, prevention, detection, remedies).",
        "Operational controls are carried out by people, technical controls by hardware and software. Physical and environmental protection counts as operational in the NIST list.",
        "Change management reviews a change before it is made; configuration management records what the systems look like and what has changed.",
        "Security compliance is an audit checking that the security plan is followed; maintenance keeps the controls working.",
      ],
    },
  },
};
