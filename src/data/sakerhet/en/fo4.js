// Kompendiet på engelska: kapitlet fo4 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "fo4",
  title: "Digital ethics: responsibility, accountability and AI governance",
  lead: "How the ethics of computing has grown from cybernetics to AI governance, what six high-profile cases show, and which principles and frameworks are meant to make technology responsible.",
  body: `
> **It is uncertain whether lecture 4 is part of the exam.** It may belong to the seminar in Responsible business development (Ansvarsfull verksamhetsutveckling). Prioritize lectures 1 and 2, the guest lecture and the focus chapters. {#osakert}

## The core {#kärnan}

- **Digital ethics** is about the relationship between technology and ethics: the moral implications technology has for society and for human rights such as privacy.
- **The question has shifted:** from whether something can be built to what moral and societal consequences it has.
- **Six cases** show what is at stake: Cambridge Analytica, Amanda Todd, COMPAS, deepfakes, ChatGPT's hallucinations and autonomous vehicles.
- **Four principles** are meant to make technology development responsible: transparency, fairness, privacy by design and accountability.
- **Three governance frameworks** differ from one another: the EU AI Act, the OECD AI Principles and IEEE Ethically Aligned Design.
- **AREA** (Anticipate, Reflect, Engage, Act) is a practical framework for responsible innovation.

## What digital ethics is {#vad-digital-etik-är}

Digital ethics explores the relationship between technological advancements and ethical considerations, with an emphasis on the moral implications of technology for society. It serves as a critical framework for evaluating how emerging technologies affect human rights, such as privacy. That makes it crucial for social justice. {#definition}

The lecture was given by Miranda Kajtazi on 25 November 2026, with reference to the guest lecturer Erdelina Kurti of Linnaeus University.

## The history {#historiken}

The lecture goes through digital ethics era by era:

| Era | What happened |
|---|---|
| 1940s–1960s {#wiener} | Early computing ethics emerges, with Norbert Wiener's work on **cybernetics** and the social implications of technology. |
| 1970s–1980s {#acm} | Privacy concerns about databases lead to the **ACM Code of Ethics**, with guidelines for ethical computing practices. |
| 1990s {#cyberetik} | The internet boom gives rise to **cyber ethics**: discussions about online behavior, digital rights and the responsibilities of internet users and providers. |
| 2000s {#sociala-medier} | Social media and **surveillance capitalism** raise questions about user data, consent and corporate responsibility. |
| 2010s–present {#ai-etik} | **AI ethics**: algorithmic bias, data governance and the societal impacts of emerging technologies. |

## The key idea: the question has shifted {#huvudtanken-frågan-har-flyttat}

The slide is called "Key Concept: Shift in Ethical Inquiry". As technology evolves, it is no longer enough to ask whether something is feasible. We must critically assess the moral implications and societal consequences of what we create. {#shift}

## Six cases {#sex-fall}

| Case | Year | The core issue |
|---|---|---|
| **Cambridge Analytica** {#cambridge-analytica} | 2018 | personal data from millions of Facebook users was harvested without consent; data privacy, democratic processes and accountability for how data is used |
| **Amanda Todd** {#amanda-todd} | 2012 | cyberbullying and anonymity on the internet; the responsibility of platforms to protect their users |
| **COMPAS** {#compas} | – | racially biased assessments from an algorithm; fairness, transparency and explainability |
| **Deepfakes** {#deepfakes} | – | realistic but fabricated media; misinformation, authenticity, manipulation and consent |
| **ChatGPT's hallucinations** {#hallucinationer} | – | inaccurate or misleading content; misinformation, confusion and distrust |
| **Autonomous vehicles** {#sjalvkorande} | – | who is responsible after an accident: the manufacturer, the software developer or the owner |

**Cambridge Analytica** is the lecture's example of how personal data can be misused for political manipulation. The case raises questions about the responsibilities of tech companies and about regulatory frameworks that protect individual privacy rights.

**Amanda Todd** shows the severe consequences of cyberbullying and the challenges of anonymity on the internet. She was bullied and harassed online, and her story drew attention to the ethical implications of online behavior and to the responsibility of platforms to protect their users. The slide's title also names vigilante justice, where people take it upon themselves to punish others.

**COMPAS** is an algorithm used for risk assessment in the criminal justice system. One of the slides calls it predictive policing. The algorithm has been criticized for racially biased outcomes. The case shows why AI systems need explainability: stakeholders demand transparency in how decisions are made, and AI must not perpetuate discrimination. {#compas-explainability}

**Deepfakes** make it possible to create realistic but fabricated media. This sparks debate about truth and manipulation, and the lecture calls for regulatory frameworks that protect individuals' rights without stifling creativity.

**ChatGPT's hallucinations:** the AI's tendency to generate inaccurate or misleading content can lead to public confusion and distrust. That calls for vigilance when AI is deployed and when it is communicated about.

**Autonomous vehicles:** when an autonomous vehicle is involved in a crash, the question of accountability arises. Should the manufacturer, the software developer or the owner be held liable? The lecture points to the need for clear regulatory frameworks. {#ansvaret}

In the group discussion "Debating Algorithmic Liability", the students discussed whether legal frameworks should hold tech companies accountable when algorithmic decisions cause harm, drawing on ethical principles and real-world cases.

## Four principles for responsible technology development {#fyra-principer-för-ansvarsfull-teknikutveckling}

Frameworks for ethical technology development provide a structured way to make sure that innovations align with societal values and ethical principles. They guide developers and organizations through the whole technology lifecycle, from conception to deployment and beyond. The lecture covers four principles:

| Principle | What it means |
|---|---|
| **Transparency (Explainable AI)** {#transparency} | stakeholders can understand how algorithms make decisions; explainable AI makes AI processes comprehensible to users and builds trust |
| **Fairness & Non-Discrimination** {#fairness} | algorithms must not propagate bias or disadvantage specific groups; this requires careful scrutiny of the training data and of the decisions |
| **Privacy by Design** {#privacy-by-design} | data protection is built into the technology from the outset, and privacy is prioritized at every stage |
| **Accountability & Auditability** {#accountability} | organizations are responsible for their AI systems, and there are mechanisms for evaluating algorithmic decisions, so that users can seek redress and understand the decisions |

The Privacy by Design slide shows seven cogwheels around the center: proactive not reactive, privacy as the default setting, privacy embedded into design, full functionality, end-to-end security, visibility and transparency, and respect for user privacy.

## Global AI governance {#global-styrning-av-ai}

| Framework | Who or what | Characteristics |
|---|---|---|
| **EU AI Act** {#eu-ai-act} | the EU's regulation of AI | risk-based: AI systems are sorted into risk levels, with stricter requirements for high-risk systems; it aims to make AI safe and transparent, respect fundamental rights and strengthen accountability and consumer protection |
| **OECD AI Principles** {#oecd} | a framework for governments and organizations | responsible use of AI with inclusive growth, sustainable development and well-being; encourages innovation and guides international cooperation and policy alignment |
| **IEEE Ethically Aligned Design** {#ieee} | guidelines for the technologists themselves | ethical considerations at the forefront; promotes human well-being and accountability and guides technologists to align their innovations with societal values and ethical norms |

This is where the confusions lie: the EU AI Act is the EU's regulation with risk levels, the OECD principles are aimed at governments and organizations and are about international alignment, and IEEE is aimed at technologists and their professional responsibility. {#skillnaden}

## AREA: responsible innovation {#area-ansvarsfull-innovation}

The AREA framework is a practical approach to responsible innovation. It emphasizes anticipating impacts, reflecting on the underlying values, engaging stakeholders and acting to achieve ethical outcomes. In the teacher's workshop, each step comes with a question:

| Step | The question |
|---|---|
| **Anticipate** {#anticipate} | What are the potential impacts, positive and negative? |
| **Reflect** {#reflect} | What values and assumptions underpin the technology? |
| **Engage** {#engage} | Who are the stakeholders, and how do we include diverse voices? |
| **Act** {#act} | What actions ensure ethical, responsible outcomes? |

The workshop task: analyze an emerging technology using AREA and propose governance recommendations for responsible innovation. {#workshop}

**AREA in the essays:** the framework is a good skeleton for a reflective scenario answer. Anticipate gives the risks and consequences, Reflect why they arise and which values are at stake, Engage who is affected, and Act what to do about it. The essay on AI that monitors employees builds on it.

## Exam relevance {#tentarelevans}

The slides lend themselves to questions like these: which era goes with which event, what the key idea means, which core issue goes with which case, who could be held responsible for an autonomous vehicle, what each principle means, how the EU AI Act, OECD and IEEE differ, and what each AREA step asks.

It is uncertain whether the lecture is part of the written exam. The syllabus has a separate module, Responsible business development (Ansvarsfull verksamhetsutveckling, 1 credit, seminar), which started the same day, and the teacher did not mention ethics among the focus topics. Canvas still places the lecture as the "Fourth Lecture" in the same module as the others. The practice exam in the Exam tab therefore draws at most one question from it.
`,
  boxes: {
    etik: {
      keyPoints: [
        "Digital ethics: the relationship between technology and ethics, and the impact of technology on human rights such as privacy (social justice).",
        "The history: 1940s–1960s cybernetics (Wiener), 1970s–1980s ACM Code of Ethics, 1990s cyber ethics, 2000s surveillance capitalism and consent, 2010s–present AI ethics.",
        "Shift in ethical inquiry: from whether something can be built to what moral and societal consequences it has.",
        "The cases: Cambridge Analytica (consent, democracy), Amanda Todd (cyberbullying, anonymity), COMPAS (bias, explainability), deepfakes (truth, manipulation), ChatGPT (misinformation), autonomous vehicles (who is responsible).",
        "Transparency (explainable AI): stakeholders can understand how algorithms make decisions.",
        "Fairness & non-discrimination: algorithms that do not propagate bias; this requires scrutiny of the training data.",
        "Privacy by design: data protection from the outset and at every stage.",
        "Accountability & auditability: responsibility for AI systems, review of the decisions and the possibility of redress.",
        "EU AI Act: risk-based regulation with risk levels and stricter requirements for high-risk systems.",
        "OECD AI Principles: for governments and organizations; inclusive growth, sustainable development, well-being and international cooperation.",
        "IEEE Ethically Aligned Design: guidelines for the technologists; human well-being and societal values.",
        "AREA: Anticipate (the impacts), Reflect (values and assumptions), Engage (the stakeholders), Act (the actions).",
      ],
      pitfalls: [
        "The EU AI Act is the EU's regulation with risk levels; the OECD principles are aimed at governments and organizations (international cooperation); IEEE is aimed at the technologists themselves.",
        "The AREA steps: Reflect is about values and assumptions, Engage about the stakeholders and diverse voices. Anticipate is the impacts, Act the actions.",
        "Cambridge Analytica is about consent and democracy, COMPAS about bias and explainability, deepfakes about truth and manipulation, Amanda Todd about cyberbullying and anonymity.",
        "Privacy by design builds data protection in from the outset; accountability & auditability is about who is responsible and whether the decisions can be reviewed and appealed afterwards.",
        "The key idea is not that technology should be stopped, but that its consequences should be assessed, not just whether it can be built.",
      ],
    },
  },
};
