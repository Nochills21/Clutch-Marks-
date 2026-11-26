/**
 * Edexcel International A Level Computer Science (YCP01) — AS notes.
 * Units: WCP01 (Principles of Computer Science),
 * WCP02 (Practical Programming and Problem-solving).
 */
module.exports = [
  {
    topicSlug: "principles-of-computer-science",
    title: "AS Computer Science (Edexcel): Principles",
    html: `
<h2>AS Level Computer Science (Edexcel): Principles of Computer Science</h2>
<p>Edexcel International A Level Computer Science (YCP01) Principles of Computer Science, unit WCP01, is worth 80 marks and 25% of the International A Level. It covers computer systems, data representation, networks and encryption, structuring data, problem solving, enabling technologies and artificial intelligence. The paper rewards precise definitions and the ability to apply a concept to an unfamiliar scenario, so memorising a list is not enough. This note explains each area, works through the standard calculations and traces, and ends with exam-style practice.</p>

<h3>What WCP01 asks of you</h3>
<p>The specification expects you to describe how hardware and software work together, convert between number bases, calculate storage requirements, explain how data travels across a network, and choose an appropriate data structure or algorithm. The longer questions often ask you to discuss a technology in context, weighing benefits against drawbacks. Use technical vocabulary accurately and support each judgement with a reason.</p>
<ul>
<li>Describe the structure and function of the processor, memory and storage.</li>
<li>Convert between binary, denary and hexadecimal, and perform binary arithmetic.</li>
<li>Explain how characters, images and sound are represented digitally.</li>
<li>Describe network types, topologies, protocols and packet switching.</li>
<li>Explain encryption, authentication and common security threats.</li>
<li>Choose and describe data structures for a given problem.</li>
<li>Design, trace and evaluate algorithms, including searching and sorting.</li>
<li>Discuss emerging technologies, including artificial intelligence, in context.</li>
</ul>

<h3>Computer systems and the processor</h3>
<p>A computer system takes input, processes it, stores it and produces output. The central processing unit executes instructions and controls the other components. It contains the arithmetic logic unit, which performs arithmetic and logical operations, the control unit, which decodes instructions and coordinates the datapath, and registers, which hold the current instruction and data. The program counter holds the address of the next instruction, the memory address register holds the address being accessed, the memory data register holds the data being transferred, and the current instruction register holds the instruction being decoded.</p>
<p>The fetch-decode-execute cycle repeats continuously. In the fetch stage, the address in the program counter is copied to the memory address register, the instruction is fetched along the data bus into the memory data register and then into the current instruction register, and the program counter increments. In the decode stage, the control unit interprets the opcode. In the execute stage, the operation is carried out, possibly using the arithmetic logic unit or accessing memory. The cycle is driven by the clock, and each stage may take one or more clock cycles.</p>
<p>Performance depends on clock speed, the number of cores, cache size and the width of the buses. A higher clock speed executes more cycles per second, but it is limited by heat and power. Multiple cores allow parallel execution, but the software must be written to take advantage of them. Cache is fast memory close to the CPU that stores frequently used instructions and data, reducing the average time to access memory. More cache and a larger word length can improve performance, but they increase cost.</p>
<p>The von Neumann architecture stores both instructions and data in the same memory, connected to the processor by a shared bus. The Harvard architecture uses separate instruction and data memories, which allows simultaneous fetch of an instruction and a data item. Most general-purpose computers are von Neumann at the architectural level but use caches that behave partly like separate memories. RAM is volatile working memory; ROM is non-volatile and holds firmware; virtual memory uses secondary storage to extend RAM, at the cost of speed.</p>

<h3>Data representation</h3>
<p>Computers store data in binary. A denary number is converted to binary by repeated division by 2, reading the remainders upwards, and to hexadecimal by grouping the binary digits into fours, because each hexadecimal digit represents exactly four bits. Hexadecimal is used because it is compact and easy to convert, which makes it convenient for colours, memory addresses and machine code. For example, 0010 1101 is 45 in denary and 2D in hexadecimal.</p>
<p>Two's complement represents negative integers. To negate a value, invert every bit and add 1. In 8 bits, the range is &minus;128 to +127. The most significant bit has a place value of &minus;128, so 1101 1011 is &minus;128 + 64 + 16 + 8 + 2 + 1 = &minus;37. Binary addition follows the same rules as denary, with carries; overflow occurs when the result does not fit in the available bits. A left shift multiplies by 2 for each place, and a right shift divides by 2, discarding the remainder.</p>
<p>Characters are encoded using a character set. ASCII uses 7 bits and represents 128 characters, including the English alphabet, digits and control codes. Extended ASCII uses 8 bits and represents 256 characters. Unicode uses a variable number of bytes and represents characters from many writing systems, which makes it suitable for international text. A font is a visual design; a character set is the mapping from characters to codes. Confusing the two is a common error.</p>
<p>Images are stored as a grid of pixels. The resolution is the number of pixels in the width and height, and the colour depth is the number of bits per pixel. The file size in bits is width &times; height &times; colour depth, so a 1920 &times; 1080 image at 24-bit colour needs 1920 &times; 1080 &times; 24 = 49,766,400 bits, or about 6.22 MB. More resolution or colour depth improves quality but increases file size. Metadata stores the dimensions, colour depth and other information needed to interpret the pixels.</p>
<p>Sound is stored by sampling the amplitude of a waveform at regular intervals. The sample rate is the number of samples per second, in hertz, and the bit depth is the number of bits per sample. The file size in bits is sample rate &times; bit depth &times; duration in seconds &times; number of channels. A stereo track sampled at 44,100 Hz with 16-bit depth for 180 seconds needs 44,100 &times; 16 &times; 180 &times; 2 = 254,016,000 bits, or about 31.8 MB. A higher sample rate captures higher frequencies, and a higher bit depth captures a wider dynamic range.</p>
<p>Compression reduces file size. Lossless compression, such as ZIP or FLAC, allows the original data to be reconstructed exactly. Lossy compression, such as JPEG or MP3, discards some information to achieve a much smaller file, which is acceptable when the discarded detail is unlikely to be noticed. The choice depends on the purpose: a medical image needs lossless compression, while a music streaming service can use lossy compression.</p>

<h3>Networks and the internet</h3>
<p>A network connects devices so that they can share resources and communicate. A local area network covers a small geographical area and is usually owned by one organisation; a wide area network covers a large area and often uses infrastructure owned by telecommunications companies. A client-server network has central servers that provide services, while a peer-to-peer network has devices that share directly. Client-server is easier to manage and secure; peer-to-peer is cheaper and has no single point of failure.</p>
<p>A star topology connects every device to a central switch or hub. It is easy to add devices and faults are easy to isolate, but the central device is a single point of failure and requires more cabling. A mesh topology connects devices to multiple others, so there are alternative routes; it is robust but expensive to install. A bus topology uses a single backbone cable; it is cheap but collisions and a cable fault affect the whole network.</p>
<p>Data is transmitted as packets. Each packet contains the sender and receiver addresses, a sequence number, the data and error-checking information. Packet switching divides a message into packets, routes them independently across the network, and reassembles them at the destination. This makes efficient use of links and allows packets to be rerouted if a link fails, but packets may arrive out of order and some may be lost, so protocols must handle sequencing and retransmission.</p>
<p>Protocols are rules for communication. TCP establishes a connection, sequences packets and retransmits lost ones; IP handles addressing and routing. HTTP and HTTPS transfer web pages, with HTTPS adding encryption; FTP transfers files; SMTP sends email; DNS translates domain names into IP addresses. A MAC address is a hardware address assigned to a network interface, while an IP address is a logical address that can change when a device moves between networks.</p>
<p>Bandwidth is the maximum rate of data transfer, while latency is the delay before data begins to arrive. A network with high bandwidth can carry more data per second, but a high-latency link still feels slow for interactive use. Wired connections are generally faster and more reliable than wireless, but wireless allows mobility. The choice of medium depends on distance, cost, security and the required data rate.</p>

<h3>Encryption and security</h3>
<p>Encryption converts plaintext into ciphertext using a key, so that an intercepted message cannot be read. Symmetric encryption uses the same key to encrypt and decrypt, which is fast but requires the key to be shared securely. Asymmetric encryption uses a public key to encrypt and a private key to decrypt, so the public key can be distributed openly. Asymmetric encryption is slower, so it is often used to exchange a symmetric session key, which then encrypts the bulk of the data.</p>
<p>A digital signature proves the origin and integrity of a message. The sender hashes the message with a private key, and the receiver decrypts the signature with the sender's public key and compares the hash. A digital certificate binds a public key to an identity and is signed by a trusted certificate authority. This is the basis of HTTPS: the browser checks the certificate, then uses the public key to establish a secure session.</p>
<p>Hashing converts data into a fixed-length value. A good hash is quick to compute, produces very different outputs for similar inputs, and is practically impossible to reverse. Hashing is used for password storage, often with a salt, which is a random value added to the password before hashing so that identical passwords produce different hashes. A hash is not encryption, because it is not intended to be decrypted.</p>
<p>Common threats include malware, phishing, pharming, brute-force attacks, denial-of-service attacks and SQL injection. A firewall filters traffic by rules, antivirus software detects known malicious patterns, and access controls limit what a user can do. User education, strong passwords, multi-factor authentication, regular patching and backups are part of a defence in depth. No single measure is sufficient, and the weakest link is often the user.</p>
<p>SQL injection occurs when untrusted input is inserted into a query and changes its meaning. The defence is parameterised queries or prepared statements, which treat input as data rather than code. Input validation and escaping alone are weaker, because they depend on every developer remembering every case. A web application should also apply the principle of least privilege to its database account, so an injection cannot drop tables it does not need.</p>

<h3>Structuring data</h3>
<p>An array stores a fixed number of elements of the same type in contiguous memory, accessed by index. A record stores related fields of different types, such as a student's name, age and grade. A list is a dynamic structure that can grow and shrink. A stack is last-in-first-out: push adds to the top and pop removes from the top. A queue is first-in-first-out: enqueue adds to the rear and dequeue removes from the front. Stacks are used for undo, recursion and expression evaluation; queues are used for scheduling and buffering.</p>
<p>A linked list stores each element in a node with a pointer to the next node. It can grow without reallocating a contiguous block, and insertion or deletion is cheap once the position is known, but access to the nth element requires traversing the list. A tree is a hierarchical structure with a root and child nodes; a binary tree has at most two children per node, and a binary search tree keeps smaller values to the left and larger values to the right, which allows efficient search when balanced.</p>
<p>A hash table maps a key to a value using a hash function. A good hash distributes keys evenly, and collisions are handled by chaining or open addressing. Hash tables give average constant-time lookup, insertion and deletion, which makes them suitable for dictionaries and caches. The worst case is linear if many keys collide, so the load factor must be controlled by resizing.</p>
<p>A relational database stores data in tables with rows and columns. A primary key uniquely identifies a row; a foreign key links to a primary key in another table. Normalisation reduces redundancy and avoids update anomalies. First normal form removes repeating groups, second normal form removes partial dependencies, and third normal form removes transitive dependencies. A query language such as SQL is used to retrieve and modify data, and indexes speed up searches at the cost of storage and slower writes.</p>

<h3>Algorithms and computational thinking</h3>
<p>Computational thinking breaks a problem into parts. Decomposition divides a problem into smaller sub-problems; abstraction removes irrelevant detail and keeps the essential features; pattern recognition identifies similarities that can be reused. An algorithm is a finite sequence of unambiguous steps that solves a problem. It can be expressed in pseudocode, a flowchart or a program, and it should be traceable so that its behaviour can be checked.</p>
<p>A linear search checks each element in turn until the target is found or the list ends. It works on unsorted data and has time complexity O(n). A binary search repeatedly halves a sorted list by comparing the target with the middle element; it has time complexity O(log n) but requires the data to be sorted. The choice depends on whether the data is sorted and how often it changes.</p>
<p>Bubble sort repeatedly compares adjacent pairs and swaps them if they are out of order, so the largest element bubbles to the end on each pass. It is simple but slow, with O(n&sup2;) comparisons in the worst case. Merge sort divides the list into halves, sorts each half recursively, and merges the sorted halves; it is O(n log n) and stable, but it needs additional memory. Insertion sort is efficient for small or nearly sorted lists.</p>
<p>Recursion solves a problem by calling a function on a smaller input, with a base case that stops the recursion. A recursive factorial is n! = n &times; (n &minus; 1)! with 0! = 1. Recursion can be elegant, but each call uses stack space, and a missing or unreachable base case causes a stack overflow. Iteration is often more memory-efficient, while recursion can be clearer for tree traversal and divide-and-conquer algorithms.</p>
<p>Complexity describes how the running time or memory grows with the input size. Constant time O(1) does not depend on n; logarithmic O(log n) grows slowly; linear O(n) grows proportionally; quadratic O(n&sup2;) grows quickly and becomes impractical for large inputs. Big-O notation ignores constant factors and lower-order terms, so it compares algorithms rather than implementations. An algorithm with a better complexity is not always faster for small inputs, because constants matter.</p>

<h3>Enabling technologies and artificial intelligence</h3>
<p>The Internet of Things connects everyday devices to the internet so that they can collect and exchange data. Sensors gather data, actuators act on the physical world, and connectivity sends the data to a server or cloud. IoT improves automation and monitoring, but it increases the attack surface, raises privacy concerns and creates large amounts of data that must be stored and analysed.</p>
<p>Cloud computing provides computing resources over the internet on demand. It allows scalability, remote access and pay-as-you-go pricing, but it depends on connectivity and raises questions about data sovereignty, lock-in and ongoing cost. Virtualisation runs multiple virtual machines on one physical host, improving utilisation and isolation. Containers are a lighter form of virtualisation that share the host operating system kernel.</p>
<p>Artificial intelligence is the simulation of intelligent behaviour by computer systems. Machine learning trains a model on data to make predictions or classifications, rather than following hand-written rules. Supervised learning uses labelled examples, unsupervised learning finds patterns in unlabelled data, and reinforcement learning learns from rewards. The quality of the training data determines the quality of the model; biased or unrepresentative data produces biased or unreliable outputs.</p>
<p>An expert system encodes human expertise as a set of rules and a knowledge base, and uses an inference engine to reach conclusions. It can explain its reasoning, which is valuable in medicine and engineering, but it is limited to the knowledge encoded in it and cannot handle situations outside its rules. Neural networks learn feature representations from data and are powerful for images, speech and language, but their decisions can be difficult to interpret.</p>
<p>The use of these technologies raises legal and ethical issues: data protection, surveillance, algorithmic bias, accountability for autonomous systems, and the environmental cost of large data centres. A balanced answer names a benefit, a drawback and a context-specific judgement. Saying that a technology is "good" or "bad" without a reason earns little credit.</p>

<h3>Worked example: number bases, file size and a search</h3>
<p><strong>Question:</strong> (a) Represent &minus;37 in 8-bit two's complement and in hexadecimal. (b) Calculate the size of a 1920 &times; 1080 image at 24-bit colour, in megabytes. (c) Trace a binary search for 23 in the sorted list 3, 7, 11, 15, 19, 23, 27, 31. (d) Write an SQL query to list the names of students in Year 12, ordered alphabetically.</p>
<p><strong>Part (a):</strong> 37 is 0010 0101. Invert to 1101 1010 and add 1 to get 1101 1011. Grouping into fours gives 1101 and 1011, which are D and B, so the hexadecimal value is DB. The leading 1 confirms a negative number.</p>
<p><strong>Part (b):</strong> The number of pixels is 1920 &times; 1080 = 2,073,600. At 24 bits per pixel the image needs 2,073,600 &times; 24 = 49,766,400 bits. Dividing by 8 gives 6,220,800 bytes, and dividing by 1,000,000 gives about 6.22 MB. Using 1,048,576 bytes per megabyte would give about 5.93 MiB, so state the convention.</p>
<p><strong>Part (c):</strong> The list has 8 elements, indices 0 to 7. The middle index is 3, value 15; 23 is greater, so search the right half, indices 4 to 7. The middle is index 5, value 23, which matches. The search takes two comparisons. If the target were absent, the search would continue until the lower bound exceeded the upper bound.</p>
<p><strong>Part (d):</strong> SELECT Name FROM Students WHERE Year = 12 ORDER BY Name; The query selects the Name column, filters rows by the Year column, and sorts the result. In a real database, the table and column names must match the schema exactly.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing the memory address register with the memory data register.</li>
<li>Forgetting that the program counter increments during the fetch stage.</li>
<li>Converting to two's complement by inverting the bits without adding 1.</li>
<li>Using the colour depth as bytes per pixel instead of bits.</li>
<li>Forgetting to divide the bit size by 8 to get bytes, or mixing decimal and binary prefixes.</li>
<li>Confusing lossless and lossy compression, or claiming that lossy compression reconstructs the original exactly.</li>
<li>Mixing up symmetric and asymmetric encryption, or saying a public key decrypts what it encrypted.</li>
<li>Treating a hash as reversible encryption.</li>
<li>Using a stack when a queue is required, or describing FIFO as LIFO.</li>
<li>Applying a binary search to unsorted data, or forgetting that it needs a sorted list.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Convert the denary number 202 to binary and hexadecimal.</p>
<p><strong>Answer:</strong> 202 = 128 + 64 + 8 + 2 = 1100 1010 in binary. Grouping into fours gives 1100 = C and 1010 = A, so the hexadecimal value is CA.</p>
<p><strong>Question 2:</strong> Explain why a star topology is often used in a local area network.</p>
<p><strong>Answer:</strong> Each device has its own connection to the central switch, so a fault on one cable affects only that device, and devices can be added without disrupting the rest. The central switch is a single point of failure, and more cable is needed than in a bus topology, so the choice is a trade-off.</p>
<p><strong>Question 3:</strong> A sound file is sampled at 48,000 Hz with a bit depth of 16 bits, in stereo, for 30 seconds. Calculate its size in megabytes.</p>
<p><strong>Answer:</strong> 48,000 &times; 16 &times; 30 &times; 2 = 46,080,000 bits. Dividing by 8 gives 5,760,000 bytes, or about 5.76 MB.</p>
<p><strong>Question 4:</strong> Explain the difference between symmetric and asymmetric encryption.</p>
<p><strong>Answer:</strong> Symmetric encryption uses one shared key for both encryption and decryption, so it is fast but the key must be distributed securely. Asymmetric encryption uses a public key to encrypt and a matching private key to decrypt, so the public key can be shared openly, but it is slower and is often used to exchange a symmetric session key.</p>
<p><strong>Question 5:</strong> Describe one benefit and one drawback of using cloud storage for a school's student records.</p>
<p><strong>Answer:</strong> A benefit is that records can be accessed from any location and backed up automatically, and storage can grow without buying hardware. A drawback is that access depends on the internet connection and the provider, and the school must check that the provider meets its data protection obligations; ongoing costs may also be higher.</p>

<h3>Revision routine that moves the grade</h3>
<p>Make a definitions sheet for hardware, networks and security, and test yourself by writing each definition from memory. Practise the calculations until units and powers of two are automatic. For algorithms, trace them on paper with a table of values rather than reading the code. For the discussion questions, write one paragraph with a benefit, a drawback and a judgement, and check that every claim has a reason. Finish with a timed paper and review the mark scheme for the vocabulary it expects.</p>
`,
  },
  {
    topicSlug: "practical-programming",
    title: "AS Computer Science (Edexcel): Practical Programming",
    html: `
<h2>AS Level Computer Science (Edexcel): Practical Programming and Problem-solving</h2>
<p>Edexcel International A Level Computer Science (YCP01) Practical Programming and Problem-solving, unit WCP02, is worth 80 marks and 25% of the International A Level. It assesses your ability to write, trace, test and evaluate programs in Python 3, and to choose appropriate data structures and algorithms. The paper is practical in style: you may be asked to complete a function, find the error in a snippet, or design a solution to a scenario. This note covers the language constructs, the standard algorithms, testing and the habits that make code readable.</p>

<h3>What WCP02 asks of you</h3>
<p>The specification expects accurate Python syntax, correct use of selection and iteration, functions with parameters and return values, file handling, and the ability to work with lists and dictionaries. You should be able to translate pseudocode into Python and explain why a program fails. Marks are awarded for logic and structure as well as output, so a program that works by accident may still lose marks if it is unreadable or unmaintained.</p>
<ul>
<li>Declare and use variables of different data types, and convert between them.</li>
<li>Write selection and iteration statements, including nested loops.</li>
<li>Define and call functions, pass parameters and return values.</li>
<li>Use lists, tuples, dictionaries and sets appropriately.</li>
<li>Read from and write to text files, and handle exceptions.</li>
<li>Implement linear and binary search, and simple sorting algorithms.</li>
<li>Test programs with normal, boundary and erroneous data.</li>
<li>Debug syntax, runtime and logic errors using trace tables and print statements.</li>
</ul>

<h3>Variables, data types and input</h3>
<p>A variable is a named storage location. Python is dynamically typed, so a variable can refer to different types during its lifetime, but the program must still use the value consistently. The core types are int, float, str, bool, list, tuple, dict and set. Use int() to convert a string to a whole number, float() for a decimal, and str() to convert a value for display. Conversion can fail, so validate input before converting it.</p>
<p>Assignment uses a single equals sign; comparison uses a double equals sign. Integer division uses //, the remainder uses %, and normal division uses /. The order of operations is the same as in mathematics, with parentheses available to make the intention clear. Augmented assignment, such as total += mark, is shorthand for total = total + mark and is preferred when the variable is both read and written.</p>
<p>Input from the keyboard is always a string. If the program needs a number, convert it and handle the error: try int(text) inside a try block, and print a helpful message in the except block. A program that crashes on bad input is not robust, and validation is usually worth marks. Check the range as well as the type, because a mark of 150 is a valid integer but not a valid mark.</p>

<h3>Selection and iteration</h3>
<p>Selection uses if, elif and else. Conditions can be combined with and, or and not, and comparisons can be chained in simple cases. Indentation defines the block, so consistent indentation is part of the syntax, not a style choice. A common error is using = instead of == in a condition, which is a syntax error in Python, or misplacing a colon at the end of the if line.</p>
<p>Iteration uses for loops when the number of repetitions is known, and while loops when it depends on a condition. range(start, stop, step) generates numbers from start up to but not including stop. A for loop over a list visits each element; if the index is needed, use enumerate. A while loop must change the condition variable inside the body, or it will run forever. A break exits the loop immediately, and continue skips to the next iteration.</p>
<p>Nested loops are used for two-dimensional data, such as a grid or a list of lists. The outer loop controls the rows and the inner loop controls the columns. Keep the loop variables meaningful, and avoid changing the list you are iterating over unless you have a clear reason; removing items during iteration can skip elements. If a loop is not behaving, print the loop variable at the start of each iteration and trace the values.</p>

<h3>Functions and parameters</h3>
<p>A function is a named block of code that performs one task. It is defined with def, may take parameters, and returns a value with return. A function that returns nothing returns None, which is easy to mistake for False or an empty string. Use functions to avoid repetition, to make the program easier to test, and to give names to ideas. A function should have one clear responsibility and a descriptive name.</p>
<p>Parameters are the names in the definition; arguments are the values passed in the call. Python passes object references, so a mutable argument such as a list can be changed inside the function, which may surprise the caller. If a function should not modify its argument, make a copy or use an immutable type. Default parameters are evaluated once, so avoid using a mutable default such as an empty list unless you understand the consequences.</p>
<p>Scope determines where a name is visible. A variable assigned inside a function is local unless it is declared global, and relying on global variables makes a program harder to reason about. Prefer passing values in and returning results out. Recursion is a function calling itself; it needs a base case and a recursive case that moves towards the base case. A recursive factorial is short, but an iterative version avoids the risk of a stack overflow.</p>

<h3>Data structures in Python</h3>
<p>A list is an ordered, mutable collection. Elements are accessed by index, and negative indices count from the end. append adds to the end, insert adds at a position, remove deletes the first matching value, and pop removes by index. Slicing creates a new list, and sorting can be done with sort() in place or sorted() to return a new list. A list of lists represents a two-dimensional grid, accessed as grid[row][column].</p>
<p>A tuple is an ordered, immutable collection, useful for fixed groups of values such as coordinates. A set is an unordered collection of unique values, useful for removing duplicates and for membership tests. A dictionary maps keys to values and gives fast lookup by key; keys must be hashable, and the order of insertion is preserved in modern Python. Use a dictionary when the data is naturally a lookup table, such as a word count or a set of student records keyed by ID.</p>
<p>A stack can be implemented with a list using append and pop, which operate at the end. A queue can be implemented with collections.deque, using append and popleft, because popping from the front of a list is O(n). For a linked list, define a node with a value and a next reference; traversal follows the references until None. Choose the structure that matches the operations the program performs most often.</p>
<p>Strings are immutable sequences. They can be indexed, sliced, split, joined and searched, but a method such as upper() returns a new string rather than changing the original. Use strip() to remove surrounding whitespace, and split(delimiter) to turn a line into fields. When building a string in a loop, collect the parts in a list and join them once, because repeated concatenation creates many intermediate strings.</p>

<h3>Files and exceptions</h3>
<p>Files allow data to persist between runs. Open a text file with open(path, mode), where mode is "r" for reading, "w" for writing (which truncates), "a" for appending, and "r+" for reading and writing. The with statement closes the file automatically, even if an error occurs, so it is preferred to a bare open and close. Read a file with read(), readline() or readlines(), and iterate over the file object to process one line at a time.</p>
<p>When writing, add newline characters explicitly, because write() does not add them. When reading, strip the newline before converting or comparing. For CSV data, split each line on commas and convert the fields; the csv module handles quoting and edge cases more reliably. Always close a file after writing, or use with, because buffered data may not reach the disk until the file is closed.</p>
<p>Exceptions are runtime errors such as ValueError, TypeError, ZeroDivisionError, FileNotFoundError and IndexError. A try block contains the code that may fail, an except block handles a specific exception, an else block runs if no exception occurred, and a finally block always runs. Catch only the exceptions you can handle; a bare except hides bugs and makes debugging harder. Treat exceptions as part of the program's design, not as an afterthought.</p>

<h3>Searching, sorting and recursion</h3>
<p>A linear search checks each element until it finds the target or reaches the end. It works on unsorted data and is O(n). A binary search works on a sorted list: compare the target with the middle element, discard the half that cannot contain the target, and repeat. It is O(log n), but it requires sorted data and random access by index, so it is unsuitable for a linked list.</p>
<pre>
def binary_search(items, target):
    low = 0
    high = len(items) - 1
    while low &lt;= high:
        mid = (low + high) // 2
        if items[mid] == target:
            return mid
        elif items[mid] &lt; target:
            low = mid + 1
        else:
            high = mid - 1
    return -1
</pre>
<p>Bubble sort compares adjacent pairs and swaps them if they are out of order. Each pass moves the largest remaining element to its final position, so after k passes the last k elements are sorted. The algorithm is easy to write but O(n&sup2;). Insertion sort builds a sorted prefix by inserting each new element into its correct place; it is efficient for small or nearly sorted data. Merge sort divides the list, sorts each half, and merges them in linear time, giving O(n log n).</p>
<pre>
def bubble_sort(items):
    n = len(items)
    for pass_number in range(n - 1):
        swapped = False
        for i in range(n - 1 - pass_number):
            if items[i] &gt; items[i + 1]:
                items[i], items[i + 1] = items[i + 1], items[i]
                swapped = True
        if not swapped:
            break
    return items
</pre>
<p>Recursion is natural for divide-and-conquer algorithms and tree traversal. A recursive binary search passes the low and high indices, and the base case is low greater than high. A recursive merge sort splits the list, sorts each half and merges. Recursion uses the call stack, so deep recursion can overflow; Python's default recursion limit is 1,000, which is usually enough for small data but not for a long linked list.</p>

<h3>Testing, debugging and best practice</h3>
<p>Testing checks that a program behaves as intended. Normal data is typical input; boundary data is at the edge of the valid range, such as 0, 100 or an empty list; erroneous data is invalid input that should be rejected. A test plan lists the input, the expected output and the reason for the test. Testing one case does not prove correctness, and a program that passes normal data may still fail at a boundary.</p>
<p>A syntax error prevents the program from running; a runtime error occurs while it runs; a logic error produces the wrong output without crashing. Read the traceback for the line and the exception type, then check the values involved. Print statements or a debugger show the state at each step. A trace table records the values of the key variables after each iteration and is often the fastest way to find a logic error in a loop.</p>
<p>Best practice makes code readable and maintainable: descriptive names, consistent indentation, comments that explain why rather than what, small functions with one responsibility, and constants for values that might change. Validate input at the boundary, handle errors gracefully, and avoid magic numbers. A program that is easy to test is usually well structured, because each function can be tested in isolation.</p>

<h3>Worked example: a complete program</h3>
<p><strong>Question:</strong> Write a program that repeatedly reads marks until the user enters q, calculates the average of the valid marks, and prints the average and a grade. A valid mark is a whole number from 0 to 100. Invalid input should be rejected with a message. The grade is A for at least 80, B for at least 70, C for at least 60, and U otherwise.</p>
<pre>
def grade(mark):
    if mark &gt;= 80:
        return "A"
    elif mark &gt;= 70:
        return "B"
    elif mark &gt;= 60:
        return "C"
    else:
        return "U"

total = 0
count = 0
while True:
    text = input("Enter a mark, or q to finish: ")
    if text == "q":
        break
    try:
        mark = int(text)
    except ValueError:
        print("Not a whole number")
        continue
    if mark &lt; 0 or mark &gt; 100:
        print("Mark must be between 0 and 100")
        continue
    total = total + mark
    count = count + 1

if count &gt; 0:
    average = total / count
    print("Average:", average)
    print("Grade:", grade(average))
else:
    print("No marks entered")
</pre>
<p>The program separates the grade calculation into a function, so it can be tested independently. The loop uses break for the sentinel value and continue for invalid input, so invalid data does not affect the total or the count. The try block catches a non-numeric value, and the range check catches a number outside the valid range. The final if avoids dividing by zero when no marks were entered.</p>
<p>A test plan for this program includes 0, 100, 79, 80, &minus;1, 101, "abc" and "q". The boundary values 79 and 80 check the grade threshold; &minus;1 and 101 check the range; "abc" checks the exception; "q" checks the sentinel. The expected outputs are U, A, C, A, a rejection, a rejection, a rejection and the average of the accepted marks.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using = instead of == in a condition, or forgetting the colon at the end of a block header.</li>
<li>Forgetting to convert input from a string before doing arithmetic.</li>
<li>Using integer division when a decimal result is required, or the reverse.</li>
<li>Changing a list while iterating over it, which skips elements.</li>
<li>Forgetting that range stops before the upper limit.</li>
<li>Writing a while loop whose condition never becomes false.</li>
<li>Using a global variable instead of passing a parameter and returning a value.</li>
<li>Opening a file without closing it, or using "w" when "a" was intended.</li>
<li>Catching every exception with a bare except and hiding the real error.</li>
<li>Applying a binary search to an unsorted list, or forgetting the base case in recursion.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Write a function that returns the largest value in a list of numbers, without using the built-in max function.</p>
<p><strong>Answer:</strong> def largest(items): result = items[0]; for value in items: if value &gt; result: result = value; return result. The function assumes the list is not empty; a real program should check that first.</p>
<p><strong>Question 2:</strong> What is the output of the following code? total = 0; for i in range(1, 5): total = total + i; print(total)</p>
<p><strong>Answer:</strong> The loop adds 1, 2, 3 and 4, so the output is 10. range(1, 5) includes 1 but stops before 5.</p>
<p><strong>Question 3:</strong> Explain the difference between a syntax error, a runtime error and a logic error, giving one example of each.</p>
<p><strong>Answer:</strong> A syntax error breaks the grammar, such as a missing colon, and the program does not run. A runtime error occurs during execution, such as dividing by zero or converting "abc" to an integer. A logic error produces a wrong result without crashing, such as using &lt; instead of &lt;= at a boundary.</p>
<p><strong>Question 4:</strong> Write a loop that prints every even number from 2 to 20 inclusive.</p>
<p><strong>Answer:</strong> for number in range(2, 21, 2): print(number). The start is 2, the stop is 21 so that 20 is included, and the step is 2.</p>
<p><strong>Question 5:</strong> A dictionary holds student names and marks. Write code to print the name of every student with a mark of at least 70.</p>
<p><strong>Answer:</strong> for name in marks: if marks[name] &gt;= 70: print(name). Alternatively, iterate over marks.items() and unpack name and mark. The second form is usually clearer.</p>

<h3>Revision routine that moves the grade</h3>
<p>Write code by hand every day, because the exam is handwritten and autocomplete is not available. Practise the standard algorithms until you can reproduce them without notes, then trace them with a table. Build a personal list of error messages and what causes them. For each scenario, write a test plan before writing the program, and check the boundaries. Finish with a timed paper and read your code aloud as if you were the examiner.</p>
`,
  },
];
