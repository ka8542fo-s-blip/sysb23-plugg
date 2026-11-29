// Engelska versionen av sammanfattningen, introt och tentainfon (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const intro =
  "The compendium has two parts, following the structure of the exam: first the lectures, then the chapters of the book (Stallings & Brown, Computer Security). The lecture chapters follow the slides. The book chapters cover what can be asked in multiple-choice form: definitions, classifications and distinctions. Reading the whole text takes about {lästid}. The terms are the ones the exam and the book use.";

export const examNote = {
  text: "On-campus written exam on Thursday 3 December, 08–13 in MA 10, no aids allowed. 20 questions, 100 points: 5 similar to last year's (3 points each), 5 from the lecture slides (3 points each), 8 from the book's chapters (5 points each) and 2 essays (15 points each, at most 700 words), which are reflective scenario questions. A wrong answer on the closed questions gives −1. The chapters marked Teacher's focus are the topics the teacher has pointed out. The resit in January has the same format.",
  source: "the teacher's announcement on Canvas on 24 Nov and the addendum on 25 Nov",
};

export const chapter = {
  id: "sammanfattning",
  title: "Summary",
  lead: "The format and points of the exam, the teacher's focus topics, how the module fits together and where to read more.",
  sources: ["The teacher's announcement on Canvas on 24 Nov and the addendum on 25 Nov", "Lectures 1 and 2, the guest lecture"],
  body: `
## The exam on 3 December {#tentan-den-3-december}

On-campus written exam, 08–13 in MA 10, no aids allowed. The teacher has stated the parts and the points: 20 questions and 100 points. The resit in January has the same format and marking.

| Part | Number | Points per question | Total |
|---|---|---|---|
| Essay questions | 2 | 15 | 30 |
| Questions similar to last year's exams, with small variations | 5 | 3 | 15 |
| Questions from the lecture slides and related material | 5 | 3 | 15 |
| Questions from the book's chapters | 8 | 5 | 40 |

**Marking:**

- The 18 closed questions: a correct answer gives the question's points, a wrong answer gives −1, a blank answer gives 0.
- The essays: up to 15 points each, at most 700 words. The points depend on how deep and well argued the answer is.
- The essay questions are reflective scenario questions. The teacher's example: "How do you envision a digital transition in a company that has to migrate and integrate data with new platforms, by focusing on the security perspectives and issues that might arise." The answer should show which security risks arise, why they arise and what to do about them, using course concepts from the book and the lectures.
- The grade boundaries have not been stated. The site assumes last year's: A 85, B 75, C 65, D 55, E 50. They are not confirmed for this year.

**When does it pay to answer?** All questions have four options.

- 5-point questions (the book): always answer. A pure guess gives +0.5 on average.
- 3-point questions (variants and lectures): a pure guess gives 0 on average. Answer if you can rule out at least one option.

## The teacher's focus {#lärarens-fokus}

The teacher says that the book is the main literature and that a large part of the exam is based on it. She says that the lecture slides and the slides from the guest lectures are also important material. She points out the following topics in the book. In Read, these chapters are marked **Teacher's focus**.

| The teacher's topic | Chapter in the book |
|---|---|
| Introduction to Buffer Overflow | Chapter 10 |
| IT Security Management and Risk Assessment | Chapter 14 |
| Physical security control types | Chapter 16 |
| Security policy in an organisation | Chapters 14, 15 and 17 |
| Understand types of network attacks | Chapters 7 (denial of service) and 8 |
| Function of firewall | Chapter 9 |
| Malicious Software / Types of malware | Chapter 6 |
| Access control / Access control mechanisms | Chapter 4 |
| Public key in Cryptography / Encryption | Chapter 2 |

Last year's exams looked different: 20 multiple-choice questions worth 3–8 points each, with a deduction for wrong answers, and no essays.

## How the module fits together {#hur-delkursen-hänger-ihop}

Five steps. The chapters in Read fill them in.

1. **Why:** society has become deeply digital, and the stakes are enormous. Cybercrime costs more than the economies of almost all countries. *Lecture 1.*
2. **What to protect:** information security is divided into confidentiality, integrity and availability, the CIA triad. *Lecture 1 and chapter 1 of the book.*
3. **How to think:** security is risk management. You map the assets, threats and vulnerabilities, and you choose controls according to the risk. *Lecture 2.*
4. **What to do:** protection in several layers, from policy and access control to encryption, network security, physical security and people's awareness. *Lecture 2 and the book's chapters.*
5. **The attacker's view:** the defense gets better when someone with permission attacks it, in penetration tests and exercises. *The guest lecture.*

Privacy runs through all the steps: protecting people's privacy is often one of the goals of security work. *Lecture 2.*

## How to use the site {#så-använder-du-sajten}

- **Read:** the lectures first, then the book's chapters in the book's order. The site covers the teacher's focus chapters and the chapters that last year's exam questions were based on. The terms are the ones the exam and the book use.
- **Practice:** under All questions there are questions for each chapter, and under Exam questions there are last year's exam questions. The old exam questions also appear as variants with new wording, in the chapter where the concept is explained. This is what the "small variations" on the exam can look like.
- **Essay:** the teacher's example and six scenario essays written for the site in the same style, with checklists based on the teacher's requirements.
- **Exam:** practice exams in this year's format with the teacher's points, where 7 of the 8 book questions come from the focus chapters, and last year's three exams to take in full.
`,
};
