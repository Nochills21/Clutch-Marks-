// OxfordAQA International GCSE Computer Science 9210 — topic 3.2 Programming.
// Statements covered: 3.2.1 to 3.2.13, the whole of the Programming section.
//
// The specification warns that a theoretical understanding is required for the
// exams even where the school teaches a particular language, so every example
// is written in the board's pseudocode plus one concrete language form, and no
// question depends on a feature of a single implementation.
module.exports = {
  topicSlug: "programming",
  title: "IGCSE Computer Science (OxfordAQA): Programming",
  html: `<h2>Programming</h2>
<p>Programming is the largest section of the 9210 specification — thirteen statements, from data types to the classification of languages — and the exam expects a theoretical understanding of all of it even where a school teaches one language. The marks are not for knowing a particular syntax; they are for knowing what a variable is, how selection and iteration differ, what a subroutine is for, and why a program that accepts nonsense input is broken even when its logic is right. This note works through the thirteen statements in the order the specification prints them, with the pseudocode forms the exam will use, and ends with a worked example that puts validation, a loop and a subroutine together, because that combination is what the longer questions ask for.</p>

<h3>1. Data types</h3>
<p>A data type says what kind of value a variable holds and therefore which operations make sense on it. Choosing the wrong type is a logic error even when the program runs.</p>
<ul>
  <li><strong>Integer</strong>: a whole number, such as 17 or −4.</li>
  <li><strong>Real</strong> (also called float): a number with a fractional part, such as 3.75.</li>
  <li><strong>Boolean</strong>: true or false only.</li>
  <li><strong>Character</strong>: a single letter, digit or symbol; <strong>string</strong>: a sequence of characters.</li>
  <li>Converting between types is casting: turning the string "42" into the integer 42 is needed before arithmetic, and it fails if the text is not a number.</li>
  <li>Storing a score as a string makes MAX and MIN comparisons alphabetical, so "9" ranks above "10".</li>
</ul>

<h3>2. Programming concepts: variables, constants and structure</h3>
<p>A variable is a named store whose value can change; a constant is a named value fixed when the program is written. Both have a name that should describe their contents, and both hold one value at a time.</p>
<ul>
  <li><strong>Sequence</strong>: statements run one after another in order.</li>
  <li><strong>Selection</strong>: a condition decides which statements run — IF, ELSE IF, CASE.</li>
  <li><strong>Iteration</strong>: a block repeats — FOR for a known count, WHILE while a condition holds, REPEAT UNTIL for at least one pass.</li>
  <li><strong>Assignment</strong> gives a variable a value; comparison asks whether two values are equal. The two are different operations that look similar.</li>
  <li>A constant used for a tax rate means one edit changes the whole program, which is the reason constants exist.</li>
  <li>A counter adds one per iteration; a running total accumulates; a flag records that something happened.</li>
</ul>

<h3>3. Arithmetic operations</h3>
<p>Arithmetic operators are the ones that produce a number. The exam's pseudocode includes integer division and modulo, which are the two that catch students out.</p>
<ul>
  <li>+ − × ÷ behave as expected, and ^ is exponentiation.</li>
  <li><strong>DIV</strong> gives the whole-number part of a division: 17 DIV 5 = 3.</li>
  <li><strong>MOD</strong> gives the remainder: 17 MOD 5 = 2.</li>
  <li>MOD 2 tests even and odd, and MOD 10 extracts the last digit of a number.</li>
  <li>DIV 10 removes the last digit, which is how digits are processed one at a time.</li>
  <li>Integer division by zero is an error, and a program should test for it before dividing.</li>
</ul>
<p>where n is the number being divided and d is the divisor, so n DIV d is the whole-number quotient and n MOD d is the remainder.</p>
<ul>
</ul>

<h3>4. Relational operations</h3>
<p>A relational operator compares two values and returns a Boolean. Every condition in a selection or a loop is built from one.</p>
<table border="1">
  <tr><th>Operator</th><th>Meaning</th><th>Example that is true</th></tr>
  <tr><td>=</td><td>equal to</td><td>5 = 5</td></tr>
  <tr><td>&lt;&gt; or !=</td><td>not equal to</td><td>5 &lt;&gt; 4</td></tr>
  <tr><td>&lt; and &lt;=</td><td>less than, less than or equal to</td><td>3 &lt; 4</td></tr>
  <tr><td>&gt; and &gt;=</td><td>greater than, greater than or equal to</td><td>4 &gt;= 4</td></tr>
</table>
<p>A comparison between a string and a number is a type error in most languages, and in the ones that allow it the result is a comparison of representations, not of values. This is why input must be cast before it is used in arithmetic or in a range check.</p>

<h3>5. Boolean operations</h3>
<p>Boolean operators combine conditions. AND requires both parts to be true, OR requires at least one, and NOT reverses the result.</p>
<ul>
  <li>age &gt;= 13 AND age &lt;= 19 is true only for a teenager.</li>
  <li>day = "Saturday" OR day = "Sunday" is true at the weekend.</li>
  <li>NOT found reverses a flag, so a search can test whether an item was absent.</li>
  <li>AND binds more tightly than OR, so brackets are used when the intended grouping differs.</li>
  <li>A truth table lists every combination of inputs and the output, which is how a Boolean expression is proved equivalent to another.</li>
</ul>

<h3>6. Data structures</h3>
<p>A data structure holds more than one value. The specification names arrays, records and lists, and each is chosen for what it makes easy.</p>
<ul>
  <li>An <strong>array</strong> holds items of the same type, accessed by index, and a two-dimensional array holds a table.</li>
  <li>A <strong>record</strong> groups related fields of different types — a student record with a name, an age and a score.</li>
  <li>A <strong>list</strong> can grow and shrink; an array usually has a fixed length.</li>
  <li>Arrays are indexed from 0 in most languages and from 1 in the board's pseudocode, so read the question's convention before answering.</li>
  <li>A linear search over an array is the standard way to find a value by a field other than its index.</li>
</ul>

<h3>7. Input, output and file handling</h3>
<p>Input brings data into the program, output sends it out, and a file lets data survive after the program ends.</p>
<ul>
  <li>The board's pseudocode uses INPUT and OUTPUT; Python's input returns a string and needs casting.</li>
  <li>A file is opened for read, write or append, and it must be closed afterwards so the buffer is flushed.</li>
  <li>Append adds to the end of an existing file; write replaces its contents.</li>
  <li>Reading a file line by line until end of file is the standard loop, and it needs a test for the end condition.</li>
  <li>Writing to a file that is open for reading is an error, and the message usually names the mode rather than the mistake.</li>
</ul>

<h3>8. String handling</h3>
<p>A string is a sequence of characters, and string operations return new strings rather than changing the original in most languages.</p>
<ul>
  <li>Length gives the number of characters; indexing or substring extracts part of the string.</li>
  <li>Concatenation joins two strings with +, which is how output is assembled.</li>
  <li>Upper and lower change case; a comparison of user input should usually be case-insensitive.</li>
  <li>Finding a substring returns its position, and splitting a string on a delimiter turns a line of a CSV file into fields.</li>
  <li>Characters are compared by their character-set codes, which is why "B" &lt; "a" is true.</li>
</ul>

<h3>9. Random number generation</h3>
<p>A random number generator produces a value in a stated range, and the range must be converted to the one the program needs.</p>
<ul>
  <li>The board's pseudocode uses RANDOM(n) for an integer from 0 to n−1, so RANDOM(6) + 1 simulates a dice.</li>
  <li>To choose a random item from an array, generate an index in the valid range.</li>
  <li>Random numbers make a test data set fair, and they are used in games, simulations and sampling.</li>
  <li>The numbers are pseudo-random: a seed reproduces the same sequence, which is useful for testing.</li>
</ul>

<h3>10. Subroutines: procedures and functions</h3>
<p>A subroutine is a named block called by name. A procedure performs a task and may return nothing; a function returns a value and is used inside an expression.</p>
<ul>
  <li>Parameters pass values in, and arguments are the values supplied at the call.</li>
  <li>A local variable exists only inside the subroutine; a global variable is visible throughout and is easier to corrupt.</li>
  <li>Subroutines avoid repetition, make a program easier to read, and let one part be tested on its own.</li>
  <li>A function that calculates an average should return the value rather than print it, so it can be used anywhere.</li>
  <li>Recursion is a subroutine calling itself with a smaller input, and it needs a base case or it never stops.</li>
</ul>

<h3>11. Structured programming</h3>
<p>Structured programming means building a program from the three constructs — sequence, selection and iteration — with one entry and one exit per block, and no jumping into the middle of a loop.</p>
<ul>
  <li>Each block does one job, and its name says what that job is.</li>
  <li>Nesting is kept shallow, because a deeply nested IF is hard to test.</li>
  <li>Indentation is not decoration: it shows which statements are inside which block.</li>
  <li>A structure diagram or flowchart drawn before coding is how the decomposition is recorded.</li>
  <li>Removing duplication into a subroutine is the practical benefit, and it is what a "refactor this" question asks for.</li>
</ul>

<h3>12. Robust and secure programming</h3>
<p>A robust program handles bad input without crashing, and a secure one does not trust input at all. Both are about what happens at the boundary.</p>
<ul>
  <li><strong>Validation</strong> checks that input is reasonable: a range check, a type check, a length check, a presence check and a format check.</li>
  <li>Validation is not verification: it cannot tell whether the email address belongs to the person typing it.</li>
  <li><strong>Authentication</strong> confirms identity, usually with a username and password; <strong>authorisation</strong> decides what that identity may do.</li>
  <li>Passwords are stored as a salted hash, never as plain text, so a stolen database does not hand over the passwords.</li>
  <li><strong>Defensive design</strong> assumes the user is careless and the attacker is not: limit input length, validate on the server as well as the client, and handle errors without revealing internals.</li>
  <li>SQL injection and cross-site scripting both work by putting unvalidated input into a query or a page, which is why validation is a security control and not only a courtesy.</li>
</ul>

<h3>13. Classification of languages and translators</h3>
<p>Languages are classified as high-level or low-level, and a translator converts source code into something the machine runs.</p>
<ul>
  <li>A <strong>high-level language</strong> is portable and readable; a <strong>low-level language</strong> is close to the hardware and is either assembly or machine code.</li>
  <li>A <strong>compiler</strong> translates the whole program once and produces an executable; errors are reported at the end, and execution is fast.</li>
  <li>An <strong>interpreter</strong> translates and runs a line at a time; errors stop it immediately, which makes debugging easier and execution slower.</li>
  <li>An <strong>assembler</strong> translates assembly language into machine code.</li>
  <li>Assembly is used where speed or direct hardware access matters, and high-level languages everywhere else.</li>
</ul>

<h3>14. Worked example</h3>
<p>Write a program that asks for ten test scores, rejects any score outside 0 to 100, and prints the average to one decimal place. The invalid input must not count towards the average.</p>
<p>Use a loop that counts accepted scores rather than attempts, so a rejected entry does not consume one of the ten places. Read each value, test it with a range check, and only then add it to the running total and increment the counter. The average is the total divided by the number accepted, and dividing by ten instead is the classic error when a value has been rejected.</p>
<p>The division must be real division, not integer division: 737 ÷ 10 in integer arithmetic is 73, and the question asks for 73.7. Format the output with one decimal place, and if the count is zero, print a message rather than dividing by zero.</p>
<p>Now move the validation into a function called getValidScore, which returns only a value that has passed the check. The main loop becomes a single line, the validation is tested once instead of ten times, and a change to the rule is made in one place — which is the argument for subroutines, and the answer to a "describe one benefit of using a function here" question.</p>

<h3>15. Typical mistakes</h3>
<ul>
  <li>Using = where a comparison is meant, or using == in pseudocode where assignment is meant.</li>
  <li>Confusing DIV and MOD, and reporting the remainder as the quotient.</li>
  <li>Forgetting to cast input, so "10" + "5" gives "105".</li>
  <li>Dividing by zero, or by the number of attempts rather than the number of valid entries.</li>
  <li>Declaring a variable inside a loop and expecting its value to survive the loop.</li>
  <li>Validating on the client only, which an attacker bypasses.</li>
  <li>Describing a compiler as "faster" without saying that it is the compiled program that runs faster.</li>
</ul>

<h3>16. Exam-style questions</h3>
<ol>
  <li>State the data type that should be used for a price and for a yes/no answer. (Real and Boolean.)</li>
  <li>Evaluate 23 DIV 4 and 23 MOD 4. (5 and 3.)</li>
  <li>Write a condition that is true when a number is even. (number MOD 2 = 0.)</li>
  <li>State two differences between a procedure and a function. (A function returns a value and is used in an expression; a procedure may return nothing.)</li>
  <li>Explain why input validation alone does not make a program secure. (It can only check the form of the data, and it can be bypassed if the server does not repeat it.)</li>
  <li>State one advantage of a compiler over an interpreter. (The compiled program runs faster and the executable can be distributed without the source.)</li>
</ol>

<h3>17. Revision checklist</h3>
<ul>
  <li>Name and choose data types, and cast between them.</li>
  <li>Use sequence, selection and iteration in pseudocode and one real language.</li>
  <li>Apply arithmetic, relational and Boolean operators, including DIV and MOD.</li>
  <li>Choose between an array, a record and a list.</li>
  <li>Read and write files, and handle strings.</li>
  <li>Write and call subroutines with parameters, and explain local and global scope.</li>
  <li>Validate input defensively and describe authentication and authorisation.</li>
  <li>Classify languages and translators.</li>
</ul>`,
};
