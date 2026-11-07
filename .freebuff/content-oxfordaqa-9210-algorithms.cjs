// OxfordAQA International GCSE Computer Science 9210 — topic 3.1 Algorithms.
// Statements covered: 3.1.1 Representing algorithms, 3.1.2 Efficiency of
// algorithms, 3.1.3 Searching algorithms, 3.1.4 Sorting algorithms.
//
// The specification is explicit that students must be able to follow and write
// the algorithms, not merely name them, and that formal complexity notation is
// not required — so efficiency is taught as counts of comparisons and passes.
module.exports = {
  topicSlug: "algorithms",
  title: "IGCSE Computer Science (OxfordAQA): Algorithms",
  html: `<h2>Algorithms</h2>
<p>An algorithm is a sequence of steps that can be followed to complete a task, and the whole of 9210 is built on being able to write one down precisely enough for someone else to follow it. This topic covers the four statements in 3.1: what an algorithm is and how decomposition and abstraction make one manageable, how algorithms are represented in pseudocode and flowcharts, how the efficiency of two algorithms is compared, and the four standard algorithms the specification names — linear search, binary search, merge sort and bubble sort, with insertion sort as the usual third sort in the exam. Formal complexity notation is not required, so efficiency here is counted in comparisons and passes, which is exactly how a mark scheme words it.</p>

<h3>1. What an algorithm is</h3>
<p>An algorithm is a sequence of steps that can be followed to complete a task. A computer program is an implementation of an algorithm, so the two are not the same thing: the same algorithm can be written in Python, in Java or in pseudocode, and a program that runs is not automatically a good algorithm.</p>
<ul>
  <li><strong>Decomposition</strong> breaks a problem into a number of sub-problems, so that each sub-problem accomplishes an identifiable task which might itself be further subdivided.</li>
  <li><strong>Abstraction</strong> removes unnecessary detail from a problem so that only the parts that matter to the solution remain.</li>
  <li>An algorithm must be unambiguous, must terminate and must produce the right output for every valid input.</li>
  <li>Decomposition is what makes a large program testable: each sub-program can be checked on its own before the parts are joined.</li>
  <li>Abstraction is why a route-finding program does not model the colour of the cars — the detail is irrelevant to the task.</li>
</ul>

<h3>2. Representing algorithms in pseudocode</h3>
<p>Pseudocode is a structured, English-like notation with no strict syntax, and the specification accepts any form as long as the meaning is clear and unambiguous. The Oxford International AQA standard version is used when the exam gives you pseudocode to read.</p>
<ul>
  <li>Assignment uses an arrow or an equals sign: total ← total + number.</li>
  <li>Input and output use INPUT and OUTPUT, or PRINT and READ.</li>
  <li>Selection uses IF … THEN … ELSE … ENDIF, and CASE for several options.</li>
  <li>Iteration uses FOR … NEXT, WHILE … ENDWHILE, and REPEAT … UNTIL.</li>
  <li>Indentation shows which statements belong inside a block, and a block without its END is a structural error worth a mark.</li>
</ul>

<h3>3. Flowcharts</h3>
<p>A flowchart is a diagram of the same logic, and each shape has one meaning. A question that gives a flowchart usually asks for the output, the purpose, or the equivalent pseudocode.</p>
<table border="1">
  <tr><th>Shape</th><th>Meaning</th></tr>
  <tr><td>Rounded rectangle</td><td>Start or end</td></tr>
  <tr><td>Parallelogram</td><td>Input or output</td></tr>
  <tr><td>Rectangle</td><td>Process or assignment</td></tr>
  <tr><td>Diamond</td><td>Decision, with Yes and No branches</td></tr>
  <tr><td>Arrow</td><td>Direction of flow</td></tr>
</table>
<p>A decision diamond must have two labelled exits, and a loop must return to an earlier point — a flowchart that only ever moves downwards has no iteration in it.</p>

<h3>4. Inputs, processing and outputs, and trace tables</h3>
<p>Every algorithm can be described in terms of what it takes in, what it does with it and what it produces. A trace table follows the variables through each step, which is the standard way to show what an algorithm does without running it.</p>
<ul>
  <li>Identify the inputs first: they are the values the algorithm cannot work out for itself.</li>
  <li>The processing is the sequence of assignments and decisions between input and output.</li>
  <li>The output is what is displayed, returned or written — not the internal variables.</li>
  <li>A trace table has one column per variable plus a column for the output, and one row per step.</li>
  <li>Visual inspection and the trace table are how the purpose of an unfamiliar algorithm is determined.</li>
</ul>

<h3>5. Efficiency of algorithms</h3>
<p>More than one algorithm can solve the same problem, and they can differ enormously in how much work they do. Efficiency here means time efficiency: how the number of comparisons or steps grows as the amount of data grows.</p>
<ul>
  <li>An algorithm that examines every item once is efficient; one that examines every item once for every other item is not.</li>
  <li>Doubling the data roughly doubles the work of a linear algorithm but can more than double it for a quadratic one.</li>
  <li>Efficiency is compared by counting comparisons for a stated data set, not by timing a program on one machine.</li>
  <li>Memory use is a second kind of cost: merge sort is faster than bubble sort but needs extra space for the merged lists.</li>
  <li>The best algorithm depends on the data: a binary search needs sorted data, and sorting it first costs time of its own.</li>
</ul>

<h3>6. Linear search</h3>
<p>A linear search checks each item in turn until it finds the target or reaches the end of the list. It works on unsorted data, which is its advantage.</p>
<ul>
  <li>Start at the first item and compare it with the search value.</li>
  <li>If it matches, stop and report the position.</li>
  <li>If it does not match, move to the next item and repeat.</li>
  <li>If the end of the list is reached without a match, report that the item is not present.</li>
  <li>In the worst case it makes n comparisons for a list of n items, so it is slow on large lists.</li>
</ul>

<h3>7. Binary search</h3>
<p>A binary search works only on sorted data, and it halves the remaining items at every step, which is why it is dramatically faster than a linear search on a large list.</p>
<ul>
  <li>Find the middle item of the list and compare it with the search value.</li>
  <li>If it matches, stop; if the search value is smaller, discard the upper half; if it is larger, discard the lower half.</li>
  <li>Repeat on the remaining half until the item is found or no items remain.</li>
  <li>For 1 000 sorted items it takes at most about 10 comparisons, because 2¹⁰ is 1 024.</li>
  <li>It cannot be used on unsorted data, which is the answer to "why not always use a binary search".</li>
</ul>

<h3>8. Merge sort</h3>
<p>A merge sort splits the list into single items and merges them back in order. Splitting is trivial; the work is in the merging, and each merge compares only the fronts of the two lists.</p>
<ul>
  <li>Divide the list into two halves, and keep dividing until every sub-list holds one item.</li>
  <li>Merge pairs of sub-lists by repeatedly taking the smaller of the two front items.</li>
  <li>Continue merging until one sorted list remains.</li>
  <li>A merge of two lists of total length n takes at most n − 1 comparisons, and there are about log₂ n levels of merging.</li>
  <li>It is efficient on large lists but needs additional memory for the merged lists.</li>
</ul>

<h3>9. Bubble sort and insertion sort</h3>
<p>A bubble sort compares neighbouring items and swaps them if they are in the wrong order, repeating passes until a pass makes no swaps. An insertion sort takes each item in turn and inserts it into its correct place in the already-sorted part.</p>
<ul>
  <li>Bubble sort: after the first pass the largest item is in its final position; after k passes the last k items are correct.</li>
  <li>Bubble sort stops early when a whole pass makes no swaps, which makes it fast on nearly sorted data.</li>
  <li>Insertion sort works like sorting a hand of cards: each new item is compared backwards until it belongs.</li>
  <li>Both are simple to write and both are inefficient on large lists, because they compare neighbouring items rather than dividing the problem.</li>
  <li>For the exam, be able to show the first two passes of either on a short list, and count the comparisons.</li>
</ul>

<h3>10. Worked example</h3>
<p>The sorted list is 3, 8, 12, 17, 21, 29, 34, 41 and the search value is 29. Trace the binary search, then trace a bubble sort pass on the unsorted list 5, 2, 9, 1.</p>
<p>Binary search: the middle of eight items is the fourth, which is 17. Since 29 is larger, discard 3, 8, 12 and 17. The remaining list is 21, 29, 34, 41; its middle is between 29 and 34, and taking 29 gives a match on the second comparison. A linear search would have taken six comparisons.</p>
<p>Bubble sort, first pass: compare 5 and 2, swap to get 2, 5, 9, 1; compare 5 and 9, no swap; compare 9 and 1, swap to get 2, 5, 1, 9. The largest item, 9, is now last. Second pass: compare 2 and 5, no swap; compare 5 and 1, swap to get 2, 1, 5, 9. Third pass: 2 and 1 swap to give 1, 2, 5, 9, and a fourth pass makes no swaps, so the sort stops.</p>

<h3>11. Choosing an algorithm</h3>
<p>The exam rarely asks which algorithm is "best" in the abstract; it gives a data set and a constraint and asks which is suitable. Working through the four cases below is how that question is answered, and the numbers are the point: a linear search over 1 000 items may take 1 000 comparisons, while a binary search over the same sorted items takes about 10.</p>
<table border="1">
  <tr><th>Situation</th><th>Suitable algorithm</th><th>Reason</th></tr>
  <tr><td>Items unsorted, searched once</td><td>Linear search</td><td>A sort would cost more than the search saves</td></tr>
  <tr><td>Items sorted, searched many times</td><td>Binary search</td><td>Each search discards half the remaining items</td></tr>
  <tr><td>Large list, memory available</td><td>Merge sort</td><td>Dividing the problem keeps the comparison count low</td></tr>
  <tr><td>Small or nearly sorted list</td><td>Bubble or insertion sort</td><td>Simple to write, and an early exit makes it fast</td></tr>
</table>
<p>Three further ideas decide the answer. <strong>Best and worst case</strong>: a linear search finds the first item in one comparison and the last in n, so the best case is not the one to quote when someone asks how slow it is. <strong>Average case</strong> is what matters in practice, and it is what the exam means by "on average". <strong>Space</strong> is the second cost: a merge sort needs a second array roughly the size of the first, which on a small embedded device is a real constraint, while a bubble sort needs only one temporary variable.</p>
<p>One more habit earns marks: state the assumption. "Binary search, because the list is sorted" is a full answer; "binary search, because it is faster" is half of one, because a binary search on an unsorted list does not work at all. The same applies to a sort: an insertion sort is excellent on data that is already nearly in order and poor on data that is reversed, so the data decides.</p>

<h3>12. Typical mistakes</h3>
<ul>
  <li>Using a binary search on an unsorted list, which cannot work.</li>
  <li>Comparing the wrong halves after a binary search midpoint, so the search value is discarded.</li>
  <li>Writing a sort that never terminates because the loop condition never becomes false.</li>
  <li>Confusing efficiency with speed on one computer rather than with the number of comparisons.</li>
  <li>Writing pseudocode without ENDIF or ENDWHILE, which loses the structure mark.</li>
  <li>Describing decomposition as "solving the problem in steps" when the mark is for splitting it into sub-problems.</li>
</ul>

<h3>13. Exam-style questions</h3>
<ol>
  <li>State one advantage and one disadvantage of a linear search compared with a binary search. (It works on unsorted data; it is slower on large lists.)</li>
  <li>A list of 64 sorted items is searched with a binary search. State the maximum number of comparisons. (6, because 2⁶ = 64.)</li>
  <li>Explain what is meant by decomposition. (Breaking a problem into sub-problems, each of which accomplishes an identifiable task.)</li>
  <li>Show the list 7, 4, 6, 2 after the first pass of a bubble sort. (4, 6, 2, 7.)</li>
  <li>Explain why a merge sort is more efficient than a bubble sort on a large list. (It halves the problem at each level, so the number of comparisons grows far more slowly.)</li>
</ol>

<h3>14. Revision checklist</h3>
<ul>
  <li>Define algorithm, decomposition, abstraction and efficiency.</li>
  <li>Write pseudocode with selection, iteration and subroutines.</li>
  <li>Draw and read a flowchart, including decisions and loops.</li>
  <li>Complete a trace table and state the purpose of an algorithm.</li>
  <li>Describe linear search, binary search, merge sort and bubble sort step by step.</li>
  <li>Compare two algorithms by counting comparisons on a given data set.</li>
</ul>`,
};
