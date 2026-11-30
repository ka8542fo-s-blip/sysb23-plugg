// Kompendiet på engelska: kapitlet bok7 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok7",
  title: "Denial-of-service attacks",
  lead: "How an attacker makes a service unavailable by exhausting a resource, why forged addresses and botnets make the attack hard to stop, and how to defend against it.",
  body: `
## The core {#kärnan}

- A **denial-of-service (DoS)** attack targets availability. It tries to impair or completely stop a service by exhausting a resource that the service needs.
- Three kinds of resources can be exhausted: **network bandwidth**, **system resources** and **application resources**. {#tre-resurser}
- The simplest form is a **flooding attack**: more traffic than the target can handle. The attacker often hides by forging the source address.
- With many computers the attack becomes larger and harder to trace, either as **DDoS** from a botnet or as **reflection** and **amplification** via ordinary servers.
- DoS cannot be prevented entirely. The defense has four lines, and the basic protection is to stop forged source addresses close to the source.

## What a DoS attack is {#vad-en-dos-attack-är}

Availability, one of the three parts of the CIA triad (see Lecture 1), means that systems and services can be used when authorized users need them. A DoS attack tries to knock out exactly that. The book uses the NIST definition: an action that "prevents or impairs the authorized use" of networks, systems or applications by exhausting resources such as CPU, memory, bandwidth and disk space. {#availability}

- That DoS makes a service unavailable was the answer to one of last year's exam questions.
- No data is leaked or changed. What is lost is access to the service.
- The motives include extortion, hacktivism and state-sponsored attacks. The attacks are common because they are simple to set up, difficult to stop and very effective.

| Resource | What the attack does | Examples |
|---|---|---|
| **Network bandwidth** | fills the link between the organization and the Internet, so that the router must discard packets and the valid traffic is drowned out | flooding attacks |
| **System resources** | overloads or crashes the network handling software, for example its table of open connections | SYN spoofing; a **poison packet**, which triggers a bug and crashes the system |
| **Application resources** | sends many valid but costly requests to an application, for example heavy database queries to a web server | HTTP flood, Slowloris |

## Flooding and source address spoofing {#flooding-och-source-address-spoofing}

The simplest classic DoS attack is a **flooding attack**. The attacker sends more traffic than the link to the target can handle, the router before the narrow link must discard packets, and the valid traffic has little chance of getting through. Almost any packet type will do, but three are the most common:

| Attack | Idea |
|---|---|
| **ICMP flood** | a flood of ICMP packets, classically ping. When ping is blocked at the firewall, the attacker switches to ICMP types that must be let through for the network to work. |
| **UDP flood** | a flood of UDP packets aimed at some service on the target, for example a diagnostic service |
| **SYN flood** | a flood of requests to open TCP connections, where it is the volume of traffic that is meant to fill the link |

An attacker who uses their own address as the source can be identified, and the target's replies come back to the attacker's own computer. That is why the attacker often forges the source address. This is called **source address spoofing**.

- **Harder to trace:** the packets seem to come from all over the Internet. To find the source, the network engineers along the path must follow the traffic through their routers, a manual and time-consuming task.
- **Why it is possible:** TCP/IP does not check that the source address is genuine. Routers can filter out forged addresses, but many ISPs do not do so.
- **Backscatter traffic:** the target's replies to the spoofed packets are scattered to all the forged addresses. Researchers monitor unused IP addresses, where no legitimate traffic should arrive, and can therefore see which attacks are under way and how large they are. {#backscatter}

**SYN spoofing** is the other classic attack. It targets system resources: the attacker sends TCP connection requests from forged addresses that never reply, until the server's table of known TCP connections is full and real users are rejected. Unlike a SYN flood, it needs only a little traffic. {#syn-spoofing}

## DDoS: botnets and zombies {#ddos-botnet-och-zombies}

A single computer can only send a limited amount of traffic and is easy to trace. A **distributed denial-of-service (DDoS)** attack therefore uses many computers at once.

- The attacker takes over ordinary computers with malware and installs an attack agent on them. The compromised computers are called **zombies**, and many zombies under one attacker's control form a **botnet**, which can also be hired. How the computers are infected and remotely controlled is covered in the chapter on malicious software. {#zombie}
- No single zombie needs to be powerful; the numbers do the work. The intermediate steps also make the attacker harder to find.
- Usually there is a control hierarchy: the attacker commands a few **handlers**, which in turn control a large number of **agents**.
- The Mirai attack in 2016 on the DNS provider Dyn came from over 100,000 compromised IoT devices, such as webcams and home routers.

The best way to avoid becoming an unknowing part of a DDoS attack is to keep your own systems secure and up to date.

## Application-based bandwidth attacks {#application-based-bandwidth-attacks}

Here a small effort by the attacker makes the target do a lot of work, for example a lengthy search in response to a simple request.

- **SIP flood:** masses of requests to set up Internet calls (VoIP). Each request demands a lot from the server, and the call receivers are flooded with forged calls.
- **HTTP flood:** usually a botnet that bombards a web server with requests, for example to download large files.
- **Slowloris:** opens many connections to a web server and sends requests that never complete, until all connections are taken. The traffic is valid HTTP, so signature-based IDS and IPS do not recognize it.

## Reflection and amplification {#reflection-och-amplification}

In DDoS, the intermediaries are compromised computers running the attacker's programs. In reflection and amplification attacks, the intermediaries are instead ordinary servers that work completely normally. The trick is spoofing: the attacker sends requests with the *target's* address as the source address, so the servers' replies go to the target. {#mellanhander}

| | **Reflection attack** | **Amplification attack** |
|---|---|---|
| Intermediary | a server with a generally accessible service, a **reflector** | all hosts on a network, reached through a **directed broadcast**, or DNS servers |
| Replies per request | one reply; the attacker prefers services whose reply is larger than the request | many replies, one from each host on the network, or one reply that is many times larger than the request |
| Examples | DNS and echo services; an attack on Google in 2017 used 180,000 servers, including DNS servers | the smurf program (ping to a network's broadcast address), DNS amplification |

- **Amplification** is thus a variant of reflection in which each request produces *multiple* replies. {#amplification}
- In a **DNS amplification attack**, a small DNS request produces a much larger reply. Here the amplification comes from the size of the reply, not from many responding computers.
- The intermediaries are often well-connected servers, so the attack traffic is hidden in their normal traffic.

Two things set reflection attacks apart from ordinary flooding:

- **No backscatter.** All replies go to the target, so the attacks are invisible to researchers who monitor unused addresses.
- **Spoofing is a must.** If forged source addresses are filtered out, reflection and amplification become impossible. Flooding, SYN spoofing and DDoS, on the other hand, can succeed even with real addresses.

## Flash crowd: overload without an attacker {#flash-crowd-överbelastning-utan-angripare}

Even entirely legitimate traffic can knock out a service. When a website suddenly gets a lot of publicity, or during big events such as the Olympics, there can be more visitors than the server and the link can handle. This is called a **flash crowd**. The expression being **slashdotted** comes from the fact that a link on the news site Slashdot often overloaded the page it pointed to. {#flash-crowd}

- A flash crowd is not an attack, but the result is the same as with DoS: the service becomes unavailable.
- It shows why DoS cannot be prevented entirely. Enough valid traffic will overload any connection.
- The usual response is excess bandwidth and replicated servers at several sites. This is expensive.

## The four lines of defense {#försvarets-fyra-linjer}

| Line | When | What it does |
|---|---|---|
| **Attack prevention and preemption** | before the attack | lets the victim endure the attack without denying service to legitimate users, for example with policies for resource consumption and backup resources available on demand |
| **Attack detection and filtering** | during the attack | detects the attack as it begins, by looking for suspicious patterns, and filters out packets that are likely part of it |
| **Attack source traceback and identification** {#traceback} | during and after | tries to find the source in order to prevent future attacks, but seldom gives results fast enough to stop an ongoing attack |
| **Attack reaction** | after the attack | tries to eliminate or curtail the effects |

The most important preventive measures:

- **Antispoofing filters near the source.** The customers' ISP knows which addresses are valid and should stop packets with a forged source address. This is one of the oldest and most fundamental recommendations.
- **Filter upstream.** Defenses against flooding must be placed in the ISP's network, because the organization's own router sits after the link that is being flooded.
- **Use rate limiting** for ICMP packets, for example, and do not let directed broadcasts in from outside.
- **Protect the applications,** for example with a captcha that tells humans apart from automated requests.
- **Keep your own systems secure,** so that they do not become zombies or intermediaries, and mirror important servers at several sites.

Against SYN spoofing there are **SYN cookies**, where the server saves nothing until the connection is established, and **random drop**, which drops a randomly chosen incomplete connection when the table is full.

In Lecture 2, DDoS mitigation is listed among the controls in the network security layer of the data center security model.

## When an attack is detected {#när-en-attack-upptäcks}

Preparation decides how things go. The organization needs an **incident response plan** with details of how to contact the ISP's technical staff without using the network. It also needs monitoring and knowledge of what its normal traffic looks like (see the chapter on intrusion detection). Otherwise the first sign will come from users who complain.

Once the attack is detected:

1. **Identify the type of attack** by capturing and analyzing incoming packets, yourself or with the ISP's help. This is similar to Detection and Analysis, the first step of incident response in Lecture 2.
2. **Filter out the attack.** Flooding can only be stopped upstream, so the ISP installs the filters on its routers. If the attack exploits a bug, the bug is fixed.
3. **Trace the source** through the ISP if you want to. This is difficult with spoofed addresses and is done mainly if the attack is to be reported to law enforcement.
4. **Move if the filters are not enough:** switch to backup servers or set up new servers at a new site with new addresses.
5. **Learn from the incident** and improve security.
`,
  boxes: {
    "bok7-dos": {
      keyPoints: [
        "Denial of service (DoS): targets availability by exhausting a resource that the service needs.",
        "Three kinds of resources: network bandwidth, system resources and application resources.",
        "Flooding attack: more traffic than the link to the target can handle, often ICMP, UDP or SYN packets.",
        "Source address spoofing: a forged source address hides the attacker; the replies are scattered as backscatter traffic.",
        "DDoS: many zombies in a botnet, controlled through handlers, attack at once.",
        "Reflection attack: ordinary servers reply to the target's forged address.",
        "Amplification attack: each request produces many replies, or in DNS amplification one much larger reply.",
        "Flash crowd (slashdotted): legitimate overload after a lot of publicity, not an attack.",
        "The four lines of defense: prevention, detection and filtering, traceback and reaction.",
      ],
      pitfalls: [
        "DoS targets availability; no data is leaked (confidentiality) or changed (integrity).",
        "In DDoS, the intermediaries run the attacker's programs (zombies); in reflection and amplification, they are ordinary servers that work normally.",
        "Reflection gives one reply per request; amplification gives many replies, or one much larger reply.",
        "Reflection attacks produce no backscatter and require spoofing; flooding and DDoS can succeed with real addresses.",
        "A flash crowd is legitimate traffic, not a DDoS attack, even though the result is the same.",
      ],
    },
  },
};
