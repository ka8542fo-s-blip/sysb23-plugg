// Engelska versionen av Bokens kapitel 10 (bok10) (Säkerhet). Samma id:n, ankare, tabeller och
// tal som den svenska texten; rubrikerna bär den svenska rubrikens id ({#…}),
// så att "Visa i kompendiet" landar rätt i båda språken. Se HANDOFF,
// "Säkerhet på engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok10",
  label: "Book chapter 10",
  examArea: "Book questions",
  title: "Buffer overflow: causes, attacks and defenses",
  lead: "What happens when a program writes more data into a buffer than it can hold, why the error is so common in languages such as C, what an attacker can achieve with it and how the compiler and the operating system protect against it.",
  sources: ["Stallings & Brown ch. 10 (pp. 542–597)", "Stallings & Brown ch. 11 (pp. 608–616)"],
  body: `
## The core {#kärnan}

- A **buffer overflow** occurs when a program writes more data into an area of memory, a **buffer**, than there is room for. Whatever lies next to it in memory is then overwritten.
- The error occurs in languages such as **C**, which do not check bounds, especially when the programmer uses unsafe functions or assumes that input will never be larger than the buffer.
- An attacker can crash the program, change its data or run their own code, **shellcode**, with the program's privileges.
- In a classic **stack buffer overflow**, the function's return address is overwritten, so that the program jumps wherever the attacker wants.
- The defenses fall into two groups: **compile-time defenses**, which harden new programs, and **run-time defenses**, which protect existing programs while they run.
- Buffer overflow is not one of the common web vulnerabilities. That was the answer to one of last year's exam questions.

## What a buffer overflow is {#vad-en-buffer-overflow-är}

A **buffer** is an area of memory with a fixed size where a program stores data, for example a line of text the user has typed. The book uses NIST's definition of **buffer overrun**, another name for the same thing: a condition where "more input can be placed into a buffer … than the capacity allocated", so that other information is overwritten. {#buffer-overrun}

What gets overwritten can be:

- other variables that the program uses
- program control flow data, for example **return addresses**: where the program should continue when a function has finished

The book's first example shows how little it takes. Two string variables, each with room for eight characters, lie next to each other in memory. The program reads the user's text into one of them and compares it with an expected value in the other. If the text is too long, it overflows into the neighboring variable, and with carefully chosen input the two become equal. If the expected value had been a password, the attacker would have gotten in without knowing it.

To exploit a buffer overflow, the attacker needs two things:

1. **A vulnerability that can be triggered with externally sourced data**, which the attacker controls. It is found by inspecting the source code, by running the program with oversized input or with automated tools (fuzzing).
2. **Knowledge of how the buffer is stored in memory**, and therefore of what can be overwritten.

## Why it occurs {#varför-den-uppstår}

It depends on how the language handles memory:

| Language | Examples | Bounds checking |
|---|---|---|
| Machine level | assembly language | none; memory is just bytes, and the programmer is responsible for everything |
| Mid-level | C and its derivatives | none automatically; the program can read and write memory directly |
| Strongly typed high-level languages | Java, Ada, Python | built in; the language does not let more data into a buffer than there is room for |

C was created in the early 1970s and was used early on to write UNIX. Its designers put performance and space efficiency ahead of type safety and assumed that programmers would be careful. Three things make the error common:

- **Unsafe functions.** Several common functions in the C standard library for input and processing of strings, such as gets, strcpy and sprintf, do not check the size of the buffer. {#osakra-funktioner}
- **The programmer's assumptions.** The programmer believes the input will be a few lines at most, perhaps allocates 1,024 bytes and never checks that this holds. Testing rarely catches the error, because test data resemble what users are expected to type.
- **Legacy code.** UNIX, Linux and Windows contain a large body of older code that uses the unsafe functions, and many systems are not patched.

The error can occur anywhere external data is copied or concatenated into a buffer, including in libraries that the program uses. It has been exploited since the Morris Internet Worm in 1988 and is still one of the most common attacks.

## Not a web vulnerability {#inte-en-webbsårbarhet}

One of last year's exam questions asked which of cross-site scripting, broken access control, SQL injection and buffer overflow is *not* a common vulnerability in web applications. The answer was buffer overflow.

| | Buffer overflow | The common web vulnerabilities |
|---|---|---|
| Where the flaw is {#var-felet-sitter} | in program code that handles memory directly, written in languages without bounds checking | in the web application's logic and its handling of input |
| What goes wrong | the input is larger than the buffer and overwrites memory | access rights are not checked (broken access control), or input is interpreted as code (SQL injection, XSS) |

The book draws the same line between two kinds of problems with input: its **size**, which leads to buffer overflow, and its **interpretation**, which leads to injection attacks such as SQL injection and XSS. High-level languages such as Java and Python, which are also used for web applications, check bounds themselves. The three web vulnerabilities are covered in the guest lecture, and SQL injection also in the chapter on database and data center security.

## What the attacker can achieve {#vad-angriparen-kan-uppnå}

| Consequence | What happens | Threatens |
|---|---|---|
| **Crash** | the return address is overwritten with garbage, and the program jumps to an invalid address and is terminated | availability: the service stops working, a form of denial of service |
| **Corrupted data** | variables that the program uses are overwritten, as in the password example | integrity |
| **Attacker's code runs** | the program jumps to code chosen by the attacker, often shellcode in the buffer itself | everything: the attacker takes control of the program |

**The privileges decide how bad it gets.** The attacker's code runs with the same privileges as the attacked program. In the book's example, the attacker has an ordinary account and exploits a buffer overflow in a trusted system utility that runs with root privileges. The attacker then gets a shell as root and can read the shadow password file, which otherwise only root can access. That is privilege escalation (see the guest lecture). {#behorigheter}

The target can be a trusted program on the same computer, a network service like the one the Morris worm attacked, or code that displays images and documents arriving by e-mail or from a webpage. After a successful attack, the program usually crashes anyway, so the service is lost.

## Where in memory it happens {#var-i-minnet-det-sker}

When a program runs, the process gets its own virtual **address space**. The buffer can be located in three places:

| Region | What is stored there | The attack |
|---|---|---|
| **Stack** | the functions' local variables and return addresses | stack buffer overflow |
| **Heap** | memory that the program requests while it runs, for example for lists | heap overflow |
| **Global data** | global and static variables, loaded from the program file | global data area overflow |

## Stack overflow and shellcode {#stack-overflow-och-shellcode}

Each time a function is called, it gets a **stack frame** on the stack. The frame holds the return address, a pointer to the calling function's stack frame and, below them, the function's local variables. A local buffer that overflows can therefore reach the return address. That is the core of a **stack buffer overflow**, also called **stack smashing**: {#stack-smashing}

1. **Garbage in the return address:** the program jumps to an invalid address and crashes.
2. **A chosen address in the return address:** when the function finishes, the program continues where the attacker wants.
3. **Shellcode in the buffer:** the attacker fills the buffer with their own machine code and points the return address at it.

**Shellcode** is the attacker's machine code. The name comes from the fact that it traditionally starts a **shell**, a command-line interpreter, with the privileges of the attacked program. It is specific to a particular processor and usually to a particular operating system, and tools such as Metasploit make it easy to produce.

**NOP sled.** The attacker rarely knows exactly where the buffer will end up in memory. So the start of the buffer is filled with instructions that do nothing (NOP), and the shellcode is placed after them. The return address is pointed somewhere in the middle of this run of NOPs. Wherever the program lands, it slides through the NOP instructions to the shellcode, so the address only has to be roughly right. {#nop-sled}

## The defenses {#försvaren}

| | **Compile-time defenses** | **Run-time defenses** |
|---|---|---|
| Aim | harden new programs so that they resist attacks | detect and abort attacks in existing programs |
| How | language, coding, libraries and extra checking code when the program is compiled | changes to how the process's memory is managed, delivered as operating system updates |
| Drawback | programs usually have to be rewritten or recompiled | provide only some protection |

**Compile-time:**

- **Choice of programming language:** a strongly typed high-level language inserts the bounds checks automatically. It costs some performance and gives less access to the hardware, so device drivers, for example, are still often written in C.
- **Safe coding techniques:** all code that writes to a buffer first checks that there is enough space.
- **Language extensions and safe libraries:** the compiler inserts bounds checks into the C code, or the unsafe functions are replaced with safer ones.
- **Stack protection:** the compiler inserts checking code into every function. Stackguard places a random **canary** value between the local variables and the return address and checks it before the function returns. If the value has changed, the program is aborted. The value must be unpredictable, otherwise the attacker simply writes in the correct value. The name comes from the canaries that warned miners of toxic air. {#canary}

**Run-time:**

- **Executable address space protection:** the processor's memory management marks the stack and the heap as **nonexecutable** (no-execute), so shellcode copied there cannot run. The book regards it as one of the best methods for protecting existing programs.
- **Address space randomization** (often abbreviated ASLR): the stack is placed at a randomly chosen address for each process. The attacker then cannot predict where the buffer is, and the variation is larger than a NOP sled can cover. The same idea is used for the heap and for where the standard libraries are loaded. The defense can be bypassed if the attacker is able to try a very large number of times. {#aslr}
- **Guard pages:** gaps between the regions of the process's address space are flagged as illegal addresses, and any attempt to access them aborts the process. This mainly stops attempts to overwrite an adjacent region, for example from global data.

**No defense covers everything.** Overwriting a neighboring variable, as in the password example, touches neither the return address nor executable code. It can only be prevented by writing the program correctly in the first place.

## Other forms {#andra-former}

- **Replacement stack frame:** instead of the return address, the attacker overwrites the saved frame pointer (the pointer to the previous stack frame) and points it at a dummy stack frame in the buffer. This can work even when only one byte is overwritten (**off-by-one**).
- **Return to system call:** the return address is pointed at existing code, for example a library function that runs a command, so a nonexecutable stack does not help, but stack protection and randomization do. {#return-to-system-call}
- **Heap overflow:** the buffer is on the heap, where there are no return addresses, so the attacker instead overwrites a function pointer next to the buffer.
- **Global data area overflow:** the same idea for a buffer among the program's global variables.
`,
};

export const topic = {
  id: "bok10-buffer",
  name: "Buffer overflow: causes, attacks and defenses",
  summary: "A buffer overflow occurs when a program writes more data into a buffer than it can hold, so that adjacent memory is overwritten. The error is typical of languages such as C, which lack bounds checking, and is made worse by unsafe functions and by programmers who trust that input will be short. The attacker can crash the program, change data or overwrite the return address and run their own shellcode with the program's privileges. The defenses are compile-time (safe language, safe coding, safe libraries, stack protection) or run-time (nonexecutable memory, address space randomization, guard pages). Buffer overflow is a memory error, not one of the common web vulnerabilities.",
  keyPoints: [
    "Buffer overflow: more data is written into a buffer than it can hold, and adjacent memory is overwritten.",
    "Cause: languages such as C without bounds checking, unsafe functions such as gets and programmers who believe input will be short.",
    "Consequences: a crash (availability), corrupted data (integrity) or the attacker's own code running with the program's privileges.",
    "Stack buffer overflow: the return address in the function's stack frame is overwritten, so that the program jumps wherever the attacker wants.",
    "Shellcode: the attacker's machine code, which traditionally starts a shell with the privileges of the attacked program.",
    "NOP sled: instructions that do nothing, placed before the shellcode, so that an approximate address is enough.",
    "Compile-time defenses: safe language, safe coding, safe libraries and stack protection with a canary.",
    "Run-time defenses: nonexecutable stack and heap, address space randomization and guard pages.",
    "Not a web vulnerability: a memory error in languages without bounds checking, not a flaw in the web application's logic like SQL injection and XSS.",
  ],
  pitfalls: [
    "Buffer overflow is a memory error in programs written in languages without bounds checking, not a web vulnerability like SQL injection, XSS or broken access control.",
    "The crash is only the simplest consequence; the dangerous one is that the attacker's code runs with the program's privileges, perhaps as root.",
    "Stack protection with a canary is a compile-time defense; nonexecutable stack, address space randomization and guard pages are run-time defenses.",
    "A NOP sled is the attacker's technique for not having to know the exact address, not a defense; address space randomization makes the variation too large for it.",
    "Return to system call runs existing code and therefore gets past a nonexecutable stack; a heap overflow overwrites a function pointer, not a return address.",
  ],
};

// Ordlistan: definitionerna, nycklade på termen (termerna är redan engelska).
export const glossary = {
  "Buffer":
    "An area of memory with a fixed size where a program stores data, for example a line of text that has been read in. Can be located on the stack, on the heap or among the program's global data.",
  "Buffer overflow":
    "Writing more data into a buffer than it can hold, so that adjacent memory is overwritten. Also called buffer overrun. Can crash the program, change data or let an attacker run their own code.",
  "Stack buffer overflow":
    "A buffer overflow in a local variable on the stack, where the return address can be overwritten so that the program jumps to the attacker's code. Also called stack smashing.",
  "Stack frame":
    "The space on the stack that a function gets on each call, with the return address, a pointer to the caller's stack frame and the function's local variables.",
  "Shellcode":
    "Machine code that the attacker injects, often into the overflowed buffer. Traditionally starts a shell (a command-line interpreter) with the privileges of the attacked program.",
  "NOP sled":
    "A run of instructions that do nothing, placed before the shellcode. With it, the attacker only needs to guess the buffer's address approximately.",
  "Address space":
    "The virtual memory a process gets when the program runs, with program code and global data at the bottom, the heap growing upward and the stack growing downward.",
  "Heap overflow":
    "A buffer overflow in memory that the program requested while running (the heap). There are no return addresses there, but a function pointer next to the buffer can be overwritten.",
  "Return to system call":
    "A variant where the return address is pointed at existing code, for example a library function that runs commands, instead of at shellcode. It therefore gets past a nonexecutable stack.",
  "Canary":
    "A random value that stack protection, for example Stackguard, places between the local variables and the return address. If it has changed when the function is about to return, the program is aborted.",
  "Nonexecutable memory":
    "A run-time defense where memory management marks the stack and the heap so that code there may not run (no-execute). Stops shellcode that has been copied into a buffer.",
  "Address space randomization":
    "A run-time defense that places the stack, the heap and the libraries at random addresses, so that the attacker cannot predict where the buffer is. Often abbreviated ASLR.",
  "Guard page":
    "An area of illegal addresses between the parts of the process's address space. An attempt to access it aborts the process, which stops overwrites of adjacent regions.",
};

// Öva: förklaringen till varje alternativ, i alternativens ordning.
export const questions = {
  // Why is a buffer overflow not counted with SQL injection and XSS among the common web application vulnerabilities?
  "sak-bok10-v22": [
    // It can only crash a program and never lets attackers run code
    "The crash is only the simplest consequence. The attacker can also overwrite the return address and run their own code, shellcode, with the program's privileges.",
    // It is a memory error in code written in languages such as C
    "The error occurs in languages without bounds checking. SQL injection and XSS lie in the web application's handling of input, and high-level languages such as Java and Python check bounds themselves.",
    // It is about how input is interpreted rather than its size
    "The reverse: the interpretation of input is behind SQL injection and XSS, while a buffer overflow happens because the input is larger than the buffer.",
    // It has been impossible since compilers began adding canaries
    "Defenses such as canaries make the attack harder, but a lot of legacy code remains and some overwrites are not stopped by any defense. Buffer overflow is still one of the most common attacks.",
  ],
  // According to the book, what is a buffer overflow?
  "sak-bok10-01": [
    // More data is put into a buffer than it holds, overwriting nearby memory
    "Whatever lies next to the buffer is overwritten: other variables or program control flow data, such as return addresses.",
    // A server receives more requests than it can handle and stops responding
    "That is a flooding attack, a form of denial of service. A buffer overflow can also crash a program, but the flaw lies in how the program writes to memory.",
    // Input containing SQL code changes the meaning of a database query
    "That is SQL injection, a flaw in how input is interpreted, not in how much fits in a buffer.",
    // A program keeps requesting memory until no free memory is left
    "Then memory runs out, but nothing is written outside a buffer. A buffer overflow can happen however much free memory there is.",
  ],
  // Which situation is a typical root cause of a buffer overflow?
  "sak-bok10-02": [
    // A Java program receives far more input than its developer expected
    "Java is a strongly typed high-level language that checks bounds itself and does not let more data into a buffer than there is room for.",
    // A web form passes unchecked input straight into a database query
    "That is the basis of SQL injection, a flaw in how input is interpreted, not in how much fits.",
    // A server keeps half-open TCP connections until its table is full
    "That is SYN spoofing, a denial-of-service attack on system resources (see the chapter on denial-of-service attacks).",
    // A C program copies input into a buffer without checking its length
    "C does not check bounds, and unsafe functions such as gets copy whatever comes in. The programmer has assumed that the input is short.",
  ],
  // A program that runs with root privileges has a stack buffer overflow. A user with an ordinary account exploits it with shellcode. What can the user do?
  "sak-bok10-03": [
    // Only crash the program, since its stack frame gets destroyed
    "The crash is the simplest consequence. With shellcode, the program first runs the attacker's code, and usually crashes afterward.",
    // Run code, but only with the rights of the user's own account
    "The code runs in the attacked program's process and gets its privileges, not the attacker's own.",
    // Run commands of their own choice with the program's root rights
    "The shellcode gets the same privileges as the attacked program, here root. That is privilege escalation: from an ordinary account to full control.",
    // Read the program's variables, but never change data or run code
    "A buffer overflow overwrites memory. It can change data and, if the return address is overwritten, run the attacker's code.",
  ],
  // In a classic stack buffer overflow, what does the attacker overwrite to make the program jump to the attacker's own code?
  "sak-bok10-04": [
    // A function pointer stored next to a buffer on the heap
    "That is a heap overflow. There are no return addresses on the heap, so the attacker overwrites a function pointer instead.",
    // The return address saved in the function's stack frame
    "When the function finishes, the program jumps to the return address, which now points where the attacker wants, for example at shellcode in the buffer.",
    // A password held in a neighbouring local variable
    "That is the book's first example: the attacker changes data and gets past a check, but does not control where the program continues.",
    // The program code loaded at the bottom of the address space
    "The program code is not overwritten. It is the stack, with local variables and return addresses, that is attacked.",
  ],
  // What is a NOP sled used for in a stack overflow attack?
  "sak-bok10-05": [
    // To detect at function exit whether the stack frame was changed
    "That is what a canary does in stack protection, a compile-time defense.",
    // To run an existing library function instead of injected code
    "That is return to system call, which points the return address at existing code instead of at shellcode.",
    // To mark the stack so that no code placed there can be run
    "That is a nonexecutable stack, a run-time defense aimed specifically at shellcode on the stack.",
    // To let a rough guess of the buffer's address be good enough
    "The instructions do nothing, so the program slides along to the shellcode wherever in the sled it lands.",
  ],
  // Which of these defenses against buffer overflows is a compile-time defense?
  "sak-bok10-06": [
    // Stack protection using canaries
    "The compiler inserts code that sets the canary value when the function starts and checks it before the function returns. Programs must be recompiled.",
    // Address space randomization
    "A run-time defense: the operating system places the stack, the heap and the libraries at random addresses.",
    // A nonexecutable stack and heap
    "A run-time defense: the processor's memory management prevents code from running on the stack and the heap.",
    // Guard pages between memory regions
    "A run-time defense: gaps of illegal addresses between the parts of the process's address space.",
  ],
  // Why does address space randomization make the classic stack overflow attack fail?
  "sak-bok10-07": [
    // Code copied onto the stack is no longer allowed to run
    "That is a nonexecutable stack, another run-time defense.",
    // Function exit code notices that the return address changed
    "That is stack protection, for example with a canary, a compile-time defense.",
    // The attacker cannot predict the target buffer's address
    "The stack is moved randomly for each process, by more than a NOP sled can cover. The defense can be bypassed with a very large number of attempts.",
    // The compiler adds a bounds check to every buffer reference
    "That is a language extension in the compiler, so it is a compile-time defense.",
  ],
  // Which attack variant points the return address at existing library code, so that a nonexecutable stack does not stop it?
  "sak-bok10-08": [
    // Return to system call
    "The attacker needs no code of their own on the stack, so a nonexecutable stack does not help. Stack protection and randomization of the stack and the libraries make it harder.",
    // Heap buffer overflow
    "A heap overflow overwrites a function pointer next to a buffer on the heap, usually so that it points at shellcode.",
    // Replacement stack frame
    "Here the saved frame pointer (the pointer to the previous stack frame) is overwritten and pointed at a dummy stack frame in the buffer.",
    // Global data area overflow
    "That is an overflow in a buffer among the program's global variables, where a function pointer is overwritten.",
  ],
};
