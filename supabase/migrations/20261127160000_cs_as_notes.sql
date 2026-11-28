-- Cambridge AS Computer Science (9618): the seven topics that had only a
-- summary and an exam-technique sheet now carry a full note, in specification
-- order. Bodies are HTML; no bare "<" (see check:note-angles).

begin;

insert into public.study_materials (topic_id, title, content, material_type)
values
  ('95591ce6-a270-4b09-b12e-bd4ec21ca1a0', 'AS Level Computer Science (Cambridge): Information Representation', '<h2>Information Representation</h2>
<p><strong>Computer Science 9618, AS — Paper 1, sections 1.1 to 1.3.</strong> Everything a computer stores is a pattern of bits; the exam asks you to move between those patterns and the value they represent, and to explain the trade-offs when data is stored or sent.</p>

<h3>1.1 Data representation</h3>
<h4>Number bases</h4>
<p>Denary is base 10, binary base 2, hexadecimal base 16. In binary the place values double to the left: 128, 64, 32, 16, 8, 4, 2, 1. Hex is used because one hex digit is exactly four bits, so 8 bits is always two hex digits — <code>1011 0010</code> is <code>B2</code>. Convert by grouping bits into nibbles from the right, then replacing each nibble.</p>
<p>To convert denary to binary, subtract the largest place value that fits and repeat; to convert to hex, convert to binary first, then group. To go back, add the place values, or multiply each hex digit by its power of 16.</p>
<h4>Binary arithmetic and negative numbers</h4>
<p>Addition works column by column with a carry. In two''s complement, the most significant bit has a negative place value, so an 8-bit pattern is signed: <code>1111 1111</code> is -1. To write a negative number, invert every bit of the positive value and add 1. Two''s complement is used because addition and subtraction need no special case, and there is one zero.</p>
<p>Binary-coded decimal stores each denary digit in a nibble, so <code>27</code> is <code>0010 0111</code>. It wastes space but converts to a display directly, which is why it appears in calculators and digital clocks.</p>
<h4>Characters</h4>
<p>ASCII uses 7 bits for 128 characters; the extended version uses 8 bits for 256. Unicode uses up to 4 bytes and covers every writing system, so one document can mix languages. The cost is that Unicode text needs more storage than ASCII.</p>

<h3>1.2 Multimedia</h3>
<h4>Sound</h4>
<p>An analogue wave is sampled at fixed intervals. <strong>Sample rate</strong> is samples per second, <strong>sample resolution</strong> is bits per sample, and file size is sample rate x resolution x duration x channels (divide by 8 for bytes). A higher rate or resolution gives a more faithful recording and a larger file — state both halves of that trade-off.</p>
<h4>Bitmap images</h4>
<p>A bitmap is a grid of pixels, each storing a colour code. <strong>Resolution</strong> is the number of pixels; <strong>colour depth</strong> is bits per pixel, so depth d gives 2^d colours. File size is width x height x depth (divide by 8). More pixels or more colours give a sharper image and a bigger file; enlarging a bitmap shows individual pixels because the data for new pixels does not exist.</p>
<h4>Vector graphics</h4>
<p>A vector image is a list of drawing objects — lines, shapes, curves — with coordinates, fill and stroke. It scales without loss because the drawing is recalculated, and it is usually smaller for diagrams. It cannot represent a photograph, because there is no sensible way to describe every pixel as an object.</p>

<h3>1.3 Compression</h3>
<p><strong>Lossless</strong> compression keeps every value, so the original is restored exactly. <strong>Run-length encoding</strong> replaces repeated values with a count and a value; it is lossless and works best on images with large areas of one colour, and badly on noisy photographs. Dictionary methods such as ZIP also belong here.</p>
<p><strong>Lossy</strong> compression discards detail the eye or ear is unlikely to notice: JPEG drops subtle colour differences, MP3 removes masked frequencies. The file is much smaller and the original cannot be recovered, which is why lossy formats are used for delivery and lossless ones for archiving or editing.</p>

<h3>Exam technique</h3>
<ul>
<li>Show the working for a conversion — an answer with no place values loses method marks.</li>
<li>When asked for a trade-off, name both effects: quality or fidelity against file size or processing time.</li>
<li>For sound and image calculations, write the formula, substitute, then give the unit (bytes, KiB).</li>
<li>Justify a choice of format with the content: a logo is vector, a photograph is bitmap, a scanned document is usually lossless.</li>
</ul>', 'notes'),
  ('f5ce9e1c-9c8f-46d2-95bd-ac9687b6ea07', 'AS Level Computer Science (Cambridge): Communication and Networking', '<h2>Communication and Networking</h2>
<p><strong>Computer Science 9618, AS — Paper 1, section 2.1.</strong> Networks are examined as a set of choices: what the network covers, how the devices relate, how the signal travels, and which hardware moves it. Most marks come from justifying a choice rather than naming a device.</p>

<h3>LANs and WANs</h3>
<p>A <strong>local area network</strong> covers one site and is usually owned by the organisation; a <strong>wide area network</strong> spans sites, often using infrastructure the organisation does not own. A WLAN is a LAN using radio instead of cable. Benefits of any network: shared resources and files, central backup and updates, communication, and centralised login; drawbacks: the cost of hardware and administration, a single point of failure, and wider exposure to attack.</p>

<h3>Client-server and peer-to-peer</h3>
<p>In <strong>client-server</strong>, dedicated servers hold files, print queues, mail or the database, and clients request services. Access control and backup live in one place, at the cost of a server that must be maintained and that fails loudly. In <strong>peer-to-peer</strong>, each workstation can serve the others: cheap and simple for a few machines, but with no central control, inconsistent permissions and slow access if many peers request at once.</p>

<h3>Topologies</h3>
<p><strong>Star</strong>: every device connects to a central switch. One cable failure affects one device, faults are easy to isolate, and performance is good — but the switch is a single point of failure and needs more cable. <strong>Bus</strong>: one backbone with terminators; cheap, but a break stops the segment and collisions rise with traffic. <strong>Mesh</strong>: devices interconnect; routes survive a failure and it is used in WAN backbones, but cabling and configuration cost the most.</p>

<h3>Transmission</h3>
<p><strong>Copper cable</strong> is cheap and easy to install but attenuates over distance and picks up interference. <strong>Fibre optic</strong> carries light: high bandwidth, long distance, immune to electromagnetic interference, but expensive and fragile. <strong>Radio</strong> (Wi-Fi, Bluetooth, mobile) needs no cable and supports mobility, but is affected by walls and weather and is easier to intercept, so encryption is essential. <strong>Satellite</strong> reaches remote areas with high latency.</p>
<p>Transmission can be <strong>serial</strong> (one bit at a time, cheaper over distance, used by USB and network cable) or <strong>parallel</strong> (several bits at once, faster over short distances but subject to skew, used inside a machine). Data can travel <strong>simplex</strong>, <strong>half-duplex</strong> or <strong>full-duplex</strong>; the exam expects the direction of travel, not the cable type.</p>

<h3>Packets and the internet</h3>
<p>Data is split into <strong>packets</strong>, each carrying a header with source and destination address, sequence number and error-check data. Packets may take different routes and are reassembled in order at the destination; a lost packet is retransmitted. This makes the network resilient, but adds overhead and jitter.</p>
<p>Every device has a <strong>MAC address</strong> burned into its network interface (used inside a LAN) and an <strong>IP address</strong> that identifies it on the internet. A <strong>router</strong> forwards packets between networks using IP addresses; a <strong>switch</strong> forwards frames inside a LAN using MAC addresses; a <strong>gateway</strong> connects networks that use different protocols; a <strong>NIC</strong> connects the device to the medium. A <strong>URL</strong> is resolved by <strong>DNS</strong> to an IP address before the request is sent.</p>
<p>Ethernet is the family of standards for wired LANs; Wi-Fi is the wireless equivalent. A <strong>protocol</strong> is an agreed set of rules for format, timing and error handling, which is what lets equipment from different makers interoperate.</p>

<h3>Exam technique</h3>
<ul>
<li>Justify a topology or medium against the scenario''s constraints (cost, distance, mobility, security), not in the abstract.</li>
<li>Distinguish router, switch and gateway by the address or network they use.</li>
<li>For packets, mention header contents, independent routing, reassembly and retransmission.</li>
<li>Security questions expect encryption and authentication, not just "a firewall".</li>
</ul>', 'notes'),
  ('3bad18f7-9041-4bd4-a193-e0da6c10b770', 'AS Level Computer Science (Cambridge): Processor Fundamentals', '<h2>Processor Fundamentals</h2>
<p><strong>Computer Science 9618, AS — Paper 1, sections 4.1 to 4.3.</strong> The processor is examined as a cycle you can trace: fetch, decode, execute. Learn the registers, the buses and what each instruction does to them, then practise tracing a short assembly program.</p>

<h3>4.1 Von Neumann architecture</h3>
<p>In the <strong>Von Neumann</strong> model, instructions and data share one memory and one set of buses. A <strong>Harvard</strong> machine has separate instruction and data memories, which allows an instruction fetch and a data access at the same time but needs more connections.</p>
<h4>Registers</h4>
<ul>
<li><strong>PC</strong> (program counter): address of the next instruction.</li>
<li><strong>MAR</strong> (memory address register): the address currently being read or written.</li>
<li><strong>MDR</strong> (memory data register): the data or instruction just fetched, or about to be written.</li>
<li><strong>CIR</strong> (current instruction register): the instruction being decoded and executed.</li>
<li><strong>ACC</strong> (accumulator): holds the result of arithmetic and logic.</li>
<li><strong>Status register</strong>: flags such as zero, carry, negative and overflow.</li>
</ul>
<h4>The fetch-decode-execute cycle</h4>
<ol>
<li>The address in the PC is copied to the MAR, and the PC is incremented.</li>
<li>The instruction at that address is fetched along the data bus into the MDR, then copied to the CIR.</li>
<li>The control unit decodes the opcode and works out the operands.</li>
<li>The instruction is executed — an arithmetic or logic operation, a data transfer, or a jump that overwrites the PC.</li>
<li>Flags are updated and the cycle repeats.</li>
</ol>
<p>The <strong>address bus</strong> carries addresses one way, the <strong>data bus</strong> carries data both ways, and the <strong>control bus</strong> carries timing and command signals. A wider address bus allows more memory; a wider data bus moves more per transfer.</p>
<h4>Performance</h4>
<p>Clock speed, cache size and number of cores each raise throughput; so does <strong>pipelining</strong>, where the next instruction is fetched while the current one executes. A <strong>cache</strong> holds recently used instructions and data close to the processor; a <strong>register</strong> is faster still but far smaller. More cores help only work that can be split into parallel tasks.</p>
<p><strong>RISC</strong> has a small set of simple, fixed-length instructions that mostly complete in one cycle; <strong>CISC</strong> has many complex instructions that may take several cycles. RISC suits pipelining; CISC reduces the number of instructions a program needs.</p>

<h3>4.2 Assembly language</h3>
<p>Assembly is a mnemonic form of machine code, one instruction per line, with labels, opcodes and operands. Typical instructions: <code>LDD</code> (load direct), <code>LDI</code> (load immediate), <code>STO</code> (store), <code>ADD</code>, <code>SUB</code>, <code>INC</code>, <code>JMP</code> (unconditional jump), <code>JPE</code>/<code>JPN</code> (jump on positive or negative), <code>END</code>.</p>
<p><strong>Addressing modes</strong>: <em>immediate</em> uses the operand itself; <em>direct</em> uses the operand as an address; <em>indirect</em> uses the operand as the address of an address; <em>indexed</em> adds an index register to the operand, which is how arrays are walked.</p>
<p>An <strong>assembler</strong> translates mnemonics to opcodes and resolves labels to addresses. Assembly is fast and gives direct control of hardware; it is machine-specific and slower to write than a high-level language.</p>

<h3>4.3 Bit manipulation</h3>
<p>AND masks bits (a 1 in the mask keeps a bit), OR sets bits, XOR toggles bits, and NOT inverts. Shifting left by n is multiplying by 2^n; a logical right shift divides by 2^n and fills with zeros; an arithmetic right shift preserves the sign bit. Masking is how a program reads a single flag or extracts a field from a byte.</p>

<h3>Exam technique</h3>
<ul>
<li>Trace the cycle with named registers at each step; vague "the CPU gets the instruction" answers score nothing.</li>
<li>In assembly questions, track ACC and the PC after every line, and check loop termination.</li>
<li>For bit manipulation, show the binary before and after, column-aligned.</li>
<li>Compare RISC and CISC in terms of instruction count, cycle count and pipelining.</li>
</ul>', 'notes'),
  ('f0bd23ea-3593-4a9c-a1a3-9a080043db6e', 'AS Level Computer Science (Cambridge): System Software and Security', '<h2>System Software and Security</h2>
<p><strong>Computer Science 9618, AS — Paper 1, sections 5.1, 5.2, 6.1 and 6.2.</strong> System software manages the machine so that application software does not have to; security is the set of controls that keep data confidential, intact and available.</p>

<h3>5.1 Operating systems</h3>
<p>The OS provides a <strong>user interface</strong> (GUI, command line or menu), <strong>memory management</strong> (allocating and reclaiming RAM, swapping pages to virtual memory), <strong>process scheduling</strong> (deciding which ready process runs, using round robin, first come first served or priority), <strong>interrupt handling</strong> (servicing hardware and software signals), <strong>device driver</strong> management, <strong>file management</strong> (folders, permissions, allocation) and <strong>security</strong> (accounts, passwords, access rights).</p>
<p><strong>Virtual memory</strong> extends RAM onto disk: pages not in use are written out, and a page fault brings one back. It allows large programs to run on a small machine, at the cost of much slower access when paging is heavy. <strong>Paging</strong> divides memory into fixed-size pages; <strong>segmentation</strong> divides it into variable logical sections.</p>

<h3>5.2 Language translators</h3>
<ul>
<li><strong>Compiler</strong>: translates the whole program once into an executable. It reports all errors together, produces fast code, and must be rerun after every change.</li>
<li><strong>Interpreter</strong>: translates and runs one statement at a time. It stops at the first error and is slower at run time, but it is easier to debug and needs no separate build.</li>
<li><strong>Assembler</strong>: translates assembly mnemonics to machine code.</li>
</ul>
<p>Compilation happens in stages: <strong>lexical analysis</strong> (tokens), <strong>syntax analysis</strong> (parse tree, syntax errors), <strong>semantic analysis</strong> (type and scope checks), <strong>code generation</strong> and <strong>optimisation</strong>. A <strong>linker</strong> joins compiled modules and libraries into one executable; a <strong>loader</strong> places it in memory and starts it; a <strong>dynamic link library</strong> is loaded only when a routine is called, so several programs can share one copy.</p>
<p>An <strong>IDE</strong> adds an editor with syntax highlighting, a compiler or interpreter, a debugger with breakpoints and single-stepping, and often a form designer and version control — it bundles tools that would otherwise be separate.</p>

<h3>6.1 Data security</h3>
<p>Threats: <strong>malware</strong> (virus, worm, trojan, spyware, ransomware), <strong>phishing</strong> and social engineering, <strong>brute force</strong> attacks, <strong>interception</strong> on an unsecured network, and <strong>insider</strong> misuse. A <strong>firewall</strong> filters traffic by port and address; <strong>encryption</strong> makes intercepted data unreadable; <strong>authentication</strong> (passwords, two-factor, biometrics) proves identity; <strong>access rights</strong> limit what an account can reach.</p>
<p><strong>Symmetric</strong> encryption uses one key for both directions, which is fast but requires a secure way to share it. <strong>Asymmetric</strong> uses a public key to encrypt and a private key to decrypt, which solves key distribution but is slower — so a session usually exchanges a symmetric key under asymmetric encryption. A <strong>digital certificate</strong>, signed by a certificate authority, binds a public key to an owner, which is what makes HTTPS trustworthy.</p>

<h3>6.2 Data integrity</h3>
<p>Integrity is that data is accurate and unchanged. <strong>Validation</strong> checks input against rules (range, type, length, presence, format, check digit); <strong>verification</strong> checks that what was entered matches the source (double entry, visual check). They are different: validation can reject a valid-looking wrong value, and verification cannot catch a value that was wrong at the source.</p>
<p>Transmission errors are caught by <strong>parity</strong> (one bit detects an odd number of flips), <strong>checksums</strong> (a sum compared at both ends) and <strong>check digits</strong> (a calculated digit, as in an ISBN). <strong>Backups</strong> — full, incremental or differential — and redundant storage protect against loss; <strong>access logs</strong> and audit trails make changes traceable.</p>

<h3>Exam technique</h3>
<ul>
<li>Name the OS function and give the scenario''s example; "manages memory" alone scores once.</li>
<li>Compare compiler and interpreter for the specific task (development versus distribution).</li>
<li>For each threat, pair the control that answers it and say what the control does.</li>
<li>Keep validation and verification separate in every answer.</li>
</ul>', 'notes'),
  ('372710b0-fcac-4f55-af62-67b9bec5940c', 'AS Level Computer Science (Cambridge): Data Structures', '<h2>Data Structures</h2>
<p><strong>Computer Science 9618, AS — Paper 2, sections 10.1 to 10.4.</strong> A data structure is a way of organising values so that the operations a program needs are cheap. The exam asks you to choose one, describe how it is stored, and trace an operation on it.</p>

<h3>10.1 Data types and records</h3>
<p>A <strong>data type</strong> fixes the values a variable may hold and the operations on them: integer, real, Boolean, character, string, date. A <strong>record</strong> groups named fields of different types (a student record with ID, name, date of birth). An <strong>array of records</strong> is the usual way to hold a table of rows. <strong>Enumerated</strong> types list the allowed values explicitly, which makes invalid values impossible rather than merely unlikely.</p>

<h3>10.2 Arrays</h3>
<p>A <strong>one-dimensional array</strong> is a fixed number of elements of one type, accessed by index; a <strong>two-dimensional array</strong> uses a row and a column index. Access by index is constant time, which is their strength; the size is fixed when the array is declared, so insertion or deletion in the middle means shifting elements.</p>
<p>A <strong>linked list</strong> stores each item in a node with a pointer to the next. Insertion and deletion change pointers only, but finding an item means following nodes from the start.</p>

<h3>10.3 Files</h3>
<ul>
<li><strong>Serial</strong>: records appended in order, read from the beginning; simple, but every search reads everything.</li>
<li><strong>Sequential</strong>: records ordered by a key, so a search can stop early; updating in place is awkward because the file must stay ordered.</li>
<li><strong>Random (direct)</strong>: a hash function turns the key into an address, giving fast access; collisions must be handled, and space is reserved for the hash table.</li>
</ul>
<p>Record layout matters: fixed-length fields allow a record''s position to be calculated, variable-length fields save space but need length indicators and indexes to find a record.</p>

<h3>10.4 Abstract data types</h3>
<p>An <strong>abstract data type</strong> is defined by its operations, not its implementation — a stack is "push, pop, peek, isEmpty", however it is stored.</p>
<ul>
<li><strong>Stack</strong>: last in, first out. Push adds to the top, pop removes it. Used for function call return addresses, undo, and expression evaluation.</li>
<li><strong>Queue</strong>: first in, first out. Enqueue at the rear, dequeue from the front. Used for print queues, buffers and scheduling. A <strong>circular queue</strong> reuses freed space with two pointers and a full/empty flag.</li>
<li><strong>Linked list</strong>: nodes and pointers, as above; a stack or queue can be built on it when the size is unknown.</li>
<li><strong>Binary tree</strong>: each node has at most two children; a binary search tree keeps smaller keys left and larger right, so a search halves the remaining data at each step when the tree is balanced.</li>
<li><strong>Hash table</strong>: key to index by a hash function; collisions handled by chaining or open addressing.</li>
</ul>
<p><strong>Complexity</strong> describes how the work grows with the number of items: constant O(1), logarithmic O(log n), linear O(n), quadratic O(n^2). State the operation, not just the structure: array index is O(1), linear search O(n), binary search O(log n) on sorted data.</p>

<h3>Exam technique</h3>
<ul>
<li>When asked to choose, name the operations the program performs most and match the structure to them.</li>
<li>Trace pointer changes in a linked list one node at a time, and say what happens to the head pointer.</li>
<li>For a circular queue, track front, rear and count together.</li>
<li>Do not call a stack "a list"; describe the operations and the order they enforce.</li>
</ul>', 'notes'),
  ('ced121cb-433c-4a2a-bc15-d33098a610eb', 'AS Level Computer Science (Cambridge): Programming and Algorithms', '<h2>Programming and Algorithms</h2>
<p><strong>Computer Science 9618, AS — Paper 2, sections 9.1, 9.2 and 11 to 12.</strong> This is the paper''s largest area: solving a problem in pseudocode or a high-level language, then showing it is correct.</p>

<h3>9.1 Computational thinking</h3>
<p><strong>Abstraction</strong> removes detail that does not affect the answer, leaving a model you can reason about. <strong>Decomposition</strong> splits a problem into parts small enough to solve and test separately. <strong>Pattern recognition</strong> reuses a solution that worked for a similar problem. A <strong>finite state machine</strong> describes a system as states and transitions, which is how vending machines, traffic lights and parsers are modelled.</p>

<h3>9.2 Algorithms</h3>
<p>An algorithm is a finite, unambiguous sequence of steps that solves a problem. Express it as pseudocode, a flowchart or structured English; the exam accepts any of the three if the logic is clear.</p>
<h4>Searching</h4>
<p><strong>Linear search</strong> checks each item in turn: works on unsorted data, O(n). <strong>Binary search</strong> needs sorted data; compare the middle item, discard the half that cannot contain the target, repeat: O(log n).</p>
<h4>Sorting</h4>
<p><strong>Bubble sort</strong> compares adjacent pairs and swaps, repeating passes until no swap occurs; simple, O(n^2). <strong>Insertion sort</strong> takes each item and inserts it into the sorted part to its left; good for nearly sorted data. <strong>Merge sort</strong> splits the list, sorts each half and merges them; O(n log n) but needs extra space.</p>
<h4>Pseudocode</h4>
<p>Use <code>DECLARE</code>, <code>&lt;-</code> for assignment, <code>IF ... THEN ... ELSE ... ENDIF</code>, <code>FOR ... NEXT</code>, <code>WHILE ... ENDWHILE</code>, <code>REPEAT ... UNTIL</code>, <code>CASE OF ... ENDCASE</code>, and <code>PROCEDURE</code>/<code>FUNCTION</code> with <code>ENDPROCEDURE</code>/<code>ENDFUNCTION</code>. Indent consistently; the marker reads structure.</p>

<h3>11 Programming</h3>
<p><strong>Variables</strong> hold changing values; <strong>constants</strong> do not change and make intent clear. <strong>Selection</strong> chooses a path, <strong>iteration</strong> repeats one. <strong>Count-controlled</strong> loops (FOR) know the number of repetitions; <strong>condition-controlled</strong> loops (WHILE, REPEAT) run until a condition changes.</p>
<p>A <strong>procedure</strong> performs an action; a <strong>function</strong> returns a value. <strong>Parameters</strong> pass data in; <strong>by value</strong> copies, <strong>by reference</strong> passes the address so the caller''s variable can change. <strong>Local</strong> variables exist inside a subroutine; <strong>global</strong> ones are visible everywhere, which makes faults harder to trace.</p>
<p><strong>Structured programming</strong> uses only sequence, selection and iteration, with one entry and one exit per routine, so a routine can be tested alone. Library routines and <strong>modules</strong> avoid rewriting code; a <strong>stepwise refinement</strong> answer starts at the top level and breaks each step down.</p>

<h3>12 Program development</h3>
<p>The <strong>life cycle</strong>: requirements, design, implementation, testing, deployment, maintenance. <strong>Design</strong> uses structure diagrams, flowcharts and pseudocode. <strong>Testing</strong> covers normal, boundary and erroneous data, and is either <em>iterative</em> (during development) or <em>final</em> (against the requirements). <strong>Dry runs</strong> and trace tables show a routine''s variables line by line.</p>
<p><strong>Maintenance</strong> is corrective (fix faults), adaptive (new environment), perfective (improve) or preventive (reduce future risk). <strong>Documentation</strong> has two audiences: the user (how to use it) and the programmer (how it works, how to change it).</p>

<h3>Exam technique</h3>
<ul>
<li>Read the question''s data and required output before writing; many marks are lost to a loop that never terminates or a condition that is never true.</li>
<li>Write pseudocode the marker can trace: initialise every variable and show the loop''s exit condition.</li>
<li>When comparing algorithms, give time complexity and the precondition (binary search needs sorted data).</li>
<li>For trace tables, one row per iteration and a column per variable.</li>
</ul>', 'notes'),
  ('f52cc259-2b6e-4aca-818b-56556bf68950', 'AS Level Computer Science (Cambridge): Databases', '<h2>Databases</h2>
<p><strong>Computer Science 9618, AS — Paper 1, sections 8.1 to 8.3.</strong> The exam moves from why a flat file breaks down, through the relational model, to a DBMS and the SQL that reads it.</p>

<h3>8.1 Database concepts</h3>
<p>A <strong>flat file</strong> holds one table. Repeating the same customer details on every order causes <strong>data redundancy</strong>, and the same fact can then be updated in one row and missed in another — an <strong>update anomaly</strong>. Deleting the last order for a customer also deletes the only copy of their details (a <strong>delete anomaly</strong>), and a new customer cannot be added before they order (an <strong>insert anomaly</strong>).</p>
<p>A <strong>relational database</strong> splits the data into tables so each fact is stored once, and joins them with keys. An <strong>entity</strong> is a thing the system records; an <strong>attribute</strong> is a property of it; a <strong>record</strong> is one entity''s values; a <strong>field</strong> is one attribute across records.</p>
<p>A <strong>primary key</strong> uniquely identifies a record and cannot be null. A <strong>candidate key</strong> could have been the primary key; a <strong>composite key</strong> is made of two or more attributes together; a <strong>foreign key</strong> is a primary key of another table, and it is what enforces the link. <strong>Referential integrity</strong> stops a foreign key pointing at a record that does not exist.</p>
<p>Relationships are <strong>one-to-one</strong>, <strong>one-to-many</strong> or <strong>many-to-many</strong>. A many-to-many relationship cannot be represented directly; it is resolved with a <strong>link table</strong> whose composite key holds both foreign keys.</p>
<p><strong>Normalisation</strong> removes redundancy in stages. <strong>1NF</strong>: no repeating groups or multi-valued fields — one value per field. <strong>2NF</strong>: 1NF and every non-key attribute depends on the whole composite key. <strong>3NF</strong>: 2NF and no non-key attribute depends on another non-key attribute. The aim is a table where each fact appears once, so an update cannot contradict itself.</p>

<h3>8.2 Database management systems</h3>
<p>A <strong>DBMS</strong> sits between the data and the programs: it stores and retrieves data, enforces the schema, keys and referential integrity, controls concurrent access with locking or transactions, manages users and permissions, backs up and recovers, and provides a query language. Doing this in application code instead would duplicate the rules in every program.</p>
<p><strong>DDL</strong> (data definition language) defines structure: <code>CREATE TABLE</code>, <code>ALTER TABLE</code>, <code>DROP TABLE</code>. <strong>DML</strong> (data manipulation language) works with rows: <code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>. A <strong>data dictionary</strong> records the tables, fields, types and constraints the DBMS enforces.</p>

<h3>8.3 SQL</h3>
<p>A single-table query selects columns and filters rows:</p>
<pre><code>SELECT StudentID, Surname, Forename
FROM Student
WHERE YearGroup = 12
ORDER BY Surname ASC;</code></pre>
<p>Conditions combine with <code>AND</code>, <code>OR</code> and <code>NOT</code>; <code>BETWEEN</code>, <code>IN</code> and <code>LIKE</code> (with <code>%</code> as a wildcard) test ranges, lists and patterns. <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MIN</code> and <code>MAX</code> summarise, and <code>GROUP BY</code> groups before summarising; <code>HAVING</code> filters the groups that <code>WHERE</code> cannot.</p>
<p>Joining uses the key relationship:</p>
<pre><code>SELECT Student.Surname, Course.Title
FROM Student
INNER JOIN Enrolment ON Enrolment.StudentID = Student.StudentID
INNER JOIN Course ON Course.CourseID = Enrolment.CourseID
WHERE Course.Level = ''AS'';</code></pre>
<p><code>INNER JOIN</code> keeps matching rows only; <code>LEFT JOIN</code> keeps every row of the first table, with nulls where there is no match. Each join must name the pair of keys that links the tables.</p>

<h3>Exam technique</h3>
<ul>
<li>Name the anomaly and give the scenario''s example — redundancy alone is not an anomaly.</li>
<li>For a design question, list tables, keys and relationship types, then say which normal form each table meets.</li>
<li>In SQL, use the exact field names given, and do not forget <code>GROUP BY</code> when an aggregate is mixed with a plain column.</li>
<li>Distinguish DDL from DML by what it changes: structure versus data.</li>
</ul>', 'notes');

commit;
