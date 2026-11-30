// Kompendiet på engelska: kapitlet bok13 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok13",
  title: "Cloud and IoT security",
  lead: "The cloud models according to NIST, who is responsible for what, the top cloud threats according to the Cloud Security Alliance, and how the Internet of things is built and protected.",
  body: `
## The core {#kärnan}

- **Cloud computing** has, according to NIST, five essential characteristics, three service models and four deployment models.
- **The service models SaaS, PaaS and IaaS** are nested. The further down the stack the customer rents, the more the customer manages on its own.
- **Responsibility is shared.** The customer hands over control to the provider but keeps accountability for its security policies.
- The **Cloud Security Alliance (CSA)** lists seven threats that are specific to the cloud.
- The **Internet of things (IoT)** is billions of interconnected smart devices. The devices at the edge of the network are the weakest part, partly because they are hard to patch.

## What cloud computing is {#vad-cloud-computing-är}

According to NIST, the customer gets on-demand network access to a shared pool of resources (networks, servers, storage, applications and services). The resources are rapidly provisioned and released with minimal interaction with the provider.

The five **essential characteristics**:

| Characteristic | What it means |
|---|---|
| **Broad network access** | the services are accessed over the network through standard mechanisms, from mobile phones, laptops and tablets |
| **Rapid elasticity** | resources are expanded and reduced as needed, for example many servers for the duration of a task |
| **Measured service** | usage (storage, processing, bandwidth) is metered automatically, so that both the provider and the customer can see it |
| **On-demand self-service** | the customer provisions resources, such as server time and storage, on its own, without any human interaction with the provider |
| **Resource pooling** {#resource-pooling} | the provider's resources are shared among many customers in a multi-tenant model; the customer usually does not know their exact location |

## The service models: SaaS, PaaS and IaaS {#tjänstemodellerna-saas-paas-och-iaas}

| Model | The customer gets | Examples |
|---|---|---|
| **Software as a service (SaaS)** | the provider's ready-made applications, usually through a web browser; the customer avoids installation, upgrades and patches | Gmail, Microsoft 365, Salesforce |
| **Platform as a service (PaaS)** | a platform on which to run its own applications, with development tools and run-time environments; in effect an operating system in the cloud | Heroku, Google AppEngine |
| **Infrastructure as a service (IaaS)** | virtual machines, storage and networks, on which the customer can run any software, including its own operating systems | Amazon EC2, Google Compute Engine |

The provider always handles the physical infrastructure. Further up the stack, it takes over more:

| | The provider manages | The customer manages |
|---|---|---|
| **IaaS** {#iaas-ansvar} | servers, storage, networks and the facility, plus the hypervisor that runs the virtual machines | operating systems and applications, sometimes certain network functions such as host firewalls |
| **PaaS** | in addition, the run-time environment, databases, libraries and other middleware | its own applications: developing, testing, deploying and managing them |
| **SaaS** | in addition, the applications: deployment, configuration, maintenance and updates | the use of the applications, and the settings for its own users |

Responsibility for security follows the same pattern. Customers are responsible for application-level security. The provider is responsible for physical security (see the chapter on physical and infrastructure security) and some software security, such as external firewall policies. The layers in between are shared. So the customer loses control but keeps accountability for its security and privacy policies. The guest lecture says the same thing with "cloud security is identity security": the provider secures the platform, and the customer secures its configuration, its data and its permissions.

## The deployment models {#driftsmodellerna}

| Model | Who the cloud is for | Characteristics |
|---|---|---|
| **Public cloud** | the general public or a large industry group; owned by an organization selling cloud services | the provider is responsible for the infrastructure and for the control of data and operations; inexpensive, but security is the principal concern |
| **Private cloud** | one organization, within its own IT environment; managed in-house or by a third party | the key motivation is security, for example control over where data is stored |
| **Community cloud** {#community-cloud} | several independent organizations with similar requirements, for example in healthcare | restricted access like a private cloud, shared resources like a public cloud |
| **Hybrid cloud** | two or more clouds that remain unique entities but are bound together so that data and applications can be moved | sensitive data in the private part, less sensitive data in the public part |

The book's comparison in brief:

| | Private | Community | Public | Hybrid |
|---|---|---|---|---|
| Security | most secure option | very secure | moderately secure | very secure |
| Scalability | limited | limited | very high | very high |
| Cost | high | medium | low | medium |

In a public cloud, all major components are outside the enterprise firewall. Perimeter security, the outermost layer of the zero trust circle in Lecture 2, is then not enough; the protection must sit in the layers inside it. On the other hand, large providers may have more resources to devote to security than a private cloud.

## The actors {#aktörerna}

NIST's **reference architecture** describes what cloud services provide, not how they are designed. It has five actors:

| Actor | Role |
|---|---|
| **Cloud service consumer (CSC)** | uses services from a provider |
| **Cloud service provider (CSP)** | makes the service available |
| **Cloud auditor** | assesses the services independently, for example their security, privacy and performance |
| **Cloud broker** | manages the use and delivery of services for the customer and negotiates with the providers |
| **Cloud carrier** | provides the connectivity and transport between providers and customers |

A broker offers **service intermediation** (value-added services such as identity management), **service aggregation** (combining the services of several providers) and **service arbitrage** (like aggregation, but the services are not fixed).

## The threats to the cloud {#hoten-mot-molnet}

Security controls in the cloud are similar to those in any other IT environment, but the way the cloud operates brings risks of its own. Customers share the provider's resources and must be protected from one another; virtualization protects against most of this, but not everything. The customer must also be protected against the provider, for example if a retired hard disk is not wiped.

The **Cloud Security Alliance** lists seven threats that are specific to the cloud:

| Threat | In short |
|---|---|
| **Abuse and nefarious use of cloud computing** | it is easy to register, sometimes for free, so attackers use the cloud for spamming, malicious code and DoS attacks |
| **Insecure interfaces and APIs** {#insecure-apis} | customers manage the services through the provider's interfaces and APIs, so the security of the service depends on them |
| **Malicious insiders** | the customer places great trust in the provider, and certain roles, such as the provider's system administrators, are high risk |
| **Shared technology issues** | IaaS customers share components, such as CPU caches, that were not designed to keep customers isolated |
| **Data loss or leakage** | for many customers, the most devastating impact of a breach |
| **Account or service hijacking** | attackers take over accounts, usually with stolen credentials |
| **Unknown risk profile** | the customer cedes control and does not see the whole risk picture |

**Insecure interfaces and APIs** was the answer to one of last year's exam questions. Account or service hijacking shows why the guest lecture calls cloud security identity security; among other countermeasures, the book suggests two-factor authentication (MFA, see Lecture 2).

## Data protection in the cloud {#dataskydd-i-molnet}

Data can be destroyed in many ways, for example if records are deleted without a backup or if the encryption key is lost. In the cloud the threat is greater, because there are more risks and they interact. Cloud databases come in two models:

| | **Multi-instance model** | **Multi-tenant model** |
|---|---|---|
| Setup | each customer gets its own DBMS on its own virtual machine | the customers share a predefined environment, and each customer's data is tagged with a subscriber identifier |
| Control | the customer itself controls role definition, user authorization and other security administration | it looks like a dedicated instance, but the customer relies on the provider to keep the environment secure |

Data must be secured **at rest**, **in transit** and **in use**, and access to it must be controlled. For data at rest, the ideal is for the customer to encrypt the database itself and for the provider never to get the key. The provider then cannot read the data, but the data can still be corrupted or made unavailable. Database encryption is explained in the chapter on database and data center security. {#data-at-rest}

## Security as a service {#security-as-a-service}

**Security as a service** is a package of security services from a service provider that offloads much of the security responsibility from the enterprise. In the cloud it is called **cloud security as a service (SecaaS)** and is a segment of the provider's SaaS offering. The services are delivered via the cloud, either to cloud-based systems or to the customer's own on-premise systems. {#secaas}

The CSA divides SecaaS into ten categories: identity and access management, data loss prevention, web security, e-mail security, security assessments, intrusion management, SIEM, encryption, business continuity and disaster recovery, and network security. The ones that are easiest to confuse:

| Category | What it does |
|---|---|
| **Identity and access management (IAM)** | verifies identities, grants the correct level of access and removes it when someone should no longer have it |
| **Data loss prevention (DLP)** | monitors and protects data at rest, in motion and in use |
| **Security assessments** | third-party audits of the cloud services |
| **Intrusion management** | detects, prevents and responds to intrusions with IDSs and IPSs (see the chapter on intrusion detection) |
| **Security information and event management (SIEM)** | aggregates and analyzes log and event data for real-time alerts |

**OpenStack** is an open-source cloud operating system for IaaS. Its security module, **Keystone**, handles identity among other things, and identity is the basis for RBAC.

## Internet of things {#internet-of-things}

**IoT** is the expanding interconnection of smart devices, ranging from appliances to tiny sensors. The devices have embedded short-range transceivers and communicate with people and with each other, usually through the cloud.

An IoT-enabled device is built from five components:

| Component | What it does |
|---|---|
| **Sensor** | measures something in its environment and delivers an electronic signal |
| **Actuator** | receives a signal from a controller and acts on its environment |
| **Microcontroller** | the "smart" in a smart device |
| **Transceiver** | transmits and receives data, usually wirelessly |
| **RFID** | identifies items with radio waves, using tags and readers |

IoT is divided into four levels, from the devices in toward the center:

| Level | What is there |
|---|---|
| **Edge** | the network of IoT-enabled devices, that is, sensors and actuators, and **gateways** that translate between the devices' protocols and the networks above |
| **Fog** {#fog} | processing close to the sensors, which converts large data flows into information and reduces the volume of data before it is stored; sometimes called the edge computing level |
| **Core** | the core network, also called the **backbone network**, which connects geographically dispersed fog networks with each other and with other networks |
| **Cloud** | storage and processing of the aggregated data, and the applications that manage the devices and analyze the data |

Fog is the opposite of the cloud: the cloud is central, with high latency, while fog sits out at the devices, with low latency.

## IoT security {#iot-säkerhet}

The book calls IoT perhaps the most complex and undeveloped area of network security. The 2016 Mirai attack showed why: a botnet of hundreds of thousands of compromised IoT devices disrupted Internet access on the U.S. east coast (see the chapter on denial-of-service attacks).

- **Constrained devices** usually have no security features at all. A gateway can secure the communication between itself and the central systems, but the devices behind it are outside that zone of security.
- **Patching vulnerability:** embedded devices are full of vulnerabilities, and there is no good way to patch them. The chip manufacturers want to produce quickly and cheaply, the device manufacturers care about the functionality of the device, and the end user often has no means of patching. Through a sensor, an attacker can insert false data; through an actuator, the attacker can affect machinery. {#patching}

ITU-T Recommendation Y.2066 sums up the security requirements: communication security, data management security, service provision security, integration of security policies and techniques, **mutual authentication and authorization** before a device or user is let in, and **security audit**, so that every access can be traced.

Cisco's IoT security framework regards the devices at the edge as the most vulnerable part: they are often not in a physically secure environment and must function for years. For wireless sensor networks there is **MiniSec**, an open-source security module that provides confidentiality, authentication and replay protection with low energy consumption.
`,
  boxes: {
    "bok13-moln": {
      keyPoints: [
        "The five essential characteristics according to NIST are broad network access, rapid elasticity, measured service, on-demand self-service and resource pooling.",
        "The service models: in SaaS the customer uses ready-made applications, in PaaS it runs its own applications on the provider's platform, in IaaS it manages operating systems and applications.",
        "Shared responsibility: the customer has application-level security, the provider physical security, and the layers in between are shared; the customer keeps accountability for its policies.",
        "The deployment models: public (everyone), private (one organization), community (several with similar requirements) and hybrid (separate clouds bound together).",
        "The CSA's cloud-specific threats are abuse of cloud computing, insecure interfaces and APIs, malicious insiders, shared technology issues, data loss or leakage, account or service hijacking and unknown risk profile.",
        "Data protection at rest: the ideal is for the customer to encrypt and for the provider never to get the key.",
        "SecaaS: security services such as IAM, DLP, SIEM and intrusion management, delivered via the cloud as part of SaaS.",
        "The four levels of IoT are edge (devices and gateways), fog (processing close to the sensors), core (the backbone network) and cloud.",
        "Patching vulnerability: IoT devices are full of vulnerabilities, but there is no good way to patch them.",
      ],
      pitfalls: [
        "In IaaS the customer manages the operating system; in PaaS the provider also handles the run-time environment, and the customer only its own applications.",
        "A community cloud is shared by several organizations with similar requirements; a hybrid cloud is several separate clouds bound together.",
        "The customer loses control in the cloud, but not accountability for its security and privacy policies.",
        "Fog processes data close to the sensors; edge is the devices themselves and the gateways, even though fog is sometimes called the edge computing level.",
        "The CSA's list covers threats that are specific to the cloud; general threats such as phishing and lost USB sticks are not on it.",
      ],
    },
  },
};
