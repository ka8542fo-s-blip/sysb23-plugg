// Kompendiet på engelska: kapitlet bok4 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok4",
  title: "Access control: DAC, MAC, RBAC and ABAC",
  lead: "Four ways to decide who may do what with a resource, and what each one is based on: identity, labels, roles or attributes.",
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
  boxes: {
    "bok4-access": {
      keyPoints: [
        "The basic elements: subject (the one requesting access), object (the resource) and access right (the way it may be used).",
        "Three classes of subject: owner, group and world, where world gets the least access.",
        "DAC: based on identity; whoever holds a right, usually the owner, can pass it on by their own choice.",
        "MAC: security labels are compared with clearance; the system's rules decide, not the owner.",
        "RBAC: access rights are attached to roles, and users are assigned to roles; the entities are user, role, permission and session.",
        "ABAC: rules that evaluate attributes of the subject, the object and the environment.",
        "ACL and capability ticket: the matrix by column (who may access an object) and by row (what a user may access), respectively.",
        "Bell-LaPadula: no read up and no write down protect confidentiality.",
        "Role constraints: mutually exclusive roles, cardinality and prerequisite roles.",
      ],
      pitfalls: [
        "In DAC, the owner decides; in MAC, the system decides based on labels and clearance.",
        "An ACL starts from the object (the column), a capability ticket from the user (the row).",
        "No write down forbids writing down; writing up is allowed, but reading up is not.",
        "Time of day and network are environment attributes in ABAC, not subject or object attributes.",
        "Mutually exclusive roles give separation of duties; cardinality sets a maximum number; a prerequisite role requires another role first.",
      ],
    },
  },
};
