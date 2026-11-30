// Kompendiet på engelska: kapitlet bok3 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok3",
  title: "User authentication: passwords, tokens and biometrics",
  lead: "How a system verifies that you are who you claim to be: the four means of authentication, what counts as multiple factors, how passwords are attacked and protected, and how cards, tokens and biometrics work.",
  body: `
## The core {#kärnan}

- **User authentication** verifies that a user really has the identity they claim. Only then can the system decide what the user is allowed to do.
- There are **four means** of authentication: something the individual knows, something the individual possesses, something the individual is and something the individual does.
- **Multifactor authentication (MFA)** combines factors from different categories. Two things you know are still only one category.
- **Passwords** are the most common but have many weaknesses. They are stored hashed with a **salt**, and users are steered toward passwords that are hard to guess.
- **Tokens** are things you possess: memory cards, smart cards, hardware tokens and mobile phones.
- **Biometric authentication** compares a sample with a stored template. The match is never exact, so a threshold decides, and the threshold trades two kinds of error against each other.

## Identifying and verifying {#identifiera-och-verifiera}

When you log in, you enter a user ID and a password. They do different jobs:

- **The ID** says who you claim to be. It determines whether you may gain access at all, which privileges you have and which other users can give you access to their files (see the chapter on access control).
- **The password** confirms that the ID really is yours. So a user name on its own proves nothing.

The book follows NIST's model, which has two phases:

| Phase | What happens |
|---|---|
| **Registration** | the user is registered and receives a **credential**, a data structure that binds the identity to a token the user possesses |
| **Authentication** | the user, now called the **claimant**, demonstrates to a **verifier** that they control their token. The verifier asserts the identity to the party that makes the access decision, the **relying party** |

## The four means of authentication {#de-fyra-sätten-att-autentisera}

| Category | Examples |
|---|---|
| Something the individual **knows** | password, PIN, answers to a prearranged set of security questions |
| Something the individual **possesses** | keycards, smart cards, physical keys; referred to as a **token** |
| Something the individual **is** (**static biometrics**) | fingerprint, retina, face |
| Something the individual **does** (**dynamic biometrics**) {#dynamic-biometrics} | voice pattern, handwriting, typing rhythm |

All four can provide secure authentication, but each has problems. Passwords can be guessed, stolen or forgotten. Tokens can be stolen, forged or lost. Biometric authentication produces false positives and false negatives, and cost, convenience and user acceptance are also problems.

## Multifactor authentication {#multifactor-authentication}

Lecture 2 covers MFA in the access management part of the security policy, together with RBAC. The book explains what counts as multiple factors.

MFA means that the user presents two or more pieces of evidence, **factors**, from different categories. The book's example is online banking: first a password (something you know), then a code sent by SMS to your mobile phone (something you possess). Multiple factors give stronger protection than a single one.

| Combination | Categories | MFA? |
|---|---|---|
| smart card + fingerprint {#smartkort-fingeravtryck} | possesses + is | yes |
| password + code sent to the phone | knows + possesses | yes |
| password + security question {#vet-och-vet} | knows + knows | no |
| user name + password | ID + knows | no |

"Smartcard and fingerprint" was the answer to one of last year's exam questions. "Password and security question" was a distractor: both are something you know.

- Organizations often give their staff a physical token that generates one-time passwords. The general public most often gets a code by SMS or from an app.
- MFA does not cover everything: social engineering, phishing and malware that intercepts the codes can still succeed.

## Passwords: the threats {#lösenord-hoten}

The system maintains a **password file** with one entry per user ID. The book lists the main attacks:

| Attack | What the attacker does | Countermeasures |
|---|---|---|
| **Offline dictionary attack** | obtains the password file and compares the password hashes with hashes of commonly used passwords | protect the file, detect intrusions, quickly reissue the passwords if the file has leaked |
| **Specific account attack** | guesses passwords against one chosen account until a guess succeeds | lock the account after a few failed attempts, usually no more than five |
| **Popular password attack** {#popular-password} | tries a common password against many user IDs | forbid common passwords, look for patterns in the login attempts |
| **Password guessing against single user** | finds out about the account holder and the password policies and guesses based on that | password policy and training |
| **Workstation hijacking** | waits until a logged-in workstation is left unattended | log out automatically after a period of inactivity |
| **Exploiting user mistakes** | reads written-down passwords, tricks users into revealing them or tries preconfigured administrator passwords | training, intrusion detection, simpler passwords combined with another mechanism |
| **Exploiting multiple password use** | exploits the fact that the same password is used on several devices | forbid the same or similar passwords |
| **Electronic monitoring** | eavesdrops on the password when it is sent over the network | simple encryption is not enough, because the encrypted password then becomes the password; see challenge-response below |

Tell the first two guessing attacks apart: a specific account attack tries **many passwords against one account**, while a popular password attack tries **one password against many accounts**.

## Hashed passwords and salt {#hashade-lösenord-och-salt}

The system does not store the password itself. The password is combined with a **salt**, a random value, and the result is run through a hash function that is deliberately slow. The file stores the **hashed password** together with a plaintext copy of the salt. At login, the password entered is hashed with the same salt, and the system compares the results.

The salt serves three purposes:

1. Two users with the same password get different hash values, so duplicate passwords are not visible in the file.
2. **Offline dictionary attacks** become much more difficult, because each guess must be hashed once for each salt value. {#salt-dictionary}
3. It becomes nearly impossible to tell whether someone has used the same password on several systems.

A **rainbow table** is the attacker's answer: a huge table of precomputed hash values for likely passwords and every salt value, which trades space for time. The countermeasure is a sufficiently large salt and a sufficiently long hash.

The salt does not, however, make a weak password strong. Attackers exploit precisely the fact that many people choose passwords that are easy to guess.

The other way to protect the file is access control. A **shadow password file** keeps the hashed passwords separate from the user IDs, and only privileged users can read it. The file can still leak, for example through break-ins or backups, so users must also choose passwords that are hard to guess.

## Four password selection strategies {#fyra-strategier-för-lösenordsval}

| Strategy | How | The problem |
|---|---|---|
| **User education** | users are given guidelines, for example to form the password from the first letter of each word in a phrase of their own | many ignore the advice or misjudge how strong a password is |
| **Computer-generated passwords** | the system creates the password | hard to remember, get written down, poor acceptance by users |
| **Reactive password checking** | the system periodically runs its own password cracker and cancels passwords that can be guessed | resource intensive, and the passwords remain vulnerable until they are found |
| **Complex password policy** {#complex-password-policy} | users choose their own password, but the system checks it at once and rejects it if it is too weak | the balance between strength and user acceptability |

The last one is also called a **proactive password checker**, and the book calls it a promising approach to more secure passwords. The check can be based on rules, for example a minimum length, or on a list of bad passwords.

## Tokens: cards, hardware and mobile phones {#tokens-kort-hårdvara-och-mobil}

A **token** is something the user possesses. The most common tokens are cards the size of a bank card:

| | **Memory card** | **Smart card** |
|---|---|---|
| Can {#memory-mot-smart} | store but not process data | process data: contains an entire microprocessor, with processor, memory and I/O ports |
| Examples | the magnetic stripe on a bank card, hotel key, gift card | ID card, credit card, national electronic identity (eID) card |
| Use | alone for physical access, or with a PIN or password for authentication | can run authentication protocols, through contacts or contactless via an antenna |

A memory card with a PIN is more secure than a password alone, because the attacker needs both the card and the PIN. The drawbacks are the special reader it requires, lost cards and dissatisfied users.

A **hardware token** for **one-time passwords (OTP)** has an embedded secret key. From the key and the current time, or a counter, it generates a code that is valid only once. The system computes the same code and compares the two. A **multifactor device** releases the code only after the user has unlocked it with a PIN or biometrics.

The **mobile phone** is increasingly used as a token:

- **A code by SMS or voice call** is simple, but it requires mobile coverage, and the number can be hijacked with a **SIM swap**. NIST therefore classifies SMS as a restricted method.
- **An authenticator app** that generates one-time passwords is regarded as more secure than SMS.
- Both are clearly more secure than a password alone.

## Biometric authentication {#biometri}

Biometric authentication is based on pattern recognition, requires a sensor, and is more expensive and more complex than passwords and tokens. Examples of static biometrics are face, fingerprints, hand geometry, retina and iris. Examples of dynamic biometrics are signature and voice.

A biometric system has three stages:

| Stage | What happens |
|---|---|
| **Enrollment** | the user is registered: they present a name and often a password or PIN, and the system senses the characteristic and stores it as a **template** |
| **Verification** | the user states who they are, for example with a PIN, and presents a sample. The system compares it with **that particular user's** template. |
| **Identification** {#identification} | the user presents only a sample, without stating who they are. The system compares it with **all** stored templates. |

The book's example of identification is border control in the United Arab Emirates, where the iris of every arriving traveler is compared against the whole register of expelled persons. That requires more computation than verification.

Two samples are never exactly alike, so the system computes a **matching score** and compares it with a **threshold**. Above the threshold, it counts as a match. Two kinds of error can then occur:

| Error | Means | Consequence |
|---|---|---|
| **False match rate** | samples from different people are erroneously assessed to come from the same person | an unauthorized user is accepted |
| **False nonmatch rate** | samples from the same person are erroneously assessed to come from different people | a valid user is rejected |

- **If the threshold is raised**, the false match rate falls and the false nonmatch rate rises. Security increases, but more valid users are rejected. If the threshold is lowered, the reverse happens. {#höjd-tröskel}
- A plausible trade-off is the point where both errors are equally common. A high-security application chooses a very low false match rate.

Biometric scanners also appear in the data center security model in Lecture 2, where they are a physical control on entry to the premises.

## Remote authentication: challenge-response {#autentisering-på-distans-challenge-response}

Logging in to a computer in front of you is **local authentication**. Over a network, in **remote user authentication**, two more threats arise: someone can eavesdrop on the password, and someone can capture a login and send it again, which is a **replay attack**.

To counter this, a **challenge-response protocol** is used:

1. The user sends their ID.
2. The host replies with a challenge: a random number, called a **nonce**.
3. The user sends back a value computed from the nonce and the hash of the password (or the token's code, or the biometric data).
4. The host computes the same value and compares the two.

The password is never sent, and because each login gets a new nonce, a captured response cannot be reused.
`,
  boxes: {
    "bok3-autentisering": {
      keyPoints: [
        "User ID and password: the ID says who the user claims to be, and the password confirms it.",
        "Four means of authentication: something you know, possess (token), are (static biometrics) and do (dynamic biometrics).",
        "Multifactor authentication: two or more factors from different categories, for example a smart card and a fingerprint.",
        "Password threats: offline dictionary (stolen file), specific account (one account), popular password (many accounts) and workstation hijacking.",
        "Salt: identical passwords get different hash values, and offline dictionary attacks and rainbow tables become much more difficult.",
        "Password selection strategies: user education, computer-generated passwords, reactive checking and complex password policy.",
        "Memory card and smart card: a memory card can only store data, while a smart card has a processor and can process data.",
        "Verification and identification: verification compares against the claimed user's template, identification against all templates.",
        "The threshold in biometrics: if it is raised, the false match rate falls and the false nonmatch rate rises, and vice versa.",
      ],
      pitfalls: [
        "A password plus a security question is not MFA: both are something you know. The factors must come from different categories.",
        "A specific account attack tries many passwords against one account; a popular password attack tries one common password against many accounts.",
        "It is the smart card that has a processor and can process data; a memory card can only store data.",
        "In verification, the user states who they are; in identification, they do not, and the system searches among all the templates.",
        "A higher threshold gives fewer false matches but more false nonmatches; moving the threshold cannot lower both errors.",
      ],
    },
  },
};
