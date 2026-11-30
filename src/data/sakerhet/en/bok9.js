// Kompendiet på engelska: kapitlet bok9 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok9",
  title: "Firewalls and intrusion prevention",
  lead: "Why an organization puts a firewall at its boundary, what it can and cannot do, the four types, where it can be placed, and how an IPS and a UTM build on it.",
  body: `
## The core {#kärnan}

- **A firewall is a boundary between security domains,** for example between the company's network and the internet, and a single point of control for the traffic.
- **Three design goals:** all traffic passes through the firewall, only authorized traffic is let through, and the firewall itself is immune to penetration. {#tre-designmal}
- **The firewall has limitations:** it does not protect against traffic that bypasses it, not fully against insiders, and not against infected devices that are carried in.
- **Four types** differ in what they look at: individual packets, connections or the content of the application.
- **The firewall can sit in different places,** including virtually, and there is often a DMZ between an external and an internal firewall.
- **An IPS is an IDS that can also block,** and a UTM combines many protections in a single box.

## Why firewalls are needed {#varför-brandväggar-behövs}

Organizations must be connected to the internet, but the same connection lets the outside world reach their own systems. Protecting each computer on its own (**host-based security**) means that hundreds or thousands of machines must be upgraded as soon as a flaw is discovered. That is difficult and not always cost effective.

A **firewall** is the complement. It is placed between the internal network and the internet and forms an outer wall, a **perimeter**. More generally, the book defines a firewall as "a boundary system that separates different security domains", both within and between organizations. That was the answer to one of last year's exam questions. {#sakerhetsdomaner}

- The firewall provides a single point of passage, a **choke point**, where security and logging can be concentrated.
- It is an additional layer in **defense in depth**, not a replacement for the protection on each machine.

In Lecture 2, the firewall (NGFW, next-generation firewall) and IDS/IPS are in the network layer of the data center model.

## Design goals and access policy {#designmål-och-access-policy}

The book gives three **design goals** for a firewall:

1. **All traffic** between the inside and the outside, in both directions, passes through the firewall. Other ways into the network are physically blocked.
2. **Only authorized traffic** is let through, as defined by the organization's local security policy.
3. **The firewall itself is immune to penetration.** It runs on a hardened system with a secured operating system.

What counts as authorized is set out in the firewall's **access policy**: which address ranges, protocols, applications and content types may pass. The policy should be based on the organization's risk assessment and security policy (see Lecture 2).

The **NIST SP 800-41** guidelines list four characteristics that the policy can filter on:

| Characteristic | What the firewall looks at |
|---|---|
| **IP address and protocol values** | addresses, port numbers and direction of flow (packet filter and stateful inspection) |
| **Application protocol** | the content of the application traffic, for example e-mail checked for spam (application-level gateway) |
| **User identity** | who the user is, once the user has logged in with secure authentication |
| **Network activity** | patterns such as the time of day or the rate of requests, for example to detect scanning |

## What the firewall can and cannot do {#vad-brandväggen-klarar-och-inte-klarar}

**What the firewall can do:**

- keep unauthorized users out of the protected network at a single choke point {#obehoriga-utanfor}
- stop vulnerable services from being reached from outside or from reaching out, and protect against some kinds of forged addresses (**IP address spoofing**)
- be the location for logging, alarms and monitoring
- carry functions that are not security related, such as network address translation (NAT), and be the platform for a VPN {#nat-vpn}

**What the firewall cannot do:**

- stop attacks that **bypass** it, for example through an internal computer with its own mobile broadband or a direct connection to a peer organization
- protect fully against **internal threats:** a disgruntled employee, or an employee who unwittingly helps an attacker
- protect an improperly secured **wireless LAN**, which can be reached from outside and where the traffic can bypass an internal firewall
- stop a **laptop or a USB stick** that was infected outside the network and is then connected inside {#smittad-enhet}

Last year's exams asked what a firewall mainly protects against. The answer was unauthorized access to a private network, not insiders, weak passwords or malware that is already installed.

## Four types of firewalls {#fyra-typer-av-brandväggar}

| Type | What it does | Advantages and disadvantages |
|---|---|---|
| **Packet filtering firewall** | compares each IP packet on its own with a list of rules: addresses, ports, protocol and interface | simple and fast, but does not see application data, logs little and is easy to misconfigure |
| **Stateful packet inspection firewall** {#stateful} | like a packet filter, but also keeps a table of the TCP connections that are established | lets in only packets that belong to a connection in the table |
| **Application-level gateway**, also **application proxy** {#application-gateway} | relays the traffic for a specific application. The user authenticates, and only applications that the gateway has proxy code for get through. | more secure than packet filters, can turn off individual features and logs easily, but each connection needs more processing |
| **Circuit-level gateway**, also circuit-level proxy {#circuit-level} | sets up two TCP connections, one to each side, and relays data between them without examining the contents | the security lies in which connections are allowed |

**Packet filter and stateful.** A packet filter judges each packet in isolation and must therefore leave many ports open so that the replies to internal connections can get in. A stateful firewall remembers the connections and lets in only what fits one of them.

**The default policy.** If a packet matches no rule, a default policy applies:

- **Default = discard:** anything that is not expressly permitted is prohibited. The most conservative choice, and the one businesses and government organizations usually prefer.
- **Default = forward:** anything that is not expressly prohibited is permitted. Easier for the users, but less secure.

**Two attacks on packet filters:** in IP address spoofing, packets from outside carry an internal source address, and in a **tiny fragment attack** the packet is split into fragments so small that the TCP header ends up in a separate fragment and gets past the rules.

**Application-level and circuit-level.** Both split the connection in two, but only the application-level gateway examines the contents. If the administrator trusts the internal users, a circuit-level gateway can be used for outgoing traffic and an application-level gateway for incoming traffic.

## Where the firewall sits {#var-brandväggen-sitter}

The book calls this **firewall basing**:

| Basing | What it is |
|---|---|
| **Bastion host** | a hardened system that the administrator has identified as a critical strong point in the network. It runs only essential services, often proxies for application- or circuit-level gateways, and logs all traffic. |
| **Host-based firewall** | a software module that protects an individual host, often a server, with rules tailored to that host. It protects whether the attack comes from inside or outside. |
| **Personal firewall** | protects an individual computer from the internet or the enterprise network. It denies unauthorized access from outside and can monitor outgoing traffic for malware. |
| **Network device firewall** | packet filtering and stateful inspection in routers and switches |
| **Virtual firewall** | firewall functions in a virtualized environment (see below) |

**Virtual firewall.** When servers run as virtual machines on the same physical hardware, the traffic between them never goes out on the physical network, so an external firewall does not see it. A **virtual firewall** provides firewall protection for the traffic between systems in a virtualized or cloud environment, without the traffic having to be routed out to a physically separate network with a traditional firewall. That was the answer to one of last year's exam questions, where the wrong options had been pieced together from other sentences, so read every option to the end. {#virtual-firewall}

The protection can be in a separate virtual machine that acts as a bastion host (**VM bastion host**), in the guest operating system's own firewall (**VM host-based firewall**) or directly in the hypervisor (**hypervisor firewall**). The hypervisor variant can be more secure than the others, because it is neither part of the virtualized network nor visible as a separate machine.

## DMZ, external and internal firewall {#dmz-extern-och-intern-brandvägg}

A common configuration has two firewalls:

| Part | What it does |
|---|---|
| **External firewall** | sits at the edge of the network, just inside the router that connects to the internet. It gives the systems in the DMZ the protection that fits their need to be reached from outside, and gives the rest of the network a basic level of protection. |
| **Demilitarized zone (DMZ)** {#dmz} | the network segment between the firewalls. It holds systems that must be reachable from outside but still need protection: the corporate website, the e-mail server and the DNS server. |
| **Internal firewall** | protects the bulk of the internal network |

The internal firewall serves three purposes:

1. It adds **more stringent** filtering than the external firewall.
2. It provides **two-way** protection with respect to the DMZ: it protects the internal network from a DMZ server that has been taken over by malware, and it protects the DMZ from attacks from inside.
3. Several internal firewalls can protect **portions of the internal network** from each other, for example the servers from the workstations.

Two more concepts belong here:

- **Virtual private network (VPN):** computers that are connected over an insecure network, such as the internet, using encryption and authentication, most often IPSec. The firewall is a natural place for the encryption. If the encryption happens behind the firewall, the firewall sees only encrypted traffic and cannot filter it.
- **Distributed firewall:** stand-alone firewalls plus host-based and personal firewalls that are managed centrally. They also protect against attacks from inside.

## Intrusion prevention and UTM {#intrusion-prevention-och-utm}

An **intrusion detection system (IDS)** detects suspicious activity and raises an alert (see the chapter on intrusion detection). An **intrusion prevention system (IPS)**, also called IDPS, is an IDS that also attempts to **block or prevent** what it detects. Like an IDS, it can use **anomaly detection** (behavior that differs from that of legitimate users) or **signature/heuristic detection** (known malicious behavior). {#ips}

| Type | What it does |
|---|---|
| **Host-based IPS (HIPS)** | sits on an individual host and examines system calls, file access and the registry, among other things. It catches, for example, rootkits, privilege escalation and buffer overflows, and it can run suspicious code in a **sandbox**. |
| **Network-based IPS (NIPS)** | in essence a network-based IDS placed in the traffic flow (inline) that has the authority to modify or discard packets and tear down TCP connections |
| **Distributed or hybrid IPS** | sensors on many hosts and in the network send data to a central analysis system, which sends updated signatures back to all the systems |

A NIPS blocks traffic as a firewall does, but decides when to block with the same methods as an IDS. A HIPS does not replace the protection in the network. It is one layer among others, together with firewalls or a NIPS.

**Unified threat management (UTM).** Many separate products (firewall, IDS, IPS, VPN, antivirus, antispam) are complicated to manage, and devices in sequence make the traffic slower. A UTM replaces them with a single device, which must at least be able to do firewall filtering, intrusion detection and prevention, and antivirus. The major drawback is performance. The difference from a firewall is that the firewall is only one of the functions of the UTM.
`,
  boxes: {
    "bok9-firewall": {
      keyPoints: [
        "Firewall: a boundary between security domains, within and between organizations, with a single choke point.",
        "Three design goals: all traffic passes through the firewall, only authorized traffic is let through, the firewall itself is immune to penetration.",
        "Limitations: does not protect against traffic that bypasses it, not fully against insiders, not against insecure wireless networks or infected laptops.",
        "Packet filter versus stateful inspection: the packet filter judges each packet in isolation, the stateful firewall also keeps track of established TCP connections.",
        "Application-level gateway: a proxy that relays application traffic and can turn off features; more secure but needs more processing.",
        "Circuit-level gateway: two TCP connections, relaying data without examining the contents.",
        "Virtual firewall: filters the traffic between virtual systems without it having to be routed out to a physical firewall.",
        "DMZ: the zone between the external and internal firewall, for web, e-mail and DNS servers.",
        "IPS: an IDS that also attempts to block; host-based, network-based or distributed/hybrid.",
      ],
      pitfalls: [
        "A firewall protects against unauthorized access from outside, not against insiders or malware that is already inside.",
        "Stateful inspection adds a table of connections; it is the application-level gateway that examines application data.",
        "Both the application-level and the circuit-level gateway split the connection in two, but only the application-level gateway examines the contents.",
        "An IDS detects and raises an alert; an IPS also attempts to stop the attack.",
        "A virtual firewall means that the traffic between virtual machines does not have to be sent out to a physical firewall, not the other way around.",
      ],
    },
  },
};
