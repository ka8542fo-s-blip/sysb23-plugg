// Kompendiet på engelska: kapitlet bok16 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok16",
  title: "Physical and infrastructure security",
  lead: "Information systems rest on something physical: hardware, buildings, power and cooling, and people. What threatens that foundation, how to protect it and recover it, and how physical and logical access control can be combined.",
  body: `
## The core {#kärnan}

- **Physical security**, also called **infrastructure security**, protects the physical assets that the information system rests on: the hardware, the buildings, supporting facilities such as power and climate control, and the personnel.
- The book distinguishes it from **logical security**, which protects data from software-based and communication-based threats, and from **premises security**, which protects people and property in the whole facility.
- The threats fall into three categories: **environmental threats**, **technical threats** and **human-caused threats**. Natural disasters are a prime source of the environmental threats.
- For each threat there are measures that prevent or mitigate the damage, and recovery rests on **redundancy**.
- Physical and logical access control can be integrated, for example with an ID card that follows the standard for **personal identity verification (PIV)**.

## Three elements of information system security {#tre-delar-av-informationssystemets-säkerhet}

| Element | Also called | Protects |
|---|---|---|
| **Logical security** | – | computer-based data from software-based and communication-based threats; most of the book is about it |
| **Physical security** | **infrastructure security** | the information systems that contain data, and the people who use, operate and maintain them |
| **Premises security** {#premises} | **corporate security**, **facilities security** | people and property within an entire area, facility or building; often required by laws and regulations |

- Physical security must also prevent any physical access that could compromise logical security.
- Premises security provides, among other things, perimeter security, fire alarms, surveillance systems and guards.
- **Encryption belongs to logical security**, not to physical security. That encryption is not a physical control was the answer to one of last year's exam questions. A biometric access system, on the other hand, counts as physical, because it controls who gets into the building. {#kryptering-logisk}

The data center model in Lecture 2 has physical security and site security as two of its four layers, with controls such as biometric scanners, server cages and fences. This chapter says what those layers must protect against. The data center tiers defined in TIA-942 are covered in the chapter on database and data center security. How much to spend on physical security is decided with a risk assessment, as in Lecture 2.

## What physical security must protect {#vad-physical-security-ska-skydda}

The book sets two requirements. The first is to **prevent damage** to the physical infrastructure, which has four parts:

| Part | Includes |
|---|---|
| **Information system hardware** | data processing and storage equipment, transmission and networking equipment, offline storage media and supporting documentation |
| **Physical facility** | the buildings and other structures that house the systems and networks |
| **Supporting facilities** | what keeps the system running: electrical power, communication services and environmental controls (heat, humidity) |
| **Personnel** | the people who control, maintain and use the systems |

The second requirement is to **prevent misuse** of the infrastructure that leads to misuse of or damage to the information. The misuse can be accidental or malicious: vandalism, theft of equipment, theft by copying, theft of services and unauthorized entry.

## The threats in three categories {#hoten-i-tre-kategorier}

| Category | Covers | Examples |
|---|---|---|
| **Environmental threats** | conditions in the environment that can damage the systems and their data or interrupt their service | inappropriate temperature and humidity, fire and smoke, water, chemical, radiological and biological hazards, dust, pests and mold |
| **Technical threats** {#tekniska-hot} | electrical power and electromagnetic emission | undervoltage, overvoltage, noise, electromagnetic interference |
| **Human-caused threats** | threats that people cause | unauthorized physical access, theft, vandalism, misuse |

**Natural disasters** are a prime, but not the only, source of environmental threats: tornado, hurricane, earthquake, ice storm or blizzard, lightning and flood. They differ in warning time, evacuation and duration. An earthquake comes without warning and can do the greatest damage.

### Environmental threats {#environmental-threats}

| Threat | Why it is dangerous |
|---|---|
| Too hot | the equipment cannot cool itself and components are damaged, for example when the ventilation (HVAC) stops working |
| Too cold | the equipment can undergo **thermal shock** when it is turned on, so that circuit boards crack |
| High humidity | corrosion, and condensation that can cause a short circuit |
| Low humidity {#låg-fukt} | static electricity; a discharge from a person can damage the electronics |
| Fire and smoke | perhaps the most frightening threat. Besides the flames, the heat, toxic fumes, the smoke and the water from fire suppression cause damage, and the power can be knocked out. |
| Water | short circuits, from leaking pipes, precipitation and even the sprinkler system; flooding is less common but worse |
| Chemical, radiological and biological hazards | mainly a risk to personnel |
| Dust | an often overlooked threat to moving parts such as fans and disks |
| Infestation | mold, insects and rodents |

Relative humidity should be kept between 40% and 60%.

### Technical threats {#technical-threats}

Power problems fall into three categories:

| Problem | What it is | Consequence |
|---|---|---|
| **Undervoltage** | less voltage than the equipment needs: anything from temporary dips to **brownouts** (prolonged undervoltage) and power outages | rarely damage, but service is interrupted |
| **Overvoltage** | a surge of voltage, for example from the utility company, a wiring fault in the building or lightning | far more serious: can destroy processors and memories |
| **Noise** | spurious signals carried along the power line | can get through the filtering of the power supply and cause logical errors |

**Electromagnetic interference (EMI)** is broader than noise on the power line: motors, fans, other computers, radio stations and even mobile telephones can interfere with sensitive equipment, through the air or along power lines.

### Human-caused threats {#human-caused-threats}

People are harder to protect against than the environment and technology. The threats are less predictable, and they are designed to overcome the protection and find the most vulnerable point.

| Threat | Means |
|---|---|
| **Unauthorized physical access** | people without authorization get in where they are not allowed to be, which can lead on to theft, vandalism or misuse |
| **Theft** {#theft} | theft of equipment and theft of data by copying; eavesdropping and wiretapping also fall into this category. The thief can be an outsider or an insider. |
| **Vandalism** | destruction of equipment and data |
| **Misuse** | authorized users use the resources improperly, or unauthorized people use them at all |

## Prevention and mitigation measures {#förebyggande-och-begränsande-åtgärder}

One general measure is cloud computing: the less equipment and data on site, the less is exposed to physical threats there.

| Threat | Measures |
|---|---|
| Temperature and humidity | environmental-control equipment of adequate capacity, sensors that warn when thresholds are exceeded, and a reliable power supply |
| Fire | a well-chosen site, no flammables in the computer room, hand-operated and automatic fire extinguishers, fire detectors, a marked power-off switch, copies of data and programs stored off site |
| Smoke | smoke detectors in every computer room, under raised floors and over suspended ceilings |
| Water | water sensors on the floor and under raised floors that cut off power automatically, and shutoff valves whose location is known |
| Dust and pests | filter maintenance, cleaning and pest control |
| Brief power interruptions {#ups} | an **uninterruptible power supply (UPS)** for each piece of critical equipment: a battery that maintains power for a few minutes and can also protect against overvoltage and filter noise |
| Longer blackouts and brownouts | an emergency power source, such as a generator |
| EMI | filters and shielding |
| People | physical access control |

**Physical access control** can be built in steps that can be combined:

1. Restrict access to the building. This keeps out outsiders, but not unauthorized employees.
2. Put the resource in a locked cabinet, safe or room.
3. Bolt the machine to a heavy object. This deters theft, but not vandalism or misuse. {#fastbultning}
4. Protect the power switch with a security device.
5. Fit the equipment with a tracking device, so that an alarm goes off if it is moved out, or so that it can be tracked.

The protection must also cover wiring, electrical power, ventilation, backup media and documents, and be supplemented with sensors, alarms and surveillance systems. Wi-Fi extends access through walls: someone sitting in the parking lot outside can reach the network.

## Recovery from physical security breaches {#återställning-efter-fysiska-incidenter}

- **Redundancy** is the most essential element. It does not undo a breach of confidentiality, such as stolen data or documents, but it does allow lost data to be recovered. {#redundans}
- Important data should be available **off site**, updated as near to real time as the cost justifies, for example with encrypted backups over a private network or the Internet.
- In the most critical cases, an organization can have a **hot site**: a facility at another location that can take over operation instantly, with a near-real-time copy of the data.
- Water, smoke and fire can leave hazardous residue that must be cleaned up before normal operations can resume, often by outside specialists.

## Physical and logical security together {#fysisk-och-logisk-säkerhet-tillsammans}

Physical security becomes more effective with a central destination for all alarms and central control of the entry systems. The next step is to integrate physical and logical access control:

- a single ID card for both doors and systems
- single-step enrollment and termination of users and cards
- a central ID-management system instead of many user directories
- unified event monitoring

The book's example: Bob is logged on to the company's wireless network, but the physical access control system says he never entered the building. Together, the two events suggest that someone has hijacked his account.

**PIV.** The integration requires common standards. The U.S. standard **FIPS 201** defines PIV for federal employees and contractors, and it is a useful guideline for others too. At its center is the **PIV card**, a smart card with both a contact and a contactless interface. It holds cardholder information, certificates, cryptographic keys, biometric data and a PIN, and can therefore support up to three factors (see the chapter on user authentication). The data on the card is digitally signed, so it can be checked that it comes from a trusted source and has not been altered. {#piv-kort}

| Subsystem | What it does |
|---|---|
| **PIV front end** | the interface to the person who requests access, to a facility or to a system: the card, the card reader, PIN and biometrics |
| **PIV card issuance and management** | handles identity proofing and registration, issues cards and keys, and holds the central identity repository |
| **PIV relying subsystem** | determines which physical or logical resource the cardholder may access |

One benefit of the integration is that all access, to both facilities and systems, can be revoked at once from one place.

**PACS.** A **physical access control system (PACS)** controls entry to facilities. The standard NIST SP 800-116 shows how PIV cards are used in a PACS and divides the facility into protected areas. The closer to the security interest, the more factors:

| Area | Means | Factors |
|---|---|---|
| **Unrestricted** | no security interest | – |
| **Controlled** | a buffer zone around the more sensitive areas, only for those with a need for access; entering it does not give access to the security interest | one |
| **Limited** | close to the security interest; uncontrolled movement here may give access, so escorts and other restrictions are needed. Access is often based on group or role. | two |
| **Exclusion** {#exclusion} | contains the security interest, so uncontrolled movement gives direct access; individual authorization only | three |

In the book's model, the areas are nested inside each other, so that a new factor is added at each door.
`,
  boxes: {
    "bok16-fysisk": {
      keyPoints: [
        "Physical security: protects hardware, buildings, supporting facilities (power, communication, climate control) and personnel; also called infrastructure security.",
        "Logical security: protects computer-based data from software-based and communication-based threats.",
        "Premises security: protects people and property in the whole facility; also called corporate or facilities security.",
        "Environmental threats: inappropriate temperature and humidity, fire and smoke, water, chemicals, dust and pests; natural disasters are a prime source.",
        "Technical threats: power problems (undervoltage, overvoltage, noise) and electromagnetic interference (EMI).",
        "Human-caused threats: unauthorized physical access, theft, vandalism and misuse; the hardest, because they are designed to overcome the protection.",
        "UPS and generator: a UPS for brief interruptions (minutes), a generator for longer blackouts and brownouts.",
        "Recovery: redundancy is the most essential element, with data off site and, in critical cases, a hot site.",
        "PIV and PACS: one card for both physical and logical access; one, two or three factors for controlled, limited and exclusion areas.",
      ],
      pitfalls: [
        "Encryption is logical security, not physical security; a biometric access system, on the other hand, is physical, because it controls who gets into the building.",
        "Infrastructure security is another name for physical security; corporate and facilities security are other names for premises security.",
        "Power problems and EMI are technical threats, not environmental threats, even though a lightning strike can cause an overvoltage.",
        "Low humidity causes static electricity; high humidity causes corrosion and condensation; thermal shock comes from turning on equipment that is too cold.",
        "Eavesdropping counts as theft; misuse is when authorized users use the resources improperly, or unauthorized people use them at all.",
      ],
    },
  },
};
