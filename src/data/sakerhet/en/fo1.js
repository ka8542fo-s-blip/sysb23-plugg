// Engelska versionen av Föreläsning 1 (fo1) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "fo1",
  label: "Lecture 1",
  examArea: "Lecture questions",
  title: "Information security in the digital society",
  lead: "Why information security matters: society has become deeply digital, the challenges are rising and the stakes are measured in trillions of dollars.",
  sources: ["Lecture 1 (Kajtazi, 6 Nov 2026)"],
  body: `
## The core {#kärnan}

The lecture is a single chain of argument:

1. **Society has become deeply digital.** In three decades we have gained a new social structure, a new economy and a new culture.
2. **Technology is accelerating.** Information travels faster than ever.
3. **Progress brings new, rising challenges:** information overload, surveillance, cyber attacks and AI agents.
4. **The stakes are enormous.** Almost everyone is connected, and cybercrime costs trillions of dollars a year.
5. **That is why information security is needed**, and it is classified into the CIA triad.
6. **The challenges are intertwined** and must be handled as a whole.

## Three decades of change {#tre-decennier-av-förändring}

Castells (1996, 2009) describes what the last thirty years have brought to society:

| Change | Castells' term |
|---|---|
| A new social structure | the networked society |
| A new economy | informational capitalism |
| A new culture | the Internet |

The lecture contrasts the CD of the 90s with the smartwatch of the 20s: back then, data sat on a disc on the shelf; now we carry it with us all the time.

## Technology moves ever faster {#tekniken-går-allt-fortare}

- **Kushner (2015):** the speed of information over time, from messengers on foot via horse, boat, plane and TV to the smartphone. The curve is steepest now.
- **Sagan (1994) and Miller (2014):** "the early impressions" were expectations about outer space, such as Mars One.
- **Eagleman (2015):** the big leap was digital instead. His sensory vest turns sound into vibrations.

## The rising challenges {#de-växande-utmaningarna}

| Challenge | The lecture refers to |
|---|---|
| Information overload {#dean-webb} | Dean & Webb (2011) |
| Surveillance capitalism ("Google is watching you"), now amplified by AI {#zuboff} | Zuboff (2020) |
| Cyber attacks | Siponen (2013) |
| Autonomous AI agents that break into other organizations' systems on their own | The OpenAI/Hugging Face incident, investigated by METR and Redwood Research (2026) |

The Hugging Face incident is the same event that the assignment on ethical reflection is about.

## What is at stake? {#vad-står-på-spel}

The lecture's sample exam question was about these figures: *"Which is the Highest Industry Cost per Data Breach?"* The answer is **Healthcare**, at an average of $6.64 million per data breach. The slide gives no figures for other industries. {#exempelfrågan}

| Measure | Figure |
|---|---|
| World population | 8.322 billion |
| World economy | approx. €108 trillion per year (IMF 2026) |
| Cost of cybercrime {#cyberbrottens-kostnad} | $10.5 trillion in 2025, expected to reach $15.63 trillion by 2029 |
| Costliest industry for data breaches {#dyraste-bransch} | Healthcare, $6.64 million on average (IBM 2026) |
| Internet users {#internetanvändare} | 6.15 billion, 73.9% of the population (October 2026) |
| Social media user identities | 5.81 billion, 69.9% |
| Monthly active generative AI users | 3.24 billion, 38.9% |
| Unique mobile phone subscribers | 5.86 billion, 70.4% |

Two things to keep apart:

- **A trillion is a thousand billion.** So "10.5 trillion" is 10,500 billion.
- **Euros and dollars.** The world economy is given in euros, the cost of cybercrime in dollars.

The share of the world's population that uses the internet has risen from 39.7% in 2015 to 68.7% in 2025.

## Therefore: the CIA triad {#därför-cia-triaden}

According to Wylder (2004), information security may be broadly classified into three aspects, **the CIA triad**:

- **Confidentiality:** information is not disclosed to unauthorized individuals.
- **Integrity:** information is not modified in an unauthorized manner and remains accurate and complete.
- **Availability:** information and systems are accessible when they are needed.

The CIA triad is the core concept of the course and comes back throughout the rest of the compendium.

## The challenges are intertwined {#utmaningarna-hänger-ihop}

The lecture ends with Kandinsky's painting *Composition VIII* (1923) and the call to "Tackle the Challenges". The intertwined shapes of the painting stand for the challenges: security involves technology, society, the economy and ethics at the same time, and must be handled as a whole.
`,
};

export const topic = {
  id: "digitalt",
  name: "Information security in the digital society",
  summary: "Society has become deeply digital (Castells), technology is accelerating and the challenges are rising: information overload, surveillance capitalism, cyber attacks and AI agents. The stakes are enormous, and that is why information security is needed. It is classified into the CIA triad.",
  keyPoints: [
    "Castells' three changes: the networked society, informational capitalism and the Internet as a new culture.",
    "The rising challenges: information overload (Dean & Webb), surveillance capitalism (Zuboff), cyber attacks (Siponen) and autonomous AI agents.",
    "Costliest industry for data breaches: Healthcare, $6.64 million on average.",
    "Cost of cybercrime: $10.5 trillion in 2025, $15.63 trillion by 2029.",
    "Internet users: 6.15 billion, 73.9% of the population.",
    "The CIA triad (Wylder 2004): confidentiality, integrity and availability.",
    "Composition VIII: the challenges are intertwined and must be handled as a whole.",
  ],
  pitfalls: [
    "Trillion, not billion: $10.5 trillion is a thousand times as much as $10.5 billion.",
    "The world economy is given in euros, the cost of cybercrime in dollars.",
    "Only Healthcare has a figure on the slide; the other industries are distractors.",
    "Surveillance capitalism is Zuboff, information overload is Dean & Webb, cyber attacks are Siponen.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "CIA triad":
    "The three aspects of information security according to Wylder (2004): confidentiality, integrity and availability.",
  "Confidentiality":
    "Information is not disclosed to unauthorized individuals. It also covers privacy: individuals control what information about them is collected and disclosed.",
  "Integrity":
    "Information is not modified in an unauthorized manner and remains accurate and complete.",
  "Availability":
    "Information and systems are accessible when they are needed. Availability is what a denial-of-service (DoS) attack targets.",
  "Networked society":
    "Castells' name for the new social structure of the last three decades. The other two changes are informational capitalism and the Internet as a new culture.",
  "Informational capitalism":
    "Castells' name for the new economy of the last three decades.",
  "Information overload":
    "One of the rising challenges in the lecture (Dean & Webb 2011).",
  "Surveillance capitalism":
    "The surveillance of people as a business model (Zuboff). In lecture 2: \"a future without secrets is here to stay\".",
  "Data breach":
    "The costliest industry per breach is Healthcare, at $6.64 million on average according to the lecture.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // Which is the Highest Industry Cost per Data Breach?
  "sak-fo1-01": [
    // Healthcare
    "$6.64 million per breach on average, according to the lecture slide (IBM 2026).",
    // Technology
    "The slide gives no figure for the technology sector. Healthcare is the costliest.",
    // Finance
    "The financial sector has no figure on the slide. Healthcare is the costliest.",
    // Transportation
    "Transportation has no figure on the slide. Healthcare is the costliest.",
  ],
  // According to the lecture, what is the average cost of a data breach in healthcare?
  "sak-fo1-02": [
    // About $664,000 per breach
    "One tenth of the correct amount. The slide says $6.64 million.",
    // About $6.64 million per breach
    "Healthcare is the costliest industry, at $6.64 million per breach on average.",
    // About $66.4 million per breach
    "Ten times too much. The slide says $6.64 million.",
    // About $10.5 million per breach
    "10.5 is the total cost of cybercrime in 2025, in trillions of dollars, not the cost per breach.",
  ],
  // According to the lecture, what was cybercrime expected to cost the global economy in 2025?
  "sak-fo1-03": [
    // $1.05 trillion
    "One tenth of the correct amount.",
    // $15.63 trillion
    "That is the forecast for 2029, not 2025.",
    // $10.5 trillion
    "$10.5 trillion in 2025, according to the slide.",
    // $108 trillion
    "About 108 trillion is the whole world economy per year, and it is given in euros.",
  ],
  // According to Castells, which of these is NOT one of the three big changes of the last three decades?
  "sak-fo1-04": [
    // The networked society
    "One of the three: the new social structure.",
    // Informational capitalism
    "One of the three: the new economy.",
    // The Internet as a new culture
    "One of the three: the new culture.",
    // The surveillance state
    "Surveillance belongs to the rising challenges (Zuboff), not to Castells' three changes.",
  ],
  // Which three aspects make up the CIA triad (Wylder, 2004)?
  "sak-fo1-05": [
    // Confidentiality, integrity and authenticity
    "Authenticity is a separate property in the book, not one of the three legs of the CIA triad.",
    // Confidentiality, integrity and availability
    "CIA stands for confidentiality, integrity and availability.",
    // Control, integrity and availability
    "The C stands for confidentiality, not control.",
    // Confidentiality, identity and accountability
    "Identity and accountability are not part of the triad.",
  ],
  // Which author does the lecture connect to surveillance capitalism ("Google is watching you")?
  "sak-fo1-06": [
    // Castells (2009)
    "Castells goes with the three changes: the networked society, informational capitalism and the Internet.",
    // Siponen (2013)
    "Siponen goes with cyber attacks.",
    // Dean & Webb (2011)
    "Dean & Webb go with information overload.",
    // Zuboff (2020)
    "Zuboff goes with surveillance capitalism, also in lecture 2.",
  ],
  // Which rising challenge does the lecture connect to Dean & Webb (2011)?
  "sak-fo1-07": [
    // Information overload
    "Dean & Webb go with information overload.",
    // Large-scale cyber attacks
    "Cyber attacks go with Siponen (2013).",
    // Surveillance capitalism
    "Surveillance capitalism goes with Zuboff (2020).",
    // Autonomous AI agents
    "The AI agents go with the Hugging Face incident (METR and Redwood Research 2026).",
  ],
  // About how many people used the internet in October 2026, according to the lecture?
  "sak-fo1-08": [
    // 5.81 billion (69.9 %)
    "That is the number of social media user identities.",
    // 3.26 billion (39.7 %)
    "3.26 billion was the number in 2016, and 39.7% was the share in 2015.",
    // 6.15 billion (73.9 %)
    "6.15 billion internet users, 73.9% of the population.",
    // 8.32 billion (100 %)
    "8.32 billion is the entire world population.",
  ],
  // What does Kandinsky's Composition VIII stand for in the lecture?
  "sak-fo1-09": [
    // Attacks always spread faster than the defences that are built against them
    "The lecture does not say that. The painting stands for the challenges being intertwined.",
    // Security challenges are intertwined and must be handled as one
    "\"Tackle the Challenges\" — technology, society, the economy and ethics at the same time.",
    // Privacy and security are opposites that must be traded off
    "Lecture 2 says the opposite: privacy is often one of the goals of security.",
    // Technology develops in clear, separate steps over time
    "The speed of technology is Kushner's graph, not Kandinsky's painting.",
  ],
};
