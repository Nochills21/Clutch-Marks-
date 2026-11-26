// Edexcel International GCSE Computer Science (4CP0) — four strand notes.
//
// House shape from docs/notes-depth.md. Every opening names Edexcel and 4CP0;
// no note is copied from the Cambridge 0478 cell. Pseudocode is written as
// plain text inside <pre>, because the depth gate rejects backticks and LaTeX.
module.exports = [
  {
    topicSlug: "algorithms-and-programming",
    title: "IGCSE Computer Science (Edexcel): Algorithms and Programming",
    html: `
<h2>IGCSE Computer Science (Edexcel): Algorithms and Programming</h2>
<p>Edexcel International GCSE Computer Science (4CP0) examines algorithms as a way of thinking before it examines code. A question may ask you to complete a flowchart, trace a loop, compare two searches or write pseudocode for a validation routine; all of those reward the same habits — decompose the problem, name the inputs and outputs, and walk through the steps with a table. This note covers computational thinking, the three constructs, flowcharts and pseudocode, searching and sorting, data types and subprograms, and validation and testing. The worked example traces a binary search and a loop, because tracing is where most marks are lost.</p>

<h3>What the 4CP0 algorithms and programming section asks of you</h3>
<p>The specification expects you to design, write and trace algorithms using sequence, selection and iteration. You need to understand standard algorithms for searching and sorting, and to choose suitable test data. The exam uses pseudocode that is close to the specification's own syntax, but the logic matters more than the exact words; a clear trace with the right values earns the marks even if the syntax is not perfect.</p>
<ul>
<li>Using decomposition and abstraction to break a problem into parts.</li>
<li>Writing algorithms with sequence, selection and iteration.</li>
<li>Reading and completing flowcharts and pseudocode.</li>
<li>Describing and comparing linear and binary search.</li>
<li>Describing and comparing bubble and merge sort.</li>
<li>Using variables, constants, data types and operators correctly.</li>
<li>Writing and calling subprograms with parameters and return values.</li>
<li>Applying validation, verification and a test plan.</li>
</ul>

<h3>Computational thinking and the three constructs</h3>
<p>Decomposition breaks a large problem into smaller sub-problems that can be solved separately. Abstraction removes unnecessary detail and keeps what matters: a map of the underground does not show every street, only the lines and stations a passenger needs. Pattern recognition identifies similarities between problems so that a solution can be reused. These three habits turn a vague task into a sequence of precise steps.</p>
<p>Every algorithm can be built from three constructs. Sequence runs steps in order. Selection chooses between alternatives using IF, THEN, ELSE or a CASE statement. Iteration repeats steps using a count-controlled loop (FOR) or a condition-controlled loop (WHILE or REPEAT UNTIL). A loop must have a way to stop; an infinite loop is a logic error, not a feature.</p>
<p>A count-controlled loop is used when the number of repetitions is known in advance: FOR i = 1 TO 10. A condition-controlled loop is used when the number is not known but a condition can be tested: WHILE guess &lt;&gt; target. A REPEAT UNTIL loop checks the condition at the end, so the body always runs at least once; a WHILE loop checks at the start, so the body may never run. Choosing the right loop is part of the design.</p>

<h3>Flowcharts and pseudocode</h3>
<p>A flowchart uses standard symbols: an oval for start and end, a parallelogram for input and output, a rectangle for a process, a diamond for a decision, and arrows for flow. Every decision has two labelled branches, usually Yes and No. A flowchart should have one clear start and at least one end, and every path should reach an end.</p>
<p>Pseudocode is a structured, English-like notation. It uses indentation to show which statements are inside a loop or a selection. Assignment uses &larr; or =, input uses INPUT, output uses PRINT or OUTPUT, and conditions use the usual comparison operators. The exact keywords vary between specifications, but the structure does not: initialise, input, process, output.</p>
<pre>
total &larr; 0
FOR i &larr; 1 TO 5
    INPUT score
    total &larr; total + score
NEXT i
average &larr; total / 5
PRINT average
</pre>
<p>This algorithm reads five scores and prints their average. The variable total must be initialised before the loop; otherwise the first addition uses an undefined value. The average is calculated after the loop, when the total is complete. A trace table would show total and i after each iteration, which is the best way to check the logic.</p>

<h3>Searching algorithms</h3>
<p>A linear search checks each item in turn until it finds the target or reaches the end. It works on any list, sorted or unsorted, and is simple to implement. Its disadvantage is speed: for a list of n items, it may need n comparisons, so it is inefficient for large lists. The best case is one comparison; the worst case is n.</p>
<p>A binary search works only on a sorted list. It compares the target with the middle item. If the target is smaller, it discards the upper half; if larger, it discards the lower half. It repeats on the remaining half until it finds the target or the search space is empty. Each comparison halves the search space, so a list of 1,000 items needs at most about 10 comparisons, because 2&#8313;&#8313; is about 1,024.</p>
<table border="1" cellpadding="6">
<tr><th>Feature</th><th>Linear search</th><th>Binary search</th></tr>
<tr><td>Requires sorted data</td><td>No</td><td>Yes</td></tr>
<tr><td>Worst-case comparisons</td><td>n</td><td>log&#8322; n (rounded up)</td></tr>
<tr><td>Best for</td><td>Small or unsorted lists</td><td>Large sorted lists</td></tr>
</table>
<p>For the list 3, 7, 11, 15, 19, 23, 27 and the target 23, a binary search checks the middle value 15; 23 is larger, so the lower half is discarded. The remaining list is 19, 23, 27; the middle is 23, so the search succeeds in two comparisons. A linear search would take six comparisons. The sorted order is what makes the halving valid.</p>

<h3>Sorting algorithms</h3>
<p>Bubble sort compares adjacent pairs and swaps them if they are in the wrong order. It repeats passes over the list until no swaps are needed. After the first pass, the largest item is in its final position; after the second, the second largest is, and so on. Bubble sort is easy to understand but inefficient on large lists, with a worst case of about n&sup2; comparisons.</p>
<p>Merge sort divides the list into halves, sorts each half, and merges the sorted halves. The merging step compares the smallest remaining item from each half and takes the smaller one. Merge sort is much faster on large lists, with a worst case of about n log n comparisons, but it needs extra memory for the merging. It is a good choice when the list is large and memory is available.</p>
<p>A dry run of bubble sort on 5, 2, 9, 1: compare 5 and 2, swap to 2, 5, 9, 1; compare 5 and 9, no swap; compare 9 and 1, swap to 2, 5, 1, 9. The first pass ends with 9 in place. The second pass gives 2, 1, 5, 9; the third gives 1, 2, 5, 9. Three passes are needed. A trace table with the list after each comparison makes the process visible and earns method marks.</p>

<h3>Data types, variables and subprograms</h3>
<p>A variable is a named store whose value can change; a constant is a named value that does not change during the program. Data types include integer, real, Boolean, character and string. Choosing the right type matters: a phone number should be stored as a string, not an integer, because it may start with 0 and is not used in arithmetic. A Boolean stores TRUE or FALSE and is used for flags and conditions.</p>
<p>Operators include arithmetic (+, &minus;, &times;, /, MOD, DIV), comparison (=, &lt;&gt;, &lt;, &gt;, &lt;=, &gt;=) and Boolean (AND, OR, NOT). Integer division DIV gives the whole-number quotient; MOD gives the remainder. 17 DIV 5 = 3 and 17 MOD 5 = 2. These operators are useful for converting between units and for testing whether a number is even.</p>
<p>A subprogram is a named block of code that performs a task. It can take parameters (inputs) and return a value. Functions return a value; procedures may not. Parameters make a subprogram reusable: a function to calculate the area of a rectangle takes length and width and returns length &times; width. Local variables exist only inside the subprogram; global variables exist throughout the program. Local variables reduce the risk of accidental changes.</p>

<h3>Validation, verification and testing</h3>
<p>Validation checks that data is sensible before it is processed. Range checks ensure a value is between limits; type checks ensure the correct data type; length checks ensure a string has the right number of characters; presence checks ensure a field is not empty; format checks ensure a pattern such as an email address. Validation cannot prove that data is correct; it only rejects data that breaks the rules.</p>
<p>Verification checks that data has been copied or transmitted accurately. Double entry asks for the data twice and compares the two; a parity check adds a bit to detect errors in transmission; a checksum adds the values and compares the total. Verification does not check that the data is sensible, only that it matches the source.</p>
<p>A test plan uses normal data (valid, expected), boundary data (at the edges of the valid range) and erroneous data (invalid, should be rejected). For an age field accepting 11 to 18, normal data is 15, boundary data is 11 and 18, and erroneous data is 10, 19 or "abc". Testing the boundaries is important because off-by-one errors live there. A dry run with a trace table is a test of the logic before the program runs.</p>

<h3>Worked example: a binary search and a validation loop</h3>
<p><strong>Question:</strong> The sorted list is 4, 9, 13, 18, 22, 27, 31, 36, 40. (a) Trace a binary search for 27, showing the middle value at each step. (b) How many comparisons does it take? (c) Write pseudocode for a loop that asks for an age until a value from 11 to 18 inclusive is entered. (d) Explain why the loop is an example of validation.</p>
<p><strong>Part (a):</strong> The middle of the nine items is the fifth, 22. The target 27 is larger, so discard 4, 9, 13, 18, 22. The remaining list is 27, 31, 36, 40; the middle (lower middle for four items) is 27. The target matches, so the search stops.</p>
<p><strong>Part (b):</strong> Two comparisons: first 22, then 27. A linear search would take six comparisons, because 27 is the sixth item.</p>
<p><strong>Part (c):</strong></p>
<pre>
REPEAT
    INPUT age
    IF age &lt; 11 OR age &gt; 18 THEN
        PRINT "Invalid age, try again"
    ENDIF
UNTIL age &gt;= 11 AND age &lt;= 18
</pre>
<p><strong>Part (d):</strong> The loop checks that the age is within the allowed range before accepting it. This is a range check, a type of validation. It rejects 10 and 19, which are the wrong age, but it cannot tell whether the user typed the correct age; that would require verification against another source.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using a binary search on an unsorted list; the halving only works if the list is ordered.</li>
<li>Forgetting to initialise a total or a counter before a loop.</li>
<li>Writing a WHILE loop whose condition never changes, creating an infinite loop.</li>
<li>Confusing DIV (whole-number quotient) with MOD (remainder).</li>
<li>Storing a phone number or a postcode as an integer and losing leading zeros.</li>
<li>Confusing validation with verification; validation checks sense, verification checks accuracy of copying.</li>
<li>Testing only normal data and ignoring boundary and erroneous data.</li>
<li>Comparing bubble sort and merge sort only on speed without mentioning memory or ease of implementation.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain why a binary search is faster than a linear search on a large sorted list.</p>
<p><strong>Answer:</strong> A binary search compares the target with the middle item and discards half the list each time, so the number of comparisons grows with log&#8322; n. A linear search may compare every item, so it grows with n. For a large list, log&#8322; n is much smaller than n.</p>
<p><strong>Question 2:</strong> Write pseudocode that outputs the numbers 1 to 10 and their squares.</p>
<p><strong>Answer:</strong> FOR i &larr; 1 TO 10; PRINT i, i * i; NEXT i. The loop is count-controlled because the number of repetitions is known.</p>
<p><strong>Question 3:</strong> A program asks for a password twice and compares the two entries. Is this validation or verification? Explain.</p>
<p><strong>Answer:</strong> It is verification, specifically double entry. It checks that the password was typed accurately by comparing two copies. It does not check whether the password is strong or allowed; that would be validation.</p>
<p><strong>Question 4:</strong> Describe one difference between a function and a procedure.</p>
<p><strong>Answer:</strong> A function returns a value to the calling statement, so it can be used inside an expression; a procedure performs a task and does not return a value. Both can take parameters.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise trace tables for a loop, a binary search and a bubble sort; write the values of every variable after each step. Learn the comparison table for the two searches and the two sorts, including the conditions and the worst-case complexity. Write pseudocode for the same task using a FOR loop and a WHILE loop, then decide which is clearer. For validation, list five checks and one example of each. Finally, take a past-paper algorithm question and mark it against the scheme, noting whether the lost marks were logic, syntax or tracing.</p>
`,
  },
  {
    topicSlug: "data-representation",
    title: "IGCSE Computer Science (Edexcel): Data Representation",
    html: `
<h2>IGCSE Computer Science (Edexcel): Data Representation</h2>
<p>Edexcel International GCSE Computer Science (4CP0) represents everything inside a computer as binary: numbers, text, images, sound and instructions. The exam tests whether you can convert between binary, denary and hexadecimal, calculate file sizes, and choose a suitable storage or compression method for a given situation. This note covers units and conversions, binary arithmetic and shifts, character sets, images and sound, compression, and storage media, with worked examples that show the unit cancellation rather than a memorised formula.</p>

<h3>What the 4CP0 data representation section asks of you</h3>
<p>The specification expects you to use binary and hexadecimal confidently, explain how text, images and sound are represented, and calculate the size of a file. You need to compare lossy and lossless compression and to choose storage media for a named use. Questions often combine two ideas: calculate the size of an image, then explain why compression is needed to store it on a smaller device.</p>
<ul>
<li>Using bits, bytes and the larger units, including powers of two.</li>
<li>Converting between binary, denary and hexadecimal.</li>
<li>Adding binary numbers and using logical shifts.</li>
<li>Explaining ASCII and Unicode and why Unicode is needed.</li>
<li>Calculating image and sound file sizes from resolution, colour depth and sample rate.</li>
<li>Comparing lossy and lossless compression.</li>
<li>Comparing magnetic, optical and solid-state storage for a given use.</li>
</ul>

<h3>Units and binary place values</h3>
<p>A bit is a single binary digit, 0 or 1. A nibble is 4 bits; a byte is 8 bits. A kilobyte (KB) is 1,000 bytes in the decimal convention used for storage marketing, and 1,024 bytes in the binary convention used by many operating systems (2&sup1;&#8304;). A megabyte is 1,000 KB or 1,024 KB depending on the convention; a gigabyte is 1,000 MB; a terabyte is 1,000 GB. Be consistent within a question and state the convention if it matters.</p>
<table border="1" cellpadding="6">
<tr><th>Unit</th><th>Decimal value</th><th>Binary value (powers of 2)</th></tr>
<tr><td>Byte</td><td>8 bits</td><td>8 bits</td></tr>
<tr><td>Kilobyte (KB)</td><td>1,000 bytes</td><td>1,024 bytes (2&sup1;&#8304;)</td></tr>
<tr><td>Megabyte (MB)</td><td>1,000 KB</td><td>1,024 KB (2&sup2;&#8304;)</td></tr>
<tr><td>Gigabyte (GB)</td><td>1,000 MB</td><td>1,024 MB (2&sup3;&#8304;)</td></tr>
<tr><td>Terabyte (TB)</td><td>1,000 GB</td><td>1,024 GB (2&sup4;&#8304;)</td></tr>
</table>
<p>An 8-bit binary number has place values 128, 64, 32, 16, 8, 4, 2 and 1 from left to right. To convert 10110110 to denary, add the values where the bit is 1: 128 + 32 + 16 + 4 + 2 = 182. To convert 182 to binary, subtract the largest place value that fits, then repeat: 182 &minus; 128 = 54; 54 &minus; 32 = 22; 22 &minus; 16 = 6; 6 &minus; 4 = 2; 2 &minus; 2 = 0, giving 10110110.</p>

<h3>Hexadecimal and binary arithmetic</h3>
<p>Hexadecimal uses base 16: 0&ndash;9 and A&ndash;F, where A = 10, B = 11, C = 12, D = 13, E = 14 and F = 15. Each hex digit represents four bits, so conversion is fast: 1011 0110 becomes B6. To convert B6 to denary, calculate 11 &times; 16 + 6 = 176 + 6 = 182. Hexadecimal is used because it is shorter than binary and easier for humans to read; error codes, MAC addresses and colour codes often use it.</p>
<p>Binary addition follows the same rules as denary with carrying: 0 + 0 = 0, 0 + 1 = 1, 1 + 1 = 10 (write 0, carry 1), and 1 + 1 + 1 = 11 (write 1, carry 1). For 1011 + 0110: the rightmost column gives 1, the next gives 0 with a carry, the next gives 0 with a carry, and the leftmost gives 1, so the result is 10001. Overflow occurs when the result needs more bits than are available; an 8-bit register cannot hold 256.</p>
<p>A logical shift left by one place multiplies by 2 and fills the vacated bit with 0; a logical shift right by one place divides by 2 and discards the bit shifted out. Shifting 00010110 (22) left gives 00101100 (44); shifting right gives 00001011 (11), with the remainder lost. Shifts are faster than multiplication and division for powers of two, which is why processors use them.</p>

<h3>Character sets</h3>
<p>Text is stored as a code for each character. ASCII uses 7 bits for 128 characters, or 8 bits for 256, covering the English alphabet, digits and common punctuation. Unicode uses more bits and can represent characters from many languages, including Arabic, Chinese and emoji. The first 128 Unicode codes match ASCII, so ASCII text is a subset of Unicode.</p>
<p>Each character in ASCII takes one byte (8 bits), so a string of 20 characters takes 20 bytes, plus any overhead for the file format. Unicode may take 2 or 4 bytes per character, depending on the encoding (UTF-8 uses 1&ndash;4 bytes). The trade-off is storage size against the range of characters: ASCII is compact but limited; Unicode is larger but universal.</p>
<p>A character set assigns a number to each character, and the font maps that number to a shape. The same code can display differently in different fonts. If a document uses a character that is not in the chosen encoding, it may appear as a question mark or a box; this is an encoding error, not a corrupted file.</p>

<h3>Images</h3>
<p>A bitmap image is a grid of pixels, each with a colour. The resolution is the number of pixels in the width and height; the colour depth is the number of bits used per pixel. A colour depth of 1 bit allows 2 colours, 4 bits allows 16 colours, and 8 bits allows 256 colours. The number of colours is 2 raised to the power of the colour depth.</p>
<p>The uncompressed file size of a bitmap is width &times; height &times; colour depth in bits. A 1,024 &times; 768 image at 24-bit colour has 1,024 &times; 768 &times; 24 = 18,874,368 bits. Divide by 8 for bytes: 2,359,296 bytes, or about 2.36 MB. A larger image or a greater colour depth increases the file size; compression can reduce it, often at the cost of quality.</p>
<p>Metadata adds overhead: the file header stores the dimensions, colour depth and format. The calculated size is the pixel data only, so the actual file is slightly larger. For an exam answer, state that the calculation is an estimate and give the unit. To reduce the file size, reduce the resolution, reduce the colour depth, or compress the image.</p>

<h3>Sound</h3>
<p>Sound is an analogue wave; a computer samples it at regular intervals and stores each sample as a number. The sample rate is the number of samples per second, measured in hertz; the bit depth is the number of bits per sample. A higher sample rate and a greater bit depth give a more accurate representation but a larger file. The Nyquist theorem says the sample rate should be at least twice the highest frequency to reproduce it accurately.</p>
<p>The file size of uncompressed sound is sample rate &times; bit depth &times; duration in seconds &times; number of channels, in bits. A 60-second stereo recording at 44,100 Hz and 16-bit depth has 44,100 &times; 16 &times; 60 &times; 2 = 84,672,000 bits. Divide by 8 for bytes: 10,584,000 bytes, or about 10.58 MB. Mono uses one channel, so it halves the size.</p>
<p>Sampling loses information between samples, so a higher rate is more accurate. The bit depth determines the number of possible amplitude values; 16-bit audio has 65,536 levels. A lower bit depth introduces quantisation noise. The choice of rate and depth depends on the use: speech can use a lower rate than music, and streaming services compress audio to reduce bandwidth.</p>

<h3>Compression and storage</h3>
<p>Lossless compression reduces the file size without losing any data; the original can be restored exactly. It works by finding patterns and storing them more efficiently, for example run-length encoding or Huffman coding. It is used for text, code and files that must remain exact. Lossy compression removes some data that the human eye or ear is less likely to notice; it can achieve much smaller files but cannot restore the original exactly. JPEG, MP3 and some video formats are lossy.</p>
<table border="1" cellpadding="6">
<tr><th>Storage</th><th>How it works</th><th>Suitable use</th></tr>
<tr><td>Magnetic (HDD)</td><td>Magnetised platters and a moving head</td><td>Large, cheap backup and archive</td></tr>
<tr><td>Optical (CD/DVD/Blu-ray)</td><td>Laser reads pits and lands</td><td>Distributing films and music</td></tr>
<tr><td>Solid-state (SSD, flash)</td><td>Floating-gate transistors, no moving parts</td><td>Fast, portable, shock-resistant storage</td></tr>
</table>
<p>Magnetic storage has a high capacity and a low cost per gigabyte but is slower and has moving parts. Solid-state storage is fast, silent and shock-resistant but more expensive per gigabyte and has a limited number of write cycles. Optical storage is cheap to distribute but slow and low-capacity by modern standards. Cloud storage is off-site and accessible from anywhere but depends on a network and raises privacy and ownership questions.</p>

<h3>Worked example: an image, a sound and a hex conversion</h3>
<p><strong>Question:</strong> (a) Convert 11011010 to denary and to hexadecimal. (b) An image is 800 &times; 600 pixels with a colour depth of 16 bits. Calculate its uncompressed size in bytes and in megabytes. (c) A mono sound clip lasts 30 seconds at 22,050 Hz and 8-bit depth. Calculate its uncompressed size in bytes. (d) State one situation where lossy compression is suitable and one where it is not.</p>
<p><strong>Part (a):</strong> Denary: 128 + 64 + 16 + 8 + 2 = 218. Hexadecimal: split into nibbles, 1101 1010, which is D and A, so DA. Check: 13 &times; 16 + 10 = 208 + 10 = 218.</p>
<p><strong>Part (b):</strong> Bits = 800 &times; 600 &times; 16 = 7,680,000 bits. Bytes = 7,680,000/8 = 960,000 bytes. Megabytes = 960,000/1,000,000 = 0.96 MB (decimal) or 960,000/1,048,576 = 0.916 MB (binary). State which convention you used.</p>
<p><strong>Part (c):</strong> Bits = 22,050 &times; 8 &times; 30 = 5,292,000 bits. Bytes = 5,292,000/8 = 661,500 bytes, or about 662 KB. Mono means one channel, so there is no factor of 2.</p>
<p><strong>Part (d):</strong> Lossy is suitable for streaming music or sharing photographs, where a small loss of quality is acceptable and a smaller file is valuable. It is not suitable for a legal document, source code or medical scan, where every detail must be preserved; those need lossless compression.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing bits and bytes, or forgetting to divide by 8 for a file size in bytes.</li>
<li>Using 1,000 instead of 1,024 for binary units, or mixing the two conventions in one answer.</li>
<li>Writing hexadecimal F as 15 instead of one digit, or splitting a binary number into nibbles from the wrong end.</li>
<li>Forgetting to carry when adding binary numbers, especially 1 + 1 + 1.</li>
<li>Saying a higher resolution always means a better image; it also means a larger file, and the display may not use the extra pixels.</li>
<li>Using the colour depth as the number of colours instead of 2 to the power of the depth.</li>
<li>Using the sample rate as the bit depth, or forgetting the number of channels for stereo.</li>
<li>Claiming lossy compression can restore the original exactly.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Convert 45 to 8-bit binary.</p>
<p><strong>Answer:</strong> 32 + 8 + 4 + 1 = 45, so the binary is 00101101. The leading zeros make it 8 bits; without them it is 101101.</p>
<p><strong>Question 2:</strong> Explain why Unicode is needed when ASCII already represents text.</p>
<p><strong>Answer:</strong> ASCII has only 128 (or 256) codes, enough for English but not for the alphabets and symbols of other languages. Unicode uses more bits and can represent thousands of characters, including Chinese, Arabic and emoji, so it allows text in many languages to be stored and exchanged.</p>
<p><strong>Question 3:</strong> An image is 2,000 &times; 1,500 pixels at 24-bit colour. Calculate its uncompressed size in MB.</p>
<p><strong>Answer:</strong> Bits = 2,000 &times; 1,500 &times; 24 = 72,000,000. Bytes = 9,000,000. MB = 9 MB (decimal) or about 8.58 MB (binary).</p>
<p><strong>Question 4:</strong> A video streaming service uses lossy compression. Explain one benefit and one drawback.</p>
<p><strong>Answer:</strong> The benefit is a much smaller file, so it uses less bandwidth and can stream smoothly over a slow connection. The drawback is that some data is permanently removed, so the video is not identical to the original and may show artefacts, especially in fast-moving scenes.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise 8-bit conversions both ways until they are quick, then extend to 16 bits and hexadecimal. Write the place values at the top of every conversion. For file sizes, write the formula with units and cancel them before multiplying. Make a table of storage media with capacity, speed, durability and cost, and choose one for three different scenarios. For compression, give one example of a file type that uses each and one reason. Finally, trace a binary addition with carries and check the answer by converting both numbers to denary.</p>
`,
  },
  {
    topicSlug: "computer-systems-and-networks",
    title: "IGCSE Computer Science (Edexcel): Computer Systems and Networks",
    html: `
<h2>IGCSE Computer Science (Edexcel): Computer Systems and Networks</h2>
<p>Edexcel International GCSE Computer Science (4CP0) examines the machine and the connections between machines. The processor fetches, decodes and executes instructions; memory and storage hold the data; the operating system manages the resources; and a network moves data between devices using agreed protocols. This note covers the CPU and the fetch-decode-execute cycle, memory and storage, operating systems, network types and hardware, the internet and protocols, and the factors that affect network performance. The worked example traces an instruction through the cycle and chooses a network for a named situation.</p>

<h3>What the 4CP0 systems and networks section asks of you</h3>
<p>The specification expects you to describe the components of a computer system, explain how instructions are processed, compare memory and storage, and describe the hardware and protocols of a network. You need to explain why a particular network or topology suits a situation, not just list the types. "Explain" questions want a consequence: fibre optic cable has a high bandwidth, so it can carry more data per second, which suits a video-heavy office.</p>
<ul>
<li>Describing the CPU, its components and the fetch-decode-execute cycle.</li>
<li>Explaining the effect of clock speed, cores and cache on performance.</li>
<li>Comparing RAM and ROM, and primary and secondary storage.</li>
<li>Describing the functions of an operating system.</li>
<li>Comparing LANs and WANs, and wired and wireless transmission.</li>
<li>Describing network hardware and the role of protocols.</li>
<li>Explaining how packets, IP addresses and DNS enable the internet.</li>
<li>Evaluating the factors that affect network performance.</li>
</ul>

<h3>The CPU and the fetch-decode-execute cycle</h3>
<p>The central processing unit (CPU) executes instructions. It contains the arithmetic logic unit (ALU), which performs arithmetic and logical operations; the control unit (CU), which coordinates the parts and decodes instructions; and registers, which are small, fast storage locations inside the CPU. The program counter holds the address of the next instruction; the memory address register (MAR) holds the address being accessed; the memory data register (MDR) holds the data being transferred; the accumulator holds the result of an operation.</p>
<p>The cycle has three stages. Fetch: the address in the program counter is copied to the MAR, the instruction is fetched from memory into the MDR, and the program counter is incremented. Decode: the control unit interprets the instruction and works out what operation is needed. Execute: the instruction is carried out, and the result is stored in a register or memory. The cycle repeats for the next instruction.</p>
<p>Performance depends on clock speed, the number of cores and cache size. Clock speed is the number of cycles per second, measured in gigahertz; a higher clock speed means more cycles per second, so more instructions can be processed. Multiple cores allow several instructions to be processed at once, provided the software can use them. Cache is fast memory close to the CPU that stores frequently used data; a larger cache reduces the time spent waiting for main memory.</p>

<h3>Memory and storage</h3>
<p>RAM is volatile memory that holds the programs and data currently in use. It is read and written, and its contents are lost when the power is switched off. ROM is non-volatile memory that holds the bootstrap program and firmware; it is read-only in normal use and keeps its contents without power. Virtual memory uses part of secondary storage as an extension of RAM when RAM is full; it prevents a program from crashing but is slower than RAM.</p>
<p>Primary storage is directly accessible to the CPU: registers, cache, RAM and ROM. Secondary storage is non-volatile and holds data for the long term: hard disk drives, solid-state drives, optical discs and USB flash drives. Secondary storage is needed because RAM is volatile and limited in size. The choice of storage depends on capacity, speed, durability, portability and cost.</p>
<table border="1" cellpadding="6">
<tr><th>Storage</th><th>Speed</th><th>Capacity</th><th>Typical use</th></tr>
<tr><td>RAM</td><td>Very fast</td><td>Limited</td><td>Running programs</td></tr>
<tr><td>SSD</td><td>Fast</td><td>Medium to high</td><td>Operating system and applications</td></tr>
<tr><td>HDD</td><td>Slower</td><td>Very high</td><td>Backups and archives</td></tr>
<tr><td>Optical</td><td>Slow</td><td>Low</td><td>Distributing media</td></tr>
</table>
<p>A solid-state drive has no moving parts, so it is shock-resistant, silent and fast, but it is more expensive per gigabyte than a hard disk and has a limited number of write cycles. A hard disk has a high capacity at a low cost but is slower and can be damaged by shock. Cloud storage is off-site and accessible from any device with a connection, but it depends on the network and raises questions about privacy and ongoing cost.</p>

<h3>Operating systems</h3>
<p>An operating system manages the hardware and software of a computer. It provides a user interface, manages memory and processes, manages input and output devices, manages files and folders, and provides security through user accounts and permissions. It also handles interrupts from devices and schedules processes so that the CPU is used efficiently.</p>
<p>Memory management allocates RAM to programs and prevents one program from overwriting another. Process scheduling decides which process runs next and for how long; a multitasking system switches between processes quickly to give the impression of simultaneous execution. Device drivers are software that allows the operating system to communicate with hardware; they translate generic commands into the signals a specific device understands.</p>
<p>A graphical user interface uses windows, icons, menus and pointers; a command-line interface accepts typed commands. A GUI is easier for most users; a CLI can be faster and more powerful for expert users and can be used remotely. Embedded systems often use a small, specialised operating system with a limited interface, because the device has a single purpose and limited resources.</p>

<h3>Networks, hardware and transmission</h3>
<p>A local area network (LAN) covers a small geographical area such as a school or office and is usually owned and managed by the organisation. A wide area network (WAN) covers a large area and often uses infrastructure owned by a telecommunications company. The internet is the largest WAN, connecting networks worldwide using the TCP/IP protocol suite.</p>
<p>Network hardware includes the network interface card (NIC), which connects a device to the network; the switch, which forwards frames within a LAN using MAC addresses; the router, which forwards packets between networks using IP addresses; the access point, which provides wireless connectivity; and the modem, which converts signals between the network and the transmission medium. A firewall filters incoming and outgoing traffic.</p>
<p>Transmission media include copper cable (twisted pair or coaxial), fibre optic cable and wireless (radio waves). Fibre optic cable carries data as pulses of light, has a very high bandwidth and is immune to electromagnetic interference, but it is more expensive and fragile. Copper is cheaper and easier to install but suffers from interference and attenuation. Wireless is convenient but can be affected by walls, distance and interference, and is less secure unless encrypted.</p>

<h3>The internet, packets and protocols</h3>
<p>Data is sent across the internet in packets. A packet contains a header with the source and destination IP addresses, a sequence number and error-checking data, plus a payload. Packets can take different routes and arrive out of order; the receiving device reassembles them using the sequence numbers and requests retransmission of missing packets. Packet switching makes efficient use of the network and is resilient to failures.</p>
<p>An IP address identifies a device on a network. IPv4 uses 32 bits, written as four denary numbers separated by dots; IPv6 uses 128 bits, which provides far more addresses. The domain name system (DNS) translates a human-readable domain name into an IP address, so the user does not need to remember numbers. A DNS server stores records and answers queries; the browser caches the result for a time.</p>
<p>Protocols are agreed rules for communication. HTTP and HTTPS transfer web pages; HTTPS adds encryption. FTP transfers files. SMTP sends email, while IMAP and POP3 retrieve it. TCP provides reliable, ordered delivery with acknowledgements and retransmission; UDP is faster but does not guarantee delivery, which suits live streaming and online gaming. Wi-Fi and Ethernet define the physical and data-link layers for wireless and wired networks.</p>

<h3>Factors affecting network performance</h3>
<p>Bandwidth is the maximum amount of data that can be transmitted per second; latency is the delay before data starts to arrive. A high-bandwidth connection can carry more data, but a high latency still makes a video call feel delayed. The number of users sharing a connection, the amount of traffic, the quality of the hardware and the distance from the access point all affect performance.</p>
<p>Wired connections are generally faster and more reliable than wireless, but they restrict mobility. Wireless performance falls with distance from the access point, through thick walls and when many devices share the same channel. Interference from other networks and appliances can cause packet loss and retransmission, which increases latency.</p>
<p>A client-server network centralises data and security on a server, making backup and access control easier, but the server is a single point of failure and can be expensive. A peer-to-peer network shares data directly between devices, which is cheap and simple for a small group, but it is harder to manage and less secure. The choice depends on the size, budget and security needs of the organisation.</p>

<h3>Worked example: the cycle and a network choice</h3>
<p><strong>Question:</strong> (a) Describe what happens during the fetch stage of the fetch-decode-execute cycle. (b) Explain how a larger cache can improve performance. (c) A small design studio with eight computers needs to share large video files and a printer. Recommend a network type and transmission medium, and justify your choice. (d) Explain why packets may arrive out of order.</p>
<p><strong>Part (a):</strong> The address in the program counter is copied to the memory address register. The instruction at that address is fetched from memory into the memory data register. The program counter is incremented to point to the next instruction. The control unit then decodes the instruction.</p>
<p><strong>Part (b):</strong> Cache is fast memory inside or close to the CPU. A larger cache can hold more frequently used instructions and data, so the CPU is less likely to wait for slower main memory. Fewer waits mean more instructions completed per second, so performance improves.</p>
<p><strong>Part (c):</strong> A LAN is suitable because the studio is in one building and the computers are close together. Use wired Gigabit Ethernet with fibre optic or high-quality copper cable for the file server, because large video files need high bandwidth and a stable connection; use wireless access points for laptops and phones. A switch connects the wired devices, a router connects the LAN to the internet, and a networked printer is shared through the server. Wired is preferred for the editing workstations because it is faster and less affected by interference.</p>
<p><strong>Part (d):</strong> Packets can take different routes through the network depending on congestion and routing decisions. They may travel at different speeds and arrive in a different order from the one they were sent. The sequence numbers in the packet headers allow the receiving device to reassemble them correctly.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing RAM with ROM; RAM is volatile and writable, ROM is non-volatile and read-only.</li>
<li>Saying the CPU stores programs permanently; secondary storage does that.</li>
<li>Confusing the program counter with the memory address register.</li>
<li>Claiming a higher clock speed always means a faster computer, ignoring cores, cache and the task.</li>
<li>Confusing a switch (within a LAN, MAC addresses) with a router (between networks, IP addresses).</li>
<li>Saying the internet and the World Wide Web are the same thing; the web is a service on the internet.</li>
<li>Confusing HTTP with HTTPS, or SMTP with IMAP.</li>
<li>Claiming fibre optic cable is immune to all interference but also cheaper than copper; it is immune to electromagnetic interference but usually more expensive.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain the difference between RAM and ROM.</p>
<p><strong>Answer:</strong> RAM is volatile, so its contents are lost when the power is off; it is read and written and holds the programs and data currently in use. ROM is non-volatile, keeps its contents without power, and is read-only in normal use; it holds the bootstrap program and firmware.</p>
<p><strong>Question 2:</strong> Describe the role of the DNS.</p>
<p><strong>Answer:</strong> The DNS translates a domain name that a user can read into the IP address that the network needs. A DNS server stores records and answers queries, so the browser can connect to the correct server without the user knowing the IP address.</p>
<p><strong>Question 3:</strong> A school wants to connect four buildings to a central server. Recommend a network type and explain one reason for your choice.</p>
<p><strong>Answer:</strong> A LAN is suitable if the buildings are on one site and managed by the school, because it allows fast, secure sharing of files and devices. If the buildings are far apart, a WAN or a connection through the internet may be needed, but a LAN is simpler and cheaper when the site is owned by the organisation.</p>
<p><strong>Question 4:</strong> Explain why UDP is used for live video streaming rather than TCP.</p>
<p><strong>Answer:</strong> UDP does not wait for acknowledgements or retransmit lost packets, so it has lower latency. For live video, a missing packet causes a brief glitch, but waiting for a retransmission would cause a delay that is worse than the glitch. TCP is more reliable but slower, which suits file transfers more than live streaming.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw the CPU and label the ALU, control unit and registers, then write the fetch-decode-execute cycle from memory. Make a table comparing RAM, ROM, SSD, HDD and optical storage on speed, capacity, volatility and cost. For networks, draw a LAN with a switch, router and access point, and label what each device does. Learn five protocols with one use each. Finally, practise a network recommendation for three scenarios — a home, a school and a multinational company — and justify each with bandwidth, security and cost.</p>
`,
  },
  {
    topicSlug: "databases-and-cyber-security",
    title: "IGCSE Computer Science (Edexcel): Databases and Cyber Security",
    html: `
<h2>IGCSE Computer Science (Edexcel): Databases and Cyber Security</h2>
<p>Edexcel International GCSE Computer Science (4CP0) pairs databases with security because both are about controlling access to data. A relational database stores data once and links it with keys; a security policy decides who can read or change it and how the system resists attack. This note covers tables, records, fields and keys, SQL queries, validation and verification, the main cyber threats and the defences against them, and the legal and ethical context. The worked example writes a SQL query and analyses a phishing scenario, which is the shape of many exam questions.</p>

<h3>What the 4CP0 databases and cyber security section asks of you</h3>
<p>The specification expects you to design and query a relational database, explain the purpose of primary and foreign keys, and describe threats and defences. You need to write simple SQL SELECT statements and explain why a particular defence is suitable for a named threat. Security questions often ask for a measure and a reason; "use a firewall" alone earns less than "use a firewall to filter incoming traffic and block unauthorised ports".</p>
<ul>
<li>Describing tables, records, fields and data types.</li>
<li>Explaining primary keys, foreign keys and relationships.</li>
<li>Writing SQL SELECT queries with WHERE and ORDER BY.</li>
<li>Distinguishing validation and verification.</li>
<li>Describing malware, phishing, social engineering and other threats.</li>
<li>Explaining firewalls, antivirus, encryption, authentication and backups.</li>
<li>Describing the legal and ethical responsibilities of handling data.</li>
</ul>

<h3>Relational databases</h3>
<p>A database is an organised collection of data. A table stores data about one entity, such as students; each row is a record, and each column is a field. A field has a data type, such as text, integer, date or Boolean. A primary key uniquely identifies each record in a table; it must be unique and not null. A foreign key is a field in one table that refers to the primary key in another, creating a relationship.</p>
<table border="1" cellpadding="6">
<tr><th>StudentID</th><th>Name</th><th>ClassID</th></tr>
<tr><td>1001</td><td>Amina</td><td>C1</td></tr>
<tr><td>1002</td><td>Ben</td><td>C2</td></tr>
<tr><td>1003</td><td>Chen</td><td>C1</td></tr>
</table>
<p>In this table, StudentID is the primary key and ClassID is a foreign key referring to the Classes table. Storing the class name only once in the Classes table avoids repetition and inconsistency: if a class is renamed, only one row changes. This is the purpose of normalisation, which reduces redundancy and the risk of update anomalies.</p>
<p>A flat-file database stores all the data in one table, which can lead to repeated data and inconsistency. A relational database splits the data into related tables and links them with keys. The relationship can be one-to-one, one-to-many or many-to-many; a many-to-many relationship needs a link table with foreign keys to both tables.</p>

<h3>SQL queries</h3>
<p>SQL (Structured Query Language) is used to create, read, update and delete data in a relational database. A SELECT query reads data. The basic form is SELECT fields FROM table WHERE condition ORDER BY field. The wildcard * selects all fields. Text values are enclosed in single quotes; numbers are not. The condition can use comparison operators and AND, OR and NOT.</p>
<pre>
SELECT Name, Score
FROM Students
WHERE Score &gt;= 50 AND ClassID = 'C1'
ORDER BY Score DESC;
</pre>
<p>This query returns the names and scores of students in class C1 who scored at least 50, sorted from highest to lowest. DESC means descending; ASC or no keyword means ascending. To count records, use COUNT(*); to find an average, use AVG(field). SQL is not case-sensitive for keywords, but the semicolon ends the statement.</p>
<p>INSERT adds a record, UPDATE changes existing records, and DELETE removes records. A WHERE clause is essential for UPDATE and DELETE; without it, every record is changed or removed. Parameterised queries, where user input is passed as a parameter rather than concatenated into the SQL string, help prevent SQL injection.</p>

<h3>Validation and verification</h3>
<p>Validation checks that data is reasonable before it is stored. A range check ensures a value is between limits; a type check ensures the correct data type; a length check ensures the right number of characters; a presence check ensures a required field is not empty; a format check ensures a pattern such as a date or an email address. A lookup check ensures the value is one of a list of allowed values.</p>
<p>Verification checks that data has been copied accurately. Double entry asks for the data twice and compares; a visual check compares the screen with the source document; a parity check or checksum detects transmission errors. Verification does not check that the data is sensible; it checks that it matches the source.</p>
<p>Validation reduces errors but cannot eliminate them: a valid date can still be the wrong date. A combination of validation and verification is stronger than either alone. In a database, validation rules can be set at the field level, so invalid data is rejected at the point of entry rather than stored and cleaned later.</p>

<h3>Cyber threats</h3>
<p>Malware is software designed to cause harm. A virus attaches itself to a file and spreads when the file is opened; a worm spreads by itself across networks; a Trojan disguises itself as legitimate software; ransomware encrypts files and demands payment for the key; spyware collects information without the user's knowledge. Phishing uses fraudulent emails or messages to trick users into revealing credentials or clicking malicious links. Social engineering manipulates people rather than machines, for example a caller pretending to be IT support.</p>
<p>Other threats include brute-force attacks, which try many passwords until one works; denial-of-service (DoS) attacks, which flood a service with traffic so that legitimate users cannot access it; man-in-the-middle attacks, which intercept communication between two parties; and SQL injection, which inserts malicious SQL into an input field to read or change the database. Insider threats come from people with legitimate access who misuse it.</p>
<p>Threats exploit weaknesses in software, configuration or people. A system can be technical (unpatched software, weak passwords), physical (unlocked server room) or social (an employee who can be persuaded). A security policy must address all three, because a strong firewall does not help if an employee gives away a password.</p>

<h3>Defences</h3>
<p>A firewall filters incoming and outgoing network traffic against rules, blocking unauthorised ports and addresses. Antivirus software scans files and memory for known malware signatures and suspicious behaviour, and must be updated regularly. Encryption scrambles data so that it cannot be read without the key; it protects data in transit (HTTPS) and at rest (full-disk encryption). Strong authentication requires something you know (password), something you have (a device) or something you are (biometrics); two-factor authentication combines two.</p>
<p>Access control gives users only the permissions they need, following the principle of least privilege. Patches close known vulnerabilities; regular updates are essential. Backups protect against data loss and ransomware, but they must be tested and stored offline or off-site so that an attacker cannot encrypt them too. Staff training reduces phishing and social engineering; simulated phishing exercises can test awareness.</p>
<p>Physical security protects the hardware: locked server rooms, CCTV, and secure disposal of old devices. A disaster recovery plan sets out how to restore services after an incident. Incident response includes detecting the attack, containing it, eradicating the cause, recovering data and learning from the event. Security is a process, not a single product.</p>

<h3>Legal and ethical responsibilities</h3>
<p>Data protection law, such as the UK GDPR and the Data Protection Act, requires organisations to process personal data fairly and lawfully, collect it for specified purposes, keep it accurate and secure, and retain it only as long as necessary. Individuals have rights to access their data, correct it and request deletion. The Computer Misuse Act criminalises unauthorised access to computer systems, unauthorised modification and unauthorised access with intent to commit further offences.</p>
<p>Ethical issues include surveillance, profiling, algorithmic bias and the use of personal data for profit. A system that is legal may still be unethical if it is opaque or unfair.Organisations should minimise the data they collect, be transparent about its use, and give users meaningful control. Security measures such as monitoring must be proportionate and disclosed.</p>
<p>Copyright and licensing affect software and content. Using unlicensed software or copying copyrighted material without permission is illegal. Open-source licences allow use and modification under conditions; commercial licences may restrict copying and redistribution. In a school or business, software asset management ensures that licences are respected.</p>

<h3>Worked example: a query and a phishing response</h3>
<p><strong>Question:</strong> A school database has a Students table with StudentID, Name, Year, Email and Points. (a) Write a SQL query to list the names and points of Year 11 students with more than 100 points, highest first. (b) Explain why StudentID is the primary key. (c) A teacher receives an email asking them to click a link and confirm their password because the account will be disabled. Explain why this is a phishing attempt and state two actions the teacher should take. (d) Explain how two-factor authentication would reduce the risk.</p>
<p><strong>Part (a):</strong></p>
<pre>
SELECT Name, Points
FROM Students
WHERE Year = 11 AND Points &gt; 100
ORDER BY Points DESC;
</pre>
<p>The text 'Year 11' would be quoted if Year were stored as text; if it is an integer, 11 is unquoted. The condition combines two tests with AND, and DESC sorts the highest points first.</p>
<p><strong>Part (b):</strong> StudentID is unique for every student and is never null, so it can identify one record without ambiguity. Names can be duplicated, and other fields can change; a stable unique identifier is needed for relationships with other tables.</p>
<p><strong>Part (c):</strong> The email creates urgency, asks for credentials and provides a link, which are classic phishing signs. The school would not ask for a password by email. The teacher should not click the link; report the email to the IT/security team and verify the account status through an official channel. They should also check the sender address and any mismatched links.</p>
<p><strong>Part (d):</strong> Two-factor authentication requires a second proof, such as a code on the teacher's phone, in addition to the password. If the password is stolen through phishing, the attacker still cannot sign in without the second factor, so the risk of account takeover is greatly reduced.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing a primary key with a foreign key; the primary key is unique in its own table, the foreign key refers to another table.</li>
<li>Forgetting the WHERE clause in an UPDATE or DELETE, which changes every record.</li>
<li>Putting numbers in quotes or text without quotes in SQL.</li>
<li>Confusing validation with verification, or thinking validation guarantees correctness.</li>
<li>Describing phishing as a technical attack on the network rather than a deception of the user.</li>
<li>Saying antivirus stops all malware; it detects known threats and suspicious behaviour, but new malware can evade it.</li>
<li>Thinking a firewall protects against insider threats or weak passwords.</li>
<li>Saying encryption prevents data from being stolen; it protects the data from being read if it is stolen.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain the difference between a record and a field.</p>
<p><strong>Answer:</strong> A record is one row in a table and contains all the data about one entity; a field is one column and contains one attribute for every record. In a Students table, each student is a record, and Name is a field.</p>
<p><strong>Question 2:</strong> Write a SQL query to count how many students are in Year 10.</p>
<p><strong>Answer:</strong> SELECT COUNT(*) FROM Students WHERE Year = 10; The COUNT aggregate returns the number of matching records.</p>
<p><strong>Question 3:</strong> Explain how a firewall and antivirus protect a system in different ways.</p>
<p><strong>Answer:</strong> A firewall filters network traffic against rules, blocking unauthorised connections before they reach the system. Antivirus scans files and programs for malware that is already on the system or arrives in a file. They protect at different layers, so both are needed.</p>
<p><strong>Question 4:</strong> A company stores customer data. Describe two measures it should take to comply with data protection law.</p>
<p><strong>Answer:</strong> It should collect only the data it needs for a specified purpose and keep it accurate and up to date. It should protect the data with access controls and encryption, retain it only as long as necessary, and allow customers to access or delete their data. It should also train staff and report breaches where required.</p>

<h3>Revision routine that moves the grade</h3>
<p>Design a small database on paper with two related tables, label the primary and foreign keys, and write five queries against it. Practise SQL until SELECT, WHERE, AND, ORDER BY and COUNT are automatic. Make a threat table with threat, mechanism, target and defence; test yourself by covering one column. For each defence, write one sentence explaining what it does and one limitation. Finally, take a news story about a data breach and identify which threat and which defence failure it illustrates; applying the terms to a real case makes them stick.</p>
`,
  },
];
