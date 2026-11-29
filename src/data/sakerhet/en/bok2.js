// Engelska versionen av Bokens kapitel 2 (bok2) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok2",
  label: "Book chapter 2",
  examArea: "Book questions",
  title: "Cryptographic tools: symmetric and asymmetric encryption and hash functions",
  lead: "Which keys are used for what: a shared secret key in symmetric encryption, a key pair in public-key encryption, and how MACs, hash functions, digital signatures and certificates show that data is authentic.",
  sources: ["Stallings & Brown ch. 2 (pp. 81–130)", "Stallings & Brown ch. 21 (pp. 1137–1138, man-in-the-middle)"],
  body: `
## The core {#kärnan}

- **Symmetric encryption** uses the same secret key to encrypt and decrypt. The sender and the receiver must both have it, and no one else may know it.
- **Public-key encryption** (asymmetric encryption) uses a key pair. The **public key** may be known by anyone and is used to encrypt for its owner. The **private key** is known only to its owner.
- **Message authentication** shows that a message has not been altered and comes from the genuine sender. The tools are the **message authentication code (MAC)**, the **hash function** and the **digital signature**.
- A digital signature is created with the sender's private key and verified with the sender's public key.
- A **public-key certificate** from a trusted **certificate authority (CA)** certifies who a public key belongs to.

## Symmetric encryption {#symmetrisk-kryptering}

Symmetric encryption, also called conventional or single-key encryption, is still the most widely used form of encryption. It has five ingredients:

| Ingredient | What it is |
|---|---|
| **Plaintext** | the original message or data that is fed in as input |
| **Encryption algorithm** | performs substitutions and transformations on the plaintext |
| **Secret key** | determines exactly what the algorithm does; two different keys give two different results |
| **Ciphertext** | the unreadable output, which depends on both the plaintext and the key |
| **Decryption algorithm** | essentially the encryption run in reverse: takes the ciphertext and the key and gives back the plaintext |

Two requirements must be met for secure use:

1. **A strong algorithm.** Anyone who knows the algorithm and has ciphertexts, even together with the matching plaintext, must still be unable to decrypt them or work out the key.
2. **Secure handling of the key.** The sender and the receiver must have obtained the key in a secure way and must keep it secret. Anyone who has the key and knows the algorithm can read all the traffic.

So the algorithm does not need to be secret, but the key does. Two people need only a single key, which both of them have. That the key is shared between sender and receiver was the answer to one of last year's exam questions. {#delad-nyckel}

There are two approaches to attacking it:

| Attack | How it works |
|---|---|
| **Cryptanalysis** {#cryptanalysis} | exploits the characteristics of the algorithm, perhaps with some knowledge of the plaintext or a few plaintext–ciphertext pairs, to deduce the plaintext or the key |
| **Brute-force attack** | tries every possible key until the result is intelligible plaintext; on average, half of all keys must be tried |

If the attacker finds the key, every message encrypted with that key can be read, past and future alike. A long key protects against brute force: the DES key is too short today, while keys of 128 bits or more are effectively unbreakable using brute force alone.

## Block cipher and stream cipher {#block-cipher-och-stream-cipher}

| | **Block cipher** | **Stream cipher** |
|---|---|---|
| Processes | one fixed-size block at a time, and produces an output block of the same size | a stream of data, one element at a time, usually one byte |
| Advantage | keys can be reused | usually faster and needs less code |
| Suited to | file transfer, e-mail and databases | data streams, for example a communications channel or a Web link |

- The most important symmetric algorithms are block ciphers: **DES** (the key is too short), **triple DES** (DES three times, secure but slow) and **AES**, which was introduced as their replacement.
- A stream cipher combines the plaintext with a **keystream**, an apparently random stream generated from the key.

## Message authentication: MAC and hash functions {#message-authentication-mac-och-hashfunktioner}

Encryption protects against passive attacks, that is, eavesdropping. Against active attacks, where someone falsifies data or transactions, you need **message authentication**. It verifies that the contents have not been altered and that the source is authentic, and sometimes also that the message has not been delayed and replayed.

**Message authentication code (MAC).** The sender calculates a small block of data from the message and a secret key that only the sender and the receiver share. The receiver repeats the calculation with the same key and compares the codes. If they match, the message has not been altered, and it comes from the sender, because no one else has the key. Note that MAC here does not mean mandatory access control from the chapter on access control. {#mac}

**Hash function.** A hash function turns a message of any size into a fixed-length **message digest**, a kind of fingerprint. Unlike a MAC, it does not take a secret key as input. Instead, the hash value is protected with encryption or with a shared secret key that is hashed together with the message (a **keyed hash MAC**, for example HMAC).

## Properties of a hash function {#hashfunktionens-egenskaper}

A hash function must work on data of any size, produce a fixed-length output and be easy to compute. Security also requires three further properties:

| Property | Also called | It must be computationally infeasible to … |
|---|---|---|
| **Preimage resistant** | **one-way** | find a message that produces a given hash code |
| **Second preimage resistant** | **weak collision resistant** | find, for a given message, another message with the same hash code |
| **Collision resistant** {#collision-resistant} | **strong collision resistant** | find any pair of different messages with the same hash code |

- In the weak form, one of the messages is already given; in the strong form, the attacker may choose both freely.
- Hash functions are also used to store passwords as hash values (see the chapter on user authentication) and to detect intrusions: store the hash value of each file and compare later.
- The most widely used family is **SHA** (Secure Hash Algorithm).

## Public-key encryption {#public-key-kryptering}

**Public-key encryption**, or asymmetric encryption, was proposed by Diffie and Hellman in 1976. It uses two different but related keys: what is encrypted with one is decrypted with the other.

There are six ingredients: plaintext, encryption algorithm, public key, private key, ciphertext and decryption algorithm. The difference from symmetric encryption is that the key has become a pair.

1. Each user generates a key pair of their own and places the public key in a public register. The owner keeps the private key.
2. Bob wants to send something that only Alice should be able to read. He encrypts it with **Alice's public key**. {#krypterar-till-alice}
3. Alice decrypts it with her private key. No one else can, because only Alice has that key.

The private keys are generated locally and never need to be sent to anyone. That the public key is known to everyone and is used to encrypt for the receiver was the answer to one of last year's exam questions. {#publik-nyckel}

The pair also works the other way round. If someone encrypts with their own private key, anyone with the public key can decrypt. This gives no confidentiality, but it shows who did the encrypting.

**Private key and secret key** are not the same thing. Both are kept secret, but a secret key is the key that two parties share in symmetric encryption, while a private key is the half of a key pair that only the owner knows.

The book corrects three misconceptions: public-key encryption is not inherently more secure, it has not made symmetric encryption obsolete (it needs much more computation), and it does not make key distribution trivial. {#missuppfattningar}

The book divides its uses into three categories:

| Application | What it does | Algorithms |
|---|---|---|
| **Digital signature** | the sender signs with their private key | RSA, DSS |
| **Symmetric key distribution** | two parties agree on a shared secret key | RSA, Diffie–Hellman |
| **Encryption of secret keys** | a secret key is encrypted with the receiver's public key | RSA |

RSA is the most widely used and supports all three. **Diffie–Hellman key exchange** supports only the key exchange, and DSS only signatures. In short, the key pair is used for confidentiality, signatures and key exchange.

## Digital signature {#digital-signatur}

According to NIST's definition, a digital signature provides three things: origin authentication (you can verify where the data comes from), data integrity (the data has not been altered) and non-repudiation (the signer cannot deny having signed).

1. Bob calculates a hash value of the message, for example with SHA.
2. The hash value and Bob's **private key** produce the signature, which is sent along with the message.
3. Alice calculates the hash value herself and verifies the signature with Bob's **public key**.

No one else has Bob's private key, so no one else could have created a signature that verifies with his public key.

A digital signature provides **no confidentiality**. The message is protected against alteration but not against eavesdropping.

| Purpose | The sender uses | The receiver uses |
|---|---|---|
| Confidentiality with a key pair | the receiver's public key | their own private key |
| Digital signature {#signatur-nycklar} | their own private key | the sender's public key |
| Symmetric encryption and MAC | the shared secret key | the same shared secret key |

## Certificates, key exchange and digital envelope {#certifikat-nyckelutbyte-och-digital-envelope}

**The problem:** anyone can claim that a public key is Bob's. Until Bob discovers the forgery, the forger can read everything encrypted for Bob and use the forged key to pose as him.

**The solution** is a public-key certificate: the public key and the owner's user ID, information about the issuer and how long the certificate is valid, all signed by a trusted third party. Usually this is a certificate authority (CA), for example a government agency or a bank. The CA signs with its private key, and anyone who wants to use the key verifies the signature with the CA's public key. The standard format is called **X.509** and is used in TLS, among other places. {#certifikat}

**Key exchange.** Symmetric encryption requires a shared secret key for each pair of parties. Diffie–Hellman key exchange lets two parties agree on such a key, but in its simplest form it does not authenticate the parties.

That makes it vulnerable to a **man-in-the-middle attack**, which the book explains in a later chapter on public-key cryptography. The attacker intercepts the exchange and sets up a key with each of the two parties. Both believe they are talking directly to each other, but the attacker can read all their messages and, if desired, alter them. The protection is digital signatures and certificates. That the attacker intercepts the communication between two parties was the answer to one of last year's exam questions. {#man-in-the-middle}

A **digital envelope** protects a message without the parties first having to share a key:

1. Bob generates a random one-time symmetric key and encrypts the message with it.
2. He encrypts the one-time key with Alice's public key. {#envelope-nyckel}
3. He sends both to Alice.

Only Alice can recover the one-time key and so read the message. If Bob took Alice's public key from her certificate, he knows that it is genuine. The book compares it to a sealed envelope containing an unsigned letter.

## Encryption of stored data {#kryptering-av-lagrade-data}

Data sent over networks is often encrypted, but stored data (**data at rest**) is often protected only by login and the operating system's access control. Backups are shipped off and archived, laptops go missing and erased data may be recoverable. So data at rest should be encrypted, combined with good key management. Among other things, the book mentions encryption packages such as PGP and encryption of the entire disk, such as BitLocker and FileVault.

Lecture 2 covers the same point in the data encryption part of the security policy: sensitive data is protected at rest and in transit, with hardware security modules (HSM) for the keys. In the data center model, encryption and HSM belong to the data layer.
`,
};

export const topic = {
  id: "bok2-krypto",
  name: "Cryptographic tools: symmetric and asymmetric encryption and hash functions",
  summary: "Symmetric encryption uses a secret key that the sender and receiver share. Public-key encryption uses a key pair: the public key encrypts for the owner and verifies the owner's signatures, while the private key decrypts and signs. MACs, hash functions and digital signatures show that data is unaltered and authentic, and a certificate from a CA certifies who a public key belongs to.",
  keyPoints: [
    "Symmetric encryption: one secret key that the sender and receiver share; requires a strong algorithm and secure handling of the key.",
    "Cryptanalysis and brute force: the first exploits the characteristics of the algorithm, the second tries every key.",
    "Block cipher and stream cipher: fixed-size blocks (DES, AES) versus a stream, usually one byte at a time.",
    "Message authentication code (MAC): a code calculated from the message and a shared secret key; shows that the message is unaltered and authentic.",
    "Hash function: a fixed-length fingerprint without a key; must be one-way, weak collision resistant and strong collision resistant.",
    "Public-key encryption: the public key encrypts for the owner, and only the owner has the private key.",
    "Digital signature: created with the sender's private key, verified with the public key; provides no confidentiality.",
    "Public-key certificate: a CA signs a public key together with the owner's ID.",
    "Digital envelope: the message is encrypted with a one-time key, which is encrypted with the receiver's public key.",
  ],
  pitfalls: [
    "For confidentiality, you encrypt with the receiver's public key; for a signature, the sender signs with their private key and the receiver verifies with the public key.",
    "A secret key is the shared key in symmetric encryption; a private key is the secret half of a key pair.",
    "MAC here means message authentication code, not mandatory access control.",
    "Weak collision resistance starts from a given message; strong collision resistance applies to any pair.",
    "A digital signature provides integrity and shows who the sender is, but it does not protect against eavesdropping.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Symmetric encryption":
    "Encryption in which the sender and receiver use the same secret key to encrypt and decrypt. Also called conventional or single-key encryption.",
  "Secret key":
    "The key in symmetric encryption, which the sender and receiver share and keep secret from everyone else.",
  "Cryptanalysis":
    "An attack that exploits how an encryption algorithm works, often with some knowledge of the plaintext, to deduce the plaintext or the key.",
  "Brute-force attack":
    "An attack that tries every possible key until the result is intelligible plaintext. A longer key makes it harder.",
  "Advanced Encryption Standard (AES)":
    "A symmetric block cipher that NIST introduced as the replacement for DES and triple DES. It is now available in many commercial products.",
  "Message authentication code (MAC)":
    "A small block of data calculated from the message and a shared secret key. It shows the receiver that the message has not been altered and comes from the sender.",
  "Hash function":
    "A function that turns data of any size into a fixed-length hash value (message digest), a kind of fingerprint. It takes no secret key.",
  "Preimage resistant":
    "A property of a hash function: it is computationally infeasible to find a message that produces a given hash code. Also called one-way.",
  "Second preimage resistant":
    "A property of a hash function: for a given message, it is computationally infeasible to find another message with the same hash code. Also called weak collision resistant.",
  "Collision resistant":
    "A property of a hash function: it is computationally infeasible to find any pair of different messages with the same hash code. Also called strong collision resistant.",
  "Public-key encryption":
    "Asymmetric encryption with a key pair, where what is encrypted with one key is decrypted with the other.",
  "Public key":
    "The half of a key pair that anyone may know. It is used to encrypt for the owner and to verify the owner's signatures.",
  "Private key":
    "The half of a key pair that only the owner knows. It is used to decrypt and to sign.",
  "Digital signature":
    "A bit pattern that the sender generates from data with their private key and that anyone can verify with the public key. It provides origin authentication, data integrity and non-repudiation, but not confidentiality.",
  "Public-key certificate":
    "A public key and the owner's ID, signed by a trusted third party, usually a certificate authority (CA).",
  "Man-in-the-middle attack":
    "An attacker places themselves between two parties, for example in a key exchange that does not authenticate them, and can read and alter what they send while both believe they are communicating directly. The protection is digital signatures and certificates.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // In public-key encryption, Bob wants to send Alice a message that only Alice can read. Which key does Bob encrypt it with?
  "sak-bok2-v16": [
    // Alice's public key, which anyone may know
    "Anyone may know the public key, and it is used to encrypt for its owner. Only Alice can then decrypt, with her private key.",
    // Alice's private key, which only Alice has
    "Only Alice has it, so Bob cannot use it. Alice uses it to decrypt.",
    // Bob's private key, which only Bob has
    "If Bob encrypts with his private key, anyone with his public key can read the message. That shows who sent it, but it gives no confidentiality.",
    // A secret key that Bob and Alice share
    "A shared secret key belongs to symmetric encryption. In public-key encryption they do not need to share any key.",
  ],
  // Two people want to communicate using a symmetric cipher. Which key arrangement do they need?
  "sak-bok2-v17": [
    // A key pair each, one public and one private
    "That is public-key encryption, where each user has their own key pair.",
    // One public key that anyone can use to encrypt
    "A public key that anyone may use belongs to public-key encryption, not to symmetric encryption.",
    // One key kept by the sender and never shared
    "Then the receiver cannot decrypt, because the same key is needed in both directions.",
    // One secret key held by sender and receiver
    "Symmetric encryption uses the same key to encrypt and decrypt, so both must have it and keep it secret from everyone else.",
  ],
  // Which attack on symmetric encryption exploits the characteristics of the algorithm, perhaps using some known plaintext–ciphertext pairs?
  "sak-bok2-01": [
    // Brute-force attack
    "A brute-force attack tries every key, one after another, and exploits no characteristics of the algorithm.",
    // Cryptanalysis
    "Cryptanalysis exploits how the algorithm works, often with some knowledge of the plaintext, to deduce a plaintext or the key.",
    // Replay attack
    "A replay sends an old message again. Message authentication protects against that, not encryption.",
    // Eavesdropping
    "Eavesdropping is a passive attack, which is what encryption protects against. It is not a way to break the encryption.",
  ],
  // A message authentication code (MAC) is calculated from the message and what else?
  "sak-bok2-02": [
    // The receiver's public key
    "You encrypt with the receiver's public key for confidentiality. It is not used for a MAC.",
    // The sender's private key
    "The sender's private key is used for a digital signature, not for a MAC.",
    // A secret key that both share
    "The sender and the receiver calculate the code with the same shared key. No one else has the key, so no one else can produce a code that matches.",
    // No key, just the message itself
    "That describes a hash function, which takes no key. That is exactly what sets it apart from a MAC.",
  ],
  // A hash function makes it infeasible to find any pair of different messages with the same hash value. What is this property called?
  "sak-bok2-03": [
    // One-way, or preimage resistant
    "One-way means that you cannot go from a hash code back to a message that produces it.",
    // Weak collision resistant
    "Weak collision resistance (second preimage resistance) starts from a given message: it must not be possible to find another message with the same hash code.",
    // Strong collision resistant
    "Strong collision resistance, or simply collision resistance, applies to any pair. The attacker may choose both messages freely.",
    // Producing fixed-length output
    "A fixed-length output is one of the practical requirements for a hash function, not a property that prevents collisions.",
  ],
  // How is a digital signature created and checked?
  "sak-bok2-04": [
    // Signed with the sender's private key, checked with the sender's public key
    "Only the sender has their private key, so only the sender can sign. Anyone who has the public key can check the signature.",
    // Signed with the sender's public key, checked with the sender's private key
    "It is the other way round. Everyone knows the public key, so a signature made with it would not show who signed.",
    // Signed with the receiver's public key, checked with the receiver's private key
    "The receiver's keys are used when you encrypt for confidentiality, not when you sign.",
    // Signed and checked with one secret key that both parties share
    "A shared secret key is used in a MAC, not in a digital signature.",
  ],
  // What does a public-key certificate from a certificate authority (CA) do?
  "sak-bok2-05": [
    // Encrypts a one-time key with the receiver's public key
    "That is a digital envelope, where the one-time key protects the message itself.",
    // Lets two parties agree on a shared secret key
    "That is what Diffie–Hellman key exchange does.",
    // Stores a file's hash value so that changes show up
    "That is how a hash function can be used to detect intrusions, not to certify who a key belongs to.",
    // Binds a public key to its owner, signed by the CA
    "The certificate contains the public key and the owner's ID, signed by the CA. Anyone can check the signature with the CA's public key.",
  ],
  // Bob and Alice share no secret key. How does a digital envelope let Bob send Alice a confidential message?
  "sak-bok2-06": [
    // The whole message is encrypted with Bob's own private key
    "Then anyone who has Bob's public key can read the message, so it gives no confidentiality.",
    // A one-time key encrypts it, and Alice's public key encrypts the key
    "The message is encrypted symmetrically with a one-time key, and the key is encrypted with Alice's public key. Only Alice can recover the key.",
    // A hash of the message is signed with Bob's private key and attached
    "That is a digital signature. It shows who sent the message, but anyone can still read it.",
    // Bob's public key is sent along in a certificate signed by a CA
    "A certificate certifies who a public key belongs to, but it does not encrypt the message.",
  ],
  // Alice and Bob run a key exchange that does not authenticate them. Darth intercepts it and sets up a separate key with each of them. What is this attack called?
  "sak-bok2-v08": [
    // Man-in-the-middle attack
    "Darth sits between Alice and Bob and can read and alter everything they send, while both believe they are talking directly to each other. The protection is digital signatures and certificates.",
    // Brute-force key search
    "A brute-force attack tries every possible key. Darth does not need to break any key; he sets up his own keys with both parties.",
    // Replay of old messages
    "A replay means sending an intercepted message again later. Darth does more than that: he sits in the middle of the connection the whole time.",
    // A traffic analysis attack
    "Traffic analysis is passive: the attacker sees who is communicating but changes nothing. Darth takes an active part in the key exchange.",
  ],
  // Why has public-key encryption not made symmetric encryption obsolete, according to the book?
  "sak-bok2-07": [
    // Public-key encryption is inherently more secure in every case
    "A misconception that the book corrects: security depends on the key length and on how much work it takes to break the cipher, not on the type of encryption.",
    // Public keys can never be shared over an open network
    "The opposite is true: anyone may know the public key, and that is the whole point.",
    // It needs much more computation than symmetric ciphers
    "That is why large amounts of data are still encrypted symmetrically, often with a one-time key that is in turn protected with the receiver's public key (a digital envelope).",
    // Symmetric ciphers are the only way to sign a message
    "Digital signatures are made with the private key of a key pair, that is, with public-key encryption.",
  ],
};
