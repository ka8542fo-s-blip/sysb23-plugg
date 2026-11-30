// Kompendiet på engelska: kapitlet bok14 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok14",
  title: "IT security management and risk assessment",
  lead: "How an organization moves from objectives and a security policy to an assessment of its risks, the four ways to carry out that assessment, and what can be done with a risk that is too high.",
  body: `
## The core {#kärnan}

- **IT security management** answers three questions: what assets must be protected, how are they threatened, and what can we do about it, at a reasonable cost?
- The process is repeated in a cycle, which ISO 27005 describes as **Plan-Do-Check-Act**.
- It starts from the organization's **objectives, strategies and security policy** and needs support from senior management.
- The risk assessment can be done in **four ways**: baseline, informal, detailed risk analysis and combined. Combined is the most cost-effective for most organizations.
- The detailed analysis weighs **likelihood** against **consequence** to give a level of risk and collects the results in a **risk register**.
- A risk that is too high can be **treated** in five ways: acceptance, avoidance, transfer, reduce consequence and reduce likelihood.

## IT security management as a process {#it-security-management-som-process}

The book's definition is in Lecture 2 and was the answer to one of last year's exam questions: a formal process that gives an organization's assets *appropriate* levels of security. The book adds the steps:

1. Determine the objectives, strategies and policies for IT security.
2. Carry out a risk assessment of the threats to the assets.
3. Select controls that protect the assets cost-effectively.
4. Write plans and procedures to implement them.
5. Implement the controls, with training and security awareness.
6. Monitor that the controls keep working.
7. Detect and react to incidents.

The process must be **repeated**, because both technology and the risk environment change quickly. This chapter covers the first two steps; the rest are in the chapter on security controls, plans and procedures.

**The standards** collect best practice, and auditors increasingly require that they are followed. ISO has gathered its standards in the **ISO 27000 series**, with more than 40 standards:

| Standard | Content |
|---|---|
| **ISO/IEC 27000** | overview and vocabulary for the series |
| **ISO/IEC 27001** {#iso-27001} | the requirements for an **information security management system (ISMS)**: how it is implemented, operated, monitored and improved |
| **ISO/IEC 27002** | a **code of practice** with best-practice security controls (formerly known as ISO 17799) |
| **ISO/IEC 27005** | guidelines for information security risk management; supersedes parts of the older **ISO 13335** |

NIST's equivalents include **SP 800-30** on risk assessment and **SP 800-53** with security controls. ISO 31000 and NIST's Cybersecurity Framework are covered in Lecture 2.

## Plan-Do-Check-Act {#plan-do-check-act}

ISO 31000 stresses that risk management is iterative, and ISO 27005 applies this to information security:

| Step | What is done |
|---|---|
| **Plan** | establish the policy, objectives and procedures, carry out the risk assessment and plan the risk treatment: select controls or accept the risk |
| **Do** {#pdca-do} | implement the risk treatment plan, that is, put the controls in place |
| **Check** | monitor the plan and keep it up to date |
| **Act** | improve the process after incidents, reviews or changes |

Then the cycle starts again.

## The organization's objectives and security policy {#organisationens-mål-och-säkerhetspolicy}

| Concept | Identifies |
|---|---|
| **Security objectives** {#mål-strategier-policy} | what IT security outcomes should be achieved |
| **Security strategies** | how the objectives will be met |
| **Organizational security policy** | what needs to be done: the objectives, the strategies and the process for achieving them |

The objectives are based on the role IT plays in the organization: which decisions depend on the data being accurate and available, and what would a security failure cost?

The policy is most often a set of documents. Among other things, it should cover scope and purpose, legal requirements, the security requirements, who is responsible for what, how risk is managed, training, information classification, continuity planning, incident handling and how the policy is reviewed. The list is broader than the three parts covered in Lecture 2. That the policy states objectives and responsibilities was the answer to one of last year's exam questions.

The policy needs the full support of senior management; otherwise security gets too few resources. Overall responsibility should be assigned to a single person, the **organizational IT security officer**. Larger organizations also have **IT project security officers** for major projects and systems. {#ledningens-stöd}

## Four approaches to risk assessment {#fyra-angreppssätt-för-riskbedömning}

Examining every asset and every conceivable risk is impossible, and not all risks can be eliminated. Instead, resources are spent in proportion to what a risk could cost and how likely it is. ISO 13335 describes four approaches:

| Approach | How it works | Suitable for |
|---|---|---|
| **Baseline approach** | a basic level of controls taken from standards and industry best practice | small organizations with limited resources |
| **Informal approach** | experts or consultants carry out a pragmatic analysis without a formal process | small and medium-sized organizations where IT is not essential |
| **Detailed risk analysis** | a formal, structured analysis of assets, threats, vulnerabilities and risks | government organizations and critical infrastructure, where the law often requires it, and large organizations with critical IT |
| **Combined approach** | baseline everywhere; a high-level analysis identifies the key systems, which get an informal and then a detailed analysis | most organizations |

| Approach | Advantage | Disadvantage |
|---|---|---|
| Baseline {#baseline-nackdel} | cheap; the same measures work on many systems | gives no consideration to the organization's own risk exposure; the level may be set too high or too low |
| Informal | quick and cheap; more accurate than baseline | risks may be missed, and the results may be skewed by the analysts' views |
| Detailed | the most thorough, and gives the strongest justification for the costs | costs a lot of time, resources and expertise, and protection may be delayed |
| Combined | reasonable protection quickly, and resources go where they are needed | if the high-level analysis is wrong, key systems may remain vulnerable for some time |

**ISO 13335 considers the combined approach the most cost-effective for most organizations.** {#combined}

The **Detailed Risk Approach** in Lecture 2 is the same thing as the book's detailed risk analysis. The book names the same standards for it: ISO 27005, ISO 31000, NIST SP 800-30 and SASN13, which in the book is a handbook on security risks from Standards Australia and Standards New Zealand.

## The detailed risk analysis {#den-detaljerade-riskanalysen}

The steps resemble the four steps of risk assessment in Lecture 2, but the book starts with the context:

| Step | What is done |
|---|---|
| 1. **Context and system characterization** | determine the basic parameters and identify the assets |
| 2. **Identification of threats and vulnerabilities** | who or what could harm the asset, and how? |
| 3. **Analyze risks** | determine likelihood, consequence and level of risk; document them in a risk register |
| 4. **Evaluate risks** | compare the level of risk with what the organization accepts |
| 5. **Risk treatment** | decide what to do with the risks that are too high |

**The context.** The organization's risk exposure, its legal requirements and the boundaries of the analysis are determined. Senior management defines the organization's **risk appetite**, the level of risk the organization views as acceptable. A bank often wants low risk, while a manufacturer with a new product may take greater risks to gain a competitive advantage. {#risk-appetite}

**The assets.** An **asset** is anything that has value to the organization and needs to be protected: hardware, software, data, documentation and people. The security experts interview staff to find the most important ones.

**The basic terms** (compare the chapter on basic concepts):

| Term | Meaning |
|---|---|
| **Threat** | the potential for a **threat source** to exploit a vulnerability in an asset and harm its owner |
| **Vulnerability** | a flaw or weakness in an asset's design, implementation or operation that a threat could exploit |
| **Risk** {#risk-definition} | the likelihood that a threat exploits a vulnerability, combined with how severe the consequences are |
| **Control** | a measure that makes vulnerabilities harder to exploit (see the chapter on security controls, plans and procedures) |

A vulnerability does no harm by itself: **it is the combination of a threat and a vulnerability that creates a risk.** A threat source may be natural, such as fire or flood (see the chapter on physical and infrastructure security), or human-made, and deliberate or accidental.

## Likelihood, consequence and level of risk {#likelihood-consequence-och-risknivå}

Ideally, risk would be calculated as probability × cost, but exact values are rarely available, especially for intangible assets. That is why **qualitative ratings** are used, and the goal becomes to rank the risks. Existing controls are taken into account.

| | **Likelihood** | **Consequence** |
|---|---|---|
| Indicates | how likely it is that the threat occurs and causes harm | how hard the organization is hit if it occurs |
| Scale | Rare, Unlikely, Possible, Likely, Almost Certain | Insignificant, Minor, Moderate, Major, Catastrophic, Doomsday |
| Assessed by {#bedöms-av} | the risk analyst | the asset owners and management |

- **Consequence is independent of likelihood.** A rare threat with severe consequences is still a risk.
- The consequence concerns **the whole organization**, not just the system. A server destroyed by fire is a minor inconvenience if the data exist elsewhere, but a catastrophe if it held the only copies.
- The consequence scale is the same as in Lecture 2, and more detailed than the three levels of FIPS 199 in the chapter on basic concepts.

**Level of risk.** A table combines the two into **Extreme, High, Medium or Low**. Extreme requires management at director level, High requires management attention, Medium needs existing monitoring procedures, and Low only routine procedures. Rare with the consequence Doomsday gives Extreme; Almost Certain with the consequence Insignificant gives High.

**Risk register.** The results are collected in a **risk register**, one row per risk: asset, threat/vulnerability, existing controls, likelihood, consequence, level of risk and risk priority, with the highest risks first.

## Evaluating and treating the risks {#bedöma-och-behandla-riskerna}

Risks below the level the organization accepts are accepted with no further action; those above it must be treated. Priority is about more than the level of risk: the cheap and quick fixes are often done first. A low risk with a costly treatment is rarely worth treating, a high risk with a cheap treatment should be treated, and in between, it comes down to a business decision.

| Alternative | Means |
|---|---|
| **Risk acceptance** | management accepts a higher risk than normal, usually because treatment costs too much, and takes responsibility if the risk occurs |
| **Risk avoidance** | the organization does not proceed with the activity or system that creates the risk |
| **Risk transfer** | responsibility is shared with a third party, through insurance, a contract or a partnership |
| **Reduce consequence** {#reduce-consequence} | the damage is smaller and recovery is quick: off-site backup, a disaster recovery plan, data replicated over multiple sites |
| **Reduce likelihood** | the vulnerability becomes harder to exploit: firewalls, access tokens, password rules |

For the last two, controls are selected. How that is done, and what residual risk is, are covered in the chapter on security controls, plans and procedures. Do not confuse these alternatives with the countermeasure matrix in Lecture 2 (deterrence, prevention, detection, remedies).

## The Silver Star Mines example {#exemplet-silver-star-mines}

The book's fictional mining company has connected the control systems for its mining operations (SCADA) to its intranet.

- The company chose a **combined approach**: baselines everywhere and a formal assessment of the key systems.
- The SCADA network got Rare and Major, which gives High. The stored data got Possible and Major, which gives Extreme.
- Even so, management put SCADA first, because an attack could cost lives. **The priority is management's decision.**
- The risk to e-mail was shared with the parent company's IT group, which manages the mail gateway.
`,
  boxes: {
    "bok14-riskhantering": {
      keyPoints: [
        "IT security management: a cyclical process that determines what assets must be protected, how they are threatened and what can be done about it.",
        "Plan-Do-Check-Act: plan, implement the risk treatment, monitor and improve, then start again.",
        "ISO 27000 series: 27001 sets out the requirements for an ISMS, 27002 is a code of practice with controls, 27005 covers risk management.",
        "Objectives, strategies and policy: what should be achieved, how it will be met and what needs to be done.",
        "Four approaches: baseline, informal, detailed risk analysis and combined; combined is the most cost-effective for most organizations (ISO 13335).",
        "Detailed risk analysis: context and assets, threats and vulnerabilities, analysis of the risk, evaluation and treatment.",
        "Likelihood and consequence: five steps from Rare to Almost Certain and six from Insignificant to Doomsday give the level of risk Extreme, High, Medium or Low.",
        "Risk register: asset, threat and vulnerability, existing controls, likelihood, consequence, level of risk and priority.",
        "Risk treatment: acceptance, avoidance, transfer, reduce consequence and reduce likelihood.",
      ],
      pitfalls: [
        "Detailed Risk Approach (Lecture 2) and detailed risk analysis (the book) are the same thing, but the approach recommended for most organizations is combined.",
        "Likelihood is assessed by the risk analyst; consequence by the asset owners and management.",
        "Backup and a disaster recovery plan reduce the consequences (reduce consequence); firewalls and password rules reduce the likelihood (reduce likelihood).",
        "Insurance is risk transfer, not risk acceptance; not proceeding with the system at all is risk avoidance.",
        "The five risk treatment alternatives are not the countermeasure matrix (deterrence, prevention, detection, remedies).",
      ],
    },
  },
};
