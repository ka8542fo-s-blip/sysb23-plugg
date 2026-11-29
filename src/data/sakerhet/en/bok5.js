// Engelska versionen av Bokens kapitel 5 (bok5) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok5",
  label: "Book chapter 5",
  examArea: "Book questions",
  title: "Database and data center security",
  lead: "Why databases need protection of their own, how SQL injection works and how it is countered, how the database controls access, how authorized queries can still leak information, and how data centers are classified by availability.",
  sources: ["Stallings & Brown ch. 5 (pp. 246–292)"],
  body: `
## The core {#kärnan}

- **Databases concentrate sensitive data in one place** and need protection of their own. The operating system controls access to entire files; a DBMS can control individual rows and fields.
- **SQL injection (SQLi)** smuggles SQL commands in through input. The attacks are grouped into three categories by how the attacker gets the data out: **inband**, **inferential** and **out-of-band**.
- **No single countermeasure is enough.** The book divides the countermeasures into defensive coding (which includes prepared statements), detection and run-time prevention.
- **Database access control** is managed with GRANT and REVOKE, and rights that have been passed on are revoked down the chain.
- **Inference** is deducing protected data from the answers to queries you are authorized to make. It is not the same thing as blind SQL injection.
- **Encryption is the last line of defense,** and **data centers** are divided into four tiers by availability.

## Why databases need protection of their own {#varför-databaser-behöver-eget-skydd}

An organization's databases concentrate sensitive information in a single system: financial data, medical records, and customer and employee information. Many people need access to them, and at the same time they are threatened by misuse and unauthorized changes, from both inside and outside.

The book gives four reasons why database security has not kept pace:

- a DBMS is a large, complex piece of software, and new features bring new vulnerabilities
- the query language SQL is far more complex than, for example, HTTP
- few organizations have full-time database security personnel
- the environments mix many database, enterprise and operating system platforms

Operating system security mechanisms control read and write access to entire files. A DBMS can limit access to individual records and fields, and to commands such as select, insert, update and delete. That is why security designed specifically for the database is needed.

## Databases in brief {#databaser-i-korthet}

- A **database management system (DBMS)** is the suite of programs that constructs and maintains the database and lets users and applications query it through a **query language**.
- A **relational database** consists of tables that are tied together by keys. Its query language is **Structured Query Language (SQL)**.

| Formal name | Common name | Also known as |
|---|---|---|
| relation | table | file |
| tuple | row | record |
| attribute | column | field |

- **Primary key:** one or more columns that uniquely identify each row.
- **Foreign key:** the primary key of another table, which ties the two tables together in a one-to-many relationship.
- **View:** a virtual table, the result of a query. Views are often used for security purposes, so that a user sees only certain rows or columns.

## SQL injection {#sql-injection}

The guest lecture showed what the attack looks like and recommended prepared statements and an allowlist for input. Here is the book's classification.

**The idea:** a web application builds an SQL query from predefined strings and the text the user enters. The attacker terminates the text string prematurely, appends a command of their own and puts a comment mark at the end, so that the rest of the query is ignored. This works when input is not properly filtered and is therefore executed as code. The most common goal is bulk extraction of data from tables, but SQLi can also modify or delete data, execute operating system commands or cause denial of service.

The attacks are grouped into three categories:

| Category | How the attacker gets the data out | Types |
|---|---|---|
| **Inband attack** {#inband} | in the same channel as the injection; the result is shown directly on the webpage | tautology, end-of-line comment, piggybacked queries |
| **Inferential attack** | no data is transferred; the attacker sends particular requests and draws conclusions from how the server behaves | illegal/logically incorrect queries, blind SQL injection |
| **Out-of-band attack** | in a different channel, for example an e-mail with the results of the query; used when the server is free to send outbound traffic | |

| Type | What the attacker does |
|---|---|
| **Tautology** {#tautology} | makes a condition always true, so that every row is returned, for example to get past a password check |
| **End-of-line comment** | puts a comment after the input, so that the rest of the legitimate query is not executed |
| **Piggybacked queries** | adds their own queries after the intended one, in the same string |
| **Illegal/logically incorrect queries** | forces errors; descriptive error pages reveal the type and structure of the database in preparation for other attacks |
| **Blind SQL injection** | asks true/false questions and observes how the page reacts |

**Blind SQL injection**, the book says, allows attackers to "infer the data present in a database system" even when the system does not display any error messages. If the injected statement is true, the page works normally; if it is false, the page looks different, but without an error message. That was the answer to one of last year's exam questions (misspelled "bling SQL injection" on the exam). The difference from illegal queries is precisely the error messages: in illegal queries they leak information; in blind SQL injection there are none. {#blind-sql-injection}

## SQL injection countermeasures {#motåtgärder-mot-sql-injection}

The attacks are so numerous and varied that no single countermeasure is enough. The book classifies the countermeasures into three types:

| Type | What it does | Examples |
|---|---|---|
| **Defensive coding** | removes the vulnerability in the code, since much SQLi is due to insecure coding practices | input type checking (a numeric field may contain only digits), pattern matching to catch abnormal input, **parameterized query insertion** |
| **Detection** | detects attacks | signature-based (known attack patterns), anomaly-based (deviations from normal behavior), code analysis (a test suite of SQLi attacks) |
| **Run-time prevention** | checks the queries while the system is running | compares each query with a model of expected queries |

**Parameterized query insertion** is what the guest lecture called **prepared statements**: the developer specifies the structure of the query and passes the values separately, so that input cannot modify the structure. That was the answer to one of last year's exam questions. The wrong options were encrypting all database queries, enabling automatic backups and disabling database logging, and none of them affects how the query is interpreted. {#prepared-statements}

## Database access control {#åtkomstkontroll-i-databasen}

The DBMS assumes that the user has already been authenticated. The database's own access control then governs access to the entire database, to individual tables or to selected rows and columns, sometimes based on the contents: a manager may be allowed to see only the salaries in their own department. Common DBMSs provide DAC or RBAC, and some also provide MAC (see the chapter on access control).

Three administrative policies:

| Policy | Who may grant and revoke access rights |
|---|---|
| **Centralized administration** | a small number of privileged users |
| **Ownership-based administration** | the owner of the table, that is, the user who created it |
| **Decentralized administration** | the owner, who can also give other users the right to grant and revoke access rights |

**GRANT and REVOKE.** SQL has two commands for managing access rights: GRANT grants access rights or assigns a role, and REVOKE takes them back. Typical access rights are select, insert, update, delete and references. With the **grant option**, the grantee may pass the right on to others.

**Cascading authorizations.** The grant option allows an access right to cascade through a chain of users, and the revocation cascades in the same way. Most systems follow this rule: when A revokes an access right, the rights that were passed on are revoked as well, except rights that would exist even if A's original grant had never occurred. {#cascading-authorizations}

**RBAC suits databases.** A database often supports dozens of applications, and each task requires its own set of access rights. Roles make administration easier and more secure than granting every user all the rights directly (see Lecture 2 and the chapter on access control).

## Inference {#inference}

**Inference** is performing authorized queries and deducing, from the legitimate answers, information you are not authorized to have. The problem arises when a combination of data items is more sensitive than the individual items. The attacker can use nonsensitive data as well as **metadata**, that is, knowledge about correlations between the data items. The path through which the protected information leaks is called an **inference channel**. {#inference-definition}

**Example:** the Clerk role may see names and salaries separately, but only the Administrator role may see who earns which salary. If the employee start date is added to the salary table, an inference channel arises: start dates are easy to find out, so a Clerk can work out whose salary it is.

Two ways to deal with the threat:

- **During database design:** alter the structure or the access control rules, for example by splitting a table or using more fine-grained roles. The result is often unnecessarily strict and reduces availability.
- **At query time:** detect an inference channel during a query or a series of queries, and deny or alter the query.

**Do not confuse inference with blind SQL injection.** Both are about inferring data, but:

| | Inference | Blind SQL injection |
|---|---|---|
| The attacker sends | ordinary, authorized queries | injected SQL through input |
| Exploits | the fact that data items together reveal more than each one alone | a vulnerability in the application |
| Belongs to | database design and access control | the inferential category of SQLi attacks |
| Protection | a changed design or detection at query time | the SQLi countermeasures, such as prepared statements |

## Database encryption {#databaskryptering}

The database is protected by multiple layers: firewalls, authentication, general access control and the database's own access control. For particularly sensitive data, encryption is added as the **last line of defense**. It can be applied at four levels: the entire database, records (rows), attributes (columns) or individual fields.

Two disadvantages:

- **Key management:** authorized users and applications must get the keys to exactly the parts they have access to, which is a complex task when many people use the database. {#key-management}
- **Inflexibility:** it becomes harder to search the records when the database is encrypted.

If the database is outsourced to a service provider, it can be encrypted without giving the provider the keys; the client encrypts the queries and decrypts the answers.

## Data centers {#datacenter}

A **data center** is a facility that houses a large number of servers, storage devices and network equipment, with backup power, redundant network connections and environmental controls. Examples include cloud service providers, search engines and the IT facilities of large enterprises.

This is where the risks are most acute: massive amounts of data sit in a confined space, are interconnected and are accessible from outside, so an attacker who gets past the boundary threatens the entire facility. Threats to consider include denial of service, advanced persistent threats, SQL injection, malware and physical security threats.

The book describes the same four layers as the data center security model in Lecture 2: site, physical, network and data security. One difference: the book's four-layer model puts the **mantrap** (a double-door single-person access control space) under physical security, that is, the protection of the data center itself, while the slide in Lecture 2 puts mantrap entries under site security. If the question is about the book's model, the answer is physical security; if it is about the lecture's model, it is site security.

**TIA-942** is a standard for the telecommunications infrastructure of data centers. For security, the most important part is **tiered reliability**: four tiers, where a higher tier gives higher availability.

| Tier | System design | Availability / annual downtime |
|---|---|---|
| **1** | a single path for power and cooling, no redundant components; susceptible to disruptions from both planned and unplanned activity, and must be shut down completely for maintenance | 99.671% / 28.8 hours |
| **2** | a single path, but with redundant components; maintenance of the power path requires a processing shutdown | 99.741% / 22.0 hours |
| **3** {#tier-3} | multiple paths for power and cooling, but only one active; planned maintenance without disruption, but unplanned events still cause disruption | 99.982% / 1.6 hours |
| **4** | multiple active paths; planned activity causes no disruption, and the facility can sustain at least one worst-case unplanned event | 99.995% / 0.4 hours |
`,
};

export const topic = {
  id: "bok5-databas",
  name: "Database and data center security",
  summary: "Databases concentrate sensitive data and need protection of their own. SQL injection is divided into inband, inferential and out-of-band attacks and is countered with defensive coding (such as prepared statements), detection and run-time prevention. Database access control is based on GRANT and REVOKE. Inference is deducing information from authorized queries, encryption is the last line of defense, and TIA-942 divides data centers into four tiers.",
  keyPoints: [
    "Inband attack: the result comes back in the same channel and is shown on the page; the types are tautology, end-of-line comment and piggybacked queries.",
    "Inferential attack: no data is transferred; the attacker infers the data from how the server behaves.",
    "Out-of-band attack: the data is retrieved through a different channel, for example an e-mail.",
    "Blind SQL injection: true/false questions reveal data even when no error messages are shown.",
    "SQLi countermeasures: defensive coding (including parameterized query insertion), detection and run-time prevention.",
    "Cascading authorizations: rights passed on with the grant option are revoked down the chain.",
    "Inference: deducing protected data from the answers to authorized queries, through an inference channel.",
    "Database encryption: the last line of defense; the disadvantages are key management and inflexibility.",
    "TIA-942: four tiers, from 99.671% (tier 1) to 99.995% (tier 4) availability.",
  ],
  pitfalls: [
    "Blind SQL injection injects code; inference deduces information from authorized queries without any injection.",
    "Inband shows the result on the page, out-of-band sends it through a different channel, and inferential transfers no data at all.",
    "Illegal queries leak information through descriptive error messages; blind SQL injection works without error messages.",
    "Prepared statements prevent input from changing the query; encryption, backups and logging do not.",
    "Tier 3 handles planned maintenance without disruption, but not unplanned events; only tier 4 does that.",
    "In the book's four-layer model, the mantrap belongs under physical security, that is, the data center itself, but on the slide in Lecture 2 it is under site security.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Database management system (DBMS)":
    "The suite of programs that constructs and maintains a database and lets many users and applications query it through a query language.",
  "Relational database":
    "A database made up of tables (relations) with rows (tuples) and columns (attributes). The tables are tied together by having one table's primary key appear as a foreign key in another.",
  "Inband attack":
    "An SQLi attack in which the attacker gets the result in the same channel as the injection, directly on the webpage. The types are tautology, end-of-line comment and piggybacked queries.",
  "Tautology":
    "An inband SQLi attack that makes a condition in the query always true, so that every row is returned, for example to get past a password check.",
  "Piggybacked queries":
    "An inband SQLi attack in which the attacker adds their own queries after the intended one, in the same string. It requires a server that allows several queries in a single string.",
  "Inferential attack":
    "An SQLi attack in which no data is transferred; the attacker sends particular requests and draws conclusions from how the server behaves. The types are illegal/logically incorrect queries and blind SQL injection.",
  "Blind SQL injection":
    "An inferential SQLi attack in which the attacker infers data through true/false questions, even when the system does not display any error messages.",
  "Out-of-band attack":
    "An SQLi attack in which the data is retrieved through a different channel from the injection, for example an e-mail with the results of the query.",
  "Defensive coding":
    "SQLi countermeasures in the code itself: input type checking, pattern matching to catch abnormal input, and parameterized query insertion.",
  "Parameterized query insertion":
    "The developer specifies the structure of the query and passes the values separately, so that input cannot modify the structure. The same thing as prepared statements in the guest lecture.",
  "Cascading authorizations":
    "An access right granted with the grant option cascades through a chain of users. If it is revoked, the rights passed on are revoked too, except those that would have existed anyway.",
  "Inference":
    "Performing authorized queries and deducing, from the answers, information you are not authorized to have. It arises when a combination of data items is more sensitive than the individual items.",
  "Inference channel":
    "The path through which unauthorized information can be derived from authorized data and metadata.",
  "Database encryption":
    "Encryption of the database, from the entire database down to individual fields; the last line of defense. The disadvantages are key management and inflexibility (searching becomes harder).",
  "Data center":
    "A facility that houses a large number of servers, storage devices and network equipment. TIA-942 divides data centers into four tiers, where a higher tier gives higher availability.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // Which SQL injection countermeasure sends the query structure and the user's values separately, so input cannot change the query?
  "sak-bok5-v01": [
    // Prepared statements (parameterized queries)
    "The book's parameterized query insertion: the structure is specified first and the values are passed separately, so input never becomes code.",
    // Encrypting the database with client-held keys
    "Database encryption protects stored data, for example at an external provider, but does not change how the query is interpreted.",
    // Signature-based detection of attack patterns
    "Signature-based detection is a countermeasure of the detection type. It looks for known attack patterns but does not separate code from data.",
    // Granting users only the SELECT privilege
    "Limiting the rights with GRANT is database access control. It can limit the damage but does not stop input from being interpreted as code.",
  ],
  // What characterizes a blind SQL injection attack?
  "sak-bok5-v23": [
    // Descriptive error pages reveal the database structure
    "That describes illegal/logically incorrect queries. There the error messages leak information; in blind SQL injection, none are shown.",
    // The query results are e-mailed to the attacker
    "Getting the data out through a different channel, such as an e-mail, is an out-of-band attack.",
    // Allowed queries are combined to reveal hidden data
    "That is inference, a different threat: the attacker makes authorized queries and injects no code.",
    // Data is inferred from true/false answers, no errors
    "The attacker asks true/false questions and observes how the page reacts, even when the system does not display any error messages.",
  ],
  // In an inband SQL injection attack, how does the attacker get the data?
  "sak-bok5-01": [
    // Through another channel, such as an e-mail
    "That is an out-of-band attack, which is used when the server is free to send outbound traffic.",
    // Through the same channel, shown on the webpage
    "Inband means the same channel for the injection and the result. The types are tautology, end-of-line comment and piggybacked queries.",
    // By seeing how the page reacts to true and false
    "That is blind SQL injection, an inferential attack in which no data is transferred.",
    // From error pages that reveal the database type
    "That describes illegal/logically incorrect queries, an inferential attack that is often a preliminary step for other attacks.",
  ],
  // Which type of SQL injection makes a condition in the query always true, so that every row is returned?
  "sak-bok5-02": [
    // Tautology attack
    "The condition becomes a tautology, always true, so that, for example, a password check no longer stops anyone.",
    // Piggybacked queries
    "Here the attacker adds their own queries after the intended one, in the same string.",
    // End-of-line comment
    "A comment stops the rest of the query from being executed. The book's tautology example also uses one, but it is the tautology that makes the condition true.",
    // Blind SQL injection
    "Blind SQL injection asks true/false questions to infer data; it does not return any rows on the page.",
  ],
  // In database security, what is inference?
  "sak-bok5-03": [
    // Asking true/false questions through injected SQL
    "That is blind SQL injection, an SQLi attack. Inference requires no injection.",
    // Adding a second query after a legitimate one
    "That describes piggybacked queries, an inband SQLi attack.",
    // Deducing restricted data from allowed queries
    "Data items that are each allowed on their own reveal something protected when combined, through an inference channel.",
    // Passing on a right received with grant option
    "That describes cascading authorizations, part of database access control.",
  ],
  // Which disadvantage of database encryption is about giving authorized users and applications the right decryption keys?
  "sak-bok5-04": [
    // The inflexibility problem
    "Inflexibility is the other disadvantage: it becomes harder to search encrypted records.",
    // The inference problem
    "Inference is deducing information from authorized queries; it is not one of the disadvantages of encryption.",
    // Cascading revocation of rights
    "Revoking passed-on rights down the chain belongs to access control, not to encryption.",
    // The key management problem
    "Authorized users and applications must get the keys to exactly their own parts, and the database has many users.",
  ],
  // A user got an access right with the grant option and passed it on. What usually happens to the passed-on rights if the user's right is revoked?
  "sak-bok5-05": [
    // They remain, since only that one user's right is revoked
    "The revocation cascades down the chain, just as the granting did.",
    // They are revoked too, unless they would exist anyway
    "Only rights that would have existed even without the revoked grant remain.",
    // They are handed back to the owner who created the table
    "The owner appears in ownership-based administration, but rights do not go back to the owner.",
    // They stay until a database administrator removes them
    "Having a small number of privileged users manage the rights is centralized administration; the revocation down the chain happens anyway.",
  ],
  // Which TIA-942 data center tier allows planned maintenance without disruption, but can still be disrupted by unplanned events?
  "sak-bok5-06": [
    // Tier 1
    "A single path for power and cooling without redundancy; must be shut down completely for maintenance. 99.671% availability.",
    // Tier 2
    "Redundant components but a single path; maintenance of the power path requires a processing shutdown. 99.741%.",
    // Tier 3
    "Multiple paths, but only one active, so one can be maintained while the other carries the load. 99.982%.",
    // Tier 4
    "Multiple active paths; can also sustain at least one worst-case unplanned event. 99.995%.",
  ],
};
