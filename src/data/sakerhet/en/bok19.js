// Kompendiet på engelska: kapitlet bok19 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok19",
  title: "Legal and ethical aspects: computer crime, intellectual property and privacy",
  lead: "Law and ethics as a complement to technology: how computer crime is classified and why it is hard to prosecute, what copyrights, patents and trademarks protect, what the GDPR requires and why the IT professions have ethical codes.",
  body: `
## The core {#kärnan}

- **Computer crime** is classified by the role the computer plays: **target**, **storage device** or **communications tool**.
- **Law enforcement struggles** with cybercrime, and victims rarely report it. The result is a vicious cycle.
- **Intellectual property** has three main types: **copyright** protects the expression, a **patent** the invention and a **trademark** the distinguishing mark.
- **Privacy** is regulated by law, most clearly in the EU's **GDPR**, and the organization must respond with both management controls and technical measures.
- **Ethics:** computers create new ways to do harm, so professional societies in IT have **codes of conduct**.

## Computer crime and cybercrime {#computer-crime-och-cybercrime}

Technical, physical and human-factor safeguards are never fully sufficient. The law is one more tool: many attacks are crimes, and the risk of punishment can act as a deterrent.

**Computer crime** and **cybercrime** are crimes in which computers or networks are the tool, the target or the place. The term cybercrime refers to networks in particular, while a computer crime may not involve a network at all. Lectures 1 and 2 cover what these crimes cost. The book adds a classification by the role of the computer, from the U.S. Department of Justice:

| The computer's role | What it means | Examples |
|---|---|---|
| **Computers as targets** {#target} | the crime targets the system itself: to acquire information, to use the system without authorization (**theft of service**), to alter data or to interfere with availability | an intrusion to read or alter data on a server |
| **Computers as storage devices** {#storage} | the computer is a passive storage medium for something connected to the crime | stolen password lists and credit card numbers, pirated software |
| **Computers as communications tools** | traditional crimes committed online | illegal sale of drugs and guns, fraud, gambling |

When the computer is the target, the attack is on the security objectives from the chapter on basic concepts. The categories are not exclusive; one crime can fall into several. The international **Convention on Cybercrime** lists crimes that the countries agree on, for example illegal access and illegal interception.

## Why law enforcement struggles {#varför-brottsbekämpningen-har-svårt}

The law deters only if criminals are actually arrested and convicted, and with cybercrime that rarely happens. The book describes a **vicious cycle of cybercrime** involving three parties:

| Party | The problem |
|---|---|
| **Law enforcement** | often lacks technically knowledgeable investigators and resources such as processing power and storage. The perpetrator is often in another country, and cooperation across borders is weak. |
| **Cybercriminals** | grow in number and boldness when few are caught. They are hard to profile, and there are no cybercriminal databases. |
| **Victims** {#offren} | have often invested too little in protection and rarely report crimes: they do not trust the police, and they worry about their reputation and about civil liability. |

When victims do not report crimes, police work becomes even harder, and the cycle is complete. The Convention helps, because it gives the countries a common terminology. The book's advice: management should look upon law enforcement as a resource alongside the technical, physical and human-factor safeguards.

## Intellectual property {#immateriella-rättigheter}

The law distinguishes between **real property** (land and buildings), **personal property** (movable property, such as cars and bank accounts) and **intellectual property**: intangible assets that consist of human knowledge and ideas, such as software, data, novels and inventions.

Intellectual property has three main types. The protection is against **infringement**, the invasion of the owner's rights, and the owner can take an infringer to court.

| | **Copyright** | **Patent** | **Trademark** |
|---|---|---|---|
| Protects {#skyddar} | the fixed expression of an idea, not the idea itself | an invention | a word, name, symbol or device that indicates the source of the goods |
| Requirements | the work is original and has been put into a concrete form, such as text, software or multimedia | the invention is new and useful | the mark is used in trade with the goods |
| Gives the right to {#ger-rätt} | reproduce, modify, distribute, publicly perform and publicly display the work | exclude others from making, using, selling or importing the invention | prevent others from using a confusingly similar mark |

- **Patents** can be **utility patents** (processes, machines, products), **design patents** (ornamental design) or **plant patents** (plant varieties). The book's example is RSA (see the chapter on cryptographic tools), whose patent ran from 1983 to 2000.
- **Trademark:** a **servicemark** is the same thing for a service. A trademark does not prevent others from making the same goods and selling them under a clearly different mark.

An easy way to remember it: copyright protects the expression, a patent the invention, a trademark the source.

## Copyright and IT {#upphovsrätt-och-it}

Software can always be protected by copyright, and sometimes also by a patent. Databases with commercial value and digital content can also be protected, and algorithms can be patented. Technology provides some protection, for example for the raw data in databases (see the chapter on database and data center security). But if a user who has access to a program copies it and uses it without a license, the law is the right tool, not technical measures.

The **Digital Millennium Copyright Act (DMCA)** is a U.S. law from 1998 that strengthens the protection of copyrighted material in digital format.

- It encourages technological measures that prevent **access** to a work or **copying** of it, and it prohibits circumventing them or selling tools that crack them.
- **Exemptions:** fair use (quotation, review, discussion), reverse engineering to achieve interoperability between programs, good-faith encryption research, security testing with the owner's authorization, and personal privacy (protection of personal information).
- **Criticism:** researchers argue that the act inhibits security and encryption research.

## Digital rights management (DRM) {#digital-rights-management-drm}

**Digital rights management (DRM)** refers to systems and procedures that ensure that the holders of the rights to a digital work are identified and receive payment. DRM can also restrict use, for example by inhibiting printing or further distribution. There is no single DRM standard. The book's model has four parties:

| Party | Role |
|---|---|
| **Content provider** | holds the rights, for example a record label or a movie studio |
| **Distributor** | the sales channel, for example an online shop |
| **Consumer** | pays for a digital license; the player requests the license and enforces the usage rules |
| **Clearinghouse** {#clearinghouse} | handles the financial transaction when the license is issued, pays royalty fees to the content provider and distribution fees to the distributor, and logs every license |

The distributor need not enforce the access rights itself. The content provider protects the content, typically with encryption, so that the consumer must buy a license from the clearinghouse. In the book's architecture, the parties are called **rights holders**, **service providers** (distributors and clearinghouses) and **consumers**.

## Privacy: laws and the organization's responsibility {#privacy-lagar-och-organisationens-ansvar}

Lecture 2 covers what privacy means and why our sense of privacy does not work online. The chapter on basic concepts counts privacy as part of confidentiality, and that was the answer to one of last year's exam questions. Here the book adds the laws.

The **General Data Protection Regulation (GDPR)** was adopted by the EU in 2016 and has applied since 2018, with the same rules throughout the EU and the European Economic Area (EEA).

- Personal data means any information relating to an identified or identifiable person, including IP addresses, location data and usernames.
- The GDPR also applies to organizations outside the EU that offer goods or services there. As a result, it has effectively become a global standard.

Article 5 sets out seven principles:

| Principle | Meaning |
|---|---|
| **Fair, lawful and transparent processing** | data subjects are told what their data will be used for |
| **Purpose limitation** | data collected for one purpose is not used for a new, incompatible purpose |
| **Data minimization** {#data-minimization} | only the data that is actually needed is processed |
| **Accuracy** | the data is accurate and up to date |
| **Storage limitation** | the data is not kept in identifiable form longer than necessary |
| **Integrity and confidentiality** | technical and organizational measures protect against loss, alteration and unauthorized access |
| **Accountability** | the controller must be able to demonstrate that the principles are followed |

The GDPR also requires consent, and it gives people the right to access and rectify their data and to have it erased (the **right to be forgotten**). A personal data breach must be reported promptly to the authorities, and violations of the rules carry significant penalties.

Do not confuse the GDPR with NIS2 from Lecture 2. The GDPR covers personal data; the lecture describes NIS2 as EU-wide legislation on cybersecurity.

The **organizational response** requires both management controls (see the chapter on security controls) and technical measures. Alongside the security policy there should be a privacy policy, alongside security awareness a privacy awareness program, and a **Chief Privacy Officer** or equivalent should be responsible.

**Privacy in the system.** The Common Criteria standard has four privacy functions:

| Function | Meaning |
|---|---|
| **Anonymity** | the user uses a service without disclosing their identity |
| **Pseudonymity** | the user has an alias that the system can link to the person, so the user can still be held accountable |
| **Unlinkability** | no one can link multiple uses together |
| **Unobservability** | others, especially third parties, cannot observe that the service is being used at all |

So the Common Criteria deal with the privacy of individuals when they use computer resources, not with the protection of personal information about them.

**Big data and social media** set the benefits of large-scale analysis against the individual's right to privacy. One technical answer is to **anonymize** the data, but anonymized data has sometimes been reidentified.

## Ethics and codes of conduct {#etik-och-codes-of-conduct}

**Ethics** refers to a system of moral principles that relates to the benefits and harms of particular actions, and to the rightness and wrongness of the motives and ends of those actions. The general principles also apply in IT, but computers add two things: {#två-saker}

1. **New scale:** far more recordkeeping on individuals, and the Internet gives a single person greater power to do harm.
2. **New types of entities** for which no agreed ethical rules exist, such as databases, Web browsers and cookies.

In addition, those with special knowledge have more ethical obligations than others. Typical dilemmas are **whistle-blowing**, when a professional's ethical duty conflicts with loyalty to the employer (a product is shipped with inadequate testing), and **conflicts of interest**, such as a consultant with a financial interest in a vendor.

The book also lists roles of computers that give rise to ethical issues, for example as an **instrument of acts**. Do not confuse them with the computer's three roles in crime.

Ethics cannot be reduced to precise laws. That is why professional societies have adopted **codes of conduct**. A code can inspire, educate, support professionals who end up in conflict with their employer, deter and serve as a basis for discipline, and enhance the profession's public image.

| Code | Applies to |
|---|---|
| **ACM** Code of Ethics and Professional Conduct | computer scientists |
| **IEEE** Code of Ethics | computer engineers and other electrical and electronic engineers |
| **AITP** Standard of Conduct | managers of computer systems and IT projects |

The codes share common themes, such as the dignity of other people, honesty and responsibility for one's work. The book points out that they are generic and say little about computers specifically.

**The Rules** take a different approach: a few general rules for everyone who develops or uses a **computing artifact**, that is, any artifact that includes an executing program. Those who develop it are morally responsible for its foreseeable effects, and that responsibility is not reduced because more people are involved.
`,
  boxes: {
    "bok19-juridik": {
      keyPoints: [
        "Computer crime: crime in which the computer is a target, a storage device or a communications tool; cybercrime refers to networks in particular.",
        "The vicious cycle: law enforcement lacks knowledge, resources and cooperation across borders, and victims rarely report crimes.",
        "Copyright: protects the fixed expression of an idea, not the idea; requires originality and a concrete form.",
        "Patent: the right to exclude others from making, using, selling or importing an invention.",
        "Trademark: protects a distinguishing mark against confusingly similar marks, but not against others making the same goods.",
        "DMCA: a U.S. law that prohibits circumventing technological protection of copyrighted material, with exemptions such as fair use.",
        "DRM: content provider, distributor, consumer and clearinghouse, where the clearinghouse issues the license and distributes the money.",
        "GDPR: the EU's rules on personal data, with seven principles in Article 5, including purpose limitation and data minimization.",
        "Codes of conduct: ACM, IEEE and AITP give the IT professions ethical rules, because computers create a new scale and new types of entities.",
      ],
      pitfalls: [
        "The computer is a target when the system itself is attacked; keeping stolen data makes it a storage device, and online fraud makes it a communications tool.",
        "Copyright protects the expression, not the idea; inventions are protected by patents.",
        "A trademark prevents confusingly similar marks, but not others making and selling the same goods under a different mark.",
        "In DRM, it is the clearinghouse that issues the license and pays the royalties, not the distributor.",
        "The GDPR covers personal data; NIS2 in Lecture 2 is EU legislation on cybersecurity.",
      ],
    },
  },
};
