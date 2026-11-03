with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$algorithms$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Algorithms</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Algorithms$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Algorithms$lit$, $lit$<h2>Algorithms</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$programming$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Programming</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Programming$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Programming$lit$, $lit$<h2>Programming</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$data-representation$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Data representation</h2>
<p>A computer stores everything as patterns of bits, and this topic is about how those patterns are agreed to mean a number, a letter, a colour or a sound. The eight statements in 3.3 run from number bases and the units of information through binary arithmetic and character encoding to images, sound and compression, and they are examined as calculations rather than as descriptions: convert this, add these two bytes, work out the file size, explain why the file got smaller. The method for every conversion is the same — place values in powers of the base — so the note gives the place-value table once and then reuses it, and every worked answer is checked back the other way, which is the habit that catches a dropped bit.</p>

<h3>1. Number bases</h3>
<p>A number base says how many digits are available and therefore what each position is worth. Denary uses ten digits, binary uses two, and hexadecimal uses sixteen, which is why hexadecimal needs letters for the values ten to fifteen.</p>
<table border="1">
  <tr><th>Base</th><th>Digits</th><th>Place values</th><th>Example</th></tr>
  <tr><td>Denary (base 10)</td><td>0 to 9</td><td>1, 10, 100, 1000</td><td>405</td></tr>
  <tr><td>Binary (base 2)</td><td>0 and 1</td><td>1, 2, 4, 8, 16, 32, 64, 128</td><td>1100101</td></tr>
  <tr><td>Hexadecimal (base 16)</td><td>0 to 9, A to F</td><td>1, 16, 256, 4096</td><td>2F</td></tr>
</table>
<p>Hexadecimal is used because four binary bits map exactly onto one hexadecimal digit, so a byte is always two hexadecimal digits: 1010 1111 is AF. That makes a memory address or a colour code readable without making it any shorter than it needs to be.</p>

<h3>2. Converting between bases</h3>
<p>To convert from binary to denary, add the place values where a 1 appears. To convert from denary to binary, subtract the largest place value that fits repeatedly, or divide by two and read the remainders upwards.</p>
<ul>
  <li>1101 = 8 + 4 + 0 + 1 = 13.</li>
  <li>13 in binary: 13 − 8 = 5; 5 − 4 = 1; 1 − 1 = 0, so 1101.</li>
  <li>Denary 202 in binary: 128 + 64 + 8 + 2, so 11001010.</li>
  <li>Binary to hexadecimal: group the bits in fours from the right, then convert each group. 1100 1011 is CB.</li>
  <li>Hexadecimal to denary: 2F = 2 × 16 + 15 = 47.</li>
  <li>An 8-bit byte holds 256 values, from 0 to 255, because 2⁸ = 256.</li>
</ul>
<p>Where the conversion is into a fixed width, pad on the left: 5 in an 8-bit register is 00000101, not 101, because the width is part of the answer.</p>

<h3>3. Units of information</h3>
<p>Units of information double as they grow, because each extra bit doubles the number of patterns available.</p>
<ul>
  <li>1 bit is one binary digit, 0 or 1.</li>
  <li>1 nibble is 4 bits and 1 byte is 8 bits.</li>
  <li>1 kibibyte (KiB) is 1 024 bytes; 1 mebibyte (MiB) is 1 024 KiB, which is 1 048 576 bytes.</li>
  <li>Storage is often quoted in decimal units by manufacturers, where 1 kB is 1 000 bytes, which is why a drive is smaller than its label suggests.</li>
  <li>A file size is calculated as the number of units multiplied by the bits per unit, then divided by 8 for bytes.</li>
  <li>1024 × 1024 × 1024 bytes is one gibibyte, about 1.07 billion bytes.</li>
</ul>

<h3>4. Binary arithmetic</h3>
<p>Binary addition follows the same column rules as denary, except that 1 + 1 is 10, so a carry of 1 moves to the next column. Subtraction borrows 2 rather than 10.</p>
<ul>
  <li>0101 + 0011: the right column gives 0 with carry 1; the next gives 0 with carry 1; the next gives 1; the top gives 0, so the answer is 1000, which is 8.</li>
  <li>1100 − 0101 = 0111, because borrowing 2 from the eights column leaves 8 − 5 = 3 plus the 4 already there.</li>
  <li>An overflow happens when the result needs more bits than the register holds: 11111111 + 00000001 needs 9 bits, so it stores 00000000 and flags an overflow.</li>
  <li>A left shift by one place multiplies by 2; a right shift divides by 2 and discards the bit that falls off.</li>
  <li>Two's complement represents negative numbers by inverting the bits and adding one, so 11111111 is −1 in an 8-bit register.</li>
</ul>
<p>Check a binary sum in denary: 5 + 3 = 8, and the stored answer 1000 is 8, so the carry chain worked.</p>

<h3>5. Character encoding</h3>
<p>Characters are stored as codes, and a character set is the agreed table that maps a character to a number.</p>
<ul>
  <li>ASCII uses 7 bits for 128 characters, covering the English alphabet, digits and common symbols.</li>
  <li>Extended ASCII uses 8 bits for 256 characters.</li>
  <li>Unicode uses 16 bits or more and covers every writing system, which is why an emoji or an Arabic letter can be stored.</li>
  <li>The character "A" is code 65 in ASCII, so its binary is 01000001.</li>
  <li>A string of n characters takes n bytes in ASCII and 2n bytes in a 16-bit Unicode encoding.</li>
  <li>A font is separate from the code: the code says which character, the font says what it looks like.</li>
  <li>where B is a byte of eight bits and b is a single bit, so the byte count is the bit count divided by 8.</li>
</ul>

<h3>6. Representing images</h3>
<p>An image is a grid of pixels, and each pixel stores a colour code. The number of bits per pixel is the colour depth, and it decides how many colours are available.</p>
<ul>
  <li>A 1-bit image has two colours; 8 bits give 256 colours; 24 bits give about 16.7 million.</li>
  <li>File size in bits is width × height × colour depth, so a 100 × 200 image at 8 bits is 160 000 bits, or 20 000 bytes.</li>
  <li>Resolution is the number of pixels; a higher resolution at the same size shows more detail and takes more storage.</li>
  <li>Metadata is the extra data stored with the image — width, height, colour depth — and it is needed to interpret the pixels.</li>
  <li>Increasing colour depth improves the number of colours but not the sharpness, which is a resolution property.</li>
</ul>

<h3>7. Representing sound</h3>
<p>Sound is a continuous wave, and storing it means sampling the wave at intervals and recording each sample's height as a number.</p>
<ul>
  <li>The sample rate is how many samples are taken per second, measured in hertz.</li>
  <li>The bit depth is how many bits each sample uses, which sets the number of possible volumes.</li>
  <li>File size in bits is sample rate × bit depth × duration × channels.</li>
  <li>One minute of mono audio at 44 100 Hz and 16 bits is 44 100 × 16 × 60 = 42 336 000 bits, about 5.3 MB.</li>
  <li>A higher sample rate and bit depth give a more faithful recording and a larger file; this is the trade-off every audio format makes.</li>
</ul>

<h3>8. Data compression</h3>
<p>Compression reduces file size. Lossless compression reconstructs the original exactly; lossy compression discards data that the eye or ear is unlikely to miss.</p>
<ul>
  <li>Lossless methods include run-length encoding, which replaces a repeated value with the value and a count.</li>
  <li>A dictionary-based method replaces repeated words or patterns with shorter codes and stores the dictionary alongside.</li>
  <li>Lossy methods reduce colour depth, reduce resolution or remove frequencies, and the data is permanently altered.</li>
  <li>Lossy is acceptable for photographs and streaming audio and unacceptable for text, code or medical images.</li>
  <li>Run-length encoding of AAAAABBBCC is 5A3B2C, and it is useless where values rarely repeat.</li>
</ul>

<h3>9. Worked example</h3>
<p>A 24-bit colour image is 800 pixels wide and 600 pixels high. Calculate its file size in bytes and in mebibytes, then state the effect of compressing it to 8 bits per pixel.</p>
<p>The number of pixels is 800 × 600 = 480 000, and each costs 24 bits, so the file is 480 000 × 24 = 11 520 000 bits. Dividing by 8 gives 1 440 000 bytes, and dividing by 1 048 576 gives 1.37 MiB.</p>
<p>At 8 bits per pixel the same image is 480 000 bytes, which is 0.46 MiB, exactly one third of the size. The trade is colour: 256 colours instead of about 16.7 million, so a gradient will show banding. That is lossy, and a compression question that asks whether the original can be recovered is asking you to say so.</p>
<p>Now the binary side. Convert 47 into binary and into hexadecimal, and show the check. 47 = 32 + 8 + 4 + 2 + 1, so 00101111 in eight bits. Grouping in fours gives 0010 1111, which is 2F. Checking back, 2 × 16 + 15 = 47, so the conversion is consistent.</p>

<h3>10. Working with bits directly</h3>
<p>Most of this topic is about what a bit pattern means, but the exam also asks what can be done to the pattern itself, and three operations cover almost every question. A <strong>left shift</strong> by one place multiplies by 2 and a <strong>right shift</strong> divides by 2, because every bit moves to a column worth twice or half as much. A <strong>mask</strong> uses AND to keep some bits and clear the rest. A <strong>parity check</strong> counts the 1s in a byte and stores one extra bit so that the total is even or odd.</p>
<ul>
  <li>0011 0100 shifted left once is 0110 1000, which is 52 becoming 104.</li>
  <li>A left shift can overflow: 1100 0000 shifted left once loses its leading 1 and stores 1000 0000.</li>
  <li>AND with 0000 1111 keeps the low four bits of a byte and clears the high four, which is how one value can be split into two.</li>
  <li>OR with a single bit sets that bit, which is how a flag is switched on without disturbing the others.</li>
  <li>XOR with a mask reverses the bits it covers, so applying the same mask twice restores the original.</li>
  <li>A parity bit detects an odd number of flipped bits, not which bit changed, which is why it detects but cannot correct.</li>
  <li>A checksum adds the byte values and stores the total, so a corrupted transmission is likely to produce a different total.</li>
</ul>
<p>The width of the store decides what can be represented, and that is where the arithmetic meets the design. An 8-bit unsigned register holds 0 to 255; the same 8 bits interpreted as two's complement hold −128 to 127. Widening from 8 to 16 bits does not change the value, only the range, which is why a program that counts past 255 in a byte wraps to zero instead of raising an error. Audio and image formats choose their bit depth for exactly this reason: 16 bits per sample gives 65 536 possible levels, and 8 bits gives 256, so the quieter passages of a recording are where the difference is heard.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Dropping leading zeros, so 5 is written as 101 in an 8-bit register.</li>
  <li>Confusing kB with KiB, or bytes with bits, which is a factor of 8 or 1.024.</li>
  <li>Calculating image size from resolution alone and forgetting the colour depth.</li>
  <li>Forgetting the channels in a sound calculation, so stereo is reported as mono.</li>
  <li>Describing a lossy format as "compressed without losing quality".</li>
  <li>Adding hex digits as if they were denary, so A + 5 is written as 15.</li>
  <li>Assuming a left shift by one multiplies by 10 rather than by 2.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Convert 10110100 to denary. (180.)</li>
  <li>Convert 156 to hexadecimal. (9C.)</li>
  <li>Add 0110 and 1011 in binary. (10001.)</li>
  <li>State the file size in bytes of a 64 × 64 image with a colour depth of 16 bits. (8 192 bytes.)</li>
  <li>Explain why Unicode is needed as well as ASCII. (ASCII has only 128 characters, so it cannot represent other writing systems.)</li>
  <li>State one difference between lossless and lossy compression. (Lossless reconstructs the original exactly; lossy permanently discards data.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Convert between denary, binary and hexadecimal in both directions.</li>
  <li>Use the units of information and convert between bits, bytes and binary prefixes.</li>
  <li>Add and subtract binary numbers and explain overflow and shifts.</li>
  <li>Explain character encoding, including ASCII and Unicode.</li>
  <li>Calculate image and sound file sizes from resolution, colour depth, sample rate and duration.</li>
  <li>Explain lossless and lossy compression with a use for each.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Data representation$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Data representation$lit$, $lit$<h2>Data representation</h2>
<p>A computer stores everything as patterns of bits, and this topic is about how those patterns are agreed to mean a number, a letter, a colour or a sound. The eight statements in 3.3 run from number bases and the units of information through binary arithmetic and character encoding to images, sound and compression, and they are examined as calculations rather than as descriptions: convert this, add these two bytes, work out the file size, explain why the file got smaller. The method for every conversion is the same — place values in powers of the base — so the note gives the place-value table once and then reuses it, and every worked answer is checked back the other way, which is the habit that catches a dropped bit.</p>

<h3>1. Number bases</h3>
<p>A number base says how many digits are available and therefore what each position is worth. Denary uses ten digits, binary uses two, and hexadecimal uses sixteen, which is why hexadecimal needs letters for the values ten to fifteen.</p>
<table border="1">
  <tr><th>Base</th><th>Digits</th><th>Place values</th><th>Example</th></tr>
  <tr><td>Denary (base 10)</td><td>0 to 9</td><td>1, 10, 100, 1000</td><td>405</td></tr>
  <tr><td>Binary (base 2)</td><td>0 and 1</td><td>1, 2, 4, 8, 16, 32, 64, 128</td><td>1100101</td></tr>
  <tr><td>Hexadecimal (base 16)</td><td>0 to 9, A to F</td><td>1, 16, 256, 4096</td><td>2F</td></tr>
</table>
<p>Hexadecimal is used because four binary bits map exactly onto one hexadecimal digit, so a byte is always two hexadecimal digits: 1010 1111 is AF. That makes a memory address or a colour code readable without making it any shorter than it needs to be.</p>

<h3>2. Converting between bases</h3>
<p>To convert from binary to denary, add the place values where a 1 appears. To convert from denary to binary, subtract the largest place value that fits repeatedly, or divide by two and read the remainders upwards.</p>
<ul>
  <li>1101 = 8 + 4 + 0 + 1 = 13.</li>
  <li>13 in binary: 13 − 8 = 5; 5 − 4 = 1; 1 − 1 = 0, so 1101.</li>
  <li>Denary 202 in binary: 128 + 64 + 8 + 2, so 11001010.</li>
  <li>Binary to hexadecimal: group the bits in fours from the right, then convert each group. 1100 1011 is CB.</li>
  <li>Hexadecimal to denary: 2F = 2 × 16 + 15 = 47.</li>
  <li>An 8-bit byte holds 256 values, from 0 to 255, because 2⁸ = 256.</li>
</ul>
<p>Where the conversion is into a fixed width, pad on the left: 5 in an 8-bit register is 00000101, not 101, because the width is part of the answer.</p>

<h3>3. Units of information</h3>
<p>Units of information double as they grow, because each extra bit doubles the number of patterns available.</p>
<ul>
  <li>1 bit is one binary digit, 0 or 1.</li>
  <li>1 nibble is 4 bits and 1 byte is 8 bits.</li>
  <li>1 kibibyte (KiB) is 1 024 bytes; 1 mebibyte (MiB) is 1 024 KiB, which is 1 048 576 bytes.</li>
  <li>Storage is often quoted in decimal units by manufacturers, where 1 kB is 1 000 bytes, which is why a drive is smaller than its label suggests.</li>
  <li>A file size is calculated as the number of units multiplied by the bits per unit, then divided by 8 for bytes.</li>
  <li>1024 × 1024 × 1024 bytes is one gibibyte, about 1.07 billion bytes.</li>
</ul>

<h3>4. Binary arithmetic</h3>
<p>Binary addition follows the same column rules as denary, except that 1 + 1 is 10, so a carry of 1 moves to the next column. Subtraction borrows 2 rather than 10.</p>
<ul>
  <li>0101 + 0011: the right column gives 0 with carry 1; the next gives 0 with carry 1; the next gives 1; the top gives 0, so the answer is 1000, which is 8.</li>
  <li>1100 − 0101 = 0111, because borrowing 2 from the eights column leaves 8 − 5 = 3 plus the 4 already there.</li>
  <li>An overflow happens when the result needs more bits than the register holds: 11111111 + 00000001 needs 9 bits, so it stores 00000000 and flags an overflow.</li>
  <li>A left shift by one place multiplies by 2; a right shift divides by 2 and discards the bit that falls off.</li>
  <li>Two's complement represents negative numbers by inverting the bits and adding one, so 11111111 is −1 in an 8-bit register.</li>
</ul>
<p>Check a binary sum in denary: 5 + 3 = 8, and the stored answer 1000 is 8, so the carry chain worked.</p>

<h3>5. Character encoding</h3>
<p>Characters are stored as codes, and a character set is the agreed table that maps a character to a number.</p>
<ul>
  <li>ASCII uses 7 bits for 128 characters, covering the English alphabet, digits and common symbols.</li>
  <li>Extended ASCII uses 8 bits for 256 characters.</li>
  <li>Unicode uses 16 bits or more and covers every writing system, which is why an emoji or an Arabic letter can be stored.</li>
  <li>The character "A" is code 65 in ASCII, so its binary is 01000001.</li>
  <li>A string of n characters takes n bytes in ASCII and 2n bytes in a 16-bit Unicode encoding.</li>
  <li>A font is separate from the code: the code says which character, the font says what it looks like.</li>
  <li>where B is a byte of eight bits and b is a single bit, so the byte count is the bit count divided by 8.</li>
</ul>

<h3>6. Representing images</h3>
<p>An image is a grid of pixels, and each pixel stores a colour code. The number of bits per pixel is the colour depth, and it decides how many colours are available.</p>
<ul>
  <li>A 1-bit image has two colours; 8 bits give 256 colours; 24 bits give about 16.7 million.</li>
  <li>File size in bits is width × height × colour depth, so a 100 × 200 image at 8 bits is 160 000 bits, or 20 000 bytes.</li>
  <li>Resolution is the number of pixels; a higher resolution at the same size shows more detail and takes more storage.</li>
  <li>Metadata is the extra data stored with the image — width, height, colour depth — and it is needed to interpret the pixels.</li>
  <li>Increasing colour depth improves the number of colours but not the sharpness, which is a resolution property.</li>
</ul>

<h3>7. Representing sound</h3>
<p>Sound is a continuous wave, and storing it means sampling the wave at intervals and recording each sample's height as a number.</p>
<ul>
  <li>The sample rate is how many samples are taken per second, measured in hertz.</li>
  <li>The bit depth is how many bits each sample uses, which sets the number of possible volumes.</li>
  <li>File size in bits is sample rate × bit depth × duration × channels.</li>
  <li>One minute of mono audio at 44 100 Hz and 16 bits is 44 100 × 16 × 60 = 42 336 000 bits, about 5.3 MB.</li>
  <li>A higher sample rate and bit depth give a more faithful recording and a larger file; this is the trade-off every audio format makes.</li>
</ul>

<h3>8. Data compression</h3>
<p>Compression reduces file size. Lossless compression reconstructs the original exactly; lossy compression discards data that the eye or ear is unlikely to miss.</p>
<ul>
  <li>Lossless methods include run-length encoding, which replaces a repeated value with the value and a count.</li>
  <li>A dictionary-based method replaces repeated words or patterns with shorter codes and stores the dictionary alongside.</li>
  <li>Lossy methods reduce colour depth, reduce resolution or remove frequencies, and the data is permanently altered.</li>
  <li>Lossy is acceptable for photographs and streaming audio and unacceptable for text, code or medical images.</li>
  <li>Run-length encoding of AAAAABBBCC is 5A3B2C, and it is useless where values rarely repeat.</li>
</ul>

<h3>9. Worked example</h3>
<p>A 24-bit colour image is 800 pixels wide and 600 pixels high. Calculate its file size in bytes and in mebibytes, then state the effect of compressing it to 8 bits per pixel.</p>
<p>The number of pixels is 800 × 600 = 480 000, and each costs 24 bits, so the file is 480 000 × 24 = 11 520 000 bits. Dividing by 8 gives 1 440 000 bytes, and dividing by 1 048 576 gives 1.37 MiB.</p>
<p>At 8 bits per pixel the same image is 480 000 bytes, which is 0.46 MiB, exactly one third of the size. The trade is colour: 256 colours instead of about 16.7 million, so a gradient will show banding. That is lossy, and a compression question that asks whether the original can be recovered is asking you to say so.</p>
<p>Now the binary side. Convert 47 into binary and into hexadecimal, and show the check. 47 = 32 + 8 + 4 + 2 + 1, so 00101111 in eight bits. Grouping in fours gives 0010 1111, which is 2F. Checking back, 2 × 16 + 15 = 47, so the conversion is consistent.</p>

<h3>10. Working with bits directly</h3>
<p>Most of this topic is about what a bit pattern means, but the exam also asks what can be done to the pattern itself, and three operations cover almost every question. A <strong>left shift</strong> by one place multiplies by 2 and a <strong>right shift</strong> divides by 2, because every bit moves to a column worth twice or half as much. A <strong>mask</strong> uses AND to keep some bits and clear the rest. A <strong>parity check</strong> counts the 1s in a byte and stores one extra bit so that the total is even or odd.</p>
<ul>
  <li>0011 0100 shifted left once is 0110 1000, which is 52 becoming 104.</li>
  <li>A left shift can overflow: 1100 0000 shifted left once loses its leading 1 and stores 1000 0000.</li>
  <li>AND with 0000 1111 keeps the low four bits of a byte and clears the high four, which is how one value can be split into two.</li>
  <li>OR with a single bit sets that bit, which is how a flag is switched on without disturbing the others.</li>
  <li>XOR with a mask reverses the bits it covers, so applying the same mask twice restores the original.</li>
  <li>A parity bit detects an odd number of flipped bits, not which bit changed, which is why it detects but cannot correct.</li>
  <li>A checksum adds the byte values and stores the total, so a corrupted transmission is likely to produce a different total.</li>
</ul>
<p>The width of the store decides what can be represented, and that is where the arithmetic meets the design. An 8-bit unsigned register holds 0 to 255; the same 8 bits interpreted as two's complement hold −128 to 127. Widening from 8 to 16 bits does not change the value, only the range, which is why a program that counts past 255 in a byte wraps to zero instead of raising an error. Audio and image formats choose their bit depth for exactly this reason: 16 bits per sample gives 65 536 possible levels, and 8 bits gives 256, so the quieter passages of a recording are where the difference is heard.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Dropping leading zeros, so 5 is written as 101 in an 8-bit register.</li>
  <li>Confusing kB with KiB, or bytes with bits, which is a factor of 8 or 1.024.</li>
  <li>Calculating image size from resolution alone and forgetting the colour depth.</li>
  <li>Forgetting the channels in a sound calculation, so stereo is reported as mono.</li>
  <li>Describing a lossy format as "compressed without losing quality".</li>
  <li>Adding hex digits as if they were denary, so A + 5 is written as 15.</li>
  <li>Assuming a left shift by one multiplies by 10 rather than by 2.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Convert 10110100 to denary. (180.)</li>
  <li>Convert 156 to hexadecimal. (9C.)</li>
  <li>Add 0110 and 1011 in binary. (10001.)</li>
  <li>State the file size in bytes of a 64 × 64 image with a colour depth of 16 bits. (8 192 bytes.)</li>
  <li>Explain why Unicode is needed as well as ASCII. (ASCII has only 128 characters, so it cannot represent other writing systems.)</li>
  <li>State one difference between lossless and lossy compression. (Lossless reconstructs the original exactly; lossy permanently discards data.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Convert between denary, binary and hexadecimal in both directions.</li>
  <li>Use the units of information and convert between bits, bytes and binary prefixes.</li>
  <li>Add and subtract binary numbers and explain overflow and shifts.</li>
  <li>Explain character encoding, including ASCII and Unicode.</li>
  <li>Calculate image and sound file sizes from resolution, colour depth, sample rate and duration.</li>
  <li>Explain lossless and lossy compression with a use for each.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$computer-systems$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Computer systems</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Computer systems$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Computer systems$lit$, $lit$<h2>Computer systems</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$computer-networks$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Computer networks</h2>
<p>A network is two or more devices connected so that they can share data and resources, and almost every question in this part of 9210 comes back to a trade: a network shares a printer and a file, and it also gives an attacker one way in. The board prints this section as a single table rather than as numbered subsections, so there are no statement codes to learn — but the content is the list in that table, and the exam uses its wording: define a network, describe LAN and WAN, discuss the benefits and risks, explain topologies, name the protocols and explain network security. This note follows that order and keeps every protocol attached to what it is for, because a list of nine protocols is worth nothing without the sentence that says why each exists.</p>

<h3>1. What a network is, and why build one</h3>
<p>A network connects devices so that they can communicate and share resources. It can be as small as two computers and a printer in a room, or as large as the internet.</p>
<ul>
  <li><strong>Benefits</strong>: shared hardware such as printers and storage, shared software and data, central backup, communication between users, and remote access.</li>
  <li><strong>Risks</strong>: a single point of failure, malware spreading from one machine to all, unauthorised access, and the cost and skill needed to administer it.</li>
  <li>A network needs hardware to connect it — a network interface card, cabling or a wireless access point, and often a switch or router.</li>
  <li>Central storage makes backup and version control possible, which is the practical answer to "one benefit of a network" in a business context.</li>
  <li>The bigger the network, the more the risks matter: one infected laptop on a school network can reach the file server.</li>
</ul>

<h3>2. LAN and WAN</h3>
<p>A local area network covers a small geographical area and is usually owned and controlled by one organisation; a wide area network covers a large geographical area and is usually under collective or distributed ownership.</p>
<table border="1">
  <tr><th>Feature</th><th>LAN</th><th>WAN</th></tr>
  <tr><td>Area covered</td><td>A room, a building, a campus</td><td>A city, a country, the world</td></tr>
  <tr><td>Ownership</td><td>One person or organisation</td><td>Collective or distributed</td></tr>
  <tr><td>Example</td><td>A school network</td><td>The internet</td></tr>
  <tr><td>Typical connection</td><td>Ethernet cable or Wi-Fi</td><td>Leased line, fibre, satellite</td></tr>
</table>
<p>The internet is the largest WAN and is not owned by anyone; the World Wide Web is a service that runs on it, which is a distinction the exam likes to test.</p>

<h3>3. Wired and wireless</h3>
<p>A wired network uses cables; a wireless network uses radio waves through an access point. Each has a place, and the answer to "which is better" always depends on the context.</p>
<ul>
  <li>Copper cable is cheap and carries electrical signals; fibre optic cable carries light, is faster over long distances and is immune to electrical interference.</li>
  <li>Wired connections are faster, more stable and harder to intercept without physical access.</li>
  <li>Wireless connections allow movement and avoid the cost of cabling, which is why phones and laptops use them.</li>
  <li>Wireless signals weaken with distance and can be blocked by walls, and they can be intercepted by anyone in range.</li>
  <li>A wireless network needs a WAP, a network interface card that supports wireless, and encryption such as WPA2 or WPA3.</li>
</ul>

<h3>4. Topologies</h3>
<p>A topology is the arrangement of the connections. The specification names star and bus, and a star is what almost every modern LAN uses.</p>
<ul>
  <li>In a <strong>star</strong> topology every device connects to a central switch or hub; a failure of one cable affects one device, but a failure of the central device stops the network.</li>
  <li>In a <strong>bus</strong> topology all devices share one backbone cable; a break in the backbone stops the network, and performance falls as traffic grows.</li>
  <li>A star is easy to add to and easy to diagnose, because each device has its own link.</li>
  <li>A bus needs less cable, which is its only real advantage.</li>
  <li>The exam asks for the shape, the effect of a failure and the cost of cabling, so be ready to compare on those three.</li>
</ul>

<h3>5. Protocols</h3>
<p>A protocol is a set of rules that govern how data is transmitted and received by devices. Each protocol exists to solve one problem, and knowing the problem is what makes the name worth remembering.</p>
<ul>
  <li><strong>Ethernet</strong> is a family of protocols for wired local networks, not a single protocol.</li>
  <li><strong>Wi-Fi</strong> is a family of protocols for wireless local networks; the generic term for such a network is WLAN, and Wi-Fi is a trademark.</li>
  <li><strong>TCP</strong> breaks data into packets, reassembles them and requests retransmission of lost ones.</li>
  <li><strong>IP</strong> addresses and routes packets between networks.</li>
  <li><strong>UDP</strong> sends packets without confirming delivery, which suits streaming and games where speed matters more than a lost frame.</li>
  <li><strong>HTTP</strong> transfers web pages and <strong>HTTPS</strong> is HTTP encrypted with TLS.</li>
  <li><strong>FTP</strong> transfers files, and the email protocols are <strong>SMTP</strong> for sending, <strong>IMAP</strong> for reading mail on the server and <strong>POP3</strong> for downloading it.</li>
</ul>
<p>The reason there are nine protocols rather than one is that they operate at different levels and solve different problems. A message is split into packets, each packet is addressed so that it can be routed independently, and the packets may take different paths and arrive out of order — which is exactly why a protocol is needed to reassemble them and to ask for the missing ones again. A lost packet in a file download must be retransmitted; a lost frame in a video call is better skipped, which is the distinction between TCP and UDP in one sentence.</p>

<h3>6. Network security</h3>
<p>Security on a network is layered: authenticate the user, encrypt the traffic, and limit what each user can reach.</p>
<ul>
  <li><strong>User authentication</strong>: a username and password, ideally with two-factor authentication.</li>
  <li><strong>Encryption</strong>: WPA2 or WPA3 on wireless, and HTTPS or a VPN on the wider network.</li>
  <li><strong>Firewall</strong>: filters incoming and outgoing traffic by rule.</li>
  <li><strong>MAC address filtering</strong>: allows only listed devices, which stops casual access but is easy to spoof.</li>
  <li><strong>Access levels</strong>: each user sees only the files their role needs.</li>
  <li><strong>SSID hiding</strong>: stops the network appearing in a list, which is not a security control on its own.</li>
  <li><strong>Physical security</strong>: lock the server room and the switch cabinets, because a network is only as secure as its ports.</li>
</ul>

<h3>7. Worked example</h3>
<p>A school wants to connect three buildings. Each building has 40 computers and a printer, and students use laptops that move between rooms. Recommend a topology and a mix of connections, and justify each choice with one benefit and one risk.</p>
<p>Use a star topology in each building, with a switch in a cabinet, and connect the three switches to a central router. A star is chosen because a faulty cable takes out one computer rather than the building, and the risk is that the central switch is a single point of failure — so the cabinet is locked and the switch is on a UPS.</p>
<p>Use wired Ethernet for the 40 fixed computers and the printers, because it is faster and more stable and harder to intercept. Use wireless access points for the student laptops, because they move and cabling every room is wasteful; the risk is that the signal reaches outside the building, so the network uses WPA3 and the access points are turned down to cover only the rooms.</p>
<p>Now the protocol side. A student opens a web page: HTTPS carries the request and the response, TCP splits it into packets and reassembles them, IP routes each packet across the school network and the internet, and Ethernet or Wi-Fi carries the packets over the local link. Naming which protocol does which, in that order, is what a six-mark question on "how the page is delivered" is looking for.</p>

<h3>8. Packets, addressing and the internet</h3>
<p>Data does not travel across a network in one piece. It is split into <strong>packets</strong>, each carrying a header with the sender and destination addresses, a sequence number and a check value, and each packet is routed independently. That is why a large file can arrive with its packets out of order and still be reassembled correctly, and why one lost packet costs a retransmission rather than the whole file.</p>
<ul>
  <li>Packet switching shares the network: many messages use the same links at once, interleaved, rather than reserving a line for one conversation.</li>
  <li>An <strong>IP address</strong> identifies a device's location on a network and can change when it joins a different network.</li>
  <li>A <strong>MAC address</strong> is fixed in the network interface and identifies the hardware on the local link, which is why filtering by MAC is only a local control.</li>
  <li><strong>DNS</strong> translates a domain name into an IP address, so a browser can reach a server whose address nobody memorised.</li>
  <li><strong>DHCP</strong> hands a device its IP address, subnet mask and gateway automatically when it joins.</li>
  <li>A <strong>router</strong> forwards packets between networks and chooses the next hop; a <strong>switch</strong> forwards frames between devices on the same network.</li>
  <li>An <strong>ISP</strong> provides the connection from a LAN to the wider internet, which is the boundary where a home network becomes a WAN.</li>
</ul>
<p>Tracing one request shows how the pieces fit. A student types a domain name; the device asks DNS for the address; DHCP has already given it an address and a gateway; the request is split into packets and sent to the router; the router forwards each packet towards the ISP; the packets cross several networks, arriving by different routes; the server reassembles them, and the response follows the same path back. Naming that sequence, with the protocol responsible for each step, is what a long "describe how the page is delivered" question is actually asking for.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Saying the internet and the World Wide Web are the same thing.</li>
  <li>Describing a WAN as "a big LAN" without mentioning ownership or geographical area.</li>
  <li>Listing protocols without saying what each is for.</li>
  <li>Claiming a wireless network is more secure because there are no cables to tap.</li>
  <li>Confusing a switch (within a network) with a router (between networks).</li>
  <li>Giving only benefits or only risks when the question says "discuss".</li>
  <li>Saying MAC filtering secures a network, when a MAC address is easy to clone.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a computer network. (Two or more devices connected to share data and resources.)</li>
  <li>State two differences between a LAN and a WAN. (Area covered and ownership.)</li>
  <li>Describe one benefit and one risk of a school network. (Shared printers and files; malware can spread to every machine.)</li>
  <li>Explain why fibre optic cable is used between buildings. (It carries data faster over distance and is not affected by electrical interference.)</li>
  <li>State the purpose of TCP and of IP. (TCP splits and reassembles packets and retransmits lost ones; IP addresses and routes packets.)</li>
  <li>Explain one method of securing a wireless network. (WPA3 encryption means intercepted traffic cannot be read without the key.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Define a network and give benefits and risks.</li>
  <li>Compare LAN and WAN by area, ownership and example.</li>
  <li>Compare wired and wireless connections, including cable types.</li>
  <li>Describe star and bus topologies, including the effect of a failure.</li>
  <li>Name the common protocols and state what each is for.</li>
  <li>Explain the methods used to secure a network.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Computer networks$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Computer networks$lit$, $lit$<h2>Computer networks</h2>
<p>A network is two or more devices connected so that they can share data and resources, and almost every question in this part of 9210 comes back to a trade: a network shares a printer and a file, and it also gives an attacker one way in. The board prints this section as a single table rather than as numbered subsections, so there are no statement codes to learn — but the content is the list in that table, and the exam uses its wording: define a network, describe LAN and WAN, discuss the benefits and risks, explain topologies, name the protocols and explain network security. This note follows that order and keeps every protocol attached to what it is for, because a list of nine protocols is worth nothing without the sentence that says why each exists.</p>

<h3>1. What a network is, and why build one</h3>
<p>A network connects devices so that they can communicate and share resources. It can be as small as two computers and a printer in a room, or as large as the internet.</p>
<ul>
  <li><strong>Benefits</strong>: shared hardware such as printers and storage, shared software and data, central backup, communication between users, and remote access.</li>
  <li><strong>Risks</strong>: a single point of failure, malware spreading from one machine to all, unauthorised access, and the cost and skill needed to administer it.</li>
  <li>A network needs hardware to connect it — a network interface card, cabling or a wireless access point, and often a switch or router.</li>
  <li>Central storage makes backup and version control possible, which is the practical answer to "one benefit of a network" in a business context.</li>
  <li>The bigger the network, the more the risks matter: one infected laptop on a school network can reach the file server.</li>
</ul>

<h3>2. LAN and WAN</h3>
<p>A local area network covers a small geographical area and is usually owned and controlled by one organisation; a wide area network covers a large geographical area and is usually under collective or distributed ownership.</p>
<table border="1">
  <tr><th>Feature</th><th>LAN</th><th>WAN</th></tr>
  <tr><td>Area covered</td><td>A room, a building, a campus</td><td>A city, a country, the world</td></tr>
  <tr><td>Ownership</td><td>One person or organisation</td><td>Collective or distributed</td></tr>
  <tr><td>Example</td><td>A school network</td><td>The internet</td></tr>
  <tr><td>Typical connection</td><td>Ethernet cable or Wi-Fi</td><td>Leased line, fibre, satellite</td></tr>
</table>
<p>The internet is the largest WAN and is not owned by anyone; the World Wide Web is a service that runs on it, which is a distinction the exam likes to test.</p>

<h3>3. Wired and wireless</h3>
<p>A wired network uses cables; a wireless network uses radio waves through an access point. Each has a place, and the answer to "which is better" always depends on the context.</p>
<ul>
  <li>Copper cable is cheap and carries electrical signals; fibre optic cable carries light, is faster over long distances and is immune to electrical interference.</li>
  <li>Wired connections are faster, more stable and harder to intercept without physical access.</li>
  <li>Wireless connections allow movement and avoid the cost of cabling, which is why phones and laptops use them.</li>
  <li>Wireless signals weaken with distance and can be blocked by walls, and they can be intercepted by anyone in range.</li>
  <li>A wireless network needs a WAP, a network interface card that supports wireless, and encryption such as WPA2 or WPA3.</li>
</ul>

<h3>4. Topologies</h3>
<p>A topology is the arrangement of the connections. The specification names star and bus, and a star is what almost every modern LAN uses.</p>
<ul>
  <li>In a <strong>star</strong> topology every device connects to a central switch or hub; a failure of one cable affects one device, but a failure of the central device stops the network.</li>
  <li>In a <strong>bus</strong> topology all devices share one backbone cable; a break in the backbone stops the network, and performance falls as traffic grows.</li>
  <li>A star is easy to add to and easy to diagnose, because each device has its own link.</li>
  <li>A bus needs less cable, which is its only real advantage.</li>
  <li>The exam asks for the shape, the effect of a failure and the cost of cabling, so be ready to compare on those three.</li>
</ul>

<h3>5. Protocols</h3>
<p>A protocol is a set of rules that govern how data is transmitted and received by devices. Each protocol exists to solve one problem, and knowing the problem is what makes the name worth remembering.</p>
<ul>
  <li><strong>Ethernet</strong> is a family of protocols for wired local networks, not a single protocol.</li>
  <li><strong>Wi-Fi</strong> is a family of protocols for wireless local networks; the generic term for such a network is WLAN, and Wi-Fi is a trademark.</li>
  <li><strong>TCP</strong> breaks data into packets, reassembles them and requests retransmission of lost ones.</li>
  <li><strong>IP</strong> addresses and routes packets between networks.</li>
  <li><strong>UDP</strong> sends packets without confirming delivery, which suits streaming and games where speed matters more than a lost frame.</li>
  <li><strong>HTTP</strong> transfers web pages and <strong>HTTPS</strong> is HTTP encrypted with TLS.</li>
  <li><strong>FTP</strong> transfers files, and the email protocols are <strong>SMTP</strong> for sending, <strong>IMAP</strong> for reading mail on the server and <strong>POP3</strong> for downloading it.</li>
</ul>
<p>The reason there are nine protocols rather than one is that they operate at different levels and solve different problems. A message is split into packets, each packet is addressed so that it can be routed independently, and the packets may take different paths and arrive out of order — which is exactly why a protocol is needed to reassemble them and to ask for the missing ones again. A lost packet in a file download must be retransmitted; a lost frame in a video call is better skipped, which is the distinction between TCP and UDP in one sentence.</p>

<h3>6. Network security</h3>
<p>Security on a network is layered: authenticate the user, encrypt the traffic, and limit what each user can reach.</p>
<ul>
  <li><strong>User authentication</strong>: a username and password, ideally with two-factor authentication.</li>
  <li><strong>Encryption</strong>: WPA2 or WPA3 on wireless, and HTTPS or a VPN on the wider network.</li>
  <li><strong>Firewall</strong>: filters incoming and outgoing traffic by rule.</li>
  <li><strong>MAC address filtering</strong>: allows only listed devices, which stops casual access but is easy to spoof.</li>
  <li><strong>Access levels</strong>: each user sees only the files their role needs.</li>
  <li><strong>SSID hiding</strong>: stops the network appearing in a list, which is not a security control on its own.</li>
  <li><strong>Physical security</strong>: lock the server room and the switch cabinets, because a network is only as secure as its ports.</li>
</ul>

<h3>7. Worked example</h3>
<p>A school wants to connect three buildings. Each building has 40 computers and a printer, and students use laptops that move between rooms. Recommend a topology and a mix of connections, and justify each choice with one benefit and one risk.</p>
<p>Use a star topology in each building, with a switch in a cabinet, and connect the three switches to a central router. A star is chosen because a faulty cable takes out one computer rather than the building, and the risk is that the central switch is a single point of failure — so the cabinet is locked and the switch is on a UPS.</p>
<p>Use wired Ethernet for the 40 fixed computers and the printers, because it is faster and more stable and harder to intercept. Use wireless access points for the student laptops, because they move and cabling every room is wasteful; the risk is that the signal reaches outside the building, so the network uses WPA3 and the access points are turned down to cover only the rooms.</p>
<p>Now the protocol side. A student opens a web page: HTTPS carries the request and the response, TCP splits it into packets and reassembles them, IP routes each packet across the school network and the internet, and Ethernet or Wi-Fi carries the packets over the local link. Naming which protocol does which, in that order, is what a six-mark question on "how the page is delivered" is looking for.</p>

<h3>8. Packets, addressing and the internet</h3>
<p>Data does not travel across a network in one piece. It is split into <strong>packets</strong>, each carrying a header with the sender and destination addresses, a sequence number and a check value, and each packet is routed independently. That is why a large file can arrive with its packets out of order and still be reassembled correctly, and why one lost packet costs a retransmission rather than the whole file.</p>
<ul>
  <li>Packet switching shares the network: many messages use the same links at once, interleaved, rather than reserving a line for one conversation.</li>
  <li>An <strong>IP address</strong> identifies a device's location on a network and can change when it joins a different network.</li>
  <li>A <strong>MAC address</strong> is fixed in the network interface and identifies the hardware on the local link, which is why filtering by MAC is only a local control.</li>
  <li><strong>DNS</strong> translates a domain name into an IP address, so a browser can reach a server whose address nobody memorised.</li>
  <li><strong>DHCP</strong> hands a device its IP address, subnet mask and gateway automatically when it joins.</li>
  <li>A <strong>router</strong> forwards packets between networks and chooses the next hop; a <strong>switch</strong> forwards frames between devices on the same network.</li>
  <li>An <strong>ISP</strong> provides the connection from a LAN to the wider internet, which is the boundary where a home network becomes a WAN.</li>
</ul>
<p>Tracing one request shows how the pieces fit. A student types a domain name; the device asks DNS for the address; DHCP has already given it an address and a gateway; the request is split into packets and sent to the router; the router forwards each packet towards the ISP; the packets cross several networks, arriving by different routes; the server reassembles them, and the response follows the same path back. Naming that sequence, with the protocol responsible for each step, is what a long "describe how the page is delivered" question is actually asking for.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Saying the internet and the World Wide Web are the same thing.</li>
  <li>Describing a WAN as "a big LAN" without mentioning ownership or geographical area.</li>
  <li>Listing protocols without saying what each is for.</li>
  <li>Claiming a wireless network is more secure because there are no cables to tap.</li>
  <li>Confusing a switch (within a network) with a router (between networks).</li>
  <li>Giving only benefits or only risks when the question says "discuss".</li>
  <li>Saying MAC filtering secures a network, when a MAC address is easy to clone.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a computer network. (Two or more devices connected to share data and resources.)</li>
  <li>State two differences between a LAN and a WAN. (Area covered and ownership.)</li>
  <li>Describe one benefit and one risk of a school network. (Shared printers and files; malware can spread to every machine.)</li>
  <li>Explain why fibre optic cable is used between buildings. (It carries data faster over distance and is not affected by electrical interference.)</li>
  <li>State the purpose of TCP and of IP. (TCP splits and reassembles packets and retransmits lost ones; IP addresses and routes packets.)</li>
  <li>Explain one method of securing a wireless network. (WPA3 encryption means intercepted traffic cannot be read without the key.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Define a network and give benefits and risks.</li>
  <li>Compare LAN and WAN by area, ownership and example.</li>
  <li>Compare wired and wireless connections, including cable types.</li>
  <li>Describe star and bus topologies, including the effect of a failure.</li>
  <li>Name the common protocols and state what each is for.</li>
  <li>Explain the methods used to secure a network.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$cyber-security$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Cyber security</h2>
<p>Cyber security is the set of measures taken to protect systems, networks and data from attack, and the two statements in 3.6 ask for it in both directions: name the threats, then name the methods to detect and prevent them. That pairing is how the marks are awarded, so this note never lists a threat without the control that answers it. The threats here are social as often as technical — a phishing email needs no exploit at all — and the most common control in the whole topic is the least glamorous one: keep software patched, and make a copy of the data somewhere the attacker cannot reach. The worked example at the end is a small incident report, because that is the shape of the longer question.</p>

<h3>1. What makes a system vulnerable</h3>
<p>A vulnerability is a weakness that an attacker can use. Most of them come from one of four places: unpatched software, weak or reused credentials, a careless user, and a configuration that exposes something it should not.</p>
<ul>
  <li>Out-of-date software keeps a known flaw that the vendor has already fixed.</li>
  <li>Weak passwords and reused passwords turn one breach into many.</li>
  <li>Social engineering persuades a person to hand over access that no exploit could take.</li>
  <li>Default settings — an unchanged router password, an open port — are the easiest entry points.</li>
  <li>Insider threats come from someone with legitimate access, which is why access levels matter as much as firewalls.</li>
</ul>

<h3>2. Cyber security threats</h3>
<p>The specification's threat list is best learned as a set of mechanisms rather than as a set of names, because the exam describes a scenario and asks which threat it is.</p>
<ul>
  <li><strong>Malware</strong> is software written to cause harm: a virus attaches to a file, a worm spreads by itself across a network, a trojan disguises itself as useful software, and spyware records what the user does.</li>
  <li><strong>Ransomware</strong> encrypts the victim's files and demands payment for the key, which is why an offline backup is the only reliable answer.</li>
  <li><strong>Phishing</strong> is a fraudulent message that persuades the recipient to reveal credentials or open an attachment; <strong>spear phishing</strong> targets one person with detail that makes it convincing.</li>
  <li><strong>Social engineering</strong> is the same idea without the email: a phone call from "IT" asking for a password, or a tailgater following staff through a door.</li>
  <li><strong>Brute force</strong> tries every password; a <strong>dictionary attack</strong> tries common words first.</li>
  <li><strong>Denial of service</strong> floods a service with traffic so that legitimate users cannot reach it; a distributed denial of service uses many machines.</li>
  <li><strong>SQL injection</strong> puts SQL into an input field so that the query runs the attacker's code.</li>
  <li><strong>Man-in-the-middle</strong> intercepts traffic between two parties, which is what a rogue wireless access point is for.</li>
  <li><strong>Data interception</strong> and <strong>theft</strong> cover sniffing unencrypted traffic and simply stealing a laptop.</li>
</ul>

<h3>3. Detecting threats</h3>
<p>Detection is about noticing that something is wrong before the damage is complete. No single tool sees everything, which is why a security setup uses several.</p>
<ul>
  <li><strong>Anti-malware software</strong> scans files and running processes against known signatures and suspicious behaviour.</li>
  <li>A <strong>firewall</strong> logs and blocks traffic that does not match its rules, and its log is the first place to look after an incident.</li>
  <li><strong>Intrusion detection systems</strong> watch network traffic for patterns that match an attack.</li>
  <li><strong>Audit logs</strong> record who accessed what and when, which is how an insider is caught.</li>
  <li><strong>Penetration testing</strong> finds vulnerabilities deliberately, before an attacker does.</li>
  <li>Unusual behaviour — a login from a new country, a sudden spike in traffic — is what monitoring is for, and it needs a baseline to compare against.</li>
</ul>

<h3>4. Preventing threats: authentication and access</h3>
<p>Most prevention is about making the attacker prove something they cannot, and limiting what a stolen account can do.</p>
<ul>
  <li><strong>Strong passwords</strong>: length, a mix of character types, no dictionary words, and a different password for each account.</li>
  <li><strong>Two-factor authentication</strong> adds a code or a device, so a stolen password is not enough.</li>
  <li><strong>Biometrics</strong> — a fingerprint or a face — are convenient and hard to share, but cannot be changed once compromised.</li>
  <li><strong>Access levels</strong> give each user only the permissions the job needs, which limits the damage from a compromised account.</li>
  <li><strong>User education</strong> is the control that answers phishing and social engineering, and it is the one that costs least.</li>
  <li><strong>Account lockout</strong> after repeated failures defeats a brute-force attack.</li>
</ul>

<h3>5. Preventing threats: technology and process</h3>
<ul>
  <li><strong>Encryption</strong> makes intercepted data unreadable; HTTPS, WPA3 and full-disk encryption are the common forms.</li>
  <li><strong>Regular updates</strong> close the vulnerabilities that are already public.</li>
  <li><strong>Backups</strong>, kept offline and tested, are the only defence against ransomware that works.</li>
  <li><strong>Input validation and parameterised queries</strong> stop SQL injection, because the input is treated as data rather than as code.</li>
  <li><strong>Salting and hashing passwords</strong> means a stolen database does not hand over the passwords.</li>
  <li><strong>Physical security</strong> — locked rooms, cable locks, no unattended screens — covers the threats that arrive on foot.</li>
</ul>
<p>These controls are layered on purpose. The principle is called defence in depth: a firewall that is correctly configured will still be passed by a convincing email, an email filter will still be passed by a phone call, and a password policy will still be passed by an insider. Each layer assumes the one before it has already failed, and the layers are chosen so that no single mistake loses the data. That is also why the answer to "which control is most important" is always "the one that is actually used" — an untested backup is not a backup, and a security policy nobody has read is not a control.</p>

<h3>6. Worked example: an incident report</h3>
<p>An employee receives an email that appears to come from the finance director, asking for an urgent payment to a new supplier. The payment is made. Identify the threat, explain how it could have been prevented, and state two controls that would have detected it.</p>
<p>The threat is phishing, and specifically spear phishing: the message is targeted, it uses a real name and a plausible reason, and it relies on urgency to stop the recipient checking. It is also business email compromise, because the aim is a fraudulent payment rather than credentials.</p>
<p>Prevention: user education so that a change of bank details is verified by a phone call to a known number, a second authorisation for payments above a threshold, and email authentication on the domain so a spoofed sender is rejected. The control that would have stopped this particular payment is the call-back procedure, because no amount of filtering catches every convincing message.</p>
<p>Detection: the finance system's audit log would show the payment and who authorised it, and the email gateway's log would show the original message and its sender. Reviewing both after the event is what turns an incident into a lesson, and a monitoring rule on new payees would have raised the alert before the money left.</p>

<h3>7. Legislation, policy and incident response</h3>
<p>Security is not only a technical matter: the law decides what counts as an offence and what an organisation owes the people whose data it holds, and a policy decides what staff are allowed to do. The <strong>Computer Misuse Act</strong> covers unauthorised access to a computer, unauthorised access with intent to commit a further offence, and unauthorised modification of data — which is why "I was only looking" is still an offence. Data protection law requires personal data to be processed lawfully, kept for no longer than necessary, kept accurate and held securely, and it gives the individual the right to see what is held about them and to have errors corrected.</p>
<ul>
  <li>Personal data is any information that can identify a living person, including a name combined with a date of birth or an address.</li>
  <li>An acceptable use policy states what staff and students may do on the network, and it is what makes a disciplinary response possible.</li>
  <li>A backup policy states how often data is copied, where the copy is kept and how a restore is tested.</li>
  <li>A password policy is only a control if it is enforced by the system rather than recommended in a document.</li>
  <li>A data breach must be reported to the regulator within a stated period where it is likely to affect individuals, so the response procedure is written before it is needed.</li>
</ul>
<p>When an incident does happen, the response follows the same five steps whatever the threat. <strong>Contain</strong> it — isolate the machine from the network rather than switching it off, because the memory holds evidence. <strong>Assess</strong> what was accessed and how. <strong>Report</strong> it to whoever the policy names, and to the regulator if personal data is involved. <strong>Recover</strong> from a known-good backup and change the credentials that may have been exposed. <strong>Review</strong> the logs and close the weakness that allowed it. The review is the step that is usually skipped and the only one that stops the same incident happening twice.</p>

<h3>8. Typical mistakes</h3>
<ul>
  <li>Listing threats without the matching control, when the question asks for both.</li>
  <li>Confusing a virus with a worm: a worm spreads by itself, a virus needs a host file and a user action.</li>
  <li>Describing a firewall as antivirus, or antivirus as a firewall.</li>
  <li>Saying encryption prevents data theft, when it prevents the data being read.</li>
  <li>Treating a password policy as sufficient against phishing, which does not need the password to be weak.</li>
  <li>Forgetting backups in a ransomware answer, which is the only control that restores the data.</li>
  <li>Calling a denial of service an attempt to steal data.</li>
</ul>

<h3>9. Exam-style questions</h3>
<ol>
  <li>Define the term phishing. (A fraudulent message that persuades the recipient to reveal information or open malicious software.)</li>
  <li>State two methods of preventing unauthorised access to a network. (Strong passwords with two-factor authentication; access levels.)</li>
  <li>Explain how a firewall helps to protect a network. (It filters traffic by rule and blocks connections that are not permitted.)</li>
  <li>Explain why regular backups are important against ransomware. (The encrypted files can be restored from a copy the attacker could not reach.)</li>
  <li>Describe how SQL injection works and one way to prevent it. (Input containing SQL is run as part of the query; parameterised queries treat it as data.)</li>
  <li>State one weakness of biometric authentication. (It cannot be changed if compromised.)</li>
</ol>

<h3>10. Revision checklist</h3>
<ul>
  <li>Name and describe the main cyber security threats.</li>
  <li>Explain social engineering and why user education is a control.</li>
  <li>Describe the methods used to detect an attack.</li>
  <li>Describe the methods used to prevent an attack, including authentication, encryption, updates and backups.</li>
  <li>Match each threat to the control that answers it.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Cyber security$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Cyber security$lit$, $lit$<h2>Cyber security</h2>
<p>Cyber security is the set of measures taken to protect systems, networks and data from attack, and the two statements in 3.6 ask for it in both directions: name the threats, then name the methods to detect and prevent them. That pairing is how the marks are awarded, so this note never lists a threat without the control that answers it. The threats here are social as often as technical — a phishing email needs no exploit at all — and the most common control in the whole topic is the least glamorous one: keep software patched, and make a copy of the data somewhere the attacker cannot reach. The worked example at the end is a small incident report, because that is the shape of the longer question.</p>

<h3>1. What makes a system vulnerable</h3>
<p>A vulnerability is a weakness that an attacker can use. Most of them come from one of four places: unpatched software, weak or reused credentials, a careless user, and a configuration that exposes something it should not.</p>
<ul>
  <li>Out-of-date software keeps a known flaw that the vendor has already fixed.</li>
  <li>Weak passwords and reused passwords turn one breach into many.</li>
  <li>Social engineering persuades a person to hand over access that no exploit could take.</li>
  <li>Default settings — an unchanged router password, an open port — are the easiest entry points.</li>
  <li>Insider threats come from someone with legitimate access, which is why access levels matter as much as firewalls.</li>
</ul>

<h3>2. Cyber security threats</h3>
<p>The specification's threat list is best learned as a set of mechanisms rather than as a set of names, because the exam describes a scenario and asks which threat it is.</p>
<ul>
  <li><strong>Malware</strong> is software written to cause harm: a virus attaches to a file, a worm spreads by itself across a network, a trojan disguises itself as useful software, and spyware records what the user does.</li>
  <li><strong>Ransomware</strong> encrypts the victim's files and demands payment for the key, which is why an offline backup is the only reliable answer.</li>
  <li><strong>Phishing</strong> is a fraudulent message that persuades the recipient to reveal credentials or open an attachment; <strong>spear phishing</strong> targets one person with detail that makes it convincing.</li>
  <li><strong>Social engineering</strong> is the same idea without the email: a phone call from "IT" asking for a password, or a tailgater following staff through a door.</li>
  <li><strong>Brute force</strong> tries every password; a <strong>dictionary attack</strong> tries common words first.</li>
  <li><strong>Denial of service</strong> floods a service with traffic so that legitimate users cannot reach it; a distributed denial of service uses many machines.</li>
  <li><strong>SQL injection</strong> puts SQL into an input field so that the query runs the attacker's code.</li>
  <li><strong>Man-in-the-middle</strong> intercepts traffic between two parties, which is what a rogue wireless access point is for.</li>
  <li><strong>Data interception</strong> and <strong>theft</strong> cover sniffing unencrypted traffic and simply stealing a laptop.</li>
</ul>

<h3>3. Detecting threats</h3>
<p>Detection is about noticing that something is wrong before the damage is complete. No single tool sees everything, which is why a security setup uses several.</p>
<ul>
  <li><strong>Anti-malware software</strong> scans files and running processes against known signatures and suspicious behaviour.</li>
  <li>A <strong>firewall</strong> logs and blocks traffic that does not match its rules, and its log is the first place to look after an incident.</li>
  <li><strong>Intrusion detection systems</strong> watch network traffic for patterns that match an attack.</li>
  <li><strong>Audit logs</strong> record who accessed what and when, which is how an insider is caught.</li>
  <li><strong>Penetration testing</strong> finds vulnerabilities deliberately, before an attacker does.</li>
  <li>Unusual behaviour — a login from a new country, a sudden spike in traffic — is what monitoring is for, and it needs a baseline to compare against.</li>
</ul>

<h3>4. Preventing threats: authentication and access</h3>
<p>Most prevention is about making the attacker prove something they cannot, and limiting what a stolen account can do.</p>
<ul>
  <li><strong>Strong passwords</strong>: length, a mix of character types, no dictionary words, and a different password for each account.</li>
  <li><strong>Two-factor authentication</strong> adds a code or a device, so a stolen password is not enough.</li>
  <li><strong>Biometrics</strong> — a fingerprint or a face — are convenient and hard to share, but cannot be changed once compromised.</li>
  <li><strong>Access levels</strong> give each user only the permissions the job needs, which limits the damage from a compromised account.</li>
  <li><strong>User education</strong> is the control that answers phishing and social engineering, and it is the one that costs least.</li>
  <li><strong>Account lockout</strong> after repeated failures defeats a brute-force attack.</li>
</ul>

<h3>5. Preventing threats: technology and process</h3>
<ul>
  <li><strong>Encryption</strong> makes intercepted data unreadable; HTTPS, WPA3 and full-disk encryption are the common forms.</li>
  <li><strong>Regular updates</strong> close the vulnerabilities that are already public.</li>
  <li><strong>Backups</strong>, kept offline and tested, are the only defence against ransomware that works.</li>
  <li><strong>Input validation and parameterised queries</strong> stop SQL injection, because the input is treated as data rather than as code.</li>
  <li><strong>Salting and hashing passwords</strong> means a stolen database does not hand over the passwords.</li>
  <li><strong>Physical security</strong> — locked rooms, cable locks, no unattended screens — covers the threats that arrive on foot.</li>
</ul>
<p>These controls are layered on purpose. The principle is called defence in depth: a firewall that is correctly configured will still be passed by a convincing email, an email filter will still be passed by a phone call, and a password policy will still be passed by an insider. Each layer assumes the one before it has already failed, and the layers are chosen so that no single mistake loses the data. That is also why the answer to "which control is most important" is always "the one that is actually used" — an untested backup is not a backup, and a security policy nobody has read is not a control.</p>

<h3>6. Worked example: an incident report</h3>
<p>An employee receives an email that appears to come from the finance director, asking for an urgent payment to a new supplier. The payment is made. Identify the threat, explain how it could have been prevented, and state two controls that would have detected it.</p>
<p>The threat is phishing, and specifically spear phishing: the message is targeted, it uses a real name and a plausible reason, and it relies on urgency to stop the recipient checking. It is also business email compromise, because the aim is a fraudulent payment rather than credentials.</p>
<p>Prevention: user education so that a change of bank details is verified by a phone call to a known number, a second authorisation for payments above a threshold, and email authentication on the domain so a spoofed sender is rejected. The control that would have stopped this particular payment is the call-back procedure, because no amount of filtering catches every convincing message.</p>
<p>Detection: the finance system's audit log would show the payment and who authorised it, and the email gateway's log would show the original message and its sender. Reviewing both after the event is what turns an incident into a lesson, and a monitoring rule on new payees would have raised the alert before the money left.</p>

<h3>7. Legislation, policy and incident response</h3>
<p>Security is not only a technical matter: the law decides what counts as an offence and what an organisation owes the people whose data it holds, and a policy decides what staff are allowed to do. The <strong>Computer Misuse Act</strong> covers unauthorised access to a computer, unauthorised access with intent to commit a further offence, and unauthorised modification of data — which is why "I was only looking" is still an offence. Data protection law requires personal data to be processed lawfully, kept for no longer than necessary, kept accurate and held securely, and it gives the individual the right to see what is held about them and to have errors corrected.</p>
<ul>
  <li>Personal data is any information that can identify a living person, including a name combined with a date of birth or an address.</li>
  <li>An acceptable use policy states what staff and students may do on the network, and it is what makes a disciplinary response possible.</li>
  <li>A backup policy states how often data is copied, where the copy is kept and how a restore is tested.</li>
  <li>A password policy is only a control if it is enforced by the system rather than recommended in a document.</li>
  <li>A data breach must be reported to the regulator within a stated period where it is likely to affect individuals, so the response procedure is written before it is needed.</li>
</ul>
<p>When an incident does happen, the response follows the same five steps whatever the threat. <strong>Contain</strong> it — isolate the machine from the network rather than switching it off, because the memory holds evidence. <strong>Assess</strong> what was accessed and how. <strong>Report</strong> it to whoever the policy names, and to the regulator if personal data is involved. <strong>Recover</strong> from a known-good backup and change the credentials that may have been exposed. <strong>Review</strong> the logs and close the weakness that allowed it. The review is the step that is usually skipped and the only one that stops the same incident happening twice.</p>

<h3>8. Typical mistakes</h3>
<ul>
  <li>Listing threats without the matching control, when the question asks for both.</li>
  <li>Confusing a virus with a worm: a worm spreads by itself, a virus needs a host file and a user action.</li>
  <li>Describing a firewall as antivirus, or antivirus as a firewall.</li>
  <li>Saying encryption prevents data theft, when it prevents the data being read.</li>
  <li>Treating a password policy as sufficient against phishing, which does not need the password to be weak.</li>
  <li>Forgetting backups in a ransomware answer, which is the only control that restores the data.</li>
  <li>Calling a denial of service an attempt to steal data.</li>
</ul>

<h3>9. Exam-style questions</h3>
<ol>
  <li>Define the term phishing. (A fraudulent message that persuades the recipient to reveal information or open malicious software.)</li>
  <li>State two methods of preventing unauthorised access to a network. (Strong passwords with two-factor authentication; access levels.)</li>
  <li>Explain how a firewall helps to protect a network. (It filters traffic by rule and blocks connections that are not permitted.)</li>
  <li>Explain why regular backups are important against ransomware. (The encrypted files can be restored from a copy the attacker could not reach.)</li>
  <li>Describe how SQL injection works and one way to prevent it. (Input containing SQL is run as part of the query; parameterised queries treat it as data.)</li>
  <li>State one weakness of biometric authentication. (It cannot be changed if compromised.)</li>
</ol>

<h3>10. Revision checklist</h3>
<ul>
  <li>Name and describe the main cyber security threats.</li>
  <li>Explain social engineering and why user education is a control.</li>
  <li>Describe the methods used to detect an attack.</li>
  <li>Describe the methods used to prevent an attack, including authentication, encryption, updates and backups.</li>
  <li>Match each threat to the control that answers it.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$relational-databases-and-structured-query-language-sql$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Relational databases and structured query language (SQL)</h2>
<p>A database is an organised store of data that can be searched, sorted and updated without rewriting the whole thing, and a relational database splits that data into tables that refer to each other by key. The three statements in 3.7 are design, structure and query: what the tables and keys are, how to lay them out so that nothing is stored twice, and how to ask a question of them in structured query language. The design half is where most marks are lost, because a table that repeats a customer's address on every order is easy to draw and impossible to keep correct — so the note starts with the keys and the normalisation rule that removes the repetition, and only then writes the queries.</p>

<h3>1. Tables, records and fields</h3>
<p>A relational database is a collection of tables, each holding one kind of thing. A table has fields (columns), each with a data type, and records (rows), each describing one instance.</p>
<ul>
  <li>A field is one attribute, such as a surname or a date of birth, and its type decides what may be stored.</li>
  <li>A record is one complete set of fields, such as one student.</li>
  <li>A table should hold one entity only: students in one table, courses in another.</li>
  <li>Data types keep the data honest: a date field rejects "next Tuesday", and a number field cannot be searched alphabetically by accident.</li>
  <li>A flat file holds everything in one table, which is exactly the design a relational database is meant to replace.</li>
</ul>

<h3>2. Primary and foreign keys</h3>
<p>A primary key uniquely identifies each record in its table. A foreign key is a field in one table that is the primary key of another, and it is what makes the relationship between the two.</p>
<ul>
  <li>A primary key must be unique and must never be null, which is why a student ID beats a name.</li>
  <li>A foreign key may repeat: many orders can belong to one customer, so the customer ID appears on every order.</li>
  <li>A one-to-many relationship is the common case, and it is drawn with the "one" side holding the primary key and the "many" side holding the foreign key.</li>
  <li>A many-to-many relationship needs a linking table whose primary key is the pair of foreign keys.</li>
  <li>Referential integrity means a foreign key must point at a record that exists, so an order cannot be saved for a customer who was deleted.</li>
</ul>

<h3>3. Database design and normalisation</h3>
<p>A good design stores each fact once. Normalisation is the process of removing repeated data, and the first three normal forms are enough for this specification.</p>
<ul>
  <li>First normal form: no repeating groups and no multi-valued fields — one phone number per field, not three in a list.</li>
  <li>Second normal form: every non-key field depends on the whole primary key, not on part of it.</li>
  <li>Third normal form: no non-key field depends on another non-key field — a postcode does not belong in a table keyed by student ID if it can be derived from the address.</li>
  <li>Repeating data causes update anomalies: change an address in one order and the others still hold the old one.</li>
  <li>It also causes insertion and deletion anomalies: a new customer cannot be added without an order, and deleting the last order deletes the customer.</li>
</ul>
<table border="1">
  <tr><th>Table</th><th>Primary key</th><th>Foreign key</th><th>Holds</th></tr>
  <tr><td>Student</td><td>StudentID</td><td>none</td><td>Name, date of birth, tutor group</td></tr>
  <tr><td>Course</td><td>CourseID</td><td>none</td><td>Title, level, teacher</td></tr>
  <tr><td>Enrolment</td><td>StudentID + CourseID</td><td>StudentID, CourseID</td><td>The link between the two</td></tr>
</table>

<h3>4. Structured Query Language</h3>
<p>SQL is the language used to create, read, update and delete data in a relational database. A query names the fields it wants, the table they are in, and the condition that decides which records qualify.</p>
<pre>SELECT Surname, Forename
FROM Student
WHERE YearGroup = 10
ORDER BY Surname ASC;</pre>
<p>SELECT lists the fields, FROM names the table, WHERE filters the records and ORDER BY sorts the result. Each clause is optional except SELECT and FROM, and the semicolon ends the statement.</p>
<ul>
  <li>SELECT * returns every field, which is convenient in a console and wasteful in a program.</li>
  <li>WHERE uses =, &lt;&gt;, &lt;, &gt;, &lt;= and &gt;=, and AND, OR and NOT combine conditions.</li>
  <li>LIKE with a wildcard matches part of a value: WHERE Surname LIKE "Sm%" finds every name beginning Sm.</li>
  <li>BETWEEN tests a range, and IN tests a list: WHERE YearGroup IN (9, 10, 11).</li>
  <li>ORDER BY sorts ascending by default; DESC reverses it.</li>
  <li>COUNT, SUM, AVG, MIN and MAX summarise: SELECT COUNT(*) FROM Student WHERE YearGroup = 10.</li>
  <li>GROUP BY collects rows with the same value so an aggregate can be taken over each group.</li>
</ul>

<h3>5. Joining tables</h3>
<p>A join answers a question that spans two tables, which is the whole point of storing them separately. The join condition matches the foreign key to the primary key.</p>
<pre>SELECT Student.Surname, Course.Title
FROM Student
INNER JOIN Enrolment ON Student.StudentID = Enrolment.StudentID
INNER JOIN Course ON Enrolment.CourseID = Course.CourseID
WHERE Course.Level = 'A2';</pre>
<p>An inner join returns only the records that match on both sides. A left join keeps every record from the first table even where there is no match, which is how a query finds students with no enrolments at all.</p>

<h3>6. Changing data</h3>
<ul>
  <li>INSERT INTO Student (StudentID, Surname, YearGroup) VALUES (1042, 'Ali', 10);</li>
  <li>UPDATE Student SET YearGroup = 11 WHERE StudentID = 1042;</li>
  <li>DELETE FROM Student WHERE StudentID = 1042;</li>
  <li>An UPDATE or DELETE without a WHERE clause changes every record, which is the classic destructive mistake.</li>
  <li>A transaction groups statements so that either all of them happen or none does, which is how a half-finished transfer is avoided.</li>
</ul>
<p>Constraints are the rules the database itself enforces, and they are worth more than a validation routine because they cannot be bypassed by a different program. NOT NULL refuses a missing value, UNIQUE refuses a duplicate, CHECK refuses a value outside a stated condition, and a DEFAULT supplies one when none is given. Together with the primary and foreign keys they mean that a badly written application cannot quietly store nonsense: the insert fails and says why.</p>
<p>An index is a separate structure that lets the database find records without reading every row, rather like the index at the back of a book. It speeds up a search on the indexed field and slows down every insert, because the index must be updated too, which is why an index is added to the fields that are searched and not to all of them. A view is a saved query presented as if it were a table; it lets a report see one column of a customer record without granting access to the rest, and it is the usual answer to "how would you let a user see this and nothing else".</p>

<h3>7. Worked example</h3>
<p>A library database has Book(BookID, Title, AuthorID) and Loan(LoanID, BookID, MemberID, DateOut, DateReturned). Write a query for the titles currently on loan, and explain why the design keeps the author in a separate table.</p>
<p>The query joins Book to Loan on BookID and filters on the returned date being empty, because a book that has come back is no longer on loan:</p>
<pre>SELECT Book.Title
FROM Book
INNER JOIN Loan ON Book.BookID = Loan.BookID
WHERE Loan.DateReturned IS NULL;</pre>
<p>The author belongs in an Author table keyed by AuthorID, with AuthorID as a foreign key in Book, because one author writes many books. Keeping the name in Book would repeat it on every title, so a correction to a spelling would have to be made once per book and would eventually be made inconsistently — the update anomaly. The separate table also lets an author exist before their first book is catalogued.</p>
<p>Now a second query: the number of loans per member, in descending order. SELECT MemberID, COUNT(*) FROM Loan GROUP BY MemberID ORDER BY COUNT(*) DESC; The GROUP BY collapses each member's loans into one row, and the COUNT counts within each group rather than across the whole table.</p>

<h3>8. From design to a working database</h3>
<p>A design is finished when someone else could build the database from it without asking a question. That means an entity-relationship diagram showing each entity and the relationship between them, with the cardinality marked: one-to-many is the common case, many-to-many needs a linking table, and one-to-one is rare enough that it usually means two entities should be merged. The diagram is not decoration — the foreign keys in the tables are read directly off it, which is why a missing relationship on the diagram shows up as a join that cannot be written.</p>
<ul>
  <li>A data dictionary lists each field with its type, its length, whether it may be null and what it means, which is what stops two people building the same field differently.</li>
  <li>Test data should include a normal record, a boundary value and a deliberately invalid one, because the last two are where a constraint earns its place.</li>
  <li>Write the query for the report before building the tables: a question that cannot be answered by a join is a design that is missing a relationship.</li>
  <li>Check the delete path. Removing a customer who has orders either fails on the foreign key or cascades and destroys history, and the choice must be deliberate.</li>
  <li>Keep a record of who may read which table, because a database that is correct and readable by everyone is still a data breach.</li>
</ul>
<p>The normalisation walk is worth doing once in full. Take an order table holding OrderID, CustomerName, CustomerAddress, ProductName and Price. CustomerName and CustomerAddress repeat on every order for that customer, so they depend on the customer rather than on the order: move them to a Customer table keyed by CustomerID. ProductName and Price repeat on every order for that product, so they belong in a Product table keyed by ProductID. What remains is the Order line, keyed by OrderID and ProductID together, holding the quantity. Each fact is now stored once, an address change is a single update, and a product can exist before anyone orders it.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Omitting the WHERE clause on an UPDATE or DELETE.</li>
  <li>Joining on the wrong pair of fields, so the result multiplies records.</li>
  <li>Using a name as a primary key, then finding two students with the same name.</li>
  <li>Storing a list of values in one field, which is not first normal form.</li>
  <li>Writing SELECT with a field that is not in the FROM table or not aggregated in a GROUP BY.</li>
  <li>Confusing a primary key with a foreign key when asked to identify one.</li>
  <li>Assuming a join is a copy of the data rather than a view of it.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a primary key. (A field that uniquely identifies each record in a table.)</li>
  <li>Explain why a foreign key is used. (It links a record to a record in another table and enforces referential integrity.)</li>
  <li>Write a query to list the titles of all books by one author. (SELECT Title FROM Book WHERE AuthorID = 12;)</li>
  <li>State one problem caused by storing the same data in more than one table. (Update anomaly: one copy is changed and the others are not.)</li>
  <li>Write a query to count the loans made in a term. (SELECT COUNT(*) FROM Loan WHERE DateOut BETWEEN '2026-09-01' AND '2026-12-20';)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Identify tables, records, fields and data types.</li>
  <li>Identify and explain primary and foreign keys, and the relationships they create.</li>
  <li>Explain normalisation and the anomalies it prevents.</li>
  <li>Write SELECT queries with WHERE, ORDER BY, LIKE, IN, BETWEEN and aggregates.</li>
  <li>Join two tables on a matching key.</li>
  <li>Write INSERT, UPDATE and DELETE statements safely.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Relational databases and SQL$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Relational databases and SQL$lit$, $lit$<h2>Relational databases and structured query language (SQL)</h2>
<p>A database is an organised store of data that can be searched, sorted and updated without rewriting the whole thing, and a relational database splits that data into tables that refer to each other by key. The three statements in 3.7 are design, structure and query: what the tables and keys are, how to lay them out so that nothing is stored twice, and how to ask a question of them in structured query language. The design half is where most marks are lost, because a table that repeats a customer's address on every order is easy to draw and impossible to keep correct — so the note starts with the keys and the normalisation rule that removes the repetition, and only then writes the queries.</p>

<h3>1. Tables, records and fields</h3>
<p>A relational database is a collection of tables, each holding one kind of thing. A table has fields (columns), each with a data type, and records (rows), each describing one instance.</p>
<ul>
  <li>A field is one attribute, such as a surname or a date of birth, and its type decides what may be stored.</li>
  <li>A record is one complete set of fields, such as one student.</li>
  <li>A table should hold one entity only: students in one table, courses in another.</li>
  <li>Data types keep the data honest: a date field rejects "next Tuesday", and a number field cannot be searched alphabetically by accident.</li>
  <li>A flat file holds everything in one table, which is exactly the design a relational database is meant to replace.</li>
</ul>

<h3>2. Primary and foreign keys</h3>
<p>A primary key uniquely identifies each record in its table. A foreign key is a field in one table that is the primary key of another, and it is what makes the relationship between the two.</p>
<ul>
  <li>A primary key must be unique and must never be null, which is why a student ID beats a name.</li>
  <li>A foreign key may repeat: many orders can belong to one customer, so the customer ID appears on every order.</li>
  <li>A one-to-many relationship is the common case, and it is drawn with the "one" side holding the primary key and the "many" side holding the foreign key.</li>
  <li>A many-to-many relationship needs a linking table whose primary key is the pair of foreign keys.</li>
  <li>Referential integrity means a foreign key must point at a record that exists, so an order cannot be saved for a customer who was deleted.</li>
</ul>

<h3>3. Database design and normalisation</h3>
<p>A good design stores each fact once. Normalisation is the process of removing repeated data, and the first three normal forms are enough for this specification.</p>
<ul>
  <li>First normal form: no repeating groups and no multi-valued fields — one phone number per field, not three in a list.</li>
  <li>Second normal form: every non-key field depends on the whole primary key, not on part of it.</li>
  <li>Third normal form: no non-key field depends on another non-key field — a postcode does not belong in a table keyed by student ID if it can be derived from the address.</li>
  <li>Repeating data causes update anomalies: change an address in one order and the others still hold the old one.</li>
  <li>It also causes insertion and deletion anomalies: a new customer cannot be added without an order, and deleting the last order deletes the customer.</li>
</ul>
<table border="1">
  <tr><th>Table</th><th>Primary key</th><th>Foreign key</th><th>Holds</th></tr>
  <tr><td>Student</td><td>StudentID</td><td>none</td><td>Name, date of birth, tutor group</td></tr>
  <tr><td>Course</td><td>CourseID</td><td>none</td><td>Title, level, teacher</td></tr>
  <tr><td>Enrolment</td><td>StudentID + CourseID</td><td>StudentID, CourseID</td><td>The link between the two</td></tr>
</table>

<h3>4. Structured Query Language</h3>
<p>SQL is the language used to create, read, update and delete data in a relational database. A query names the fields it wants, the table they are in, and the condition that decides which records qualify.</p>
<pre>SELECT Surname, Forename
FROM Student
WHERE YearGroup = 10
ORDER BY Surname ASC;</pre>
<p>SELECT lists the fields, FROM names the table, WHERE filters the records and ORDER BY sorts the result. Each clause is optional except SELECT and FROM, and the semicolon ends the statement.</p>
<ul>
  <li>SELECT * returns every field, which is convenient in a console and wasteful in a program.</li>
  <li>WHERE uses =, &lt;&gt;, &lt;, &gt;, &lt;= and &gt;=, and AND, OR and NOT combine conditions.</li>
  <li>LIKE with a wildcard matches part of a value: WHERE Surname LIKE "Sm%" finds every name beginning Sm.</li>
  <li>BETWEEN tests a range, and IN tests a list: WHERE YearGroup IN (9, 10, 11).</li>
  <li>ORDER BY sorts ascending by default; DESC reverses it.</li>
  <li>COUNT, SUM, AVG, MIN and MAX summarise: SELECT COUNT(*) FROM Student WHERE YearGroup = 10.</li>
  <li>GROUP BY collects rows with the same value so an aggregate can be taken over each group.</li>
</ul>

<h3>5. Joining tables</h3>
<p>A join answers a question that spans two tables, which is the whole point of storing them separately. The join condition matches the foreign key to the primary key.</p>
<pre>SELECT Student.Surname, Course.Title
FROM Student
INNER JOIN Enrolment ON Student.StudentID = Enrolment.StudentID
INNER JOIN Course ON Enrolment.CourseID = Course.CourseID
WHERE Course.Level = 'A2';</pre>
<p>An inner join returns only the records that match on both sides. A left join keeps every record from the first table even where there is no match, which is how a query finds students with no enrolments at all.</p>

<h3>6. Changing data</h3>
<ul>
  <li>INSERT INTO Student (StudentID, Surname, YearGroup) VALUES (1042, 'Ali', 10);</li>
  <li>UPDATE Student SET YearGroup = 11 WHERE StudentID = 1042;</li>
  <li>DELETE FROM Student WHERE StudentID = 1042;</li>
  <li>An UPDATE or DELETE without a WHERE clause changes every record, which is the classic destructive mistake.</li>
  <li>A transaction groups statements so that either all of them happen or none does, which is how a half-finished transfer is avoided.</li>
</ul>
<p>Constraints are the rules the database itself enforces, and they are worth more than a validation routine because they cannot be bypassed by a different program. NOT NULL refuses a missing value, UNIQUE refuses a duplicate, CHECK refuses a value outside a stated condition, and a DEFAULT supplies one when none is given. Together with the primary and foreign keys they mean that a badly written application cannot quietly store nonsense: the insert fails and says why.</p>
<p>An index is a separate structure that lets the database find records without reading every row, rather like the index at the back of a book. It speeds up a search on the indexed field and slows down every insert, because the index must be updated too, which is why an index is added to the fields that are searched and not to all of them. A view is a saved query presented as if it were a table; it lets a report see one column of a customer record without granting access to the rest, and it is the usual answer to "how would you let a user see this and nothing else".</p>

<h3>7. Worked example</h3>
<p>A library database has Book(BookID, Title, AuthorID) and Loan(LoanID, BookID, MemberID, DateOut, DateReturned). Write a query for the titles currently on loan, and explain why the design keeps the author in a separate table.</p>
<p>The query joins Book to Loan on BookID and filters on the returned date being empty, because a book that has come back is no longer on loan:</p>
<pre>SELECT Book.Title
FROM Book
INNER JOIN Loan ON Book.BookID = Loan.BookID
WHERE Loan.DateReturned IS NULL;</pre>
<p>The author belongs in an Author table keyed by AuthorID, with AuthorID as a foreign key in Book, because one author writes many books. Keeping the name in Book would repeat it on every title, so a correction to a spelling would have to be made once per book and would eventually be made inconsistently — the update anomaly. The separate table also lets an author exist before their first book is catalogued.</p>
<p>Now a second query: the number of loans per member, in descending order. SELECT MemberID, COUNT(*) FROM Loan GROUP BY MemberID ORDER BY COUNT(*) DESC; The GROUP BY collapses each member's loans into one row, and the COUNT counts within each group rather than across the whole table.</p>

<h3>8. From design to a working database</h3>
<p>A design is finished when someone else could build the database from it without asking a question. That means an entity-relationship diagram showing each entity and the relationship between them, with the cardinality marked: one-to-many is the common case, many-to-many needs a linking table, and one-to-one is rare enough that it usually means two entities should be merged. The diagram is not decoration — the foreign keys in the tables are read directly off it, which is why a missing relationship on the diagram shows up as a join that cannot be written.</p>
<ul>
  <li>A data dictionary lists each field with its type, its length, whether it may be null and what it means, which is what stops two people building the same field differently.</li>
  <li>Test data should include a normal record, a boundary value and a deliberately invalid one, because the last two are where a constraint earns its place.</li>
  <li>Write the query for the report before building the tables: a question that cannot be answered by a join is a design that is missing a relationship.</li>
  <li>Check the delete path. Removing a customer who has orders either fails on the foreign key or cascades and destroys history, and the choice must be deliberate.</li>
  <li>Keep a record of who may read which table, because a database that is correct and readable by everyone is still a data breach.</li>
</ul>
<p>The normalisation walk is worth doing once in full. Take an order table holding OrderID, CustomerName, CustomerAddress, ProductName and Price. CustomerName and CustomerAddress repeat on every order for that customer, so they depend on the customer rather than on the order: move them to a Customer table keyed by CustomerID. ProductName and Price repeat on every order for that product, so they belong in a Product table keyed by ProductID. What remains is the Order line, keyed by OrderID and ProductID together, holding the quantity. Each fact is now stored once, an address change is a single update, and a product can exist before anyone orders it.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Omitting the WHERE clause on an UPDATE or DELETE.</li>
  <li>Joining on the wrong pair of fields, so the result multiplies records.</li>
  <li>Using a name as a primary key, then finding two students with the same name.</li>
  <li>Storing a list of values in one field, which is not first normal form.</li>
  <li>Writing SELECT with a field that is not in the FROM table or not aggregated in a GROUP BY.</li>
  <li>Confusing a primary key with a foreign key when asked to identify one.</li>
  <li>Assuming a join is a copy of the data rather than a view of it.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>Define a primary key. (A field that uniquely identifies each record in a table.)</li>
  <li>Explain why a foreign key is used. (It links a record to a record in another table and enforces referential integrity.)</li>
  <li>Write a query to list the titles of all books by one author. (SELECT Title FROM Book WHERE AuthorID = 12;)</li>
  <li>State one problem caused by storing the same data in more than one table. (Update anomaly: one copy is changed and the others are not.)</li>
  <li>Write a query to count the loans made in a term. (SELECT COUNT(*) FROM Loan WHERE DateOut BETWEEN '2026-09-01' AND '2026-12-20';)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Identify tables, records, fields and data types.</li>
  <li>Identify and explain primary and foreign keys, and the relationships they create.</li>
  <li>Explain normalisation and the anomalies it prevents.</li>
  <li>Write SELECT queries with WHERE, ORDER BY, LIKE, IN, BETWEEN and aggregates.</li>
  <li>Join two tables on a matching key.</li>
  <li>Write INSERT, UPDATE and DELETE statements safely.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$web-page-design$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Web page design</h2>
<p>A web page is a text file of markup that a browser interprets, and designing one is two jobs that the exam keeps separate: the concepts that decide what belongs on the page and how it is laid out, and the hypertext markup language that actually writes it. The two statements in 3.8 ask for both. The concepts half is about purpose, audience, navigation, consistency and accessibility — the questions a designer answers before opening an editor — and the HTML half is the elements, attributes and structure that turn those decisions into a file. Everything here is plain HTML with no styling framework, because the specification asks for the markup a browser reads, not for a tool that generates it.</p>

<h3>1. Key concepts: purpose and audience</h3>
<p>A page is designed for a purpose and an audience, and both decide everything else. A page for parents checking term dates and a page for students revising are not the same page, even if they share a colour scheme.</p>
<ul>
  <li>State the purpose in one sentence: inform, persuade, sell, instruct or entertain.</li>
  <li>Identify the audience's age, device and knowledge, because all three change the design.</li>
  <li>Choose the content that serves the purpose and remove the rest; a page that says everything says nothing.</li>
  <li>Write for scanning: short paragraphs, informative headings and lists.</li>
  <li>Check the reading level: jargon excludes an audience faster than a bad colour scheme.</li>
</ul>

<h3>2. Layout, navigation and consistency</h3>
<p>A page is read in a pattern, and a layout either helps that or fights it. Consistency across pages is what makes a site feel like a site rather than a folder of documents.</p>
<ul>
  <li>A grid gives every page the same header, navigation, content area and footer.</li>
  <li>Navigation must be in the same place on every page and must show the reader where they are.</li>
  <li>Contrast and alignment do the work that borders used to: a heading is a heading because it is bigger and bolder, not because it is boxed.</li>
  <li>White space is a design element; a crowded page is harder to read than a sparse one.</li>
  <li>Images support the text and must be relevant, sized correctly and given alternative text.</li>
  <li>A house style fixes fonts, colours and heading sizes so that a new page can be added without redesigning the site.</li>
</ul>
<p>A page is also read on a phone, and the majority of a school's visitors will arrive on one. A responsive design lets the layout reflow to the width available, so the same markup serves a large monitor and a small screen without a separate mobile site. The practical rules are to size images in relative terms, to avoid fixed widths, and to test at a narrow width before calling the design finished — a page that needs horizontal scrolling on a phone has failed the first test an audience applies. Test on the smallest screen the audience actually uses, at the font size a reader would choose, because that is the combination in which a layout breaks.</p>

<h3>3. Accessibility and the law</h3>
<p>An accessible page can be used by someone with a visual, hearing, motor or cognitive impairment, and accessibility is also a legal requirement for many public sites.</p>
<ul>
  <li>Alternative text on every meaningful image, so a screen reader can describe it.</li>
  <li>Sufficient contrast between text and background, and text that can be resized without breaking the layout.</li>
  <li>Semantic headings in order — one h1, then h2 — so a screen reader can navigate by structure.</li>
  <li>Labels tied to form inputs, because a placeholder disappears as soon as typing starts.</li>
  <li>No meaning carried by colour alone, since a reader who cannot distinguish red from green loses the meaning.</li>
  <li>Keyboard navigation for everything a mouse can do.</li>
</ul>

<h3>4. Hypertext Markup Language: structure</h3>
<p>HTML describes structure with elements, and an element is an opening tag, its content and a closing tag. Tags are nested rather than overlapped, and the outermost element is the document itself.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Revision timetable&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Revision timetable&lt;/h1&gt;
    &lt;p&gt;Print this page and pin it above your desk.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<ul>
  <li>The head holds information about the page and the body holds what is displayed.</li>
  <li>The title appears in the browser tab and in search results; it is not a heading on the page.</li>
  <li>Headings run from h1 to h6, and they describe importance rather than size.</li>
  <li>A paragraph is p, a line break is br, and a horizontal rule is hr.</li>
  <li>An ordered list is ol with li items; an unordered list is ul with li items.</li>
  <li>Strong and em mark importance and emphasis; the browser renders both differently from plain text.</li>
</ul>

<h3>5. Links, images and attributes</h3>
<p>An attribute is a name and a value inside the opening tag, and it configures the element. The anchor and image elements depend on theirs.</p>
<pre>&lt;a href="https://example.org/notes"&gt;Open the notes&lt;/a&gt;
&lt;img src="diagram.png" alt="A labelled diagram of the water cycle" width="400"&gt;</pre>
<ul>
  <li>href gives the destination of a link, and the link text should say where it goes — "click here" tells a screen-reader user nothing.</li>
  <li>src gives the path of an image, and alt gives its description for a reader who cannot see it.</li>
  <li>An image that is purely decorative takes an empty alt so that a reader skips it.</li>
  <li>Attributes are quoted, and an unquoted value with a space in it breaks the tag.</li>
  <li>A relative path finds a file in the same site; an absolute URL includes the protocol and host.</li>
</ul>

<h3>6. Tables and forms</h3>
<ul>
  <li>A table is table, with tr for a row, th for a heading cell and td for a data cell.</li>
  <li>A table is for data, not for layout: using one to position content breaks accessibility and resizing.</li>
  <li>A form is form, with input, label, select and button inside it.</li>
  <li>The input type decides the control and the validation: text, email, number, password, checkbox, radio.</li>
  <li>A label with a for attribute tied to the input's id is what makes the form usable with a screen reader.</li>
  <li>A submit button sends the form's data to the address in the form's action attribute.</li>
</ul>

<h3>7. Worked example</h3>
<p>Write the markup for a page whose purpose is to give Year 10 students the three revision topics for a test, with a link to each topic's notes. Then state two accessibility decisions you made and why.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Year 10 test: three topics&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Year 10 test: three topics&lt;/h1&gt;
    &lt;p&gt;The test covers the three topics below. Read the notes before Friday.&lt;/p&gt;
    &lt;ul&gt;
      &lt;li&gt;&lt;a href="number.html"&gt;Number: fractions and percentages&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="algebra.html"&gt;Algebra: solving equations&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="geometry.html"&gt;Geometry: angles and area&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<p>The first accessibility decision is the single h1 followed by plain paragraphs and a list, so the page has a structure a screen reader can navigate by heading rather than by reading every line. The second is the link text: each link names its topic, so a reader who hears only the links still knows where each one goes.</p>
<p>A third decision, if the page carried a diagram, would be alternative text that describes what the diagram shows rather than the file name — alt="Diagram of a triangle with the angle marked" rather than alt="triangle.png". The purpose and the audience decide the content; the markup decides whether the audience can reach it.</p>

<h3>8. Testing, validating and publishing a page</h3>
<p>A page is not finished when it looks right on the machine it was written on. Testing answers three separate questions — is the markup valid, does it work in the browsers the audience uses, and can everyone reach the content — and each has its own method. A <strong>validator</strong> checks the markup against the HTML standard and reports unclosed tags and illegal nesting, which browsers silently repair in ways that differ from one another. Cross-browser testing opens the page in the browsers and widths the audience actually uses, because a layout that works at 1440 pixels may break at 360.</p>
<ul>
  <li>Check every link, including the ones that point at a file that has been renamed — a broken link is the most common defect on a school site.</li>
  <li>Test the page with images blocked, to see whether the alternative text carries the meaning.</li>
  <li>Navigate with the keyboard only, which is how a reader who cannot use a mouse experiences the page.</li>
  <li>Read the page with a screen reader once, which finds a missing label faster than any checklist.</li>
  <li>Validate the HTML before publishing, then again after any edit: a single unclosed element can restructure everything below it.</li>
</ul>
<p>Publishing means putting the files on a web server, and the file structure is part of the design. A relative path such as notes.html resolves against the page that contains the link, so moving a page into a folder breaks every relative link inside it unless the paths move too. An absolute URL keeps working from anywhere but pins the page to one host, which is why a site's own pages use relative paths and only external links are absolute. The home page must be named as the server expects — usually index.html — or the site answers with a directory listing instead of the page.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Using headings for size rather than importance, so a page has three h1 elements and no structure.</li>
  <li>Forgetting a closing tag, which the browser may silently repair in a way the exam does not expect.</li>
  <li>Putting the page's title in an h1 and leaving the title element empty.</li>
  <li>Using an image for text, which cannot be resized, translated or read aloud.</li>
  <li>Writing alt text as the file name, or omitting it on a meaningful image.</li>
  <li>Laying out a page with a table, which breaks on a small screen.</li>
  <li>Relying on colour alone to show which navigation item is current.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>State two key concepts a designer considers before building a page. (Purpose and audience.)</li>
  <li>Explain why a title element is needed. (It names the page in the tab and in search results.)</li>
  <li>Write the HTML for a link to a page called notes.html with the text "Read the notes". (An anchor with href="notes.html".)</li>
  <li>State two reasons for adding alternative text to an image. (A screen reader can describe it, and it is displayed if the image fails to load.)</li>
  <li>Explain why a table should not be used for page layout. (It is not semantic, it breaks on small screens and it confuses a screen reader.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Describe purpose, audience, content selection and reading level.</li>
  <li>Explain layout, navigation and consistency across pages.</li>
  <li>Describe accessibility requirements and why they matter.</li>
  <li>Write the structure of an HTML document, including head, title and body.</li>
  <li>Use headings, paragraphs, lists and emphasis correctly.</li>
  <li>Write links, images, tables and forms with the attributes they need.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Computer Science (OxfordAQA): Web page design$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Computer Science (OxfordAQA): Web page design$lit$, $lit$<h2>Web page design</h2>
<p>A web page is a text file of markup that a browser interprets, and designing one is two jobs that the exam keeps separate: the concepts that decide what belongs on the page and how it is laid out, and the hypertext markup language that actually writes it. The two statements in 3.8 ask for both. The concepts half is about purpose, audience, navigation, consistency and accessibility — the questions a designer answers before opening an editor — and the HTML half is the elements, attributes and structure that turn those decisions into a file. Everything here is plain HTML with no styling framework, because the specification asks for the markup a browser reads, not for a tool that generates it.</p>

<h3>1. Key concepts: purpose and audience</h3>
<p>A page is designed for a purpose and an audience, and both decide everything else. A page for parents checking term dates and a page for students revising are not the same page, even if they share a colour scheme.</p>
<ul>
  <li>State the purpose in one sentence: inform, persuade, sell, instruct or entertain.</li>
  <li>Identify the audience's age, device and knowledge, because all three change the design.</li>
  <li>Choose the content that serves the purpose and remove the rest; a page that says everything says nothing.</li>
  <li>Write for scanning: short paragraphs, informative headings and lists.</li>
  <li>Check the reading level: jargon excludes an audience faster than a bad colour scheme.</li>
</ul>

<h3>2. Layout, navigation and consistency</h3>
<p>A page is read in a pattern, and a layout either helps that or fights it. Consistency across pages is what makes a site feel like a site rather than a folder of documents.</p>
<ul>
  <li>A grid gives every page the same header, navigation, content area and footer.</li>
  <li>Navigation must be in the same place on every page and must show the reader where they are.</li>
  <li>Contrast and alignment do the work that borders used to: a heading is a heading because it is bigger and bolder, not because it is boxed.</li>
  <li>White space is a design element; a crowded page is harder to read than a sparse one.</li>
  <li>Images support the text and must be relevant, sized correctly and given alternative text.</li>
  <li>A house style fixes fonts, colours and heading sizes so that a new page can be added without redesigning the site.</li>
</ul>
<p>A page is also read on a phone, and the majority of a school's visitors will arrive on one. A responsive design lets the layout reflow to the width available, so the same markup serves a large monitor and a small screen without a separate mobile site. The practical rules are to size images in relative terms, to avoid fixed widths, and to test at a narrow width before calling the design finished — a page that needs horizontal scrolling on a phone has failed the first test an audience applies. Test on the smallest screen the audience actually uses, at the font size a reader would choose, because that is the combination in which a layout breaks.</p>

<h3>3. Accessibility and the law</h3>
<p>An accessible page can be used by someone with a visual, hearing, motor or cognitive impairment, and accessibility is also a legal requirement for many public sites.</p>
<ul>
  <li>Alternative text on every meaningful image, so a screen reader can describe it.</li>
  <li>Sufficient contrast between text and background, and text that can be resized without breaking the layout.</li>
  <li>Semantic headings in order — one h1, then h2 — so a screen reader can navigate by structure.</li>
  <li>Labels tied to form inputs, because a placeholder disappears as soon as typing starts.</li>
  <li>No meaning carried by colour alone, since a reader who cannot distinguish red from green loses the meaning.</li>
  <li>Keyboard navigation for everything a mouse can do.</li>
</ul>

<h3>4. Hypertext Markup Language: structure</h3>
<p>HTML describes structure with elements, and an element is an opening tag, its content and a closing tag. Tags are nested rather than overlapped, and the outermost element is the document itself.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Revision timetable&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Revision timetable&lt;/h1&gt;
    &lt;p&gt;Print this page and pin it above your desk.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<ul>
  <li>The head holds information about the page and the body holds what is displayed.</li>
  <li>The title appears in the browser tab and in search results; it is not a heading on the page.</li>
  <li>Headings run from h1 to h6, and they describe importance rather than size.</li>
  <li>A paragraph is p, a line break is br, and a horizontal rule is hr.</li>
  <li>An ordered list is ol with li items; an unordered list is ul with li items.</li>
  <li>Strong and em mark importance and emphasis; the browser renders both differently from plain text.</li>
</ul>

<h3>5. Links, images and attributes</h3>
<p>An attribute is a name and a value inside the opening tag, and it configures the element. The anchor and image elements depend on theirs.</p>
<pre>&lt;a href="https://example.org/notes"&gt;Open the notes&lt;/a&gt;
&lt;img src="diagram.png" alt="A labelled diagram of the water cycle" width="400"&gt;</pre>
<ul>
  <li>href gives the destination of a link, and the link text should say where it goes — "click here" tells a screen-reader user nothing.</li>
  <li>src gives the path of an image, and alt gives its description for a reader who cannot see it.</li>
  <li>An image that is purely decorative takes an empty alt so that a reader skips it.</li>
  <li>Attributes are quoted, and an unquoted value with a space in it breaks the tag.</li>
  <li>A relative path finds a file in the same site; an absolute URL includes the protocol and host.</li>
</ul>

<h3>6. Tables and forms</h3>
<ul>
  <li>A table is table, with tr for a row, th for a heading cell and td for a data cell.</li>
  <li>A table is for data, not for layout: using one to position content breaks accessibility and resizing.</li>
  <li>A form is form, with input, label, select and button inside it.</li>
  <li>The input type decides the control and the validation: text, email, number, password, checkbox, radio.</li>
  <li>A label with a for attribute tied to the input's id is what makes the form usable with a screen reader.</li>
  <li>A submit button sends the form's data to the address in the form's action attribute.</li>
</ul>

<h3>7. Worked example</h3>
<p>Write the markup for a page whose purpose is to give Year 10 students the three revision topics for a test, with a link to each topic's notes. Then state two accessibility decisions you made and why.</p>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Year 10 test: three topics&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Year 10 test: three topics&lt;/h1&gt;
    &lt;p&gt;The test covers the three topics below. Read the notes before Friday.&lt;/p&gt;
    &lt;ul&gt;
      &lt;li&gt;&lt;a href="number.html"&gt;Number: fractions and percentages&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="algebra.html"&gt;Algebra: solving equations&lt;/a&gt;&lt;/li&gt;
      &lt;li&gt;&lt;a href="geometry.html"&gt;Geometry: angles and area&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<p>The first accessibility decision is the single h1 followed by plain paragraphs and a list, so the page has a structure a screen reader can navigate by heading rather than by reading every line. The second is the link text: each link names its topic, so a reader who hears only the links still knows where each one goes.</p>
<p>A third decision, if the page carried a diagram, would be alternative text that describes what the diagram shows rather than the file name — alt="Diagram of a triangle with the angle marked" rather than alt="triangle.png". The purpose and the audience decide the content; the markup decides whether the audience can reach it.</p>

<h3>8. Testing, validating and publishing a page</h3>
<p>A page is not finished when it looks right on the machine it was written on. Testing answers three separate questions — is the markup valid, does it work in the browsers the audience uses, and can everyone reach the content — and each has its own method. A <strong>validator</strong> checks the markup against the HTML standard and reports unclosed tags and illegal nesting, which browsers silently repair in ways that differ from one another. Cross-browser testing opens the page in the browsers and widths the audience actually uses, because a layout that works at 1440 pixels may break at 360.</p>
<ul>
  <li>Check every link, including the ones that point at a file that has been renamed — a broken link is the most common defect on a school site.</li>
  <li>Test the page with images blocked, to see whether the alternative text carries the meaning.</li>
  <li>Navigate with the keyboard only, which is how a reader who cannot use a mouse experiences the page.</li>
  <li>Read the page with a screen reader once, which finds a missing label faster than any checklist.</li>
  <li>Validate the HTML before publishing, then again after any edit: a single unclosed element can restructure everything below it.</li>
</ul>
<p>Publishing means putting the files on a web server, and the file structure is part of the design. A relative path such as notes.html resolves against the page that contains the link, so moving a page into a folder breaks every relative link inside it unless the paths move too. An absolute URL keeps working from anywhere but pins the page to one host, which is why a site's own pages use relative paths and only external links are absolute. The home page must be named as the server expects — usually index.html — or the site answers with a directory listing instead of the page.</p>

<h3>9. Typical mistakes</h3>
<ul>
  <li>Using headings for size rather than importance, so a page has three h1 elements and no structure.</li>
  <li>Forgetting a closing tag, which the browser may silently repair in a way the exam does not expect.</li>
  <li>Putting the page's title in an h1 and leaving the title element empty.</li>
  <li>Using an image for text, which cannot be resized, translated or read aloud.</li>
  <li>Writing alt text as the file name, or omitting it on a meaningful image.</li>
  <li>Laying out a page with a table, which breaks on a small screen.</li>
  <li>Relying on colour alone to show which navigation item is current.</li>
</ul>

<h3>10. Exam-style questions</h3>
<ol>
  <li>State two key concepts a designer considers before building a page. (Purpose and audience.)</li>
  <li>Explain why a title element is needed. (It names the page in the tab and in search results.)</li>
  <li>Write the HTML for a link to a page called notes.html with the text "Read the notes". (An anchor with href="notes.html".)</li>
  <li>State two reasons for adding alternative text to an image. (A screen reader can describe it, and it is displayed if the image fails to load.)</li>
  <li>Explain why a table should not be used for page layout. (It is not semantic, it breaks on small screens and it confuses a screen reader.)</li>
</ol>

<h3>11. Revision checklist</h3>
<ul>
  <li>Describe purpose, audience, content selection and reading level.</li>
  <li>Explain layout, navigation and consistency across pages.</li>
  <li>Describe accessibility requirements and why they matter.</li>
  <li>Write the structure of an HTML document, including head, title and body.</li>
  <li>Use headings, paragraphs, lists and emphasis correctly.</li>
  <li>Write links, images, tables and forms with the attributes they need.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);
