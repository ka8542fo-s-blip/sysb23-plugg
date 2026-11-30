// Kompendiet på engelska: kapitlet alm (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "alm",
  title: "Offensive security: the attacker's view in defense",
  lead: "Erik Alm (Truesec) on how security work is organized, how an attack unfolds, and how testing web apps, internal networks and the cloud strengthens the defense.",
  body: `
## The core {#kärnan}

- **Security work follows six functions** (NIST): Govern, Identify, Protect, Detect, Respond and Recover.
- **Offensive security improves the defense** in every function, by having someone think like an attacker.
- **Real attacks follow a predictable chain** of eight steps.
- **Pentests cover web applications, internal networks and the cloud.**
- **Everything is done with permission:** "Security testing is always done with explicit permission and within legal boundaries." {#tillstånd}

## What is being secured {#vad-som-ska-skyddas}

| What | Examples from the lecture |
|---|---|
| **Information**: intellectual property, financial records, trade secrets, personal information | 8.8 million records stolen from the Danish civil registration system, CPR |
| **Operations**: critical infrastructure, stores, manufacturing facilities | freezers at Ica and Coop were hacked, and food worth millions of SEK went bad |
| **Money**: online banking and crypto assets | Bangladesh Bank 2016, $81 million stolen; Binance, $6.3 billion in crypto assets stolen |

## The six functions {#de-sex-funktionerna}

| Function | What it does |
|---|---|
| **Govern** (in the center) {#govern} | sets the strategy, policies and responsibilities for cybersecurity risk management |
| **Identify** | determines which assets need protection |
| **Protect** | implements and tests preventative controls, patch management and access controls |
| **Detect** | monitors assets for suspicious and malicious behavior |
| **Respond** | creates and exercises processes for responding to and eradicating threats |
| **Recover** | prepares how to resume business as usual after an incident |

## Offense informs defense {#offense-informs-defense}

An attacker's mindset can be applied across the functions:

| Function | Offensive activity | What it does |
|---|---|---|
| Identify | **Threat modeling** | maps critical assets, users and processes, likely threat actors and their objectives, and realistic attack paths; prioritizes what to address first |
| Protect | **Pentesting** | finds exploitable weaknesses before attackers do, tests whether controls work in practice, and fixes the weaknesses with the greatest impact |
| Detect {#purple-team} | **Purple team exercise** | emulates an attacker while the defenders observe and improve; verifies that the tools generate useful alerts |
| Recover {#tabletop} | **Cyber crisis tabletop** | walks through a disruptive attack scenario, for example one based on pentest results, and tests continuity and recovery decisions |
| All together | **Red team exercise** | emulates a realistic adversary across a full-scale attack and tests preventative controls, detection and incident response together; measures whether the organization stops the attacker before the objective is reached |

So the goal of a pentest is to **find vulnerabilities that can actually be exploited**, not to fix everything at once or to measure performance. {#pentestets-mål}

## The anatomy of a cyber attack {#en-attacks-anatomi}

An attack goes through eight steps, from start to impact (the damage):

| Step | Name | What the attacker does |
|---|---|---|
| 01 | External reconnaissance | learns about the target |
| 02 | Resource development | prepares the attack |
| 03 | Initial access | gets into the environment |
| 04 | Persistence | keeps access over time |
| 05 | Internal reconnaissance | maps users, systems and data |
| 06 {#privilege-escalation} | Privilege escalation | gains more access |
| 07 | Lateral movement | moves toward the objective |
| 08 | Actions on objectives | steals, disrupts or extorts |

**The example from his work** was a covert red team engagement at a large financial institution. The question was whether a motivated attacker could disrupt operations:

- employees were found on LinkedIn, and email addresses in leaked data
- a pretext for the phishing and a malicious file were prepared
- the target was persuaded over several emails to download the file
- the access started again every time the user opened Teams
- credentials for a privileged account were stored on a file server
- an admin key for the security tool was found on an admin server
- finally, the damage ransomware could have done was demonstrated

## Pentesting is broad {#pentesting-är-brett}

| Common work | Niche work |
|---|---|
| web applications | IoT and embedded systems |
| internal networks | physical security |
| cloud security | |

## Web applications {#webbapplikationer}

**Why attackers go after web apps:** they are everywhere, they contain lots of interesting data, and they can be an entry point into the organization's internal network.

**How they are tested:**

- **Automated scanning** finds known weaknesses at scale.
- **Manual testing (DAST)** tests business logic, authentication and authorization.
- **Source-code review** finds root causes before release.

The DAST methodology runs in a cycle: **map the application → test and analyze → validate impact → report → retest.**

## Three common web vulnerabilities {#tre-vanliga-webbsårbarheter}

From the OWASP Top 10 (2025):

| Vulnerability | The example | Fix |
|---|---|---|
| **Broken access control** | changing \`user=erik\` to \`user=root\` in the URL gives access to the administration part | check permissions on the server, for every request |
| **SQL injection (SQLi)** {#sqli} | \`'--\` in the URL turns the rest of the database query into a comment, so the condition \`released = 1\` disappears | **prepared statements** and an **allowlist** for expected input |
| **Cross-site scripting (XSS)** | a \`<script>\` in the URL is shown on the page and redirects the visitor to another website | validate and sanitize input, **encode output** |

**Buffer overflow** does not belong here. It is a memory error in programs, and last year's exams had it as the correct answer to the question about what is *not* a common web vulnerability. The book's chapter on buffer overflow explains why.

## Internal networks and Active Directory {#interna-nät-och-active-directory}

Internal networks are an organization's private networks, with internal applications, servers and shared resources. They are often built around **Active Directory**, which manages users, devices, groups and permissions with centralized authentication and access control. {#active-directory}

**Why they matter:** they hold business-critical systems and data, and a single compromised account can become broad access. The result can be theft of intellectual property, disruption, extortion or destruction.

**How they are tested:**

- configuration and build reviews
- vulnerability scanning
- validating that the network is segmented
- **assumed breach**: you start from the assumption that the attacker is already inside

The problem with Active Directory is "intended configurations; unintended consequences": millions of relationships between accounts and resources that nobody has an overview of.

| Common issues: classic hacker techniques | Common issues: the less technical ones |
|---|---|
| exploitable misconfigurations, such as LLMNR and NBT-NS poisoning | lack of access controls: everyone can access everything |
| unpatched systems, such as MS17-010 (EternalBlue) | insecure credential storage, such as passwords on file servers |

## The cloud {#molnet}

**"Cloud security is identity security":** the provider secures the platform, and you secure your configuration and your data. Users, service accounts and applications all have permissions, and those permissions are what an attacker is after. {#identity-security}

A typical cloud attack path has three steps:

1. **find an exposed secret**, through malware, code repositories or public storage
2. **authenticate and discover**: permissions, data stores, services and trusted relationships
3. **expand access and reach the objective**: steal data, deploy their own resources or disrupt services

A cloud assessment tests three things:

- **identity and access management:** who can do what, from where, and with which permissions
- **secrets:** are keys, tokens and passwords exposed, or are they long-lived
- **configuration and detection:** are services exposed, and would suspicious activity be noticed
`,
  boxes: {
    offensiv: {
      keyPoints: [
        "NIST's six functions are Govern (in the center), Identify, Protect, Detect, Respond and Recover.",
        "Offensive activities: threat modeling (Identify), pentesting (Protect), purple team (Detect), tabletop (Recover), red team (all of them).",
        "The goal of a pentest: find weaknesses that can actually be exploited before attackers do.",
        "The eight steps of an attack: external reconnaissance, resource development, initial access, persistence, internal reconnaissance, privilege escalation, lateral movement, actions on objectives.",
        "Broken access control: check permissions on the server, for every request.",
        "SQL injection: prepared statements and an allowlist for input.",
        "XSS: validate input and encode output.",
        "Active Directory: manages users, devices, groups and permissions with centralized authentication.",
        "The cloud: cloud security is identity security.",
      ],
      pitfalls: [
        "A pentest finds vulnerabilities that can be exploited; it does not fix them and does not measure performance.",
        "Purple team belongs to Detect, tabletop to Recover, threat modeling to Identify.",
        "Buffer overflow is a memory error in programs, not one of the common web vulnerabilities.",
        "Persistence is keeping access; privilege escalation is gaining more.",
      ],
    },
  },
};
