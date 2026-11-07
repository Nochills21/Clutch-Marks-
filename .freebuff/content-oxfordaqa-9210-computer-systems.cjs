// OxfordAQA International GCSE Computer Science 9210 — topic 3.4 Computer systems.
// Statements covered: 3.4.1 Hardware and software, 3.4.2 Boolean logic,
// 3.4.3 Software classification, 3.4.4 Systems architecture.
module.exports = {
  topicSlug: "computer-systems",
  title: "IGCSE Computer Science (OxfordAQA): Computer systems",
  html: `<h2>Computer systems</h2>
<p>A computer system is hardware running software, and the four statements in 3.4 are the vocabulary for saying which part does what. Hardware and software are separated by whether the component can be touched; Boolean logic is the algebra underneath every decision a processor makes; software classification separates the operating system from the applications it runs; and systems architecture is the arrangement of processor, memory, storage and buses inside the machine. The exam treats this topic as precise description rather than opinion — "state one function of the operating system" wants an answer from the list, not a story about your laptop — so the note is organised around the four statements and ends with the Boolean work, which is the only part with arithmetic in it.</p>

<h3>1. Hardware and software</h3>
<p>Hardware is the physical equipment; software is the set of instructions that tells the hardware what to do. Neither is useful alone, which is why the specification puts them in one statement.</p>
<ul>
  <li>Input devices bring data in: keyboard, mouse, microphone, sensor, barcode reader.</li>
  <li>Output devices present results: monitor, printer, speaker, actuator.</li>
  <li>Processing takes place in the processor, and storage holds data when the power is off.</li>
  <li>Internal hardware includes the motherboard, the processor, RAM and the graphics card.</li>
  <li>Peripheral hardware is connected externally, and a device can be both input and output, such as a touchscreen.</li>
  <li>Firmware is software stored in hardware that starts the device, which is why it belongs to both categories.</li>
</ul>

<h3>2. Boolean logic</h3>
<p>Boolean logic uses three operators — NOT, AND, OR — and a truth table lists the output for every combination of inputs. A logic circuit is drawn from gates, and the same function can be written as an expression, a truth table or a circuit diagram.</p>
<ul>
  <li>NOT inverts one input: 1 becomes 0 and 0 becomes 1.</li>
  <li>AND gives 1 only when both inputs are 1.</li>
  <li>OR gives 1 when at least one input is 1.</li>
  <li>A two-input truth table has four rows; three inputs need eight.</li>
  <li>The order of precedence is NOT, then AND, then OR, so brackets change the meaning of an expression.</li>
</ul>
<table border="1">
  <tr><th>A</th><th>B</th><th>A AND B</th><th>A OR B</th><th>NOT A</th></tr>
  <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr>
  <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
  <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
  <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
</table>
<p>NAND and NOR are the negations of AND and OR, and they matter because a NAND gate alone can build every other gate — which is why chips are manufactured from one gate type.</p>
<p>where A is one Boolean input, B is the other and Q is the output of the expression, each being either 1 (true) or 0 (false).</p>

<h3>3. Software classification</h3>
<p>Software divides into system software, which runs the machine, and application software, which does a job for the user. The operating system is the system software that sits between the hardware and everything else.</p>
<ul>
  <li>Functions of an operating system: memory management, process scheduling, file management, input and output management, user interface and security.</li>
  <li>A utility program performs a maintenance task: antivirus, backup, defragmentation, compression.</li>
  <li>Application software is general purpose (a word processor, a spreadsheet) or specialist (a CAD package, a payroll system).</li>
  <li>Open source software publishes its source code and may be modified and redistributed; proprietary software does not.</li>
  <li>Off-the-shelf software is ready to use and cheaper; bespoke software fits the business exactly and costs more to build.</li>
</ul>

<h3>4. Systems architecture</h3>
<p>Architecture is how the components are arranged. The specification's model has a processor, main memory, secondary storage and buses connecting them, with the fetch-decode-execute cycle at the centre.</p>
<ul>
  <li>The arithmetic logic unit performs calculations and comparisons.</li>
  <li>The control unit fetches instructions, decodes them and coordinates the other components.</li>
  <li>Registers are small, fast storage inside the processor: the program counter holds the address of the next instruction, and the accumulator holds the result.</li>
  <li>Cache is fast memory between the processor and RAM, and a larger cache reduces the time spent waiting for data.</li>
  <li>RAM is volatile working memory; ROM is non-volatile and holds the start-up instructions; secondary storage keeps data permanently.</li>
  <li>The fetch-decode-execute cycle repeats: fetch the instruction at the program counter, decode it, execute it, then increment the counter.</li>
  <li>Virtual memory uses disk space as extra RAM, which prevents a crash but is much slower than real memory.</li>
</ul>
<p>The memory inside a machine forms a hierarchy, and every level exists to hide the slowness of the one below it. Registers are the fastest and smallest, holding a single instruction or value; cache is next, holding recently used data and instructions so that the processor does not have to ask RAM again; RAM is larger and slower; and secondary storage is larger still and keeps its contents without power. A program runs quickly when the data it needs is already in cache, which is why a larger cache helps more than a slightly faster clock on the same workload.</p>
<p>An embedded system is a computer built into a device to perform one dedicated function: a washing machine controller, a car engine management unit, a pacemaker. It has a processor, memory and firmware held in ROM, and it usually has no general-purpose operating system because the device does one job and must do it reliably. The same fetch-decode-execute cycle runs inside it, but the program never changes, so the design favours low power, small size and predictable timing over expandability.</p>
<p>Storage is chosen by how often the data is used and whether it must survive a power cut. A magnetic hard disk offers large capacity at low cost and is suited to archives and backups; a solid-state drive has no moving parts, so it is faster, quieter and more shock-resistant, and it is the usual choice for an operating system and applications; optical media are cheap to distribute and slow to write; and flash memory in a card or a USB stick is portable and rewritable. A server usually combines all four: fast solid-state storage for the system, large magnetic disks for user data, and removable media only for transfer.</p>

<h3>5. Worked example: a truth table for a compound expression</h3>
<p>Complete the truth table for Q = (A AND NOT B) OR C, and state the value of Q when A is 1, B is 1 and C is 0.</p>
<p>With three inputs there are eight rows. For each row, evaluate NOT B first, then A AND NOT B, then OR with C. When A is 1, B is 1 and C is 0: NOT B is 0, so A AND NOT B is 1 AND 0 = 0, and 0 OR 0 = 0. The output is 0.</p>
<p>Now the architecture side of the same question. Trace the fetch-decode-execute cycle for an ADD instruction that adds the contents of memory address 200 to the accumulator, stating what the program counter holds after the instruction is executed.</p>
<p>Fetch: the control unit reads the instruction at the address in the program counter and increments the counter to point at the next instruction. Decode: the control unit identifies an ADD and the operand address 200. Execute: the value at address 200 is loaded, the arithmetic logic unit adds it to the accumulator, and the result is written back to the accumulator. The program counter now holds the address of the following instruction, which is what makes the cycle repeat without repeating the same instruction.</p>

<h3>6. How the components work together</h3>
<p>The parts described in section 4 do not act in isolation: they pass data along buses, and the speed of the whole machine is set by the slowest link in that chain rather than by the fastest component in it. The <strong>address bus</strong> carries the location being read or written, the <strong>data bus</strong> carries the contents, and the <strong>control bus</strong> carries the signals that say whether this is a read or a write. A wider data bus moves more bits per transfer; a wider address bus addresses more memory, because each extra line doubles the number of locations that can be named.</p>
<p>Performance is therefore a balance of four things. Clock speed is how many cycles per second the processor completes; cores let several instruction streams run at once, which helps when the work can be split; cache holds recently used data close to the processor; and the amount of RAM decides how much can be held in memory before the machine starts swapping to disk. Doubling the clock speed of a machine that is waiting on a slow disk changes very little, which is why a mark-scheme answer names the bottleneck rather than the fastest number on the specification sheet.</p>
<ul>
  <li>A graphics processing unit has many simple cores, which suits images and machine learning because the same operation runs over millions of pixels or values.</li>
  <li>Virtual memory is slower than RAM because it lives on secondary storage, so a machine that is constantly swapping feels slow however fast its processor is.</li>
  <li>Cloud computing moves the processing and storage to someone else's hardware: the school saves the capital cost and the maintenance, and depends on the network and the provider staying available.</li>
  <li>An embedded system usually has no cache hierarchy and no virtual memory, because predictability matters more than peak speed.</li>
</ul>

<h3>7. Typical mistakes</h3>
<ul>
  <li>Calling RAM "storage": it is working memory and it loses its contents when the power goes off.</li>
  <li>Listing "runs the computer" as an operating system function instead of naming a specific one.</li>
  <li>Writing an OR truth table with three 1s instead of three 1s and a 0 in the right places.</li>
  <li>Confusing the program counter with the accumulator.</li>
  <li>Treating firmware as an application, or a utility as system software when the question separates the two.</li>
  <li>Describing cache as larger than RAM: it is smaller and faster.</li>
</ul>

<h3>8. Exam-style questions</h3>
<ol>
  <li>State two functions of an operating system. (Memory management and file management.)</li>
  <li>Complete the truth table for A OR NOT B. (Outputs 1, 1, 0, 1 for the rows 00, 01, 10, 11.)</li>
  <li>Explain the difference between RAM and ROM. (RAM is volatile working memory; ROM is non-volatile and holds start-up instructions.)</li>
  <li>State the purpose of the program counter. (It holds the address of the next instruction to be fetched.)</li>
  <li>Give one reason a business might choose bespoke software. (It matches the business's processes exactly.)</li>
</ol>

<h3>9. Revision checklist</h3>
<ul>
  <li>Classify hardware and software, and name input, output, processing and storage devices.</li>
  <li>Construct truth tables for NOT, AND, OR and a compound expression.</li>
  <li>List the functions of an operating system and classify software as system, utility or application.</li>
  <li>Describe the fetch-decode-execute cycle and the role of the ALU, control unit and registers.</li>
  <li>Explain RAM, ROM, cache, secondary storage and virtual memory.</li>
</ul>`,
};
