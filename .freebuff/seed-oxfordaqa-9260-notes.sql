with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$number$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Number</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Mathematics (OxfordAQA): Number$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Mathematics (OxfordAQA): Number$lit$, $lit$<h2>Number</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$algebra$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Algebra</h2>
<p>Algebra is 25 to 40 per cent of the OxfordAQA 9260 papers and the topic where the Extension tier pulls furthest ahead: the Core paper stops at substitution, expanding, factorising and linear equations, while the Extension paper adds quadratics, simultaneous equations, functions, the equation of a straight line, simple calculus and the nth term of a sequence. This note covers all four statements in 3.2 in the order they are examined — notation and manipulation first, because every later method depends on it, then equations and inequalities, then graphs and calculus, then sequences. The rule that runs through the whole note is that an algebraic answer is a statement about numbers, so it can always be checked by substituting a value back in.</p>

<h3>1. Notation and collecting like terms</h3>
<p>Algebra uses letters for numbers that are not yet known or that vary. A term is a product of numbers and letters; like terms have exactly the same letters raised to exactly the same powers, and only like terms can be added or subtracted.</p>
<ul>
  <li>3x and 5x are like terms, so 3x + 5x = 8x.</li>
  <li>3x and 3x² are not like terms, so 3x + 3x² stays as it is.</li>
  <li>ab means a × b, and 4ab means 4 × a × b; the number is written first by convention.</li>
  <li>Substitution replaces each letter with a value: if x = −3 and y = 4, then 2x² − 3y = 2 × 9 − 12 = 6.</li>
  <li>Formula are stated in words first, then in symbols, and rearranging them is the same skill as solving an equation.</li>
</ul>

<h3>2. Expanding and factorising</h3>
<p>Expanding removes brackets by multiplying every term inside by the term outside. Factorising is the reverse and is always checked by expanding the result back.</p>
<ul>
  <li>3(2x + 5) = 6x + 15.</li>
  <li>(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15.</li>
  <li>(x + 4)² = x² + 8x + 16, not x² + 16 — the middle term comes from the two cross products.</li>
  <li>Common factor: 6x² + 9x = 3x(2x + 3).</li>
  <li>Difference of two squares: x² − 25 = (x + 5)(x − 5).</li>
  <li>A quadratic with a leading coefficient other than 1: 2x² + 7x + 3 = (2x + 1)(x + 3).</li>
</ul>
<p>Factorising is the reliable route to solving a quadratic, because a product is zero only when one of its factors is zero. That single fact is the whole of the next section.</p>

<h3>3. Rearranging formulae</h3>
<p>A formula is rearranged by doing the same operation to both sides, undoing the operations in reverse order. The subject of the formula is the letter on its own.</p>
<p>Make r the subject of A = πr²: divide both sides by π, then take the positive square root, so r = √(A ÷ π).</p>
<p>where A is the area of the circle, r is its radius and π is the constant 3.14159…</p>
<p>Where the subject appears twice, collect it on one side first. To make x the subject of y = 3x + 4x, write y = x(3 + 4) = 7x and divide by 7. Where a fraction is involved, multiply through by the denominator before doing anything else, because that removes the division in one step instead of several.</p>

<h3>4. Linear equations</h3>
<p>A linear equation has the unknown to the first power only, and solving it means undoing the operations around the unknown in reverse order.</p>
<ul>
  <li>4x − 7 = 17, so 4x = 24 and x = 6.</li>
  <li>3(x + 2) = 2x + 11, so 3x + 6 = 2x + 11 and x = 5.</li>
  <li>Fractions: x/3 + x/4 = 7 becomes 4x + 3x = 84, so 7x = 84 and x = 12.</li>
  <li>An equation with the unknown on both sides is solved by collecting the unknown on the side that keeps it positive.</li>
  <li>Always check by substitution: 4(6) − 7 = 17, as required.</li>
</ul>

<h3>5. Simultaneous equations</h3>
<p>Two equations in two unknowns are solved by eliminating one unknown, which is done by adding or subtracting the equations after scaling one or both so that a pair of coefficients matches.</p>
<p>2x + 3y = 16 and 5x − 3y = 19 add to give 7x = 35, so x = 5; substituting back gives 10 + 3y = 16, so y = 2.</p>
<p>where x and y are the two unknowns and the coefficients are chosen so that one pair cancels.</p>
<p>When neither pair cancels, multiply one equation: 3x + 2y = 12 and 2x + 5y = 8 become 15x + 10y = 60 and 4x + 10y = 16, which subtract to 11x = 44. A pair with no solution is inconsistent (the lines are parallel); a pair with infinitely many solutions is the same line twice.</p>

<h3>6. Quadratic equations</h3>
<p>A quadratic equation has the form ax² + bx + c = 0. It is solved by factorising when the factors are whole numbers, and by the formula when they are not.</p>
<p>x = (−b ± √(b² − 4ac)) ÷ 2a</p>
<p>where a, b and c are the coefficients in ax² + bx + c = 0, and the ± gives the two roots.</p>
<ul>
  <li>x² − 5x + 6 = 0 factorises as (x − 2)(x − 3) = 0, so x = 2 or x = 3.</li>
  <li>2x² + 7x + 3 = 0 factorises as (2x + 1)(x + 3) = 0, so x = −½ or x = −3.</li>
  <li>The formula is used when factorising fails, and the answer is rounded to the accuracy the question asks for.</li>
  <li>The discriminant b² − 4ac decides the nature of the roots: positive gives two, zero gives one repeated root, negative gives none.</li>
  <li>A quadratic graph is a parabola; its roots are where the curve crosses the x-axis, and its turning point is the vertex.</li>
</ul>

<h3>7. Inequalities</h3>
<p>An inequality is solved in the same way as an equation, with one exception: multiplying or dividing by a negative number reverses the direction of the inequality.</p>
<ul>
  <li>3x + 4 &lt; 19 gives 3x &lt; 15, so x &lt; 5.</li>
  <li>−2x ≥ 8 gives x ≤ −4, with the sign reversed by the division by −2.</li>
  <li>A solution set on a number line uses a filled circle for ≤ or ≥ and an open circle for &lt; or &gt;.</li>
  <li>Two inequalities describing one range are written together: −2 ≤ x &lt; 5.</li>
  <li>An integer-solutions question asks for the whole numbers in the range, so list them rather than sketching.</li>
</ul>

<h3>8. Functions and graphs</h3>
<p>A function maps an input to exactly one output. The notation f(x) names the function, and f(3) means the output when the input is 3.</p>
<ul>
  <li>If f(x) = 3x − 1, then f(4) = 11 and f(−2) = −7.</li>
  <li>The inverse f⁻¹ undoes the function, so f⁻¹(11) = 4.</li>
  <li>A composite function gf(x) applies f first, then g.</li>
  <li>A graph is a picture of every input and output pair; the x-axis holds the input and the y-axis holds the output.</li>
  <li>The shape follows the highest power: a straight line for x, a parabola for x², a cubic curve for x³.</li>
</ul>

<h3>9. Straight-line graphs</h3>
<p>A straight line has the equation y = mx + c, and both numbers in it are visible on the graph: m is the gradient and c is the y-intercept.</p>
<p>gradient = change in y ÷ change in x</p>
<p>where the change is measured between any two points on the line, and a falling line has a negative gradient.</p>
<ul>
  <li>Through (1, 2) and (4, 11): the gradient is 9 ÷ 3 = 3, and the line is y = 3x − 1.</li>
  <li>Parallel lines have equal gradients; perpendicular lines have gradients that multiply to −1.</li>
  <li>The graph crosses the x-axis where y = 0, which is the equation to solve for an intercept.</li>
  <li>A distance-time graph's gradient is speed, and a velocity-time graph's gradient is acceleration.</li>
</ul>

<h3>10. Calculus (Extension)</h3>
<p>Differentiation finds the gradient of a curve, which is the rate at which the output changes as the input changes. It is used for gradients, rates of change and turning points.</p>
<p>if y = axⁿ then dy/dx = anxⁿ⁻¹</p>
<p>where a is the coefficient, n is the power and dy/dx is the gradient function.</p>
<ul>
  <li>y = x³ gives dy/dx = 3x², so at x = 2 the gradient is 12.</li>
  <li>y = 5x² − 3x gives dy/dx = 10x − 3.</li>
  <li>A constant differentiates to zero, because a flat line has no gradient.</li>
  <li>A turning point is where dy/dx = 0; solving that equation locates it, and the second derivative decides whether it is a maximum or a minimum.</li>
</ul>

<h3>11. Sequences</h3>
<p>A sequence is a list of numbers following a rule. A linear sequence adds the same amount each time, and its nth term is of the form an + b; a quadratic sequence has a constant second difference and an nth term containing n².</p>
<ul>
  <li>5, 8, 11, 14 has a common difference of 3, so the nth term is 3n + 2.</li>
  <li>1, 4, 9, 16 are the square numbers, with nth term n².</li>
  <li>2, 5, 10, 17 has first differences 3, 5, 7 and second difference 2, so the nth term is n² + 1.</li>
  <li>A term-to-term rule describes the next term; a position-to-term rule jumps straight to any term.</li>
  <li>A Fibonacci-type sequence adds the previous two terms, so the rule cannot be written as a single expression in n.</li>
</ul>

<h3>12. Worked example</h3>
<p>Solve the simultaneous equations 3x + 2y = 16 and x − y = 2, then find the gradient of the line through the two points where the second equation crosses the axes.</p>
<p>From the second equation, x = y + 2. Substituting into the first: 3(y + 2) + 2y = 16, so 3y + 6 + 2y = 16, 5y = 10 and y = 2. Then x = 4. Check in the first equation: 3(4) + 2(2) = 12 + 4 = 16, as required.</p>
<p>For the second part, x − y = 2 crosses the x-axis at (2, 0) and the y-axis at (0, −2). The gradient is (−2 − 0) ÷ (0 − 2) = −2 ÷ −2 = 1, which agrees with the coefficient of x in y = x − 2.</p>
<p>Now a calculus check on the same idea. For y = x² − 6x + 5, find the turning point and the roots. The gradient function is dy/dx = 2x − 6, which is zero at x = 3, so the turning point is (3, −4). The roots solve x² − 6x + 5 = 0, which factorises as (x − 1)(x − 5), so x = 1 and x = 5 — and the vertex sits halfway between them, as it must.</p>

<h3>13. Typical mistakes</h3>
<ul>
  <li>Expanding (x + 4)² as x² + 16 and losing the middle term.</li>
  <li>Forgetting to reverse the inequality sign when dividing by a negative number.</li>
  <li>Adding unlike terms, such as writing 2x + 3x² as 5x³ or 5x².</li>
  <li>Solving a quadratic by factorising and reporting only one root.</li>
  <li>Substituting a negative number without brackets, so −3² becomes −9 instead of 9.</li>
  <li>Reading the gradient of a line as the intercept, or confusing the two numbers in y = mx + c.</li>
  <li>Differentiating a constant into a constant instead of zero.</li>
</ul>

<h3>14. Exam-style questions</h3>
<ol>
  <li>Expand and simplify (2x − 3)(x + 5). (2x² + 7x − 15.)</li>
  <li>Solve 5 − 2x &gt; 11. (x &lt; −3.)</li>
  <li>Solve x² + 3x − 10 = 0. (x = 2 or x = −5.)</li>
  <li>Make x the subject of y = (3x + 1) ÷ 2. (x = (2y − 1) ÷ 3.)</li>
  <li>Find the nth term of 7, 12, 17, 22. (5n + 2.)</li>
  <li>Differentiate y = 4x³ − 2x and find the gradient at x = 1. (12x² − 2, so 10.)</li>
</ol>

<h3>15. Revision checklist</h3>
<ul>
  <li>Substitute into an expression, including negative and fractional values.</li>
  <li>Expand single and double brackets and factorise by common factor, difference of squares and quadratic.</li>
  <li>Rearrange a formula, including one where the subject appears twice.</li>
  <li>Solve linear equations, simultaneous equations by elimination and substitution, and quadratics.</li>
  <li>Solve and represent inequalities on a number line.</li>
  <li>Use function notation and find the equation and gradient of a straight line.</li>
  <li>Differentiate a polynomial and use the gradient function for rates and turning points.</li>
  <li>Find the nth term of a linear or quadratic sequence.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Mathematics (OxfordAQA): Algebra$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Mathematics (OxfordAQA): Algebra$lit$, $lit$<h2>Algebra</h2>
<p>Algebra is 25 to 40 per cent of the OxfordAQA 9260 papers and the topic where the Extension tier pulls furthest ahead: the Core paper stops at substitution, expanding, factorising and linear equations, while the Extension paper adds quadratics, simultaneous equations, functions, the equation of a straight line, simple calculus and the nth term of a sequence. This note covers all four statements in 3.2 in the order they are examined — notation and manipulation first, because every later method depends on it, then equations and inequalities, then graphs and calculus, then sequences. The rule that runs through the whole note is that an algebraic answer is a statement about numbers, so it can always be checked by substituting a value back in.</p>

<h3>1. Notation and collecting like terms</h3>
<p>Algebra uses letters for numbers that are not yet known or that vary. A term is a product of numbers and letters; like terms have exactly the same letters raised to exactly the same powers, and only like terms can be added or subtracted.</p>
<ul>
  <li>3x and 5x are like terms, so 3x + 5x = 8x.</li>
  <li>3x and 3x² are not like terms, so 3x + 3x² stays as it is.</li>
  <li>ab means a × b, and 4ab means 4 × a × b; the number is written first by convention.</li>
  <li>Substitution replaces each letter with a value: if x = −3 and y = 4, then 2x² − 3y = 2 × 9 − 12 = 6.</li>
  <li>Formula are stated in words first, then in symbols, and rearranging them is the same skill as solving an equation.</li>
</ul>

<h3>2. Expanding and factorising</h3>
<p>Expanding removes brackets by multiplying every term inside by the term outside. Factorising is the reverse and is always checked by expanding the result back.</p>
<ul>
  <li>3(2x + 5) = 6x + 15.</li>
  <li>(x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15.</li>
  <li>(x + 4)² = x² + 8x + 16, not x² + 16 — the middle term comes from the two cross products.</li>
  <li>Common factor: 6x² + 9x = 3x(2x + 3).</li>
  <li>Difference of two squares: x² − 25 = (x + 5)(x − 5).</li>
  <li>A quadratic with a leading coefficient other than 1: 2x² + 7x + 3 = (2x + 1)(x + 3).</li>
</ul>
<p>Factorising is the reliable route to solving a quadratic, because a product is zero only when one of its factors is zero. That single fact is the whole of the next section.</p>

<h3>3. Rearranging formulae</h3>
<p>A formula is rearranged by doing the same operation to both sides, undoing the operations in reverse order. The subject of the formula is the letter on its own.</p>
<p>Make r the subject of A = πr²: divide both sides by π, then take the positive square root, so r = √(A ÷ π).</p>
<p>where A is the area of the circle, r is its radius and π is the constant 3.14159…</p>
<p>Where the subject appears twice, collect it on one side first. To make x the subject of y = 3x + 4x, write y = x(3 + 4) = 7x and divide by 7. Where a fraction is involved, multiply through by the denominator before doing anything else, because that removes the division in one step instead of several.</p>

<h3>4. Linear equations</h3>
<p>A linear equation has the unknown to the first power only, and solving it means undoing the operations around the unknown in reverse order.</p>
<ul>
  <li>4x − 7 = 17, so 4x = 24 and x = 6.</li>
  <li>3(x + 2) = 2x + 11, so 3x + 6 = 2x + 11 and x = 5.</li>
  <li>Fractions: x/3 + x/4 = 7 becomes 4x + 3x = 84, so 7x = 84 and x = 12.</li>
  <li>An equation with the unknown on both sides is solved by collecting the unknown on the side that keeps it positive.</li>
  <li>Always check by substitution: 4(6) − 7 = 17, as required.</li>
</ul>

<h3>5. Simultaneous equations</h3>
<p>Two equations in two unknowns are solved by eliminating one unknown, which is done by adding or subtracting the equations after scaling one or both so that a pair of coefficients matches.</p>
<p>2x + 3y = 16 and 5x − 3y = 19 add to give 7x = 35, so x = 5; substituting back gives 10 + 3y = 16, so y = 2.</p>
<p>where x and y are the two unknowns and the coefficients are chosen so that one pair cancels.</p>
<p>When neither pair cancels, multiply one equation: 3x + 2y = 12 and 2x + 5y = 8 become 15x + 10y = 60 and 4x + 10y = 16, which subtract to 11x = 44. A pair with no solution is inconsistent (the lines are parallel); a pair with infinitely many solutions is the same line twice.</p>

<h3>6. Quadratic equations</h3>
<p>A quadratic equation has the form ax² + bx + c = 0. It is solved by factorising when the factors are whole numbers, and by the formula when they are not.</p>
<p>x = (−b ± √(b² − 4ac)) ÷ 2a</p>
<p>where a, b and c are the coefficients in ax² + bx + c = 0, and the ± gives the two roots.</p>
<ul>
  <li>x² − 5x + 6 = 0 factorises as (x − 2)(x − 3) = 0, so x = 2 or x = 3.</li>
  <li>2x² + 7x + 3 = 0 factorises as (2x + 1)(x + 3) = 0, so x = −½ or x = −3.</li>
  <li>The formula is used when factorising fails, and the answer is rounded to the accuracy the question asks for.</li>
  <li>The discriminant b² − 4ac decides the nature of the roots: positive gives two, zero gives one repeated root, negative gives none.</li>
  <li>A quadratic graph is a parabola; its roots are where the curve crosses the x-axis, and its turning point is the vertex.</li>
</ul>

<h3>7. Inequalities</h3>
<p>An inequality is solved in the same way as an equation, with one exception: multiplying or dividing by a negative number reverses the direction of the inequality.</p>
<ul>
  <li>3x + 4 &lt; 19 gives 3x &lt; 15, so x &lt; 5.</li>
  <li>−2x ≥ 8 gives x ≤ −4, with the sign reversed by the division by −2.</li>
  <li>A solution set on a number line uses a filled circle for ≤ or ≥ and an open circle for &lt; or &gt;.</li>
  <li>Two inequalities describing one range are written together: −2 ≤ x &lt; 5.</li>
  <li>An integer-solutions question asks for the whole numbers in the range, so list them rather than sketching.</li>
</ul>

<h3>8. Functions and graphs</h3>
<p>A function maps an input to exactly one output. The notation f(x) names the function, and f(3) means the output when the input is 3.</p>
<ul>
  <li>If f(x) = 3x − 1, then f(4) = 11 and f(−2) = −7.</li>
  <li>The inverse f⁻¹ undoes the function, so f⁻¹(11) = 4.</li>
  <li>A composite function gf(x) applies f first, then g.</li>
  <li>A graph is a picture of every input and output pair; the x-axis holds the input and the y-axis holds the output.</li>
  <li>The shape follows the highest power: a straight line for x, a parabola for x², a cubic curve for x³.</li>
</ul>

<h3>9. Straight-line graphs</h3>
<p>A straight line has the equation y = mx + c, and both numbers in it are visible on the graph: m is the gradient and c is the y-intercept.</p>
<p>gradient = change in y ÷ change in x</p>
<p>where the change is measured between any two points on the line, and a falling line has a negative gradient.</p>
<ul>
  <li>Through (1, 2) and (4, 11): the gradient is 9 ÷ 3 = 3, and the line is y = 3x − 1.</li>
  <li>Parallel lines have equal gradients; perpendicular lines have gradients that multiply to −1.</li>
  <li>The graph crosses the x-axis where y = 0, which is the equation to solve for an intercept.</li>
  <li>A distance-time graph's gradient is speed, and a velocity-time graph's gradient is acceleration.</li>
</ul>

<h3>10. Calculus (Extension)</h3>
<p>Differentiation finds the gradient of a curve, which is the rate at which the output changes as the input changes. It is used for gradients, rates of change and turning points.</p>
<p>if y = axⁿ then dy/dx = anxⁿ⁻¹</p>
<p>where a is the coefficient, n is the power and dy/dx is the gradient function.</p>
<ul>
  <li>y = x³ gives dy/dx = 3x², so at x = 2 the gradient is 12.</li>
  <li>y = 5x² − 3x gives dy/dx = 10x − 3.</li>
  <li>A constant differentiates to zero, because a flat line has no gradient.</li>
  <li>A turning point is where dy/dx = 0; solving that equation locates it, and the second derivative decides whether it is a maximum or a minimum.</li>
</ul>

<h3>11. Sequences</h3>
<p>A sequence is a list of numbers following a rule. A linear sequence adds the same amount each time, and its nth term is of the form an + b; a quadratic sequence has a constant second difference and an nth term containing n².</p>
<ul>
  <li>5, 8, 11, 14 has a common difference of 3, so the nth term is 3n + 2.</li>
  <li>1, 4, 9, 16 are the square numbers, with nth term n².</li>
  <li>2, 5, 10, 17 has first differences 3, 5, 7 and second difference 2, so the nth term is n² + 1.</li>
  <li>A term-to-term rule describes the next term; a position-to-term rule jumps straight to any term.</li>
  <li>A Fibonacci-type sequence adds the previous two terms, so the rule cannot be written as a single expression in n.</li>
</ul>

<h3>12. Worked example</h3>
<p>Solve the simultaneous equations 3x + 2y = 16 and x − y = 2, then find the gradient of the line through the two points where the second equation crosses the axes.</p>
<p>From the second equation, x = y + 2. Substituting into the first: 3(y + 2) + 2y = 16, so 3y + 6 + 2y = 16, 5y = 10 and y = 2. Then x = 4. Check in the first equation: 3(4) + 2(2) = 12 + 4 = 16, as required.</p>
<p>For the second part, x − y = 2 crosses the x-axis at (2, 0) and the y-axis at (0, −2). The gradient is (−2 − 0) ÷ (0 − 2) = −2 ÷ −2 = 1, which agrees with the coefficient of x in y = x − 2.</p>
<p>Now a calculus check on the same idea. For y = x² − 6x + 5, find the turning point and the roots. The gradient function is dy/dx = 2x − 6, which is zero at x = 3, so the turning point is (3, −4). The roots solve x² − 6x + 5 = 0, which factorises as (x − 1)(x − 5), so x = 1 and x = 5 — and the vertex sits halfway between them, as it must.</p>

<h3>13. Typical mistakes</h3>
<ul>
  <li>Expanding (x + 4)² as x² + 16 and losing the middle term.</li>
  <li>Forgetting to reverse the inequality sign when dividing by a negative number.</li>
  <li>Adding unlike terms, such as writing 2x + 3x² as 5x³ or 5x².</li>
  <li>Solving a quadratic by factorising and reporting only one root.</li>
  <li>Substituting a negative number without brackets, so −3² becomes −9 instead of 9.</li>
  <li>Reading the gradient of a line as the intercept, or confusing the two numbers in y = mx + c.</li>
  <li>Differentiating a constant into a constant instead of zero.</li>
</ul>

<h3>14. Exam-style questions</h3>
<ol>
  <li>Expand and simplify (2x − 3)(x + 5). (2x² + 7x − 15.)</li>
  <li>Solve 5 − 2x &gt; 11. (x &lt; −3.)</li>
  <li>Solve x² + 3x − 10 = 0. (x = 2 or x = −5.)</li>
  <li>Make x the subject of y = (3x + 1) ÷ 2. (x = (2y − 1) ÷ 3.)</li>
  <li>Find the nth term of 7, 12, 17, 22. (5n + 2.)</li>
  <li>Differentiate y = 4x³ − 2x and find the gradient at x = 1. (12x² − 2, so 10.)</li>
</ol>

<h3>15. Revision checklist</h3>
<ul>
  <li>Substitute into an expression, including negative and fractional values.</li>
  <li>Expand single and double brackets and factorise by common factor, difference of squares and quadratic.</li>
  <li>Rearrange a formula, including one where the subject appears twice.</li>
  <li>Solve linear equations, simultaneous equations by elimination and substitution, and quadratics.</li>
  <li>Solve and represent inequalities on a number line.</li>
  <li>Use function notation and find the equation and gradient of a straight line.</li>
  <li>Differentiate a polynomial and use the gradient function for rates and turning points.</li>
  <li>Find the nth term of a linear or quadratic sequence.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$geometry-and-measures$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Geometry and measures</h2>
<p>Geometry and measures is worth a quarter of the OxfordAQA 9260 papers, and it is the topic where a diagram is part of the working rather than an illustration. Statement 3.3.1 asks for the properties of shapes — angle facts, circle theorems, constructions and loci — and 3.3.2 is mensuration: the calculation of length, area and volume, with Pythagoras and trigonometry carrying the calculation into triangles. The Core tier stops there, while the Extension tier adds the sine and cosine rules, transformations with matrices, and vectors. Everything in 3.3 rests on three ideas — that angles in a triangle add to 180°, that similar shapes have proportional sides, and that a measurement is only meaningful with its unit — so those three ideas are worth being certain about before the rest.</p>

<h3>1. Angle facts and polygons</h3>
<p>Angles on a straight line add to 180°, angles around a point add to 360°, and vertically opposite angles are equal. Parallel lines give equal corresponding angles, equal alternate angles and co-interior angles that add to 180°.</p>
<ul>
  <li>The interior angles of a triangle add to 180°; of a quadrilateral, 360°.</li>
  <li>An exterior angle of a triangle equals the sum of the two opposite interior angles.</li>
  <li>For a polygon with n sides, the interior angles add to (n − 2) × 180°, and each exterior angle of a regular polygon is 360° ÷ n.</li>
  <li>A regular pentagon has interior angles of 108° and exterior angles of 72°.</li>
  <li>An isosceles triangle has two equal sides and two equal base angles — the reason many "find the angle" questions can be answered with one fact.</li>
</ul>

<h3>2. Circle theorems</h3>
<p>The circle theorems are stated theorems, not facts to rediscover, and a reason must be quoted for each step in a proof-style question.</p>
<ul>
  <li>The angle in a semicircle is 90°.</li>
  <li>The angle at the centre is twice the angle at the circumference standing on the same arc.</li>
  <li>Angles in the same segment are equal.</li>
  <li>A tangent is perpendicular to the radius at the point of contact.</li>
  <li>Two tangents drawn from an external point are equal in length.</li>
  <li>Opposite angles of a cyclic quadrilateral add to 180°.</li>
  <li>The perpendicular from the centre to a chord bisects the chord.</li>
</ul>

<h3>3. Constructions and loci</h3>
<p>A construction is done with a straight edge and a pair of compasses and must leave the construction arcs visible; the arcs are the evidence that the method was used.</p>
<ul>
  <li>To bisect an angle, draw an arc from the vertex, then equal arcs from the two crossing points, and join the vertex to where they meet.</li>
  <li>To bisect a line, draw equal arcs from each end and join the two crossing points.</li>
  <li>To construct a perpendicular from a point, use the same arc method, and a perpendicular bisector is the locus of points equidistant from two given points.</li>
  <li>A locus is the set of all points satisfying a condition: a fixed distance from a point is a circle, a fixed distance from a line is a pair of parallel lines, and equidistance from two lines is the angle bisector.</li>
  <li>A region satisfying two conditions is the overlap of their loci, and it is the overlap that a shaded-region question asks for.</li>
</ul>

<h3>4. Perimeter, area and circles</h3>
<p>Area is measured in square units and perimeter in linear units; a question that mixes them is testing whether the units were read.</p>
<p>area of a circle = πr² and circumference = 2πr</p>
<p>where r is the radius and π is 3.14159…, used as 3.14 or the calculator key unless told otherwise.</p>
<ul>
  <li>Rectangle: area = length × width. Triangle: area = ½ × base × height, where the height is perpendicular to the base.</li>
  <li>Parallelogram: area = base × height. Trapezium: area = ½ × (a + b) × height.</li>
  <li>A sector's area is the fraction of the circle given by the angle: (θ ÷ 360) × πr².</li>
  <li>Arc length is the same fraction of the circumference: (θ ÷ 360) × 2πr.</li>
  <li>A compound shape is split into rectangles, triangles or sectors, and the parts are added — or subtracted, when a piece is removed.</li>
</ul>

<h3>5. Volume and surface area</h3>
<p>Volume is measured in cubic units and surface area in square units. A prism is any solid with a constant cross-section, and its volume is the cross-sectional area multiplied by its length.</p>
<ul>
  <li>Cuboid: volume = length × width × height; surface area = 2(lw + lh + wh).</li>
  <li>Cylinder: volume = πr²h; curved surface area = 2πrh.</li>
  <li>Cone: volume = ⅓πr²h. Sphere: volume = 4/3 πr³; surface area = 4πr².</li>
  <li>Density links mass and volume: density = mass ÷ volume, so a mass in grams and a volume in cm³ give grams per cm³.</li>
  <li>A flow problem uses volume per second: a pipe delivering 2 litres per second fills a 1.2 m³ tank in 600 seconds.</li>
</ul>

<h3>6. Pythagoras and trigonometry</h3>
<p>Pythagoras applies to right-angled triangles and trigonometry to their angles and sides. Both need the sides identified relative to the angle being used.</p>
<p>a² + b² = c²</p>
<p>where c is the hypotenuse, the side opposite the right angle, and a and b are the other two sides.</p>
<ul>
  <li>A 3-4-5 triangle is right-angled, and so is any multiple of it.</li>
  <li>The hypotenuse is 13 when the other sides are 5 and 12, because 25 + 144 = 169.</li>
  <li>sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent.</li>
  <li>To find a side, use the ratio containing the known side and the unknown; to find an angle, use the inverse function.</li>
  <li>An angle of elevation is measured up from the horizontal and an angle of depression down from it; the two are equal when taken between the same pair of parallel lines.</li>
</ul>

<h3>7. The sine and cosine rules (Extension)</h3>
<p>When a triangle is not right-angled, the sine rule handles a matching side and angle, and the cosine rule handles three sides and one angle.</p>
<p>a ÷ sin A = b ÷ sin B = c ÷ sin C</p>
<p>where a is the side opposite angle A, and the same pairing holds for the other two sides.</p>
<p>cosine rule: a² = b² + c² − 2bc cos A</p>
<p>where A is the angle between sides b and c, and the rule is used when two sides and the included angle are known, or all three sides.</p>
<p>Area of a triangle with an included angle: area = ½ab sin C, where C is the angle between sides a and b. The ambiguous case of the sine rule gives two possible angles, and both are reported unless the diagram rules one out.</p>

<h3>8. Transformations</h3>
<p>A transformation moves or resizes a shape. The four named in the specification are translation, reflection, rotation and enlargement, and a full-mark answer names the transformation and gives every quantity that defines it.</p>
<ul>
  <li>Translation is described by a column vector, and the shape does not turn.</li>
  <li>Reflection is described by the mirror line, given as an equation.</li>
  <li>Rotation is described by the angle, the direction and the centre.</li>
  <li>Enlargement is described by the scale factor and the centre; a negative scale factor places the image on the other side of the centre.</li>
  <li>An enlargement with scale factor k multiplies lengths by k, areas by k² and volumes by k³.</li>
</ul>

<h3>9. Matrices (Extension)</h3>
<p>A matrix is a rectangular array of numbers, and a 2 × 2 matrix can represent a transformation of the plane. Multiplying a matrix by a position vector gives the image point.</p>
<p>The identity matrix leaves every point where it is: the entries are 1 on the leading diagonal and 0 elsewhere.</p>
<p>where a 2 × 2 matrix has the form with four entries, and the identity has 1s on the diagonal from top left to bottom right.</p>
<ul>
  <li>Matrix multiplication is row by column, and the orders must match: a 2 × 2 by a 2 × 1 gives a 2 × 1.</li>
  <li>Matrix multiplication is not commutative, so AB is usually not BA.</li>
  <li>A rotation of 90° anticlockwise about the origin has a matrix with 0, −1, 1 and 0 as its entries, reading across the rows.</li>
  <li>A reflection in the y-axis has −1 and 1 on the diagonal and 0 elsewhere.</li>
  <li>The determinant of a 2 × 2 matrix is ad − bc, and its sign tells you whether the transformation reverses orientation.</li>
</ul>

<h3>10. Vectors (Extension)</h3>
<p>A vector has magnitude and direction and is written as a column vector or in bold. Two vectors are equal when both components are equal, and a scalar multiple changes the length but not the line of action.</p>
<ul>
  <li>Adding vectors places them nose to tail: the sum is the single vector from the start of the first to the end of the second.</li>
  <li>Subtracting a vector is adding its negative, which reverses its direction.</li>
  <li>The magnitude of a column vector with components x and y is √(x² + y²), by Pythagoras.</li>
  <li>Points are collinear when one vector is a scalar multiple of another, and a midpoint is found by averaging the position vectors.</li>
  <li>A vector proof shows that two paths from the same start to the same end are equal, which is why it is written as a chain of substitutions.</li>
</ul>

<h3>11. Worked example</h3>
<p>A triangle has sides 8 cm and 11 cm with an included angle of 40°. Find the third side and the area.</p>
<p>The third side uses the cosine rule: a² = 8² + 11² − 2 × 8 × 11 × cos 40°. Now 64 + 121 = 185 and 2 × 8 × 11 = 176, with cos 40° = 0.766, so a² = 185 − 134.8 = 50.2 and a = 7.09 cm to three significant figures.</p>
<p>The area uses the included angle: ½ × 8 × 11 × sin 40° = 44 × 0.643 = 28.3 cm².</p>
<p>Now the same triangle as a vector problem. If a point P divides the side of length 7.09 in the ratio 2 : 1, its position vector is two thirds of the way along, so the vector from P to the opposite vertex is a combination of the two side vectors — the standard proof that three medians meet at a point.</p>

<h3>12. Typical mistakes</h3>
<ul>
  <li>Using the sine rule when the cosine rule is needed, which happens whenever the known angle is not opposite a known side.</li>
  <li>Forgetting to square-root the result of Pythagoras, or adding the squares when one side is the hypotenuse.</li>
  <li>Mixing units, such as an area in cm² and a length in mm, without converting.</li>
  <li>Describing a rotation without its centre, or a reflection without the equation of the mirror line.</li>
  <li>Assuming an enlargement with a negative scale factor keeps the image on the same side of the centre.</li>
  <li>Leaving a construction without its arcs, which loses the method marks even when the line is right.</li>
  <li>Quoting a circle theorem in a proof without naming it.</li>
</ul>

<h3>13. Exam-style questions</h3>
<ol>
  <li>Find the interior angle of a regular octagon. (135°.)</li>
  <li>A cylinder has radius 4 cm and height 9 cm. Find its volume, to three significant figures. (452 cm³.)</li>
  <li>In a right-angled triangle the hypotenuse is 15 cm and one side is 9 cm. Find the other side. (12 cm.)</li>
  <li>Find the area of a triangle with sides 6 cm and 9 cm and an included angle of 55°. (22.1 cm².)</li>
  <li>Describe fully the transformation mapping a shape onto its image after a turn of 90° clockwise about the origin. (A rotation of 90° clockwise about the origin.)</li>
  <li>A vector has components 3 and −4. Find its magnitude. (5.)</li>
</ol>

<h3>14. Revision checklist</h3>
<ul>
  <li>Use angle facts, including parallel lines, polygons and the circle theorems.</li>
  <li>Perform the standard constructions and describe a locus.</li>
  <li>Calculate perimeter, area, arc length, sector area, volume and surface area.</li>
  <li>Apply Pythagoras, right-angled trigonometry, the sine rule and the cosine rule.</li>
  <li>Describe a transformation fully and use scale factors for length, area and volume.</li>
  <li>Multiply matrices and use them to represent transformations.</li>
  <li>Add, subtract and scale vectors, and prove points are collinear.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Mathematics (OxfordAQA): Geometry and measures$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Mathematics (OxfordAQA): Geometry and measures$lit$, $lit$<h2>Geometry and measures</h2>
<p>Geometry and measures is worth a quarter of the OxfordAQA 9260 papers, and it is the topic where a diagram is part of the working rather than an illustration. Statement 3.3.1 asks for the properties of shapes — angle facts, circle theorems, constructions and loci — and 3.3.2 is mensuration: the calculation of length, area and volume, with Pythagoras and trigonometry carrying the calculation into triangles. The Core tier stops there, while the Extension tier adds the sine and cosine rules, transformations with matrices, and vectors. Everything in 3.3 rests on three ideas — that angles in a triangle add to 180°, that similar shapes have proportional sides, and that a measurement is only meaningful with its unit — so those three ideas are worth being certain about before the rest.</p>

<h3>1. Angle facts and polygons</h3>
<p>Angles on a straight line add to 180°, angles around a point add to 360°, and vertically opposite angles are equal. Parallel lines give equal corresponding angles, equal alternate angles and co-interior angles that add to 180°.</p>
<ul>
  <li>The interior angles of a triangle add to 180°; of a quadrilateral, 360°.</li>
  <li>An exterior angle of a triangle equals the sum of the two opposite interior angles.</li>
  <li>For a polygon with n sides, the interior angles add to (n − 2) × 180°, and each exterior angle of a regular polygon is 360° ÷ n.</li>
  <li>A regular pentagon has interior angles of 108° and exterior angles of 72°.</li>
  <li>An isosceles triangle has two equal sides and two equal base angles — the reason many "find the angle" questions can be answered with one fact.</li>
</ul>

<h3>2. Circle theorems</h3>
<p>The circle theorems are stated theorems, not facts to rediscover, and a reason must be quoted for each step in a proof-style question.</p>
<ul>
  <li>The angle in a semicircle is 90°.</li>
  <li>The angle at the centre is twice the angle at the circumference standing on the same arc.</li>
  <li>Angles in the same segment are equal.</li>
  <li>A tangent is perpendicular to the radius at the point of contact.</li>
  <li>Two tangents drawn from an external point are equal in length.</li>
  <li>Opposite angles of a cyclic quadrilateral add to 180°.</li>
  <li>The perpendicular from the centre to a chord bisects the chord.</li>
</ul>

<h3>3. Constructions and loci</h3>
<p>A construction is done with a straight edge and a pair of compasses and must leave the construction arcs visible; the arcs are the evidence that the method was used.</p>
<ul>
  <li>To bisect an angle, draw an arc from the vertex, then equal arcs from the two crossing points, and join the vertex to where they meet.</li>
  <li>To bisect a line, draw equal arcs from each end and join the two crossing points.</li>
  <li>To construct a perpendicular from a point, use the same arc method, and a perpendicular bisector is the locus of points equidistant from two given points.</li>
  <li>A locus is the set of all points satisfying a condition: a fixed distance from a point is a circle, a fixed distance from a line is a pair of parallel lines, and equidistance from two lines is the angle bisector.</li>
  <li>A region satisfying two conditions is the overlap of their loci, and it is the overlap that a shaded-region question asks for.</li>
</ul>

<h3>4. Perimeter, area and circles</h3>
<p>Area is measured in square units and perimeter in linear units; a question that mixes them is testing whether the units were read.</p>
<p>area of a circle = πr² and circumference = 2πr</p>
<p>where r is the radius and π is 3.14159…, used as 3.14 or the calculator key unless told otherwise.</p>
<ul>
  <li>Rectangle: area = length × width. Triangle: area = ½ × base × height, where the height is perpendicular to the base.</li>
  <li>Parallelogram: area = base × height. Trapezium: area = ½ × (a + b) × height.</li>
  <li>A sector's area is the fraction of the circle given by the angle: (θ ÷ 360) × πr².</li>
  <li>Arc length is the same fraction of the circumference: (θ ÷ 360) × 2πr.</li>
  <li>A compound shape is split into rectangles, triangles or sectors, and the parts are added — or subtracted, when a piece is removed.</li>
</ul>

<h3>5. Volume and surface area</h3>
<p>Volume is measured in cubic units and surface area in square units. A prism is any solid with a constant cross-section, and its volume is the cross-sectional area multiplied by its length.</p>
<ul>
  <li>Cuboid: volume = length × width × height; surface area = 2(lw + lh + wh).</li>
  <li>Cylinder: volume = πr²h; curved surface area = 2πrh.</li>
  <li>Cone: volume = ⅓πr²h. Sphere: volume = 4/3 πr³; surface area = 4πr².</li>
  <li>Density links mass and volume: density = mass ÷ volume, so a mass in grams and a volume in cm³ give grams per cm³.</li>
  <li>A flow problem uses volume per second: a pipe delivering 2 litres per second fills a 1.2 m³ tank in 600 seconds.</li>
</ul>

<h3>6. Pythagoras and trigonometry</h3>
<p>Pythagoras applies to right-angled triangles and trigonometry to their angles and sides. Both need the sides identified relative to the angle being used.</p>
<p>a² + b² = c²</p>
<p>where c is the hypotenuse, the side opposite the right angle, and a and b are the other two sides.</p>
<ul>
  <li>A 3-4-5 triangle is right-angled, and so is any multiple of it.</li>
  <li>The hypotenuse is 13 when the other sides are 5 and 12, because 25 + 144 = 169.</li>
  <li>sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent.</li>
  <li>To find a side, use the ratio containing the known side and the unknown; to find an angle, use the inverse function.</li>
  <li>An angle of elevation is measured up from the horizontal and an angle of depression down from it; the two are equal when taken between the same pair of parallel lines.</li>
</ul>

<h3>7. The sine and cosine rules (Extension)</h3>
<p>When a triangle is not right-angled, the sine rule handles a matching side and angle, and the cosine rule handles three sides and one angle.</p>
<p>a ÷ sin A = b ÷ sin B = c ÷ sin C</p>
<p>where a is the side opposite angle A, and the same pairing holds for the other two sides.</p>
<p>cosine rule: a² = b² + c² − 2bc cos A</p>
<p>where A is the angle between sides b and c, and the rule is used when two sides and the included angle are known, or all three sides.</p>
<p>Area of a triangle with an included angle: area = ½ab sin C, where C is the angle between sides a and b. The ambiguous case of the sine rule gives two possible angles, and both are reported unless the diagram rules one out.</p>

<h3>8. Transformations</h3>
<p>A transformation moves or resizes a shape. The four named in the specification are translation, reflection, rotation and enlargement, and a full-mark answer names the transformation and gives every quantity that defines it.</p>
<ul>
  <li>Translation is described by a column vector, and the shape does not turn.</li>
  <li>Reflection is described by the mirror line, given as an equation.</li>
  <li>Rotation is described by the angle, the direction and the centre.</li>
  <li>Enlargement is described by the scale factor and the centre; a negative scale factor places the image on the other side of the centre.</li>
  <li>An enlargement with scale factor k multiplies lengths by k, areas by k² and volumes by k³.</li>
</ul>

<h3>9. Matrices (Extension)</h3>
<p>A matrix is a rectangular array of numbers, and a 2 × 2 matrix can represent a transformation of the plane. Multiplying a matrix by a position vector gives the image point.</p>
<p>The identity matrix leaves every point where it is: the entries are 1 on the leading diagonal and 0 elsewhere.</p>
<p>where a 2 × 2 matrix has the form with four entries, and the identity has 1s on the diagonal from top left to bottom right.</p>
<ul>
  <li>Matrix multiplication is row by column, and the orders must match: a 2 × 2 by a 2 × 1 gives a 2 × 1.</li>
  <li>Matrix multiplication is not commutative, so AB is usually not BA.</li>
  <li>A rotation of 90° anticlockwise about the origin has a matrix with 0, −1, 1 and 0 as its entries, reading across the rows.</li>
  <li>A reflection in the y-axis has −1 and 1 on the diagonal and 0 elsewhere.</li>
  <li>The determinant of a 2 × 2 matrix is ad − bc, and its sign tells you whether the transformation reverses orientation.</li>
</ul>

<h3>10. Vectors (Extension)</h3>
<p>A vector has magnitude and direction and is written as a column vector or in bold. Two vectors are equal when both components are equal, and a scalar multiple changes the length but not the line of action.</p>
<ul>
  <li>Adding vectors places them nose to tail: the sum is the single vector from the start of the first to the end of the second.</li>
  <li>Subtracting a vector is adding its negative, which reverses its direction.</li>
  <li>The magnitude of a column vector with components x and y is √(x² + y²), by Pythagoras.</li>
  <li>Points are collinear when one vector is a scalar multiple of another, and a midpoint is found by averaging the position vectors.</li>
  <li>A vector proof shows that two paths from the same start to the same end are equal, which is why it is written as a chain of substitutions.</li>
</ul>

<h3>11. Worked example</h3>
<p>A triangle has sides 8 cm and 11 cm with an included angle of 40°. Find the third side and the area.</p>
<p>The third side uses the cosine rule: a² = 8² + 11² − 2 × 8 × 11 × cos 40°. Now 64 + 121 = 185 and 2 × 8 × 11 = 176, with cos 40° = 0.766, so a² = 185 − 134.8 = 50.2 and a = 7.09 cm to three significant figures.</p>
<p>The area uses the included angle: ½ × 8 × 11 × sin 40° = 44 × 0.643 = 28.3 cm².</p>
<p>Now the same triangle as a vector problem. If a point P divides the side of length 7.09 in the ratio 2 : 1, its position vector is two thirds of the way along, so the vector from P to the opposite vertex is a combination of the two side vectors — the standard proof that three medians meet at a point.</p>

<h3>12. Typical mistakes</h3>
<ul>
  <li>Using the sine rule when the cosine rule is needed, which happens whenever the known angle is not opposite a known side.</li>
  <li>Forgetting to square-root the result of Pythagoras, or adding the squares when one side is the hypotenuse.</li>
  <li>Mixing units, such as an area in cm² and a length in mm, without converting.</li>
  <li>Describing a rotation without its centre, or a reflection without the equation of the mirror line.</li>
  <li>Assuming an enlargement with a negative scale factor keeps the image on the same side of the centre.</li>
  <li>Leaving a construction without its arcs, which loses the method marks even when the line is right.</li>
  <li>Quoting a circle theorem in a proof without naming it.</li>
</ul>

<h3>13. Exam-style questions</h3>
<ol>
  <li>Find the interior angle of a regular octagon. (135°.)</li>
  <li>A cylinder has radius 4 cm and height 9 cm. Find its volume, to three significant figures. (452 cm³.)</li>
  <li>In a right-angled triangle the hypotenuse is 15 cm and one side is 9 cm. Find the other side. (12 cm.)</li>
  <li>Find the area of a triangle with sides 6 cm and 9 cm and an included angle of 55°. (22.1 cm².)</li>
  <li>Describe fully the transformation mapping a shape onto its image after a turn of 90° clockwise about the origin. (A rotation of 90° clockwise about the origin.)</li>
  <li>A vector has components 3 and −4. Find its magnitude. (5.)</li>
</ol>

<h3>14. Revision checklist</h3>
<ul>
  <li>Use angle facts, including parallel lines, polygons and the circle theorems.</li>
  <li>Perform the standard constructions and describe a locus.</li>
  <li>Calculate perimeter, area, arc length, sector area, volume and surface area.</li>
  <li>Apply Pythagoras, right-angled trigonometry, the sine rule and the cosine rule.</li>
  <li>Describe a transformation fully and use scale factors for length, area and volume.</li>
  <li>Multiply matrices and use them to represent transformations.</li>
  <li>Add, subtract and scale vectors, and prove points are collinear.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$statistics-and-probability$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Statistics and probability</h2>
<p>Statistics and probability is the smallest of the four topics on the OxfordAQA 9260 papers — 15 to 20 per cent of the Core tier and 10 to 15 per cent of the Extension tier — but it carries a disproportionate share of the "explain" marks, because a chart can be read correctly and still be described badly. The Core tier asks for averages from a list or a table, simple charts and basic probability; the Extension tier adds cumulative frequency, box plots, histograms with unequal class widths, scatter graphs with a line of best fit, and tree diagrams and Venn diagrams for combined events. This note covers all three statements in 3.4 — the presentation and analysis of data, the interpretation of charts, and probability — and keeps the arithmetic short, because the marks here are earned by choosing the right average, reading the right axis and stating the probability with its denominator.</p>

<h3>1. Collecting and classifying data</h3>
<p>Data is either qualitative (a category, such as eye colour) or quantitative (a number). Quantitative data is discrete when it can only take particular values, such as the number of siblings, and continuous when it can take any value in a range, such as a height. The distinction decides how the data is grouped.</p>
<ul>
  <li>A population is everything being studied; a sample is the part actually measured.</li>
  <li>A random sample gives every member of the population an equal chance of selection, which is what makes a conclusion generalisable.</li>
  <li>A biased sample over-represents one group — surveying a gym about exercise, for instance — and no amount of arithmetic repairs it.</li>
  <li>Primary data is collected by the person using it; secondary data comes from someone else and must be checked for relevance.</li>
  <li>Class intervals must not overlap and should cover every value, or a tally will lose data at the boundary.</li>
</ul>

<h3>2. Tables, tallies and frequency</h3>
<p>A frequency table counts how many times each value or class occurs. The total of the frequency column is the number of observations, and every average in this note is computed from that column rather than from the raw list.</p>
<table border="1">
  <tr><th>Number of books read</th><th>Frequency</th><th>Midpoint</th><th>Frequency × midpoint</th></tr>
  <tr><td>0</td><td>4</td><td>0</td><td>0</td></tr>
  <tr><td>1</td><td>7</td><td>1</td><td>7</td></tr>
  <tr><td>2</td><td>6</td><td>2</td><td>12</td></tr>
  <tr><td>3</td><td>3</td><td>3</td><td>9</td></tr>
</table>
<p>Here the total frequency is 20 and the total of frequency × midpoint is 28, so the mean is 28 ÷ 20 = 1.4 books. A grouped table uses the midpoint of each class in the same way, which is why a mean calculated from grouped data is an estimate: the midpoint stands for every value in the class.</p>

<h3>3. The three averages and the range</h3>
<p>The mean uses every value, the median is the middle value, and the mode is the most frequent. Each answers a different question, and a question that asks which is most suitable is asking about the shape of the data.</p>
<ul>
  <li>Mean = total of all values ÷ number of values.</li>
  <li>Median = the middle value when the data is ordered; with an even number of values, average the two middle ones.</li>
  <li>Mode = the value that occurs most often; a data set can have no mode or several.</li>
  <li>Range = largest value − smallest value, a measure of spread rather than of centre.</li>
  <li>The mean is affected by an outlier and the median is not, so house prices and incomes are usually reported with a median.</li>
  <li>For the data 3, 5, 5, 7, 10 the mean is 6, the median is 5, the mode is 5 and the range is 7.</li>
</ul>

<h3>4. Cumulative frequency and box plots</h3>
<p>Cumulative frequency adds the frequencies up as you go down the table, so each entry counts everything up to that class. Plotting it against the upper class boundary gives a curve from which the median and the quartiles are read.</p>
<ul>
  <li>The median is the value at half the total frequency; the lower quartile is at one quarter and the upper quartile at three quarters.</li>
  <li>The interquartile range is the upper quartile minus the lower quartile and measures the spread of the middle half of the data.</li>
  <li>A box plot shows the smallest value, the lower quartile, the median, the upper quartile and the largest value, with the box spanning the interquartile range.</li>
  <li>Comparing two box plots means comparing both a measure of centre and a measure of spread, and saying which is higher and which is more consistent.</li>
  <li>An outlier is usually taken as a value more than 1.5 interquartile ranges below the lower quartile or above the upper quartile.</li>
</ul>

<h3>5. Charts and what each one is for</h3>
<p>The choice of chart follows the type of data: a bar chart for categories or discrete values, a histogram for continuous grouped data, a pie chart for proportions of a whole, and a scatter graph for the relationship between two variables.</p>
<ul>
  <li>In a bar chart the bars have equal width and gaps, and the height is the frequency.</li>
  <li>In a histogram the bars touch, and it is the area rather than the height that represents the frequency when class widths differ.</li>
  <li>Frequency density = frequency ÷ class width, which is the quantity plotted on the vertical axis of a histogram.</li>
  <li>A pie chart converts each frequency into an angle by multiplying by 360° ÷ total.</li>
  <li>A line graph is for data that changes over time, and the line implies continuity between the readings.</li>
</ul>

<h3>6. Scatter graphs and correlation</h3>
<p>A scatter graph plots one variable against another to show whether they are related. Positive correlation means both rise together, negative correlation means one falls as the other rises, and no correlation means the points are scattered without a pattern.</p>
<ul>
  <li>A line of best fit is drawn through the middle of the points, with as many above as below, and it is used to estimate a value.</li>
  <li>Interpolation estimates within the range of the data and is reliable; extrapolation goes outside it and may not be.</li>
  <li>Correlation is not causation: ice-cream sales and drowning deaths are correlated because both rise in hot weather.</li>
  <li>A single point far from the pattern is an outlier and should be commented on, not deleted.</li>
</ul>

<h3>7. Interpreting charts critically</h3>
<p>A chart can be accurate and still misleading, and the specification asks for that judgement explicitly. The three usual devices are a truncated axis, an inconsistent scale and a pictogram whose symbol changes size.</p>
<ul>
  <li>A vertical axis that starts at 90 instead of 0 exaggerates a small change into a dramatic one.</li>
  <li>A missing label or an unstated sample size makes a percentage impossible to judge.</li>
  <li>A 3-D pie chart distorts the slices, because the perspective changes their apparent area.</li>
  <li>Quoting "twice as many" without the counts hides whether the numbers were 2 and 1 or 2 000 and 1 000.</li>
  <li>The correct response is to state the specific defect and what would be needed to fix it.</li>
</ul>

<h3>8. Probability: the basics</h3>
<p>Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). The probabilities of all the exhaustive outcomes add to 1, which is the fact used to find the probability of "not A".</p>
<p>P(event) = number of favourable outcomes ÷ total number of equally likely outcomes</p>
<p>where n is the total number of equally likely outcomes and the favourable outcomes are counted once each, which is why a fair dice or a fair coin is stated in the question.</p>
<ul>
  <li>A fair six-sided dice gives P(4) = 1/6 and P(not 4) = 5/6.</li>
  <li>Relative frequency is the experimental estimate: the number of times the event happened divided by the number of trials.</li>
  <li>More trials make relative frequency a better estimate of the true probability, which is the point of a "repeat the experiment" question.</li>
  <li>P(A or B) = P(A) + P(B) for mutually exclusive events, and P(A and B) = P(A) × P(B) for independent events.</li>
  <li>For events that are not mutually exclusive, subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B).</li>
</ul>

<h3>9. Tree diagrams and Venn diagrams</h3>
<p>A tree diagram shows successive events, with the probability on each branch and the outcome at the end. A Venn diagram shows sets and their overlap, which is the clearest way to handle "or" questions.</p>
<ul>
  <li>Multiply along a branch to find the probability of that combination, and add the branches that satisfy the question.</li>
  <li>Two draws without replacement change the second set of probabilities, because the first item is gone.</li>
  <li>In a Venn diagram, the region inside both circles is "A and B", and the region outside is "neither".</li>
  <li>P(A given B) is the probability of A within the B circle only, which is the conditional probability the Extension tier asks for.</li>
  <li>A two-way table answers the same questions as a Venn diagram and is often quicker when the data is already counted.</li>
</ul>

<h3>10. Worked example</h3>
<p>A bag contains 5 red and 3 blue counters. Two counters are taken without replacement. Find the probability that they are the same colour.</p>
<p>The first draw is red with probability 5/8 and blue with probability 3/8. After a red counter is removed there are 4 red and 3 blue left, so the second draw is red with probability 4/7; after a blue counter is removed there are 5 red and 2 blue, so the second draw is blue with probability 2/7.</p>
<p>Both red: 5/8 × 4/7 = 20/56. Both blue: 3/8 × 2/7 = 6/56. The events are mutually exclusive, so add them: 26/56 = 13/28.</p>
<p>Now the same data as a mean. If the number of counters drawn in 20 trials was 0 in 4 trials, 1 in 7, 2 in 6 and 3 in 3, the mean number drawn is (0×4 + 1×7 + 2×6 + 3×3) ÷ 20 = 28 ÷ 20 = 1.4, and the median is the average of the 10th and 11th values when the 20 results are put in order, which is 1.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Using the mean for data with an outlier when the median is the appropriate average.</li>
  <li>Plotting frequency rather than frequency density on a histogram with unequal class widths.</li>
  <li>Forgetting that the second probability changes when a counter is not replaced.</li>
  <li>Adding probabilities for events that are not mutually exclusive without subtracting the overlap.</li>
  <li>Reading a cumulative frequency curve at the class boundary instead of the cumulative value.</li>
  <li>Describing correlation as proof of cause.</li>
  <li>Leaving a probability as a decimal when the question asks for a fraction in its simplest form.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Find the mean, median and mode of 4, 7, 7, 9, 13. (Mean 8, median 7, mode 7.)</li>
  <li>A pie chart represents 240 students. How many does a sector of 45° represent? (30.)</li>
  <li>A histogram has a class of width 5 with frequency 20. What is its frequency density? (4.)</li>
  <li>Two fair coins are tossed. Find the probability of exactly one head. (1/2.)</li>
  <li>A scatter graph shows a strong negative correlation between age and hours of sleep. Describe the relationship and one reason it is not a causal claim. (As age increases, sleep tends to decrease; other factors such as work patterns also change with age.)</li>
  <li>A box plot has a lower quartile of 12, a median of 18 and an upper quartile of 25. State the interquartile range. (13.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Classify data and identify a biased sample.</li>
  <li>Read and complete a frequency table, including grouped data.</li>
  <li>Calculate the mean, median, mode and range from a list or a table.</li>
  <li>Draw and read a cumulative frequency curve and a box plot, and compare two distributions.</li>
  <li>Draw a bar chart, histogram, pie chart and scatter graph, and choose the right one.</li>
  <li>Calculate and use probability, including tree diagrams and Venn diagrams.</li>
  <li>Describe how a chart can mislead and how to correct it.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Mathematics (OxfordAQA): Statistics and probability$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Mathematics (OxfordAQA): Statistics and probability$lit$, $lit$<h2>Statistics and probability</h2>
<p>Statistics and probability is the smallest of the four topics on the OxfordAQA 9260 papers — 15 to 20 per cent of the Core tier and 10 to 15 per cent of the Extension tier — but it carries a disproportionate share of the "explain" marks, because a chart can be read correctly and still be described badly. The Core tier asks for averages from a list or a table, simple charts and basic probability; the Extension tier adds cumulative frequency, box plots, histograms with unequal class widths, scatter graphs with a line of best fit, and tree diagrams and Venn diagrams for combined events. This note covers all three statements in 3.4 — the presentation and analysis of data, the interpretation of charts, and probability — and keeps the arithmetic short, because the marks here are earned by choosing the right average, reading the right axis and stating the probability with its denominator.</p>

<h3>1. Collecting and classifying data</h3>
<p>Data is either qualitative (a category, such as eye colour) or quantitative (a number). Quantitative data is discrete when it can only take particular values, such as the number of siblings, and continuous when it can take any value in a range, such as a height. The distinction decides how the data is grouped.</p>
<ul>
  <li>A population is everything being studied; a sample is the part actually measured.</li>
  <li>A random sample gives every member of the population an equal chance of selection, which is what makes a conclusion generalisable.</li>
  <li>A biased sample over-represents one group — surveying a gym about exercise, for instance — and no amount of arithmetic repairs it.</li>
  <li>Primary data is collected by the person using it; secondary data comes from someone else and must be checked for relevance.</li>
  <li>Class intervals must not overlap and should cover every value, or a tally will lose data at the boundary.</li>
</ul>

<h3>2. Tables, tallies and frequency</h3>
<p>A frequency table counts how many times each value or class occurs. The total of the frequency column is the number of observations, and every average in this note is computed from that column rather than from the raw list.</p>
<table border="1">
  <tr><th>Number of books read</th><th>Frequency</th><th>Midpoint</th><th>Frequency × midpoint</th></tr>
  <tr><td>0</td><td>4</td><td>0</td><td>0</td></tr>
  <tr><td>1</td><td>7</td><td>1</td><td>7</td></tr>
  <tr><td>2</td><td>6</td><td>2</td><td>12</td></tr>
  <tr><td>3</td><td>3</td><td>3</td><td>9</td></tr>
</table>
<p>Here the total frequency is 20 and the total of frequency × midpoint is 28, so the mean is 28 ÷ 20 = 1.4 books. A grouped table uses the midpoint of each class in the same way, which is why a mean calculated from grouped data is an estimate: the midpoint stands for every value in the class.</p>

<h3>3. The three averages and the range</h3>
<p>The mean uses every value, the median is the middle value, and the mode is the most frequent. Each answers a different question, and a question that asks which is most suitable is asking about the shape of the data.</p>
<ul>
  <li>Mean = total of all values ÷ number of values.</li>
  <li>Median = the middle value when the data is ordered; with an even number of values, average the two middle ones.</li>
  <li>Mode = the value that occurs most often; a data set can have no mode or several.</li>
  <li>Range = largest value − smallest value, a measure of spread rather than of centre.</li>
  <li>The mean is affected by an outlier and the median is not, so house prices and incomes are usually reported with a median.</li>
  <li>For the data 3, 5, 5, 7, 10 the mean is 6, the median is 5, the mode is 5 and the range is 7.</li>
</ul>

<h3>4. Cumulative frequency and box plots</h3>
<p>Cumulative frequency adds the frequencies up as you go down the table, so each entry counts everything up to that class. Plotting it against the upper class boundary gives a curve from which the median and the quartiles are read.</p>
<ul>
  <li>The median is the value at half the total frequency; the lower quartile is at one quarter and the upper quartile at three quarters.</li>
  <li>The interquartile range is the upper quartile minus the lower quartile and measures the spread of the middle half of the data.</li>
  <li>A box plot shows the smallest value, the lower quartile, the median, the upper quartile and the largest value, with the box spanning the interquartile range.</li>
  <li>Comparing two box plots means comparing both a measure of centre and a measure of spread, and saying which is higher and which is more consistent.</li>
  <li>An outlier is usually taken as a value more than 1.5 interquartile ranges below the lower quartile or above the upper quartile.</li>
</ul>

<h3>5. Charts and what each one is for</h3>
<p>The choice of chart follows the type of data: a bar chart for categories or discrete values, a histogram for continuous grouped data, a pie chart for proportions of a whole, and a scatter graph for the relationship between two variables.</p>
<ul>
  <li>In a bar chart the bars have equal width and gaps, and the height is the frequency.</li>
  <li>In a histogram the bars touch, and it is the area rather than the height that represents the frequency when class widths differ.</li>
  <li>Frequency density = frequency ÷ class width, which is the quantity plotted on the vertical axis of a histogram.</li>
  <li>A pie chart converts each frequency into an angle by multiplying by 360° ÷ total.</li>
  <li>A line graph is for data that changes over time, and the line implies continuity between the readings.</li>
</ul>

<h3>6. Scatter graphs and correlation</h3>
<p>A scatter graph plots one variable against another to show whether they are related. Positive correlation means both rise together, negative correlation means one falls as the other rises, and no correlation means the points are scattered without a pattern.</p>
<ul>
  <li>A line of best fit is drawn through the middle of the points, with as many above as below, and it is used to estimate a value.</li>
  <li>Interpolation estimates within the range of the data and is reliable; extrapolation goes outside it and may not be.</li>
  <li>Correlation is not causation: ice-cream sales and drowning deaths are correlated because both rise in hot weather.</li>
  <li>A single point far from the pattern is an outlier and should be commented on, not deleted.</li>
</ul>

<h3>7. Interpreting charts critically</h3>
<p>A chart can be accurate and still misleading, and the specification asks for that judgement explicitly. The three usual devices are a truncated axis, an inconsistent scale and a pictogram whose symbol changes size.</p>
<ul>
  <li>A vertical axis that starts at 90 instead of 0 exaggerates a small change into a dramatic one.</li>
  <li>A missing label or an unstated sample size makes a percentage impossible to judge.</li>
  <li>A 3-D pie chart distorts the slices, because the perspective changes their apparent area.</li>
  <li>Quoting "twice as many" without the counts hides whether the numbers were 2 and 1 or 2 000 and 1 000.</li>
  <li>The correct response is to state the specific defect and what would be needed to fix it.</li>
</ul>

<h3>8. Probability: the basics</h3>
<p>Probability measures how likely an event is, on a scale from 0 (impossible) to 1 (certain). The probabilities of all the exhaustive outcomes add to 1, which is the fact used to find the probability of "not A".</p>
<p>P(event) = number of favourable outcomes ÷ total number of equally likely outcomes</p>
<p>where n is the total number of equally likely outcomes and the favourable outcomes are counted once each, which is why a fair dice or a fair coin is stated in the question.</p>
<ul>
  <li>A fair six-sided dice gives P(4) = 1/6 and P(not 4) = 5/6.</li>
  <li>Relative frequency is the experimental estimate: the number of times the event happened divided by the number of trials.</li>
  <li>More trials make relative frequency a better estimate of the true probability, which is the point of a "repeat the experiment" question.</li>
  <li>P(A or B) = P(A) + P(B) for mutually exclusive events, and P(A and B) = P(A) × P(B) for independent events.</li>
  <li>For events that are not mutually exclusive, subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B).</li>
</ul>

<h3>9. Tree diagrams and Venn diagrams</h3>
<p>A tree diagram shows successive events, with the probability on each branch and the outcome at the end. A Venn diagram shows sets and their overlap, which is the clearest way to handle "or" questions.</p>
<ul>
  <li>Multiply along a branch to find the probability of that combination, and add the branches that satisfy the question.</li>
  <li>Two draws without replacement change the second set of probabilities, because the first item is gone.</li>
  <li>In a Venn diagram, the region inside both circles is "A and B", and the region outside is "neither".</li>
  <li>P(A given B) is the probability of A within the B circle only, which is the conditional probability the Extension tier asks for.</li>
  <li>A two-way table answers the same questions as a Venn diagram and is often quicker when the data is already counted.</li>
</ul>

<h3>10. Worked example</h3>
<p>A bag contains 5 red and 3 blue counters. Two counters are taken without replacement. Find the probability that they are the same colour.</p>
<p>The first draw is red with probability 5/8 and blue with probability 3/8. After a red counter is removed there are 4 red and 3 blue left, so the second draw is red with probability 4/7; after a blue counter is removed there are 5 red and 2 blue, so the second draw is blue with probability 2/7.</p>
<p>Both red: 5/8 × 4/7 = 20/56. Both blue: 3/8 × 2/7 = 6/56. The events are mutually exclusive, so add them: 26/56 = 13/28.</p>
<p>Now the same data as a mean. If the number of counters drawn in 20 trials was 0 in 4 trials, 1 in 7, 2 in 6 and 3 in 3, the mean number drawn is (0×4 + 1×7 + 2×6 + 3×3) ÷ 20 = 28 ÷ 20 = 1.4, and the median is the average of the 10th and 11th values when the 20 results are put in order, which is 1.</p>

<h3>11. Typical mistakes</h3>
<ul>
  <li>Using the mean for data with an outlier when the median is the appropriate average.</li>
  <li>Plotting frequency rather than frequency density on a histogram with unequal class widths.</li>
  <li>Forgetting that the second probability changes when a counter is not replaced.</li>
  <li>Adding probabilities for events that are not mutually exclusive without subtracting the overlap.</li>
  <li>Reading a cumulative frequency curve at the class boundary instead of the cumulative value.</li>
  <li>Describing correlation as proof of cause.</li>
  <li>Leaving a probability as a decimal when the question asks for a fraction in its simplest form.</li>
</ul>

<h3>12. Exam-style questions</h3>
<ol>
  <li>Find the mean, median and mode of 4, 7, 7, 9, 13. (Mean 8, median 7, mode 7.)</li>
  <li>A pie chart represents 240 students. How many does a sector of 45° represent? (30.)</li>
  <li>A histogram has a class of width 5 with frequency 20. What is its frequency density? (4.)</li>
  <li>Two fair coins are tossed. Find the probability of exactly one head. (1/2.)</li>
  <li>A scatter graph shows a strong negative correlation between age and hours of sleep. Describe the relationship and one reason it is not a causal claim. (As age increases, sleep tends to decrease; other factors such as work patterns also change with age.)</li>
  <li>A box plot has a lower quartile of 12, a median of 18 and an upper quartile of 25. State the interquartile range. (13.)</li>
</ol>

<h3>13. Revision checklist</h3>
<ul>
  <li>Classify data and identify a biased sample.</li>
  <li>Read and complete a frequency table, including grouped data.</li>
  <li>Calculate the mean, median, mode and range from a list or a table.</li>
  <li>Draw and read a cumulative frequency curve and a box plot, and compare two distributions.</li>
  <li>Draw a bar chart, histogram, pie chart and scatter graph, and choose the right one.</li>
  <li>Calculate and use probability, including tree diagrams and Venn diagrams.</li>
  <li>Describe how a chart can mislead and how to correct it.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);
