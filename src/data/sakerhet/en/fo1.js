// Kompendiet på engelska: kapitlet fo1 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "fo1",
  title: "Information security in the digital society",
  lead: "Why information security matters: society has become deeply digital, the challenges are rising and the stakes are measured in trillions of dollars.",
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
  boxes: {
    digitalt: {
      keyPoints: [
        "Castells' three changes: the networked society, informational capitalism and the Internet as a new culture.",
        "The rising challenges: information overload (Dean & Webb), surveillance capitalism (Zuboff), cyber attacks (Siponen) and autonomous AI agents.",
        "Costliest industry per data breach: Healthcare, $6.64 million on average.",
        "Cost of cybercrime: $10.5 trillion in 2025, $15.63 trillion by 2029.",
        "Internet users: 6.15 billion, 73.9% of the population.",
        "The CIA triad (Wylder 2004): confidentiality, integrity and availability.",
        "Composition VIII: the challenges are intertwined and must be handled as a whole.",
      ],
      pitfalls: [
        "A trillion is a thousand billion: $10.5 trillion is not $10.5 billion.",
        "The world economy is given in euros, the cost of cybercrime in dollars.",
        "Only Healthcare has a figure on the slide; the other industries are distractors.",
        "Surveillance capitalism comes from Zuboff, information overload from Dean & Webb, cyber attacks from Siponen.",
      ],
    },
  },
};
