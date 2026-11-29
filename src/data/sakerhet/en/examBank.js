// Engelska versionen av förklaringarna till förra årets tentafrågor
// (examBank.js, sak-01–26). Frågetext och alternativ är tentornas egna och
// redan engelska; här står sajtens förklaring (`explanation`) och i två
// fall en anmärkning (`note`). Se HANDOFF, "Säkerhet på engelska".

export const examBank = {
  // Which technique can be used to mitigate SQL injection attacks?
  //     Encrypting all database queries
  //     Enabling automatic backups
  //   ✓ Use of prepared statements
  //     Disabling database logging
  "sak-01": {
    explanation:
      "Prepared statements send the SQL code and the user's input separately, so the input can never be interpreted as code. Encryption, backups and logging do not affect how the query is interpreted. The same technique is used in the Java/JDBC part of the Databases module (PreparedStatement).",
  },
  // Which of the following is an example of multi-factor authentication?
  //     Username and password
  //   ✓ Smartcard and fingerprint
  //     Password and security question
  //     Captcha and PIN
  "sak-02": {
    explanation:
      "Multi-factor authentication requires factors from different categories: something you know, something you possess, something you are. A smartcard (something you possess) plus a fingerprint (something you are) covers two categories. A password plus a security question are two things you know, so they count as one factor. A username identifies you but does not authenticate you. A captcha only shows that you are a human.",
  },
  // What is the purpose of a firewall?
  //     To identify the source of a security breach
  //   ✓ To act as a boundary system that separates different security domains within and between organisations
  //     To ensure that business operations can continue during and after a disaster
  "sak-03": {
    explanation:
      "A firewall is a boundary between security domains, for example the internal network and the internet. Identifying the source of a security breach is incident investigation. Ensuring that business operations continue after a disaster is business continuity planning.",
  },
  // In the context of business continuity planning, what does "RTO" stand for?
  //     Response Time Optimization
  //     Risk Transfer Option
  //   ✓ Recovery Time Objective
  //     Real-Time Optimization
  "sak-04": {
    explanation:
      "RTO is the longest time a service may be down after a disruption before it must be restored. The term belongs to business continuity planning.",
  },
  // What is the first step in an incident response plan?
  //   ✓ Detection and analysis
  //     Eradication
  //     Containment
  //     Recovery
  "sak-05": {
    explanation:
      "You have to detect and understand the incident before you can limit it (containment), remove its cause (eradication) and restore systems (recovery). Preparation takes place before any incident occurs, but that option is not offered here.",
  },
  // Which of the following is NOT an example of a physical security control?
  //     Biometric access system
  //     Security camera
  //   ✓ Encryption
  //     Alarm system
  "sak-06": {
    explanation:
      "Encryption is a technical (logical) control. The other three protect premises and equipment physically. A biometric access system counts as physical because it controls access to premises.",
  },
  // What is the purpose of a security policy in an organization?
  //     To train employees on security practices
  //   ✓ To outline the goals and responsibilities for securing information and systems
  //     To outline the security of network infrastructure for employees to understand
  //     To prevent external attacks
  "sak-07": {
    explanation:
      "The policy states what is to be protected, what the goals are and who is responsible. Training and technical protection are measures that follow from the policy. Network infrastructure and external attacks are too narrow a scope.",
  },
  // In a network attack, what is a "man-in-the-middle" attack?
  //     A brute-force attack on a password
  //   ✓ A type of attack where an unauthorized party intercepts communication between two legitimate parties
  //     A phishing attack
  //     A denial-of-service attack
  "sak-08": {
    explanation:
      "The attacker places themselves between two parties who believe they are talking directly to each other. The attacker can read or alter what is sent. The attack threatens both confidentiality and integrity.",
  },
  // Which of the following best describes a zero-day exploit?
  //   ✓ A vulnerability known to attackers but unknown to the vendor
  //     A vulnerability exploited after a patch has been released
  //     An exploit used to attack a system with outdated software
  //     A backup mechanism to restore system availability
  "sak-09": {
    explanation:
      "\"Zero-day\" means that the vendor has had zero days to fix the vulnerability. A vulnerability exploited after a patch has been released, or in a system with outdated software, is already known.",
  },
  // What does a firewall primarily protect against?
  //     Weak password policies
  //     Insider threats
  //     Malicious software installed on the system
  //   ✓ Unauthorized access to a private network
  "sak-10": {
    explanation:
      "A firewall filters traffic at the boundary of the network. It does not protect against insiders who are already inside. Nor does it protect against malicious software that is already installed, or against weak password policies.",
  },
  // A virus that attaches itself to a legitimate program and can spread when the program is executed is called a:
  //   ✓ File infector virus
  //     Polymorphic virus
  //     Boot sector virus
  //     Macro virus
  "sak-11": {
    explanation:
      "The classification is based on what the virus infects. A file infector virus infects executable files, a boot sector virus infects the boot sector, and a macro virus infects macros in documents. Polymorphic describes how the virus conceals itself, by changing its code with each infection, not where it sits.",
  },
  // What is the primary goal of a penetration test?
  //     To permanently fix vulnerabilities in a system
  //   ✓ To identify exploitable vulnerabilities in a system
  //     To verify user authentication mechanisms
  //     To measure system performance under stress
  "sak-12": {
    explanation:
      "A penetration test simulates an attack to find vulnerabilities that can actually be exploited. Fixing them is a separate step. Measuring system performance under stress is a load test.",
  },
  // Role-Based Access Control (RBAC) is primarily based on:
  //     The classification levels of data
  //     The identity of users
  //   ✓ The roles that users have within an organization
  //     The time of day the access request is made
  "sak-13": {
    explanation:
      "In RBAC, access rights are assigned to roles, and users are assigned to roles. Classification levels belong to MAC, the identity of users to DAC, and conditions such as the time of day to attribute-based access control.",
  },
  // In discretionary access control (DAC), who determines the access permissions?
  //   ✓ The resource owner
  //     The security officer
  //     The system administrator
  //     The operating system
  "sak-14": {
    explanation:
      "\"Discretionary\" means that the owner of the resource decides, at their own discretion, who gets access. In MAC, it is the system that decides based on classification, not the owner.",
  },
  // What is the primary goal of an Intrusion Detection System (IDS)?
  //   ✓ Detect and alert on suspicious activities
  //     Ensure that users can access any resource they need
  //     Prevent system downtime
  //     Analyze network traffic for performance issues
  "sak-15": {
    explanation:
      "An IDS detects and raises alerts, but it does not block traffic itself. Systems that also block traffic are called intrusion prevention systems (IPS), which are covered in chapter 9 of Stallings.",
  },
  // What does the term "public key" refer to in public key cryptography?
  //   ✓ A key that is known by everyone and used to encrypt messages
  //     A key that is used for both encryption and decryption
  //     A key that is shared between two parties in a secure communication
  //     A key that only the recipient knows and uses to decrypt messages
  "sak-16": {
    explanation:
      "The public key may be distributed freely and is used to encrypt messages to the recipient. The key that only the recipient knows and uses to decrypt is the private key. A key that is shared between two parties and used for both encryption and decryption is a symmetric key.",
    note:
      "The question text on the exam says 5 points, but the exam counts the question as 6 (total points: 6). Only then do the points add up to 100.",
  },
  // In symmetric encryption, the encryption key is:
  //     Always publicly available
  //     Used for digital signatures
  //     Kept private by the sender only
  //   ✓ Shared between the sender and receiver
  "sak-17": {
    explanation:
      "Symmetric encryption uses the same key for encryption and decryption, so both the sender and the receiver must have it. It must also be kept secret from everyone else. Digital signatures are based on asymmetric encryption.",
  },
  // Which type of attack aims to make a service unavailable to its users?
  //     Phishing
  //     Man-in-the-Middle
  //     Spoofing
  //   ✓ Denial of Service (DoS)
  "sak-18": {
    explanation:
      "A DoS attack targets availability. Phishing tricks users into giving away information, man-in-the-middle intercepts traffic and spoofing fakes the sender's identity.",
  },
  // In the context of information security, integrity refers to:
  //   ✓ Ensuring that data is protected from unauthorised modification and remains accurate and complete.
  //     Protecting information from unauthorized access
  //     Ensuring compliance with legal standards
  //     Ensuring that data is available when needed
  "sak-19": {
    explanation:
      "Integrity means that data is not modified without authorization. \"Unauthorized access\" describes confidentiality, and \"available when needed\" describes availability. Those are the other two CIA objectives.",
  },
  // Which of the following is a KEY goal of computer security that also addresses privacy?
  //     Availability
  //     Usability
  //   ✓ Confidentiality
  //     Integrity
  "sak-20": {
    explanation:
      "In Stallings, confidentiality covers both data confidentiality and privacy. Privacy means that individuals control what information about them is collected and disclosed. Usability is not a security goal.",
  },
  // What software is most commonly used by organizations to manage users, groups, and privileges in internal networks?
  //     Microsoft System Center
  //   ✓ Microsoft Active Directory
  //     OpenLDAP
  //     Cisco Identity Services Engine
  "sak-21": {
    explanation:
      "Active Directory is Microsoft's directory service for users, groups and privileges in Windows networks. It is the most common one in organizations. System Center is used to manage computers and servers. OpenLDAP is an open-source directory service, but it is less widely used. Cisco ISE controls access to the network.",
  },
  // Which of the following is not a common web application vulnerability?
  //     Cross-Site Scripting
  //     Broken Access Control
  //     SQL Injection
  //   ✓ Buffer Overflow
  "sak-22": {
    explanation:
      "Cross-site scripting (XSS), broken access control and SQL injection are typical web application vulnerabilities. Buffer overflow is a memory error in programs written in languages such as C. It has a chapter of its own (chapter 10) in Stallings.",
  },
  // What does the blind SQL injection technique do?
  //     It allows the attacker to encrypt all database queries.
  //     It allows for enabling automatic backups without the users knowledge.
  //     It allows attackers to infer the data present in a database system even when the system is sufficiently secure to not display any erroneous information back to the attacker
  //     It allows attackers to infer the data present in a database system even when the system is sufficiently secure to not display any erroneous information back to the attacker.
  "sak-23": {
    explanation:
      "Blind SQL injection is an inferential attack, one of the categories of SQL injection attacks. This is not the same as inference in databases, where you only make authorized queries. The attacker asks yes/no questions through the input and draws conclusions from how the page behaves, even when no error messages are displayed.",
    note:
      "The exam had the typo \"bling\", corrected here to \"blind\". Two of the options (3 and 4 on the exam) are identical except that one of them ends with a period, and both count as correct.",
  },
  // Which of the alternatives is a Cloud Security Alliance [CSA13] listed as one of the top cloud-specific security threats:
  //     Captcha and PIN
  //     Password and security question
  //     Insider profiles
  //   ✓ Insecure Interfaces and APIs
  "sak-24": {
    explanation:
      "Insecure interfaces and APIs are on the CSA's list of the top cloud-specific security threats. Customers manage and interact with the cloud service through these interfaces, so weaknesses there expose everything. Two of the options are copied from the multi-factor authentication question, and \"Insider profiles\" is not on the list.",
  },
  // What is IT Security Management?
  //     The formal process used to develop a coherent secure system that is always active in preventing capacity towards malicious attempts.
  //     The formal process of engaging external services and tools to make sure that any IS systems can be protected at all times without attempting to compromise the quality of the services and tools towards secure practices.
  //     The formal process of containment, recovery, and eradication of malicious attempts in any digital system.
  //   ✓ The formal process used to develop and maintain appropriate levels of computer security for an organization’s assets, by preserving their confidentiality, integrity, availability, accountability, authenticity, and reliability.
  "sak-25": {
    explanation:
      "The correct answer is the definition in chapter 14 of Stallings. Its key features are \"appropriate levels\" (security matched to the risk, not maximum security) and the six properties: CIA, accountability, authenticity and reliability. Option 3 describes incident handling.",
  },
  // What does the virtual firewall do?
  //     Identifies the source of a security breach, by offering a greater level of flexibility and scalability than many traditional structures can support.
  //     Acts as a boundary system that separates different security domains within and between organisations by ensuring that business operations can continue during and after disaster.
  //   ✓ Provides firewall capabilities for the network traffic flowing between systems hosted in a virtualized or cloud environment that does not require this traffic to be routed out to a physically separate network supporting traditional firewall services
  "sak-26": {
    explanation:
      "A virtual firewall filters the traffic between virtual machines on the same physical host or in the cloud. The traffic does not have to be routed out to a separate physical firewall. The two wrong options are pieced together from distractors in the question about the purpose of a firewall.",
  },
};
