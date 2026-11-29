// Engelska versionen av Bokens kapitel 4 (bok4) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok4",
  label: "Book chapter 4",
  examArea: "Book questions",
  title: "Access control: DAC, MAC, RBAC and ABAC",
  lead: "Four ways to decide who may do what with a resource, and what each one is based on: identity, labels, roles or attributes.",
  sources: ["Stallings & Brown ch. 4 (pp. 188–245)"],
  body: `
## The core {#kärnan}

- **Access control** decides who or what may use a given resource, and in what way, according to a security policy.
- There are three basic elements: **subject** (the one requesting access), **object** (the resource) and **access right** (the way it may be used).
- There are four policies. They differ in what the decision is based on: identity (DAC), labels and clearance (MAC), roles (RBAC) or attributes (ABAC).
- The policies are not mutually exclusive. A system can use several of them for different kinds of resources.
- Around access control, identities, credentials and access must also be managed (ICAM).

## Where access control fits in {#där-access-control-passar-in}

| Function | What it does |
|---|---|
| **Authentication** | verifies that a user's credentials are valid |
| **Authorization** | grants a user or process the right to use a resource |
| **Audit** | reviews records and activities after the fact, to test the controls, ensure that the policy is followed and detect security breaches |

First the user is authenticated. Then access control uses an **authorization database** to decide whether the specific access requested is permitted.

In OWASP's 2021 list of the most critical web application security risks, broken access control was in first place (see the guest lecture).

## Subject, object and access right {#subject-object-och-access-right}

- **Subject:** an entity capable of accessing objects. In practice it is a process that acts on behalf of a user or an application and takes on its access rights.
- **Object:** a resource to which access is controlled, for example files, records, directories, mailboxes and programs.
- **Access right:** the way in which a subject may access an object. Typical rights are read, write, execute, delete, create and search. Write access includes read access.

Basic access control systems divide subjects into three classes with different access rights: {#tre-klasser}

| Class | Who |
|---|---|
| **Owner** | the creator of the resource, or an administrator or project leader who has been assigned ownership |
| **Group** | a named group of users; membership is enough to exercise the group's access rights, and a user can belong to several groups |
| **World** | everyone else who is able to use the system; they get the least access |

In UNIX the classes are directly visible: every file has read, write and execute bits for the owner, the group and all others.

## The four policies {#de-fyra-policyerna}

| Policy | The decision is based on | Who or what decides |
|---|---|---|
| **Discretionary access control (DAC)** | the identity of the requestor, and rules about what it may do | whoever holds a right, usually the owner, can give others access by their own choice |
| **Mandatory access control (MAC)** {#mac-policy} | **security labels** on the resources (how sensitive they are) are compared with **security clearances** of the subjects (what they are eligible to access) | the system's rules; a subject with clearance cannot, on its own initiative, let anyone else in |
| **Role-based access control (RBAC)** | the roles users have, and rules about what each role may do | the access rights are attached to the role; users are assigned to roles |
| **Attribute-based access control (ABAC)** | attributes of the user, the resource and the environment | rules that evaluate the attributes at every request |

- DAC is the traditional method. MAC evolved out of military requirements for information security. RBAC and ABAC have become increasingly common.
- **In DAC, the owner decides.** That was the answer to one of last year's exam questions. "Discretionary" means exactly this: the holder of the right chooses for themselves whether others should get it. {#discretionary}
- **RBAC is based on roles**, not on the user's identity. That was also the answer to one of last year's exam questions. The wrong options were the other policies: classification levels (MAC), identity (DAC) and time of day (a condition in ABAC).

## DAC: access matrix, ACL and capability ticket {#dac-access-matrix-acl-och-capability-ticket}

An **access matrix** is the basic model of DAC. The subjects are along one dimension and the objects along the other, and each entry gives the access rights the subject has to the object. Most entries are empty, so the matrix is stored decomposed in one of two ways:

| | **Access control list (ACL)** | **Capability ticket** |
|---|---|---|
| Matrix decomposed | by column | by row |
| Applies to {#acl-capability} | one object: which users may access it and how | one user: which objects and operations they are allowed |
| Easy to see | who has access to a given resource | what access rights a given user has |
| Hard to see | what a given user may access | who has access to a given resource |

Capability tickets can be loaned or given away, and they are dispersed around the system. This makes them a greater security problem than ACLs, and they must be unforgeable, for example by having the operating system hold them on behalf of the users.

A **protection domain** is a set of objects together with access rights to those objects. In the matrix, a row corresponds to a domain. The point is that a process can be given its own domain with only a subset of the user's access rights, for example a program that is not fully trusted. This keeps access rights to a minimum. {#protection-domain}

The distinction between **user mode** and **kernel mode** in an operating system is one form of protection domain. Only in kernel mode may privileged instructions be executed and protected areas of memory be accessed.

## MAC and Bell-LaPadula {#mac-och-bell-lapadula}

In MAC, each subject has a **clearance** and each object has a **classification**. The U.S. military classification scheme is an example: top secret > secret > confidential > restricted > unclassified. When the system has several levels, the requirement is called **multilevel security (MLS)**.

The early model for MAC is **Bell-LaPadula (BLP)**. It protects confidentiality with two rules:

| Rule | Means | Called |
|---|---|---|
| **No read up** | a subject may only read objects at the same or a lower security level | simple security property |
| **No write down** | a subject may only write into objects at the same or a higher security level | \\*-property (star property) |

- No write down prevents someone from leaking classified information by copying it into an object with a lower classification, where people with a lower clearance can then read it. {#no-write-down}
- So writing up is allowed, but reading up is not.
- BLP also makes provision for DAC: the owner may give others access, but only within the MAC rules. The organization's policy overrides the owner's choice.

Today MAC is found in SELinux, for example. Windows has **Mandatory Integrity Control (MIC)**, a variant of MAC that protects integrity rather than confidentiality.

## RBAC {#rbac}

Lecture 2 covers RBAC as part of access management in the security policy, where it enforces the principle of least privilege together with MFA. The book adds how the model is structured.

- A role is a job function within the organization. Access rights are attached to the roles, and users are assigned to roles according to their responsibilities. {#roll-arbetsuppgift}
- Users and roles have a many-to-many relationship, and so do roles and access rights. The set of users changes often, the set of roles rarely.
- Each role should have only the access rights it needs, so RBAC lends itself well to least privilege.

The base model has four entities:

| Entity | What it is |
|---|---|
| **User** | an individual with a user ID |
| **Role** | a named job function, with its authority and responsibility |
| **Permission** | an approval of a particular mode of access to one or more objects; equivalent terms are access right, privilege and authorization |
| **Session** | the mapping between a user and the subset of their roles that is activated right now |

In a session, the user activates only the roles the task requires. This is another example of least privilege.

The book describes four models that build on each other: **RBAC0** is the base model, **RBAC1** adds role hierarchies, **RBAC2** adds constraints and **RBAC3** has both.

**Role hierarchies** reflect the hierarchical structure of the organization. A higher role inherits all access rights of the roles below it and also has rights of its own. For example, the Project Lead role can inherit the access rights of both the Production Engineer role and the Quality Engineer role.

**Role constraints** are rules for how roles may be assigned:

| Constraint | Means |
|---|---|
| **Mutually exclusive roles** {#mutually-exclusive-roles} | a user can be assigned to only one role in a given set, either statically or for a session. This supports **separation of duties** and makes it harder for individuals with different job functions to collude to get around the policy. |
| **Cardinality** | a maximum number, for example that only one person may hold the department head role, or how many roles a user may have |
| **Prerequisite role** | a user can be assigned a role only if they are already assigned a certain other role |

## ABAC {#abac}

ABAC evaluates rules against attributes. There are three types of attributes:

| Attribute type | Describes | Examples |
|---|---|---|
| **Subject attributes** | the requestor | identifier, name, organization and job title; the role can also be viewed as an attribute |
| **Object attributes** | the resource | a document's title, subject, date and author, often extracted from the metadata |
| **Environment attributes** {#environment-attributes} | the context of the request | current date and time, current virus or hacker activity, the network's security level (Internet vs. intranet) |

- **The strength** is flexibility. The rules can combine any number of attributes (fine-grained access control), and ABAC can enforce DAC, MAC and RBAC alike.
- **The cost** is complexity and performance, because the attributes are evaluated at every access. That is why Web services were the first to use ABAC, and there is considerable interest in it for cloud services.

The book's example is a movie streaming service with age ratings. RBAC needs roles such as Adult, Juvenile and Child, and the number of roles grows exponentially with more conditions, such as premium or regular customer. ABAC manages with one rule that compares the user's age with the movie's rating. A promotional offer becomes just a condition on today's date, which is an environment attribute.

## Identities and trust {#identiteter-och-förtroende}

**Identity, credential, and access management (ICAM)** is a comprehensive approach to managing digital identities, credentials and access:

| Part | What it does |
|---|---|
| **Identity management** | assigns attributes to a digital identity and connects it to an individual or a nonperson entity (a process, an application or a device). The goal is one identity that applies across the whole organization, not one per application. |
| **Credential management** | manages the life cycle of a **credential**, for example a smart card or a digital certificate, which binds an identity to something the user possesses: from issuance to renewal and revocation |
| **Access management** | controls how users and processes are granted access to resources, both logical and physical |

**Identity federation** lets an organization trust identities, attributes and credentials that another organization has issued. A **trust framework** functions as a certification program: the party that accepts an identity (the **relying party**) can trust the policies of the party that issued it (the **identity service provider**), and vice versa. **OpenID** is an example, where the user signs on to many websites with a single account at an identity provider.
`,
};

export const topic = {
  id: "bok4-access",
  name: "Access control: DAC, MAC, RBAC and ABAC",
  summary: "Access control decides who may do what with a resource. The four policies differ in what the decision is based on: identity and the owner's choice (DAC), labels compared with clearances (MAC), roles (RBAC) or attributes of the subject, object and environment (ABAC). DAC is stored as ACLs or capability tickets, and Bell-LaPadula is the classic model for MAC.",
  keyPoints: [
    "Basic elements: subject (the one requesting access), object (the resource) and access right (how it may be used).",
    "Three classes of subject: owner, group and world, where world gets the least access.",
    "DAC: based on identity; whoever holds a right, usually the owner, can pass it on by their own choice.",
    "MAC: security labels are compared with clearances; the system's rules decide, not the owner.",
    "RBAC: access rights are attached to roles, and users are assigned to roles; the entities are user, role, permission and session.",
    "ABAC: rules that evaluate attributes of the subject, the object and the environment.",
    "ACL and capability ticket: the matrix by column (who may access an object) and by row (what a user may access), respectively.",
    "Bell-LaPadula: no read up and no write down protect confidentiality.",
    "Role constraints: mutually exclusive roles, cardinality and prerequisite roles.",
  ],
  pitfalls: [
    "In DAC the owner decides; in MAC the system decides based on labels and clearances.",
    "An ACL starts from the object (the column), a capability ticket from the user (the row).",
    "No write down forbids writing downward; writing up is allowed, but reading up is not.",
    "Time of day and network are environment attributes in ABAC, not subject or object attributes.",
    "Mutually exclusive roles provide separation of duties; cardinality is a maximum number; a prerequisite role requires another role first.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Subject":
    "The entity that requests access to an object, in practice a process acting on behalf of a user or an application. In basic systems, subjects are divided into owner, group and world.",
  "Object":
    "A resource to which access is controlled, for example a file, a record, a directory or a program.",
  "Access right":
    "The way in which a subject may access an object, for example read, write, execute, delete, create or search.",
  "Discretionary access control (DAC)":
    "Access control based on the identity of the requestor. Whoever holds a right, usually the owner, can give others access by their own choice.",
  "Mandatory access control (MAC)":
    "Access control in which security labels on the resources are compared with the clearances of the subjects. The system's rules decide, and a subject with clearance cannot give others access on its own initiative.",
  "Attribute-based access control (ABAC)":
    "Access control in which rules evaluate attributes of the subject, the object and the environment, for example job title, the document's author and time of day.",
  "Access matrix":
    "A table with subjects along one dimension and objects along the other, where each entry gives the subject's access rights to the object. The basic model of DAC.",
  "Access control list (ACL)":
    "The access matrix decomposed by column: for one object, it lists which users may access it and with which access rights.",
  "Capability ticket":
    "The access matrix decomposed by row: for one user, it specifies the objects and operations the user is authorized for. Must be unforgeable.",
  "Protection domain":
    "A set of objects together with access rights to those objects. A process can be given its own domain with only a subset of the user's access rights.",
  "Bell-LaPadula (BLP) model":
    "Formal model for MAC that protects confidentiality with two rules: no read up (simple security property) and no write down (*-property).",
  "Role hierarchies":
    "In RBAC: a higher role inherits all access rights of the roles below it. Part of RBAC1 and RBAC3.",
  "Role constraints":
    "Rules in RBAC for how roles may be assigned: mutually exclusive roles, cardinality and prerequisite roles. Part of RBAC2 and RBAC3.",
  "Identity, credential, and access management (ICAM)":
    "A comprehensive approach to managing digital identities, credentials and access, in three parts: identity management, credential management and access management.",
  "Identity federation":
    "The technology, standards and agreements that allow an organization to trust identities, attributes and credentials issued by another organization.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // Which access control policy attaches access rights to job functions and then assigns users to them?
  "sak-bok4-v13": [
    // Discretionary access control (DAC)
    "DAC is based on the user's identity, and the owner grants others access at their own discretion.",
    // Mandatory access control (MAC)
    "MAC compares security labels on the resources with the users' clearances.",
    // Attribute-based access control (ABAC)
    "ABAC evaluates attributes of the user, the resource and the environment. A role can be one of the attributes, but ABAC does not need roles.",
    // Role-based access control (RBAC)
    "In RBAC, access rights are attached to roles, that is, job functions, and users are assigned to roles.",
  ],
  // Why is discretionary access control (DAC) called "discretionary"?
  "sak-bok4-v14": [
    // The owner can give others access by their own choice
    "Whoever holds a right, usually the owner, can give others access by their own choice.",
    // The system decides by comparing labels and clearances
    "That is MAC. There, a subject with clearance cannot let anyone else in on its own initiative.",
    // Access rights follow the roles a user holds at work
    "That is RBAC, where the access rights are attached to the role and not to the person.",
    // Rules weigh user, object and environment attributes
    "That is ABAC, which evaluates attributes at every request.",
  ],
  // Basic access control systems define three classes of subject. Which are they?
  "sak-bok4-01": [
    // User, role and session
    "Three of the four entities in the RBAC base model; the fourth is permission.",
    // Read, write and execute
    "Those are access rights, for example the three bits in UNIX, not classes of subject.",
    // Owner, group and world
    "The owner, a named group and everyone else, where world gets the least access.",
    // Subject, object and access right
    "Those are the three basic elements of access control, not the classes of subject.",
  ],
  // In discretionary access control, what does a capability ticket specify?
  "sak-bok4-02": [
    // The users who may access one object, and how
    "That is an access control list (ACL), the matrix decomposed by column.",
    // The objects and operations one user is allowed
    "A capability ticket is the matrix decomposed by row: everything a given user may do.",
    // The security level of an object, such as secret
    "Security levels and labels belong to MAC, not to the data structures of DAC.",
    // The roles a user has activated in one session
    "That is a session in RBAC.",
  ],
  // What is a protection domain in access control?
  "sak-bok4-03": [
    // A set of objects together with access rights to them
    "In the access matrix, a row corresponds to a domain, and a process can be given a domain with only a subset of the user's access rights.",
    // A network zone that a firewall keeps apart from others
    "That describes the firewall's security domains in the network, not a protection domain.",
    // The group of users who all share one role in RBAC
    "Those are the users assigned to a role, not a protection domain.",
    // The security level that a subject is cleared for
    "That is a clearance in MAC and Bell-LaPadula.",
  ],
  // In the Bell-LaPadula model, what does the "no write down" rule prevent?
  "sak-bok4-04": [
    // Reading objects above the subject's own clearance
    "That is the other rule, no read up (simple security property).",
    // Writing into objects above the subject's own level
    "Writing up is allowed in Bell-LaPadula; it is writing down that is forbidden.",
    // Copying secret data into a less classified object
    "No write down (*-property) prevents classified information from leaking to a lower level, where more people can read it.",
    // Activating more roles than the task requires
    "That is about sessions and least privilege in RBAC, not about Bell-LaPadula.",
  ],
  // Which RBAC constraint lets a user hold only one role in a given set, to support separation of duties?
  "sak-bok4-05": [
    // Cardinality constraint
    "Cardinality sets a maximum number, for example how many users a role may have.",
    // Mutually exclusive roles
    "The user may hold only one of the roles in the set. This supports separation of duties and makes it harder to collude to get around the policy.",
    // Prerequisite role constraint
    "A prerequisite role requires that the user already has a certain other role.",
    // Role hierarchy with inheritance
    "A hierarchy lets a higher role inherit access rights; it does not stop anyone from holding several roles.",
  ],
  // In attribute-based access control (ABAC), which of these are environment attributes?
  "sak-bok4-06": [
    // A user's identifier, organization and job title
    "Those are subject attributes, which describe the requestor.",
    // The title, subject, date and author of a document
    "Those are object attributes, often extracted from the document's metadata.",
    // Security labels on files and the users' clearances
    "Labels and clearances belong to MAC.",
    // The current time, hacker activity and network used
    "Environment attributes describe the context of the request, not the user or the resource.",
  ],
  // In mandatory access control (MAC), what decides whether a subject may access an object?
  "sak-bok4-07": [
    // The object's owner, who may grant access to anyone else
    "That is discretionary access control (DAC): whoever holds a right can pass it on by their own choice.",
    // Security labels on objects compared with clearances
    "The system's rules compare the resource's classification with the subject's clearance. A subject with clearance cannot give others access on its own initiative.",
    // The roles that are assigned to the subject's job
    "That is role-based access control (RBAC), where the access rights belong to roles.",
    // Rules evaluating subject, object and environment
    "That is attribute-based access control (ABAC), which evaluates attributes of the subject, the object and the environment.",
  ],
  // What is an access control list (ACL)?
  "sak-bok4-08": [
    // A ticket held by a user, listing the objects it may access
    "That is a capability ticket: the access matrix decomposed by row, that is, per subject.",
    // A set of objects with the access rights a process holds
    "That is a protection domain.",
    // A table of every subject and every object in the whole system
    "That is the whole access matrix. An ACL is one column of it.",
    // A list for one object of the users and their access rights
    "The access matrix decomposed by column: for each object, it lists which users may access it and with which access rights.",
  ],
};
