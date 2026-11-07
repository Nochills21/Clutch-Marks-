// OxfordAQA International GCSE Mathematics 9260 — topic 3.1 Number.
// Statements covered: 3.1.1 Structure and calculation, 3.1.2 Fractions, decimal
// and percentages, 3.1.3 Ratio and proportion.
//
// Number is where the tier split is widest and where marks are lost to method
// rather than to knowledge: a long multiplication that is right, a fraction
// that is not cancelled, a percentage that is worked the wrong way round. The
// worked examples therefore show the layout as well as the answer.
module.exports = {
  topicSlug: "number",
  title: "IGCSE Mathematics (OxfordAQA): Number",
  html: `<h2>Number</h2>
<p>Number is the first quarter of the OxfordAQA 9260 specification and the one topic that appears in every other topic's questions: a geometry answer that needs a percentage, an algebra result that must be rounded to three significant figures, a statistics mean worked out from a frequency table. This note covers the four topics the board groups under 3.1 — structure and calculation, fractions, decimals and percentages, and ratio and proportion — at both tiers. The Core tier stops at the four operations, fractions, percentages and simple ratio; the Extension tier adds standard form, surds, bounds, reverse percentages and compound interest. Every method below is written the way the marks are awarded: a line of working per step, the unit or the percentage in the answer, and the rounding left until the end.</p>

<h3>1. Place value and the number line</h3>
<p>Every number is written in columns whose value is ten times the column to its right. In 4 502.317 the 4 is worth four thousands, the 3 is three tenths and the 7 is seven thousandths. Reading the columns correctly is what makes multiplication by ten — and the shift in standard form — a movement of digits rather than a rule to memorise.</p>
<ul>
  <li>Multiplying by 10 moves every digit one column left; dividing by 10 moves them one column right.</li>
  <li>A number line orders negatives to the left of zero, so −7 is smaller than −2 even though 7 is larger than 2.</li>
  <li>To compare decimals, pad to the same number of decimal places: 0.4 is 0.40 and is therefore smaller than 0.405.</li>
  <li>The symbol ≤ means "less than or equal to" and ≥ means "greater than or equal to"; a strict inequality uses &lt; or &gt; and excludes the end point.</li>
</ul>
<p>Place value is also the reason a calculator answer must be read, not copied: 0.3333333333 is a rounded display of one third, and writing it as an exact value loses the mark for accuracy.</p>

<h3>2. The four operations and formal written methods</h3>
<p>Formal methods are worth marks in their own right, and the Extension paper expects them to be applied to decimals as readily as to integers. The layout matters: keep the place-value columns aligned, and write the carry or the borrow where it can be seen.</p>
<table border="1">
  <tr><th>Operation</th><th>Method</th><th>Worked line</th></tr>
  <tr><td>Addition</td><td>Column addition, carries above the next column</td><td>4 786 + 2 457 = 7 243</td></tr>
  <tr><td>Subtraction</td><td>Column subtraction, borrow from the left</td><td>6 042 − 3 578 = 2 464</td></tr>
  <tr><td>Multiplication</td><td>Long multiplication, one partial product per digit</td><td>47 × 26 = 1 222</td></tr>
  <tr><td>Division</td><td>Short division, or long division for a two-digit divisor</td><td>1 222 ÷ 26 = 47</td></tr>
</table>
<p>Two properties decide the order of a calculation. <strong>BIDMAS</strong> fixes the priority: brackets, indices, division and multiplication, then addition and subtraction. <strong>Inverse operations</strong> undo each other, which is how an equation is rearranged and how a division is checked by multiplication.</p>
<p>Order of operations: 3 + 4 × 5² = 3 + 4 × 25 = 3 + 100 = 103. Working left to right instead gives 175, and that is the single most common lost mark on a one-line calculation.</p>
<p>Priority of operations: a ÷ b × c is evaluated left to right, so 12 ÷ 3 × 2 = 8, not 2. Multiplication and division have equal priority; whichever comes first from the left is done first.</p>

<h3>3. Negative numbers</h3>
<p>Adding a negative moves left and subtracting a negative moves right, so 6 + (−9) = −3 and 6 − (−9) = 15. Multiplying or dividing two numbers with the same sign gives a positive answer; two different signs give a negative answer.</p>
<ul>
  <li>(−4) × (−3) = 12 and (−4) × 3 = −12.</li>
  <li>(−18) ÷ (−6) = 3 and (−18) ÷ 6 = −3.</li>
  <li>A negative number squared is positive: (−5)² = 25, but −5² = −25 because the index applies before the sign.</li>
  <li>Temperature, bank balance and depth are the contexts the paper uses; the sign is part of the answer, not decoration.</li>
</ul>

<h3>4. Factors, multiples and primes</h3>
<p>A factor divides a number exactly; a multiple is in its times table; a prime has exactly two factors, 1 and itself. Writing a number as a product of primes is the reliable route to the highest common factor and the lowest common multiple.</p>
<ul>
  <li>Prime factor decomposition of 84: 84 = 2 × 42 = 2 × 2 × 21 = 2² × 3 × 7.</li>
  <li>The <strong>highest common factor</strong> takes the primes the two numbers share, to the lower power.</li>
  <li>The <strong>lowest common multiple</strong> takes every prime that appears, to the higher power.</li>
  <li>1 is not prime, and 2 is the only even prime.</li>
</ul>

<h3>5. Fractions: equivalence and the four operations</h3>
<p>A fraction is a division written down, so 3/4 means 3 ÷ 4. Multiplying the numerator and denominator by the same number gives an equivalent fraction; dividing both by their highest common factor gives the fraction in its simplest form.</p>
<ul>
  <li>To add or subtract, use a common denominator: 2/3 + 1/4 = 8/12 + 3/12 = 11/12.</li>
  <li>To multiply, multiply across and cancel first: 3/5 × 10/9 = 30/45 = 2/3.</li>
  <li>To divide, multiply by the reciprocal: 3/5 ÷ 2/7 = 3/5 × 7/2 = 21/10.</li>
  <li>A mixed number is converted before calculating: 2 1/3 = 7/3.</li>
  <li>One quantity as a fraction of another is the part over the whole, then cancelled: 15 of 40 is 15/40 = 3/8.</li>
</ul>
<p>Fractions of an amount are found by dividing by the denominator and multiplying by the numerator, so 3/8 of 72 is 72 ÷ 8 × 3 = 27. The order can be reversed — multiply first, then divide — and reversing it is often easier when the numbers are awkward.</p>

<h3>6. Decimals, percentages and converting between them</h3>
<p>A percentage is a fraction with denominator 100, and a decimal is a fraction with a denominator that is a power of ten. All three forms describe the same quantity, and the paper will move between them without warning.</p>
<table border="1">
  <tr><th>Fraction</th><th>Decimal</th><th>Percentage</th></tr>
  <tr><td>1/2</td><td>0.5</td><td>50 %</td></tr>
  <tr><td>1/4</td><td>0.25</td><td>25 %</td></tr>
  <tr><td>1/5</td><td>0.2</td><td>20 %</td></tr>
  <tr><td>1/3</td><td>0.333…</td><td>33⅓ %</td></tr>
  <tr><td>3/8</td><td>0.375</td><td>37.5 %</td></tr>
</table>
<p>To convert a fraction to a decimal, divide the numerator by the denominator; a fraction with a denominator of only 2s and 5s terminates, and any other denominator recurs. To convert a decimal to a percentage, multiply by 100 and add the sign. To convert a percentage to a decimal, divide by 100.</p>
<p>Recurring decimals are written with a dot over the repeating digit: 0.333… is 0.3̇. The Extension tier also expects a recurring decimal to be converted into an exact fraction, which is done by subtracting two multiples of the same recurring value.</p>

<h3>7. Rounding, estimation and bounds</h3>
<p>Rounding to a place value keeps the digits above that place and looks only at the next digit: 4.7362 to two decimal places is 4.74 because the third decimal is 6. Significant figures start counting from the first non-zero digit, so 0.004736 to two significant figures is 0.0047.</p>
<ul>
  <li>An estimate replaces each number with a round value and calculates with those, which is how an answer is checked for plausibility.</li>
  <li>The upper bound of a number rounded to a place is the number plus half a unit of that place; the lower bound is the number minus half.</li>
  <li>16 cm measured to the nearest centimetre lies in 15.5 ≤ length &lt; 16.5, so the largest possible area of a square of side 16 cm is 16.5² = 272.25 cm².</li>
  <li>An error interval is written as an inequality, not as a pair of numbers.</li>
</ul>

<h3>8. Standard form and surds (Extension)</h3>
<p>Standard form writes a number as a value between 1 and 10 multiplied by a power of ten. It makes very large and very small quantities readable, and it is the only accepted way to answer a question that says "give your answer in standard form".</p>
<p>Standard form: a × 10ⁿ</p>
<p>where a is a number with 1 ≤ a &lt; 10 and n is a positive or negative integer.</p>
<ul>
  <li>4 700 000 = 4.7 × 10⁶ and 0.000 32 = 3.2 × 10⁻⁴.</li>
  <li>To multiply, multiply the a values and add the indices; to divide, divide and subtract.</li>
  <li>(3 × 10⁴) × (2 × 10⁻⁶) = 6 × 10⁻² .</li>
  <li>To add or subtract, write both with the same power of ten first.</li>
</ul>
<p>A surd is a root that cannot be simplified to a whole number. √72 = √36 × √2 = 6√2, and a denominator is rationalised by multiplying by the surd itself: 1/√5 = √5/5. The identity √a × √a = a is what makes both operations work.</p>

<h3>9. Ratio and proportion</h3>
<p>A ratio compares quantities of the same kind and is in its simplest form when no factor divides every part. A proportion compares two ratios, and two quantities are in direct proportion when one is a constant multiple of the other.</p>
<ul>
  <li>To divide an amount in a ratio, add the parts to find the total number of shares: £84 in the ratio 3 : 4 has 7 shares, each worth £12, giving £36 and £48.</li>
  <li>In the unitary method, find the value of one unit first, then multiply: 5 pens cost £2.40, so 1 pen costs £0.48 and 8 pens cost £3.84.</li>
  <li>Direct proportion increases both quantities together, so doubling the recipe doubles every ingredient.</li>
  <li>Inverse proportion is a product that stays constant, so more workers take less time: 6 workers for 4 hours is the same job as 8 workers for 3 hours.</li>
  <li>A scale drawing uses a ratio such as 1 : 25 000, so 4 cm on the map is 100 000 cm, or 1 km, on the ground.</li>
</ul>

<h3>10. Percentages in context</h3>
<p>A percentage change is the change divided by the original, written as a percentage. A compound interest calculation applies the multiplier once per year, which is why the multiplier is raised to a power rather than multiplied by the number of years.</p>
<p>percentage change = (change ÷ original value) × 100</p>
<p>where change is the new value minus the original, and the sign shows an increase or a decrease.</p>
<p>Appreciation and depreciation use the same formula with a multiplier: a value growing by 5 % per year is multiplied by 1.05 each year, and one falling by 5 % is multiplied by 0.95. After n years the value is the original multiplied by that factor n times.</p>
<p>Reverse percentage: if a price after a 20 % increase is £96, the original was 96 ÷ 1.2 = £80, not 96 − 20 % of 96.</p>
<ul>
  <li>A 20 % increase is a multiplier of 1.2; a 20 % decrease is 0.8.</li>
  <li>Simple interest adds the same amount every year: interest = principal × rate × years.</li>
  <li>Compound interest multiplies the whole balance each year, so it is always larger than simple interest over more than one year.</li>
  <li>VAT, discounts and profit are all percentage change questions wearing different words.</li>
</ul>

<h3>11. Worked example: best buy, then compound interest</h3>
<p>A shop sells rice in three sizes: 500 g for £1.15, 1.5 kg for £3.15 and 5 kg for £9.50. Which is the best value, and by how much per kilogram is it cheaper than the next best?</p>
<p>Convert each price to a price per kilogram. For the first: £1.15 ÷ 0.5 kg = £2.30 per kg. For the second: £3.15 ÷ 1.5 kg = £2.10 per kg. For the third: £9.50 ÷ 5 kg = £1.90 per kg. The 5 kg bag is the best value at £1.90 per kg, which is £0.20 per kg cheaper than the 1.5 kg bag.</p>
<p>Now the second part. The same shop borrows £2 400 at 3 % compound interest per year. What is owed after 3 years, to the nearest penny?</p>
<p>Each year multiplies the balance by 1.03, so after three years the balance is 2 400 × 1.03³. Now 1.03³ = 1.092727, so the balance is 2 400 × 1.092727 = £2 622.54 to the nearest penny. Rounding at each year instead would give £2 622.53 — a one-penny disagreement that the mark scheme accepts only from an unrounded final line, so keep the full value in the calculator until the last step.</p>

<h3>12. Typical mistakes</h3>
<ul>
  <li>Rounding before the final answer. Carry the full calculator value and round once, at the end.</li>
  <li>Working a reverse percentage forwards — subtracting the percentage from the final amount instead of dividing by the multiplier.</li>
  <li>Adding fractions by adding the numerators and the denominators, which turns 1/2 + 1/3 into 2/5 instead of 5/6.</li>
  <li>Forgetting that a ratio of 3 : 4 has seven shares, not two, when dividing an amount.</li>
  <li>Writing 4.7 × 10⁶ as 47 × 10⁵ when a question demands standard form: the leading value must be between 1 and 10.</li>
  <li>Leaving a fraction uncancelled, or a percentage without its sign, when the question asks for a percentage.</li>
  <li>Using the upper bound for one quantity and the lower bound for another in a maximum area calculation.</li>
</ul>

<h3>13. Exam-style questions</h3>
<ol>
  <li>Work out 3/4 ÷ 2/9, giving your answer as a mixed number. (Divide by turning the second fraction over: 3/4 × 9/2 = 27/8 = 3 3/8.)</li>
  <li>A jacket is reduced by 15 % to £68. What was the original price? (68 ÷ 0.85 = £80.)</li>
  <li>Write 0.000 056 in standard form. (5.6 × 10⁻⁵.)</li>
  <li>£420 is shared between three people in the ratio 2 : 3 : 5. How much does each receive? (10 shares of £42, so £84, £126 and £210.)</li>
  <li>A car travels 168 km in 2 hours 20 minutes. Work out its average speed in km/h. (2 hours 20 minutes is 2⅓ hours, so 168 ÷ 2⅓ = 72 km/h.)</li>
  <li>Round 0.004 726 to two significant figures and state the upper bound of the rounded value. (0.0047, upper bound 0.004 75.)</li>
</ol>

<h3>14. Revision checklist</h3>
<ul>
  <li>Use column methods for the four operations, including with decimals.</li>
  <li>Apply the priority of operations, including indices and brackets.</li>
  <li>Add, subtract, multiply and divide fractions and mixed numbers.</li>
  <li>Convert between fractions, decimals and percentages, including recurring decimals.</li>
  <li>Round to a place value or a number of significant figures and use bounds.</li>
  <li>Write and calculate with standard form and simplify surds.</li>
  <li>Divide an amount in a given ratio and solve direct and inverse proportion problems.</li>
  <li>Calculate percentage change, compound interest and reverse percentages.</li>
</ul>`,
};
