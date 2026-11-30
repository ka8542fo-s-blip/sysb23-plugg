// Kompendiet på engelska: kapitlet bok2 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok2",
  title: "Cryptographic tools: symmetric and asymmetric encryption and hash functions",
  lead: "Which keys are used for what: a shared secret key in symmetric encryption, a key pair in public-key encryption, and how MACs, hash functions, digital signatures and certificates show that data is authentic.",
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
  boxes: {
    "bok2-krypto": {
      keyPoints: [
        "Symmetric encryption: one secret key that the sender and the receiver share; requires a strong algorithm and secure handling of the key.",
        "Cryptanalysis and brute force: exploiting the characteristics of the algorithm and trying every key, respectively.",
        "Block cipher and stream cipher: fixed-size blocks (DES, AES) versus a stream, usually one byte at a time.",
        "Message authentication code (MAC): a code calculated from the message and a shared secret key; shows that the message is unaltered and authentic.",
        "Hash function: a fixed-length fingerprint without a key; must be one-way, weak and strong collision resistant.",
        "Public-key encryption: the public key encrypts for its owner, and only the owner has the private key.",
        "Digital signature: created with the sender's private key, verified with the public key; provides no confidentiality.",
        "Public-key certificate: a CA signs a public key together with the owner's ID.",
        "Digital envelope: the message is encrypted with a one-time key, which is encrypted with the receiver's public key.",
      ],
      pitfalls: [
        "For confidentiality, you encrypt with the receiver's public key; for a signature, the sender signs with their private key and the receiver verifies with the public key.",
        "A secret key is the shared key in symmetric encryption; a private key is the secret half of a key pair.",
        "MAC here means message authentication code, not mandatory access control.",
        "Weak collision resistance starts from a given message; strong collision resistance applies to any pair at all.",
        "A digital signature provides integrity and shows who the sender is, but does not protect against eavesdropping.",
      ],
    },
  },
};
