// COMPACT Online IT Job Coaching — Batch #12 — All IT Job Preparation
// Course outline data, structured by subject.

export const curriculum = [
  {
    subject: "Computer Fundamentals",
    classes: [
      { id: "c01", no: "Class 01", part: 1, totalClass: 2, topic: "Computer Generation, Early history of computing devices; Classification of Processor, Processor and ALU design. Types of Computers, Computer Hardware & Software, Computer Components." },
      { id: "c02", no: "Class 02", part: 2, totalClass: 2, topic: "Input-Output Devices, Memory System, Classification of Memory, Computer Shortcut Key, Computer Virus, Active Directory." },
    ],
  },
  {
    subject: "C Programming",
    classes: [
      { id: "c03", no: "Class 03", part: 1, totalClass: 3, topic: "Basic Concepts, Features and Data types, Conditional Statements and Loops" },
      { id: "c04", no: "Class 04", part: 2, totalClass: 3, topic: "String, Array, Structure, Union, Pointers (Call by value and call by reference), Recursion" },
      { id: "c05", no: "Class 05", part: 3, totalClass: 3, topic: "Some Important C Programs with Problem solving and Practice." },
    ],
  },
  {
    subject: "Data Structure & Algorithm",
    classes: [
      { id: "c06", no: "Class 06", part: 1, totalClass: 4, topic: "Array, Linked list (Types, Singly, Doubly, Circular, Circular Doubly), Stack, Queue." },
      { id: "c07", no: "Class 07", part: 2, totalClass: 4, topic: "Tree (Binary Tree, Binary Search Tree, AVL Tree, B Tree, B+ Tree) Graph (BFS, DFS) theory." },
      { id: "c08", no: "Class 08", part: 3, totalClass: 4, topic: "All Searching & Sorting Algorithm, Complexity Analysis (Time, Space, Worst-case Complexity)." },
      { id: "c09", no: "Class 09", part: 4, totalClass: 4, topic: "Postfix, Prefix, Infix, Asymptotic Notation analysis, All Algorithms (Greedy, Dijkstra, Kruskal, Prims, Knapsack....)" },
    ],
  },
  {
    subject: "OOP (JAVA)",
    classes: [
      { id: "c10", no: "Class 10", part: 1, totalClass: 3, topic: "OOP definition, Principles of OOP, Class, Object, Constructor, Java destructor, Method vs Constructor, Method and Constructor Overloading." },
      { id: "c11", no: "Class 11", part: 2, totalClass: 3, topic: "Inheritance, Types of inheritance, Multiple Inheritance, Method Overloading vs Overriding, Java interface, Coding concept of inheritance, Polymorphism" },
      { id: "c12", no: "Class 12", part: 3, totalClass: 3, topic: "Encapsulation and Abstraction, Multithreading, Aggregation, Composition, MVC, 'this' keyword, Access modifier, Runtime polymorphism vs Compile time Polymorphism, JVM, JRE, JDK" },
    ],
  },
  {
    subject: "Database Management System",
    classes: [
      { id: "c13", no: "Class 13", part: 1, totalClass: 4, topic: "What is database, Advantages of DBMS over file system, DBMS architecture, DML, DDL, TCL, DCL, DQL, Normalization and why it's needed, 1NF, 2NF, 3NF" },
      { id: "c14", no: "Class 14", part: 2, totalClass: 4, topic: "What is cursor, Triggers with its example, E-R diagram, Degree of relationship, Weak entity, composite and multivalued attribute, Generalization vs Specialization." },
      { id: "c15", no: "Class 15", part: 3, totalClass: 4, topic: "ACID properties, Primary key, candidate key, composite key, foreign key, relational table, Deadlock details, Deadlock avoidance, Truncate vs Drop vs Database Security" },
      { id: "c16", no: "Class 16", part: 4, totalClass: 4, topic: "Use case Diagram, RAID, Indexing, SQL Queries, and Query related problem analysis & Practice." },
    ],
  },
  {
    subject: "Digital Electronics",
    classes: [
      { id: "c17", no: "Class 17", part: 1, totalClass: 4, topic: "Number System, Classification of Number System, Conversion of Number System, Binary Sum and Subtraction, 1's Complement, 2's Complement, Code conversion." },
      { id: "c18", no: "Class 18", part: 2, totalClass: 4, topic: "Logic Gates (basic, universal gates), Classification of Logic gate, Boolean Algebra, Conversion Boolean function to logic Circuit and Logic Circuit to Function." },
      { id: "c19", no: "Class 19", part: 3, totalClass: 4, topic: "Boolean Postulates, Simplify the Boolean expression, De-Morgan's Theorem, K-map (Karnaugh map), Max-Term Solution of K-Map." },
      { id: "c20", no: "Class 20", part: 4, totalClass: 4, topic: "Binary Adder, Half adder, Full adder, parallel adder, sub-tractor, Encoder, Decoder, Multiplexer, De-multiplexer, MUX tree, Types of Triggering, Latches, Flip-flop, Register and Counter." },
    ],
  },
  {
    subject: "Data Communications",
    classes: [
      { id: "c21", no: "Class 21", part: 1, totalClass: 4, topic: "Basic Concepts (Characteristics, Components, Transmission mode, Methods), Digital Transmission (Some example and SNR math's), Wavelength, Bandwidth, Latency, Nyquist formula." },
      { id: "c22", no: "Class 22", part: 2, totalClass: 4, topic: "Line Coding (Sketch some Waveforms: NRZ-I, NRZ-L, Manchester, Differential Manchester.)" },
      { id: "c23", no: "Class 23", part: 3, totalClass: 4, topic: "Analog transmission, Digital-to-Analog Conversion, Analog-to-Analog Conversion, Intranet, Extranet, Multiplexing." },
      { id: "c24", no: "Class 24", part: 4, totalClass: 4, topic: "Topology and Transmission media, Classification of Transmission Media, Switching (Circuit & Packet Switching)" },
    ],
  },
  {
    subject: "Computer Networking",
    classes: [
      { id: "c25", no: "Class 25", part: 1, totalClass: 4, topic: "Computer Network, Network Model (OSI, TCP/IP), Network Devices." },
      { id: "c26", no: "Class 26", part: 2, totalClass: 4, topic: "Error Detection and Correction, Protocols, Switching and Routing." },
      { id: "c27", no: "Class 27", part: 3, totalClass: 4, topic: "IP Addressing (IPv4, IPv6), Simplification of IPv6 address." },
      { id: "c28", no: "Class 28", part: 4, totalClass: 4, topic: "Sub-netting, Math Problem solve, Basic Networking Command (Cisco)" },
    ],
  },
  {
    subject: "Operating System",
    classes: [
      { id: "c29", no: "Class 29", part: 1, totalClass: 3, topic: "What is operating system, functions of operating system, process and process states, process schedulers, CPU scheduling (FCFS, SJF, STRN, priority, Round Robin), Starvation and aging." },
      { id: "c30", no: "Class 30", part: 2, totalClass: 3, topic: "Deadlock, its Characteristics and prevention, partitioning algorithms (first fit, worst fit, best fit), Internal vs External fragmentation, RAID related Mathematics Problem" },
      { id: "c31", no: "Class 31", part: 3, totalClass: 3, topic: "Page replacement algorithms (FIFO, optimal, LRU, MFU), Belady's anomaly, virtual memory, paging, page table, FAT, NTFS (File allocation method)" },
    ],
  },
  {
    subject: "Software Engineering",
    classes: [
      { id: "c32", no: "Class 32", part: 1, totalClass: 2, topic: "Definition, Software Development life cycle, Software requirements specifications, modularity, software testing" },
      { id: "c33", no: "Class 33", part: 2, totalClass: 2, topic: "Models, Software Metrics, Software Management, software validation and verification, Quality assurance" },
    ],
  },
  {
    subject: "Computer Architecture & Microprocessor",
    classes: [
      { id: "c34", no: "Class 34", part: 1, totalClass: 2, topic: "Microprocessor and microcomputers. Evolution of microprocessor. Architecture of a general purpose microprocessor and its operation. Addressing modes. Common instruction types. Intel 8086: Internal architecture, register structure, programming model, addressing modes and instruction sets." },
      { id: "c35", no: "Class 35", part: 2, totalClass: 2, topic: "Interrupts, its classification and interrupt handling, Memory management in Intel 80x86 family: Real-mode and Protected mode memory management, segmentation, segment selectors and descriptors. Intel 80386 and 80486 register formats." },
    ],
  },
  {
    subject: "Discrete Mathematics",
    classes: [
      { id: "c36", no: "Class 36", part: 1, totalClass: 1, topic: "Sets, Tautologies, Contradiction and Contingencies (Truth table prove), Graph (shortest path Algorithm, Weighted graph)" },
    ],
  },
  {
    subject: "Cyber Security / Information Security",
    classes: [
      { id: "c37", no: "Class 37", part: 1, totalClass: 2, topic: "Network security basic, CIA triad, authentication vs authorization, what is non-repudiation, different types of network threats, computer viruses, worm, rootkit, ransomware, phishing" },
      { id: "c38", no: "Class 38", part: 2, totalClass: 2, topic: "DoS vs DDoS, Get method vs Post method, Public vs Common key cryptography, Digital certificate (user + message authentication), Encryption vs Hash function" },
    ],
  },
  {
    subject: "Compiler Design",
    classes: [
      { id: "c39", no: "Class 39", part: 1, totalClass: 1, topic: "Compiler basics with phases, NFA to DFA Conversion, Parsing and Derivation, Regular Expression, Lexical analysis, Syntax analysis, Semantic analysis, type checking, run-time environments, code generation, code optimization and language theory." },
    ],
  },
  {
    subject: "Artificial Intelligence",
    classes: [
      { id: "c40", no: "Class 40", part: 1, totalClass: 1, topic: "AI and its classification, Machine learning, Deep learning and Artificial Neural Network, Confusion matrix, Introduction to PROLOG, Knowledge representation." },
      { id: "c41", no: "Class 41", part: 2, totalClass: 2, topic: "Different types of machine learning algorithms, genetic engineering, Supervised, Unsupervised and semi-supervised learning, General concepts of knowledge, Intelligent agents, Search strategies, matching techniques and game planning, Probabilistic reasoning, expert systems and computer vision" },
    ],
  },
  {
    subject: "IoT, Cloud Computing",
    classes: [
      { id: "c42", no: "Class 42", part: 1, totalClass: 1, topic: "Internet of Things, Cloud Service Models, Virtualization, Mobile communication system, Call drop, Hard and soft handoff, Mobile generation, GSM, Edge." },
    ],
  },
  {
    subject: "Data Center",
    classes: [
      { id: "c43", no: "Class 43", part: 1, totalClass: 1, topic: "Role of the Data Center, Operations, Challenges, Data Center Architecture, Administrator Responsibilities and Duties, Virtual Machine (VM)." },
    ],
  },
  {
    subject: "Circuit Analysis",
    classes: [
      { id: "c44", no: "Class 44", part: 1, totalClass: 1, topic: "Circuits, Ohm's Law, Kirchhoff's Laws, Voltmeter, Ammeter, Transformer, Transistor, Current, ICs." },
    ],
  },
  {
    subject: "ICT in Banking Sector and Others",
    classes: [
      { id: "c45", no: "Class 45", part: 1, totalClass: 1, topic: "Core Banking Software, BACH, RTGS, BEFTN, Mobile, SMS and Online Banking, Green Banking, Cashless banking, Cryptocurrency (Bitcoin), Modern life and technology, Globalization, SMART Bangladesh." },
    ],
  },
  {
    subject: "Previous Year Questions + Pattern Discussion",
    classes: [
      { id: "c46", no: "Class 46", part: 1, totalClass: 2, topic: "MCQ (2015-2026)" },
      { id: "c47", no: "Class 47", part: 2, totalClass: 2, topic: "Written (2015-2026)" },
    ],
  },
  {
    subject: "Exams (MCQ + Written)",
    classes: [
      { id: "c48", no: "Exam 01", part: 1, totalClass: 4, topic: "C Programming + Data Structure and Algorithm + OOP (JAVA)" },
      { id: "c49", no: "Exam 02", part: 2, totalClass: 4, topic: "Computer Fundamentals + Digital Electronics + Data Communications + Computer Networking" },
      { id: "c50", no: "Exam 03", part: 3, totalClass: 4, topic: "Database Management System + Operating System + Software Engineering + Compiler Design" },
      { id: "c51", no: "Exam 04", part: 4, totalClass: 4, topic: "Computer Architecture & Microprocessor + Discrete Mathematics + Information Security + Artificial Intelligence + IoT, Cloud Computing" },
      { id: "c52", no: "Exam 05", part: 5, totalClass: 3, topic: "All Subjects (Bank Pattern)" },
      { id: "c53", no: "Exam 06", part: 6, totalClass: 6, topic: "All Subjects (BPSC Pattern)" },
      { id: "c54", no: "Exam 07", part: 7, totalClass: 6, topic: "All Subjects (BUET Pattern)" },
    ],
  },
];

export const allClassIds = curriculum.flatMap((s) => s.classes.map((c) => c.id));
export const totalClassCount = allClassIds.length; // 54
