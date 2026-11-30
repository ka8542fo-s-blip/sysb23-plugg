// Kompendiet på engelska: kapitlet bok10 (Säkerhet). Bara titel, ingress och
// löptext; samma ankare, tabeller och tal som den svenska texten, och
// rubrikerna bär den svenska rubrikens id ({#…}), så att "Visa i
// kompendiet" landar rätt i båda språken. Se HANDOFF, "Kompendiet på
// engelska". Testet: scripts/sakerhet-engelska.test.mjs.

export const chapter = {
  id: "bok10",
  title: "Buffer overflow: causes, attacks and defenses",
  lead: "What happens when a program writes more data into a buffer than it can hold, why the error is so common in languages such as C, what an attacker can achieve with it and how the compiler and the operating system protect against it.",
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
  boxes: {
    "bok10-buffer": {
      keyPoints: [
        "Buffer overflow: more data is written into a buffer than it can hold, and adjacent memory is overwritten.",
        "The cause: languages such as C without bounds checking, unsafe functions such as gets, and programmers who assume that input will be short.",
        "The consequences: a crash (availability), corrupted data (integrity) or the attacker's own code running with the program's privileges.",
        "Stack buffer overflow: the return address in the function's stack frame is overwritten, so that the program jumps wherever the attacker wants.",
        "Shellcode: the attacker's machine code, which traditionally starts a shell with the privileges of the attacked program.",
        "NOP sled: instructions that do nothing, placed before the shellcode, so that the address only has to be roughly right.",
        "Compile-time defenses: a safe language, safe coding, safe libraries and stack protection with a canary.",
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
    },
  },
};
