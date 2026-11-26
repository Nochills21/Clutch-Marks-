// Edexcel International GCSE Mathematics A (4MA1) — four strand notes.
//
// House shape from docs/notes-depth.md: <h2> and a real introduction, eight or
// more <h3> sections, a table or a long list, a worked example with the
// arithmetic shown, the mistakes that lose marks, and exam-style questions with
// answers. Every opening names Edexcel and 4MA1; no note is copied from the
// Cambridge 0580 cell.
module.exports = [
  {
    topicSlug: "number-and-ratio",
    title: "IGCSE Maths (Edexcel): Number and Ratio",
    html: `
<h2>IGCSE Mathematics A (Edexcel): Number and Ratio</h2>
<p>Edexcel International GCSE Mathematics A (4MA1) opens with the Number strand because every later question depends on it: a geometry answer is marked wrong if the radius was rounded too early, and a probability answer is wrong if a fraction was not simplified. This note teaches the number skills the 4MA1 papers actually test — rounding and bounds, fractions and percentages, ratio and proportion, standard form and surds — and shows each one inside a worked exam-style question. The aim is not to memorise more rules but to choose the right one quickly and to keep enough precision until the final line.</p>

<h3>What the 4MA1 Number strand asks of you</h3>
<p>The specification groups number into a small set of skills that reappear across both papers. You need to work confidently without a calculator on the non-calculator paper, and to use the calculator's fraction, standard-form and power keys on the other. The exam wording matters: "give your answer to 3 significant figures" is an instruction about the final line only, while "work out" means show the calculation, not just the answer.</p>
<ul>
<li>Ordering and rounding integers, decimals and numbers in standard form.</li>
<li>Adding, subtracting, multiplying and dividing fractions and mixed numbers.</li>
<li>Converting between fractions, decimals and percentages, including recurring decimals.</li>
<li>Calculating percentage change, reverse percentages, and compound interest or depreciation.</li>
<li>Simplifying and sharing in a ratio, and solving direct and inverse proportion problems.</li>
<li>Using upper and lower bounds in calculations, and estimating by rounding to one significant figure.</li>
<li>Calculating with standard form and simplifying surds, including rationalising a denominator.</li>
</ul>

<h3>Rounding, estimation and bounds</h3>
<p>Rounding is a decision about which digit still carries useful information. To round to a number of decimal places, count digits after the decimal point and look at the next digit. To round to significant figures, count from the first non-zero digit, wherever it sits. The digit 0 is never significant at the start of a number: 0.00407 has three significant figures, 4, 0 and 7.</p>
<table border="1" cellpadding="6">
<tr><th>Number</th><th>2 decimal places</th><th>2 significant figures</th></tr>
<tr><td>3.846</td><td>3.85</td><td>3.8</td></tr>
<tr><td>0.007251</td><td>0.01</td><td>0.0073</td></tr>
<tr><td>12,964</td><td>12,964.00</td><td>13,000</td></tr>
<tr><td>9.995</td><td>10.00</td><td>10</td></tr>
</table>
<p>Estimation is rounding before you calculate, so that the arithmetic can be done mentally. Estimate 497 &times; 0.21 by rounding to 500 &times; 0.2 = 100. The estimate is not the answer; it is a check that the answer's size is sensible. If your calculator gives 10,437, the estimate tells you the decimal point has moved.</p>
<p>A measurement given to the nearest unit has a range. A length of 12 cm to the nearest centimetre is between 11.5 cm and 12.5 cm. The lower bound is 11.5, the upper bound is 12.5, and the error interval is 11.5 &le; L &lt; 12.5. When bounds are combined, the rule depends on the operation:</p>
<table border="1" cellpadding="6">
<tr><th>Calculation</th><th>Largest possible value</th><th>Smallest possible value</th></tr>
<tr><td>A + B</td><td>upper A + upper B</td><td>lower A + lower B</td></tr>
<tr><td>A &minus; B</td><td>upper A &minus; lower B</td><td>lower A &minus; upper B</td></tr>
<tr><td>A &times; B</td><td>upper A &times; upper B</td><td>lower A &times; lower B</td></tr>
<tr><td>A &divide; B</td><td>upper A &divide; lower B</td><td>lower A &divide; upper B</td></tr>
</table>
<p>The division row is the one candidates reverse. Dividing by a smaller number makes the result larger, so the maximum quotient uses the largest numerator and the smallest denominator. If a rectangle measures 8 cm by 5 cm to the nearest centimetre, its maximum area is 8.5 &times; 5.5 = 46.75 cm&sup2; and its minimum area is 7.5 &times; 4.5 = 33.75 cm&sup2;. A common error is to use 8.5 &times; 5.5 for both the maximum and the minimum.</p>

<h3>Fractions, decimals and percentages</h3>
<p>A fraction is a division waiting to happen. To add or subtract, use a common denominator; to multiply, multiply numerators and denominators; to divide, multiply by the reciprocal. Mixed numbers should be turned into improper fractions before multiplying or dividing. Cancel before multiplying to keep the numbers small: 7/9 &times; 3/14 becomes 1/3 &times; 1/2 = 1/6 after cancelling 7 with 14 and 3 with 9.</p>
<p>To convert a fraction to a decimal, divide the numerator by the denominator. To convert a decimal to a fraction, write it over 10, 100 or 1,000 and simplify. A recurring decimal needs algebra: let x = 0.272727..., then 100x = 27.272727..., so 99x = 27 and x = 27/99 = 3/11. The same method works for 0.41666..., where multiplying by 10 first separates the recurring part.</p>
<p>A percentage is a fraction with denominator 100. The multiplier method is faster and less error-prone than finding 1% and building up. An increase of 6% is a multiplier of 1.06; a decrease of 15% is 0.85. To find 23% of 480, calculate 0.23 &times; 480 = 110.4. To express 45 as a percentage of 180, calculate 45 &divide; 180 &times; 100 = 25%.</p>

<h3>Percentage change, reverse percentages and compound interest</h3>
<p>Percentage change is the change divided by the original, multiplied by 100. If a ticket rises from 40 to 46, the change is 6 and the percentage change is 6 &divide; 40 &times; 100 = 15%. The original is always the denominator; using the new value gives a different and wrong answer.</p>
<p>A reverse percentage question gives the value after a change and asks for the value before it. Do not subtract the percentage from the new value. Write the multiplier equation and divide. If a coat costs 68.40 after a 5% discount, then 0.95 &times; original = 68.40, so the original is 68.40 &divide; 0.95 = 72. If a salary rises by 12% to 30,240, the original is 30,240 &divide; 1.12 = 27,000.</p>
<p>Compound interest uses repeated multiplication, not repeated addition. The formula is final = principal &times; (1 + rate)^n for growth, and principal &times; (1 &minus; rate)^n for depreciation. Invest 2,500 at 4% for 3 years: 2,500 &times; 1.04&sup3; = 2,500 &times; 1.124864 = 2,812.16. The interest is 312.16, not 300, because the second and third years earn interest on the interest. Depreciation works the same way with a multiplier below 1. A car worth 18,000 loses 12% each year; after 4 years it is worth 18,000 &times; 0.88&#8308; = 18,000 &times; 0.599695 = 10,794.51.</p>
<p>Growth and decay problems may use a fractional power or a negative exponent. A population of 8,000 grows by 2.5% per year; after 6 years it is 8,000 &times; 1.025&#8310; = 9,280, to the nearest whole person. If the question says "per month" and gives an annual rate, convert the rate to a monthly multiplier only when the rate is stated as a monthly rate; otherwise use the annual multiplier with the number of years.</p>

<h3>Ratio and proportion</h3>
<p>A ratio compares parts of the same whole. Simplify by dividing every part by the highest common factor. The ratio 18 : 24 : 30 simplifies to 3 : 4 : 5. To share an amount in a ratio, add the parts, divide the amount by the total number of parts, then multiply by each part. Share 720 in the ratio 3 : 4 : 5: the parts total 12, one part is 60, and the shares are 180, 240 and 300.</p>
<p>Ratios can compare more than one quantity, and the units must match before simplifying. A recipe using 300 g flour to 180 g butter has a ratio of 300 : 180 = 5 : 3. If the question asks for the ratio of butter to flour, the order is 3 : 5; reading the order from the question is part of the skill.</p>
<p>Direct proportion means one quantity is a constant multiple of the other: y = kx. Inverse proportion means their product is constant: y = k/x. Find k from the given pair, then substitute. If y is directly proportional to x and y = 28 when x = 7, then k = 4 and y = 4x; when x = 11, y = 44. If y is inversely proportional to x and y = 9 when x = 4, then k = 36 and y = 36/x; when x = 12, y = 3.</p>
<p>Best-buy and scale problems are proportion in disguise. A 750 g box at 2.40 costs 0.32 per 100 g; a 1.2 kg box at 3.60 costs 0.30 per 100 g, so the larger box is better value. A map scale of 1 : 25,000 means 1 cm represents 25,000 cm = 250 m; a 6.4 cm measurement represents 1,600 m.</p>

<h3>Standard form and surds</h3>
<p>Standard form writes a number as a &times; 10&#8319;, where 1 &le; a &lt; 10 and n is an integer. 47,300 becomes 4.73 &times; 10&#8308;; 0.00062 becomes 6.2 &times; 10&#8315;&#8308;. To multiply, multiply the first parts and add the indices; to divide, divide the first parts and subtract the indices. Adjust the answer if the first part is no longer between 1 and 10: (5 &times; 10&#8308;) &times; (4 &times; 10&#8310;) = 20 &times; 10&#185;&#8308; = 2 &times; 10&sup1;&#8309;.</p>
<p>A surd is a root that cannot be simplified to a rational number. Simplify by finding the largest square factor: &radic;72 = &radic;(36 &times; 2) = 6&radic;2. Add and subtract like surds only: 3&radic;5 + 7&radic;5 = 10&radic;5, but 3&radic;5 + 2&radic;3 cannot be combined. Multiply using the usual rules: &radic;6 &times; &radic;10 = &radic;60 = 2&radic;15.</p>
<p>To rationalise a denominator, multiply numerator and denominator by the surd or by the conjugate. 1/&radic;3 becomes &radic;3/3. For 5/(2 + &radic;3), multiply by (2 &minus; &radic;3)/(2 &minus; &radic;3): the denominator becomes 4 &minus; 3 = 1, so the answer is 10 &minus; 5&radic;3. The conjugate is the same expression with the sign between the terms changed; it removes the surd because (a + b)(a &minus; b) = a&sup2; &minus; b&sup2;.</p>

<h3>Worked example: a salary, a ratio and a bound</h3>
<p><strong>Question:</strong> Aisha earns 2,400 per month after a 4% pay rise. She spends 3/8 of her new salary on rent and shares the remainder between savings and travel in the ratio 5 : 3. (a) What was her salary before the rise? (b) How much does she save each month? (c) Her rent is quoted as 900 to the nearest 10. What is the maximum possible rent as a percentage of her new salary?</p>
<p><strong>Part (a):</strong> The multiplier is 1.04, so 1.04 &times; old salary = 2,400. Old salary = 2,400 &divide; 1.04 = 2,307.69 to the nearest penny. Checking: 2,307.69 &times; 1.04 = 2,400.00, so the answer is consistent.</p>
<p><strong>Part (b):</strong> Rent is 3/8 of 2,400 = 900. The remainder is 1,500. The ratio 5 : 3 has 8 parts, so one part is 1,500 &divide; 8 = 187.50. Savings are 5 &times; 187.50 = 937.50; travel is 3 &times; 187.50 = 562.50. The two amounts add to 1,500, which checks the division.</p>
<p><strong>Part (c):</strong> A rent of 900 to the nearest 10 has an upper bound of 905 (the error interval is 895 &le; rent &lt; 905). The maximum percentage is 905 &divide; 2,400 &times; 100 = 37.7083...%, which is 37.7% to 3 significant figures. Using 900 gives 37.5%, so the bound changes the answer by 0.2 percentage points; that is exactly why the question asked for the maximum.</p>

<h3>Common mistakes</h3>
<ul>
<li>Rounding too early. Keep full calculator values until the final line, then round once.</li>
<li>Using the new value as the denominator in percentage change. The original is the base.</li>
<li>Subtracting the percentage in a reverse-percentage question instead of dividing by the multiplier.</li>
<li>Adding simple interest year by year when the question says compound interest.</li>
<li>Reversing a bounds rule: for division, the maximum uses the smallest denominator.</li>
<li>Writing 0.00045 as 4.5 &times; 10&#8308; instead of 4.5 &times; 10&#8315;&#8308;.</li>
<li>Leaving a surd in the denominator, or "rationalising" by multiplying only the numerator.</li>
<li>Sharing a ratio by dividing by the number of parts rather than adding the parts first.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A house is bought for 240,000. Its value increases by 5% in the first year and decreases by 3% in the second. Work out its value after two years, to the nearest pound.</p>
<p><strong>Answer:</strong> 240,000 &times; 1.05 = 252,000 after one year. Then 252,000 &times; 0.97 = 244,440. The value is 244,440. A common wrong answer is 240,000 &times; 1.02, which assumes the percentages combine additively; they do not, because the second change is applied to the new value.</p>
<p><strong>Question 2:</strong> Simplify &radic;98 &minus; &radic;32, giving your answer in the form k&radic;2.</p>
<p><strong>Answer:</strong> &radic;98 = &radic;(49 &times; 2) = 7&radic;2. &radic;32 = &radic;(16 &times; 2) = 4&radic;2. The difference is 3&radic;2, so k = 3. Show the square factors explicitly; an answer of &radic;66 is wrong because roots cannot be subtracted inside a single root.</p>
<p><strong>Question 3:</strong> The mass of a parcel is 3.6 kg to 2 significant figures. It is packed in a box of mass 0.45 kg to 2 significant figures. Work out the upper bound of the total mass.</p>
<p><strong>Answer:</strong> 3.6 to 2 significant figures has an upper bound of 3.65. 0.45 to 2 significant figures has an upper bound of 0.455. The upper bound of the total is 3.65 + 0.455 = 4.105 kg. For a sum, add the upper bounds; no division or subtraction reverses the rule.</p>
<p><strong>Question 4:</strong> A sum of money is shared between three people in the ratio 2 : 5 : 7. The largest share is 840. Work out the total sum.</p>
<p><strong>Answer:</strong> The largest share is 7 parts, so one part is 840 &divide; 7 = 120. The total is 2 + 5 + 7 = 14 parts, so the sum is 14 &times; 120 = 1,680. Check: the shares are 240, 600 and 840, which add to 1,680.</p>

<h3>Revision routine that moves the grade</h3>
<p>Spend one session on rules and one on questions, not the other way round. Write the six multiplier facts (increase 5% is 1.05, decrease 5% is 0.95, and so on) from memory, then do five reverse-percentage questions without a calculator. For bounds, draw the error interval on a number line before every calculation. For surds, practise spotting the largest square factor in 20 numbers. Mark your work against the mark scheme's method marks: a correct method with one arithmetic slip still earns most of the marks, and seeing where the slip happened is more useful than redoing the whole question.</p>
`,
  },
  {
    topicSlug: "algebra-and-sequences",
    title: "IGCSE Maths (Edexcel): Algebra and Sequences",
    html: `
<h2>IGCSE Mathematics A (Edexcel): Algebra and Sequences</h2>
<p>Algebra is the language the rest of Edexcel International GCSE Mathematics A (4MA1) is written in. A geometry question becomes manageable once you can form an equation, and a sequence question becomes predictable once you can express the nth term. This note covers the algebra the 4MA1 papers examine: simplifying and factorising, solving linear and simultaneous equations, inequalities, quadratics, sequences, functions, algebraic fractions and simple proof. Each method is shown with the working an examiner expects to see, including the lines that earn method marks even when the final answer slips.</p>

<h3>What the 4MA1 Algebra strand asks of you</h3>
<p>The strand is cumulative: factorising feeds quadratics, quadratics feed graphs, and rearranging formulae feeds every science paper. The exam will not always tell you which method to use. A question that says "solve" may need factorising, the quadratic formula or completing the square, and choosing the fastest method is part of the assessment. Questions that say "show that" require every algebraic step, not just the final equation.</p>
<ul>
<li>Simplifying expressions by collecting like terms and using index laws.</li>
<li>Expanding single and double brackets, and factorising common factors and quadratics.</li>
<li>Solving linear equations, including those with fractions and brackets.</li>
<li>Solving simultaneous equations by elimination or substitution.</li>
<li>Solving quadratic equations by factorising, the formula or completing the square.</li>
<li>Finding the nth term of linear and quadratic sequences, and generating terms.</li>
<li>Using function notation, composite functions, inverse functions and iteration.</li>
<li>Rearranging formulae and simplifying algebraic fractions.</li>
<li>Constructing a short algebraic proof using consecutive integers or difference of squares.</li>
</ul>

<h3>Expressions, brackets and factorising</h3>
<p>Collect like terms by adding their coefficients; the variable part must match exactly. 5x&sup2; and 3x are not like terms. Use the index laws: a&#7506; &times; a&#8319; = a&#7506;&#8314;&#8319;, a&#7506; &divide; a&#8319; = a&#7506;&#8315;&#8319;, and (a&#7506;)&#8319; = a&#7506;&#8319;. A negative index means a reciprocal: x&#8315;&sup2; = 1/x&sup2;. A zero index gives 1 for any non-zero base.</p>
<p>Expand a single bracket by multiplying every term inside. Expand double brackets by multiplying every term in the first by every term in the second, then collecting: (x + 3)(x &minus; 5) = x&sup2; &minus; 5x + 3x &minus; 15 = x&sup2; &minus; 2x &minus; 15. The acronym FOIL works but can hide signs; writing the four products explicitly is safer, especially when both brackets contain negatives.</p>
<p>Factorising reverses expansion. Always take out the highest common factor first: 6x&sup2; + 9x = 3x(2x + 3). For a quadratic x&sup2; + bx + c, find two numbers that multiply to c and add to b. For 2x&sup2; + 7x + 3, the product is 6 and the sum is 7, so split 7x into 6x + x and factorise in pairs: 2x&sup2; + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3). Check by expanding.</p>
<p>Recognise the special cases. A difference of two squares factorises as a&sup2; &minus; b&sup2; = (a + b)(a &minus; b); 9x&sup2; &minus; 25 = (3x + 5)(3x &minus; 5). A perfect square trinomial is (a &plusmn; b)&sup2; = a&sup2; &plusmn; 2ab + b&sup2;; x&sup2; + 10x + 25 = (x + 5)&sup2;. Spotting these saves time and reduces errors.</p>

<h3>Linear equations and inequalities</h3>
<p>Solve an equation by doing the same operation to both sides, working in reverse order of the operations around the unknown. For 4(2x &minus; 3) = 5x + 9, expand first: 8x &minus; 12 = 5x + 9, then subtract 5x: 3x &minus; 12 = 9, add 12: 3x = 21, divide by 3: x = 7. Substitute back to check: 4(14 &minus; 3) = 44 and 35 + 9 = 44.</p>
<p>When an equation contains fractions, multiply every term by the common denominator. For x/3 + (x + 2)/4 = 5, multiply by 12: 4x + 3(x + 2) = 60, so 7x + 6 = 60 and x = 54/7. Keep the fraction exact unless the question asks for a decimal.</p>
<p>Inequalities solve like equations with one extra rule: multiplying or dividing by a negative number reverses the inequality sign. For 3 &minus; 2x &lt; 11, subtract 3: &minus;2x &lt; 8, then divide by &minus;2: x &gt; &minus;4. Show the solution on a number line with an open circle for &lt; or &gt; and a filled circle for &le; or &ge;. For a double inequality such as &minus;1 &lt; 3x + 2 &le; 11, apply each operation to all three parts: &minus;3 &lt; 3x &le; 9, so &minus;1 &lt; x &le; 3.</p>

<h3>Simultaneous equations</h3>
<p>Use elimination when the coefficients of one variable are the same or easy to match. For 3x + 2y = 16 and 5x &minus; 2y = 8, adding the equations eliminates y: 8x = 24, so x = 3. Substituting into the first gives 9 + 2y = 16, so y = 3.5. The solution is x = 3, y = 3.5; substitute into both original equations to check.</p>
<p>If the coefficients do not match, multiply one or both equations before eliminating. For 4x + 3y = 25 and 2x + 5y = 23, multiply the second by 2: 4x + 10y = 46, then subtract the first: 7y = 21, so y = 3. Then 2x + 15 = 23, so x = 4. Align the equations vertically and subtract the whole equation, including the constant, to avoid sign errors.</p>
<p>Use substitution when one equation is already solved for a variable, or when one coefficient is 1. If y = 2x &minus; 1 and 3x + 2y = 12, substitute: 3x + 2(2x &minus; 1) = 12, so 7x &minus; 2 = 12 and x = 2. Then y = 3. Word problems become simultaneous equations by naming the two unknowns and translating each sentence into an equation; write down what the letters mean before solving.</p>

<h3>Quadratic equations</h3>
<p>Rearrange a quadratic to the form ax&sup2; + bx + c = 0 before solving. Try factorising first. For x&sup2; &minus; 7x + 12 = 0, the numbers &minus;3 and &minus;4 multiply to 12 and add to &minus;7, so (x &minus; 3)(x &minus; 4) = 0 and x = 3 or x = 4. Do not divide by x: x&sup2; = 5x has solutions x = 0 and x = 5, and dividing by x loses the zero solution.</p>
<p>When factorising is not obvious, use the quadratic formula: x = (&minus;b &plusmn; &radic;(b&sup2; &minus; 4ac)) / 2a. For 2x&sup2; + 5x &minus; 3 = 0, a = 2, b = 5, c = &minus;3, so the discriminant is 25 + 24 = 49 and x = (&minus;5 &plusmn; 7)/4, giving x = 0.5 or x = &minus;3. The discriminant b&sup2; &minus; 4ac also tells you how many real roots there are: positive means two, zero means one repeated root, negative means none.</p>
<p>Completing the square writes the quadratic as (x + p)&sup2; + q. For x&sup2; + 6x + 2, half the coefficient of x is 3, so (x + 3)&sup2; &minus; 9 + 2 = (x + 3)&sup2; &minus; 7. The minimum value is &minus;7, at x = &minus;3. This form is how you find the turning point of a quadratic graph without differentiating.</p>

<h3>Sequences</h3>
<p>A linear sequence has a constant difference. The nth term is dn + c, where d is the common difference and c is found by subtracting d from the first term. For 7, 11, 15, 19, the difference is 4 and the first term is 7, so c = 3 and the nth term is 4n + 3. Check with n = 1: 4 + 3 = 7.</p>
<p>A quadratic sequence has a constant second difference. Halve the second difference to get the coefficient of n&sup2;, then subtract that from each term to leave a linear sequence. For 3, 8, 17, 30, 47, the first differences are 5, 9, 13, 17 and the second difference is 4, so the n&sup2; coefficient is 2. Subtract 2n&sup2;: 1, 0, &minus;1, &minus;2, &minus;3, a linear sequence with nth term 2 &minus; n. The full nth term is 2n&sup2; &minus; n + 2. Check n = 3: 18 &minus; 3 + 2 = 17.</p>
<p>Other sequences need a rule rather than a formula. Fibonacci-type sequences add the previous two terms; geometric sequences multiply by a constant ratio; triangular numbers are n(n + 1)/2. The exam may ask for the next two terms and a reason, so describe the rule in words as well as giving the numbers.</p>

<h3>Functions, iteration and algebraic fractions</h3>
<p>Function notation replaces y. If f(x) = 3x &minus; 2, then f(5) = 13 and f(&minus;1) = &minus;5. A composite function fg(x) means apply g first, then f: with g(x) = x&sup2;, fg(x) = 3x&sup2; &minus; 2. The inverse function undoes the operations in reverse order: for f(x) = 3x &minus; 2, add 2 then divide by 3, so f&#8315;&sup1;(x) = (x + 2)/3.</p>
<p>Iteration uses a formula repeatedly to approach a solution. For x&#8319;&#8330;&#8321; = (x&#8319; + 5)/3 starting at x&#8320; = 2, the values are 2.333..., 2.444..., 2.481..., converging to 2.5. Show at least three iterations and state the value to the required accuracy; do not round between iterations.</p>
<p>Simplify algebraic fractions by factorising first. (x&sup2; &minus; 9)/(x + 3) = (x + 3)(x &minus; 3)/(x + 3) = x &minus; 3, provided x is not &minus;3. To add fractions, use a common denominator: 1/(x + 1) + 1/(x &minus; 1) = (x &minus; 1 + x + 1)/((x + 1)(x &minus; 1)) = 2x/(x&sup2; &minus; 1).</p>

<h3>Worked example: a rectangle and a quadratic</h3>
<p><strong>Question:</strong> A rectangle has length (x + 5) cm and width (x &minus; 2) cm. Its area is 60 cm&sup2;. (a) Show that x&sup2; + 3x &minus; 70 = 0. (b) Solve the equation and give the dimensions of the rectangle. (c) A second rectangle has length 2x cm and width (x + 1) cm. Find its area when x has the positive value from part (b).</p>
<p><strong>Part (a):</strong> Area = length &times; width, so (x + 5)(x &minus; 2) = 60. Expanding gives x&sup2; + 3x &minus; 10 = 60, and subtracting 60 gives x&sup2; + 3x &minus; 70 = 0. The word "show" means every line of the expansion must be visible.</p>
<p><strong>Part (b):</strong> Factorise: the numbers 10 and &minus;7 multiply to &minus;70 and add to 3, so (x + 10)(x &minus; 7) = 0. Thus x = &minus;10 or x = 7. A length cannot be negative, so x = 7. The length is 12 cm and the width is 5 cm; the area is 60 cm&sup2;, which checks. Rejecting the negative root is a mark in itself; write the reason.</p>
<p><strong>Part (c):</strong> The second rectangle has area 2x(x + 1) = 2x&sup2; + 2x. With x = 7, the area is 2(49) + 14 = 112 cm&sup2;. Alternatively, the dimensions are 14 cm and 8 cm, and 14 &times; 8 = 112. Both routes are acceptable; the factorised route is faster.</p>

<h3>Common mistakes</h3>
<ul>
<li>Dividing a quadratic equation by x and losing the solution x = 0.</li>
<li>Forgetting to reverse the inequality when multiplying or dividing by a negative number.</li>
<li>Expanding (x + 3)&sup2; as x&sup2; + 9 instead of x&sup2; + 6x + 9.</li>
<li>Subtracting simultaneous equations without changing the sign of every term in the second equation.</li>
<li>Rounding an iterative value at each step, which changes the limit.</li>
<li>Using the first difference instead of the second when finding a quadratic nth term.</li>
<li>Cancelling terms rather than factors: (x + 3)/3 is not x.</li>
<li>Forgetting to reject a negative solution when the variable represents a length or a count.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Solve 5(x &minus; 2) = 3x + 8.</p>
<p><strong>Answer:</strong> Expand: 5x &minus; 10 = 3x + 8. Subtract 3x: 2x &minus; 10 = 8. Add 10: 2x = 18. Divide by 2: x = 9. Check: 5(7) = 35 and 27 + 8 = 35.</p>
<p><strong>Question 2:</strong> Solve the simultaneous equations 2x + 3y = 13 and 4x &minus; y = 5.</p>
<p><strong>Answer:</strong> Multiply the second equation by 3: 12x &minus; 3y = 15. Add to the first: 14x = 28, so x = 2. Substitute into 4x &minus; y = 5: 8 &minus; y = 5, so y = 3. Check in the first: 4 + 9 = 13.</p>
<p><strong>Question 3:</strong> The nth term of a sequence is 3n&sup2; &minus; 2n + 1. Find the 10th term and show that 41 is not in the sequence.</p>
<p><strong>Answer:</strong> For n = 10, the term is 300 &minus; 20 + 1 = 281. If 3n&sup2; &minus; 2n + 1 = 41, then 3n&sup2; &minus; 2n &minus; 40 = 0. The discriminant is 4 + 480 = 484, and &radic;484 = 22, so n = (2 &plusmn; 22)/6, giving n = 4 or n = &minus;10/3. Neither is a positive integer, so 41 is not a term. Checking the discriminant is more convincing than trying a few values.</p>
<p><strong>Question 4:</strong> f(x) = 2x + 1 and g(x) = x&sup2; &minus; 3. Find fg(2) and the inverse function f&#8315;&sup1;(x).</p>
<p><strong>Answer:</strong> g(2) = 4 &minus; 3 = 1, then f(1) = 3. For the inverse, write y = 2x + 1, swap x and y: x = 2y + 1, so y = (x &minus; 1)/2. Check f&#8315;&sup1;(f(4)) = f&#8315;&sup1;(9) = 4.</p>

<h3>Revision routine that moves the grade</h3>
<p>Keep a one-page method sheet: factorising, the quadratic formula, completing the square, elimination, nth term. Cover it and reproduce it from memory once a week. Then do three questions of each type from a past paper, marking the method lines rather than only the answer. For word problems, underline the quantity the question asks for and write "let x = ..." before forming an equation. The most common loss of marks in algebra is not a misunderstanding of the method but a sign error carried through four lines, so write each line separately and substitute your solution back into the original equation every time.</p>
`,
  },
  {
    topicSlug: "geometry-and-trigonometry",
    title: "IGCSE Maths (Edexcel): Geometry and Trigonometry",
    html: `
<h2>IGCSE Mathematics A (Edexcel): Geometry and Trigonometry</h2>
<p>Geometry rewards a methodical diagram. Edexcel International GCSE Mathematics A (4MA1) examines angle rules, circle theorems, Pythagoras, right-angled trigonometry, the sine and cosine rules, mensuration, transformations and vectors, and most of the marks are lost by using the wrong rule rather than by arithmetic. This note builds the decision process: mark the diagram with what you know, name the rule that connects the known and unknown quantities, then calculate and check that the answer is the right size. Every rule is shown with a worked example using the numbers an exam would use.</p>

<h3>What the 4MA1 Geometry strand asks of you</h3>
<p>The geometry questions are often multi-step: a circle theorem gives an angle, that angle feeds a triangle, and the triangle feeds a trigonometry calculation. The mark scheme awards method marks at each step, so a clear diagram and a stated reason are worth as much as the final number. "Give a reason for your answer" is an instruction, not a suggestion; an angle with no reason may score zero even when it is correct.</p>
<ul>
<li>Using angle facts for straight lines, triangles, parallel lines and polygons.</li>
<li>Applying circle theorems and giving the theorem as the reason.</li>
<li>Using Pythagoras' theorem in two and three dimensions.</li>
<li>Using sine, cosine and tangent in right-angled triangles.</li>
<li>Using the sine rule, cosine rule and area formula in non-right-angled triangles.</li>
<li>Calculating arc length, sector area, volume and surface area.</li>
<li>Describing and performing transformations, and working with vectors.</li>
<li>Using similarity and congruence to find missing lengths.</li>
</ul>

<h3>Angle rules and polygons</h3>
<p>Start with the facts that need no diagram: angles on a straight line add to 180&deg;, angles around a point add to 360&deg;, and vertically opposite angles are equal. In a triangle, the angles add to 180&deg;; in any quadrilateral, they add to 360&deg;. For parallel lines, corresponding angles are equal, alternate angles are equal, and co-interior angles add to 180&deg;. Mark the parallel lines with arrows and the transversal clearly, because the names refer to positions, not to sizes.</p>
<p>For a polygon with n sides, the interior angles add to (n &minus; 2) &times; 180&deg;. A regular polygon has equal sides and equal angles, so each interior angle is (n &minus; 2) &times; 180&deg; / n and each exterior angle is 360&deg; / n. A regular hexagon has interior angle 720&deg;/6 = 120&deg; and exterior angle 60&deg;. The exterior angle is the angle you turn through, not the angle inside the shape; keeping the two separate prevents the most common polygon error.</p>
<p>An isosceles triangle has two equal sides and two equal base angles. An equilateral triangle has three equal sides and three 60&deg; angles. In a right-angled triangle, the two acute angles add to 90&deg;. Use these facts before introducing algebra: if a question gives one angle in an isosceles triangle, it usually gives you two more without any calculation.</p>

<h3>Circle theorems</h3>
<p>Circle theorems are statements about angles and lines in a circle, and each one must be quoted by name. The angle at the centre is twice the angle at the circumference standing on the same arc. An angle in a semicircle is 90&deg;. Angles in the same segment are equal. Opposite angles of a cyclic quadrilateral add to 180&deg;. A tangent is perpendicular to the radius at the point of contact. The alternate segment theorem says the angle between a tangent and a chord equals the angle in the alternate segment.</p>
<table border="1" cellpadding="6">
<tr><th>What you see</th><th>What it tells you</th><th>Reason to write</th></tr>
<tr><td>Angle at centre and angle at circumference on the same arc</td><td>Centre angle = 2 &times; circumference angle</td><td>Angle at the centre is twice the angle at the circumference</td></tr>
<tr><td>Triangle with the diameter as one side</td><td>The opposite angle is 90&deg;</td><td>Angle in a semicircle is 90&deg;</td></tr>
<tr><td>Four points on a circle, opposite angles</td><td>The angles add to 180&deg;</td><td>Opposite angles of a cyclic quadrilateral</td></tr>
<tr><td>Tangent meeting a radius</td><td>The angle is 90&deg;</td><td>Tangent is perpendicular to the radius</td></tr>
<tr><td>Tangent and chord meeting at a point</td><td>Angle equals the angle in the alternate segment</td><td>Alternate segment theorem</td></tr>
</table>
<p>Two tangents drawn from the same external point are equal in length, and they make equal angles with the line joining the point to the centre. These facts often turn a two-step problem into a one-step one. When a diagram has a diameter, look first for a right angle; when it has a tangent, look first for a radius.</p>

<h3>Pythagoras and right-angled trigonometry</h3>
<p>Pythagoras' theorem applies only to right-angled triangles: a&sup2; + b&sup2; = c&sup2;, where c is the hypotenuse, the side opposite the right angle. To find the hypotenuse, add the squares and take the square root: for legs 6 cm and 8 cm, c&sup2; = 36 + 64 = 100, so c = 10 cm. To find a shorter side, subtract: if the hypotenuse is 13 cm and one leg is 5 cm, the other leg is &radic;(169 &minus; 25) = &radic;144 = 12 cm. In three dimensions, apply the theorem twice: the space diagonal of a 3 cm by 4 cm by 12 cm box is &radic;(3&sup2; + 4&sup2; + 12&sup2;) = &radic;169 = 13 cm.</p>
<p>For a right-angled triangle, label the sides relative to the angle you are using: the hypotenuse is opposite the right angle, the opposite is opposite the angle, and the adjacent is next to it. Then choose SOH CAH TOA. sin &theta; = opposite/hypotenuse, cos &theta; = adjacent/hypotenuse, tan &theta; = opposite/adjacent. To find a side, rearrange the ratio; to find an angle, use the inverse function. If the opposite is 7 cm and the hypotenuse is 12 cm, sin &theta; = 7/12, so &theta; = 35.7&deg; to 1 decimal place.</p>
<p>Choose the ratio by what is given and what is wanted. If the question gives the adjacent and the angle and asks for the opposite, tan is the only ratio that connects them. If it gives the hypotenuse and the angle and asks for the adjacent, use cos. Writing "SOH CAH TOA" at the top of your working and ticking the two sides you have prevents the most common wrong-ratio error.</p>

<h3>Sine rule, cosine rule and area</h3>
<p>When the triangle is not right-angled, use the sine rule or the cosine rule. The sine rule is a/sin A = b/sin B = c/sin C, and it needs a matching side and angle. The cosine rule is a&sup2; = b&sup2; + c&sup2; &minus; 2bc cos A; use it when you know two sides and the included angle, or all three sides. The area of any triangle is 1/2 ab sin C.</p>
<p>For a triangle with A = 40&deg;, B = 65&deg; and a = 9 cm, the third angle is 75&deg;. The sine rule gives b = 9 sin 65&deg; / sin 40&deg; = 12.7 cm to 1 decimal place. For a triangle with sides 7 cm and 9 cm and included angle 52&deg;, the third side is &radic;(49 + 81 &minus; 2 &times; 7 &times; 9 &times; cos 52&deg;) = &radic;(130 &minus; 77.56) = &radic;52.44 = 7.24 cm. The area is 1/2 &times; 7 &times; 9 &times; sin 52&deg; = 24.8 cm&sup2;.</p>
<p>The ambiguous case of the sine rule can produce two possible angles. If you are given two sides and a non-included angle, the angle you find may have a supplementary partner (180&deg; minus the angle). Check whether both triangles are possible before deciding; the question may ask for both. The cosine rule does not have this ambiguity, which is one reason to prefer it when the given information allows.</p>

<h3>Mensuration: circles, arcs, sectors and solids</h3>
<p>For a circle, circumference = 2&pi;r and area = &pi;r&sup2;. For a sector with angle &theta;, arc length = (&theta;/360) &times; 2&pi;r and sector area = (&theta;/360) &times; &pi;r&sup2;. A sector of a circle of radius 6 cm with angle 70&deg; has arc length (70/360) &times; 12&pi; = 7.33 cm and area (70/360) &times; 36&pi; = 21.99 cm&sup2;, both to 2 decimal places. The perimeter of the sector is the arc plus the two radii, not just the arc.</p>
<p>For solids, volume and surface area are separate questions. A prism has volume = area of cross-section &times; length. A cylinder has volume &pi;r&sup2;h and surface area 2&pi;r&sup2; + 2&pi;rh. A cone has volume &pi;r&sup2;h/3 and curved surface area &pi;rl, where l is the slant height. A sphere has volume 4&pi;r&sup3;/3 and surface area 4&pi;r&sup2;. A pyramid has volume (1/3) &times; base area &times; height. Use the perpendicular height, not the slant height, in volume formulae.</p>
<p>Similar shapes have lengths in the same ratio, areas in the square of that ratio, and volumes in the cube. If two similar cylinders have heights in the ratio 2 : 3, their surface areas are in the ratio 4 : 9 and their volumes in the ratio 8 : 27. This is often the fastest route to a ratio question and avoids calculating the actual dimensions.</p>

<h3>Transformations, constructions and vectors</h3>
<p>A transformation is described fully by its type and its details: a translation by a column vector, a reflection in a named line, a rotation by an angle, direction and centre, or an enlargement by a scale factor from a centre. A description that omits the centre or the line loses marks. Enlargement with a negative scale factor places the image on the opposite side of the centre; a scale factor between 0 and 1 makes the image smaller.</p>
<p>Constructions use a pair of compasses and a straight edge, and the construction lines must remain visible. The perpendicular bisector of a line is the locus of points equidistant from its ends; the angle bisector is the locus of points equidistant from the two arms. Loci questions ask you to shade a region satisfying two conditions, so draw each locus lightly first and shade only the overlap.</p>
<p>Vectors have magnitude and direction. Add vectors tip to tail; subtract by adding the negative. A scalar multiple ka is parallel to a and k times as long. To show three points are collinear, show that one vector is a scalar multiple of another and that they share a point. For example, if AB = 2a + b and AC = 4a + 2b = 2(2a + b), then AC is parallel to AB and, because they share A, the points A, B and C lie on a straight line.</p>

<h3>Worked example: a circle theorem feeding trigonometry</h3>
<p><strong>Question:</strong> A, B, C and D lie on a circle with centre O. The diameter is AC. Angle BAC = 32&deg;. (a) Find angle ABC, giving a reason. (b) Find angle BCA. (c) The radius is 5 cm. Find the length BC, to 3 significant figures. (d) Find the area of triangle ABC.</p>
<p><strong>Part (a):</strong> Angle ABC = 90&deg; because it is the angle in a semicircle. The diameter AC subtends a right angle at any point on the circumference.</p>
<p><strong>Part (b):</strong> In triangle ABC, the angles add to 180&deg;. Angle BCA = 180&deg; &minus; 90&deg; &minus; 32&deg; = 58&deg;. The triangle is right-angled, so the two acute angles could also be found as complementary: 90&deg; &minus; 32&deg; = 58&deg;.</p>
<p><strong>Part (c):</strong> The hypotenuse AC is a diameter, so AC = 10 cm. BC is opposite the 32&deg; angle at A, so sin 32&deg; = BC/10 and BC = 10 sin 32&deg; = 5.30 cm to 3 significant figures. Using cos 58&deg; gives the same value, which is a useful check.</p>
<p><strong>Part (d):</strong> The area is 1/2 &times; AB &times; BC. AB = 10 cos 32&deg; = 8.48 cm, so the area is 1/2 &times; 8.48 &times; 5.30 = 22.5 cm&sup2; to 3 significant figures. Alternatively, use 1/2 &times; AC &times; BC &times; sin 58&deg;, which gives the same result. State the formula before substituting so the method mark is secure.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using the sine rule without a matching side and angle, or using the cosine rule when the sine rule is simpler.</li>
<li>Forgetting to quote a circle theorem as the reason for an angle.</li>
<li>Using the diameter instead of the radius in area and circumference formulae.</li>
<li>Confusing the slant height with the perpendicular height in a cone's volume.</li>
<li>Treating the area scale factor as the same as the length scale factor for similar shapes.</li>
<li>Describing a rotation without its centre, or a reflection without the line.</li>
<li>Adding the arc length to only one radius when finding a sector's perimeter.</li>
<li>Rounding a trigonometric value before the final step, which changes the last significant figure.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A regular polygon has an exterior angle of 24&deg;. How many sides does it have, and what is the size of each interior angle?</p>
<p><strong>Answer:</strong> The exterior angles add to 360&deg;, so the number of sides is 360 &divide; 24 = 15. Each interior angle is 180&deg; &minus; 24&deg; = 156&deg;. The interior and exterior angles at the same vertex add to 180&deg; because they lie on a straight line.</p>
<p><strong>Question 2:</strong> In triangle PQR, PQ = 8 cm, QR = 11 cm and angle PQR = 120&deg;. Find PR, to 3 significant figures.</p>
<p><strong>Answer:</strong> Use the cosine rule with the included angle at Q: PR&sup2; = 8&sup2; + 11&sup2; &minus; 2 &times; 8 &times; 11 &times; cos 120&deg;. Since cos 120&deg; = &minus;0.5, the last term is +88, so PR&sup2; = 64 + 121 + 88 = 273 and PR = 16.5 cm. The obtuse angle makes the third side longer than either given side, which is a useful sanity check.</p>
<p><strong>Question 3:</strong> A cylinder has radius 4 cm and height 15 cm. Find its volume and total surface area, giving your answers to 3 significant figures.</p>
<p><strong>Answer:</strong> Volume = &pi; &times; 16 &times; 15 = 754 cm&sup3;. Surface area = 2&pi; &times; 16 + 2&pi; &times; 4 &times; 15 = 32&pi; + 120&pi; = 152&pi; = 478 cm&sup2;. Keep &pi; in the working until the final line; using 3.14 too early changes the third significant figure.</p>
<p><strong>Question 4:</strong> O is the centre of a circle. Angle AOB = 130&deg; and C is a point on the major arc AB. Find angle ACB, giving a reason.</p>
<p><strong>Answer:</strong> Angle ACB = 65&deg; because the angle at the centre is twice the angle at the circumference standing on the same arc. If C were on the minor arc, the angle would be 180&deg; &minus; 65&deg; = 115&deg;, because the cyclic quadrilateral's opposite angles add to 180&deg;. The position of C matters.</p>

<h3>Revision routine that moves the grade</h3>
<p>Redraw the circle theorems from memory on a blank page, with a diagram for each one. Then do one multi-step question a day: a circle theorem feeding a triangle feeding a trigonometry calculation. Write the reason beside every angle, even in practice, so the habit is automatic in the exam. For mensuration, keep a formula card and check the units: a volume in cm&sup3; and an area in cm&sup2; cannot be added. Finally, learn to recognise when a question wants an exact answer in terms of &pi; or a surd; the instruction "give your answer in terms of &pi;" means do not replace it with 3.14.</p>
`,
  },
  {
    topicSlug: "statistics-and-probability",
    title: "IGCSE Maths (Edexcel): Statistics and Probability",
    html: `
<h2>IGCSE Mathematics A (Edexcel): Statistics and Probability</h2>
<p>Statistics and probability are where Edexcel International GCSE Mathematics A (4MA1) tests judgement as well as arithmetic. You need to choose a sensible average, read a cumulative frequency graph accurately, describe a correlation without claiming causation, and draw a probability tree whose branches multiply correctly. This note covers the statistics and probability content of 4MA1 in the order the questions usually appear: collecting and representing data, summarising it, then using probability to model uncertainty. Every method is tied to an exam-style example, and the common mistakes section collects the errors that cost the most marks.</p>

<h3>What the 4MA1 Statistics and Probability strand asks of you</h3>
<p>The strand divides into handling data and probability. Handling data questions ask you to process a table or graph and then interpret it; probability questions ask you to count outcomes or use a rule. The interpretation step is where marks are won: a correct mean with no comment on what it shows earns less than a mean used to compare two distributions. Read the final sentence of the question carefully, because it often asks for a comparison or a decision rather than a calculation.</p>
<ul>
<li>Collecting data using questionnaires, surveys and sampling, and recognising bias.</li>
<li>Constructing and interpreting frequency tables, bar charts, pie charts and histograms.</li>
<li>Calculating mean, median, mode and range from raw data and frequency tables.</li>
<li>Using cumulative frequency graphs, quartiles, interquartile range and box plots.</li>
<li>Plotting scatter graphs and describing correlation and outliers.</li>
<li>Calculating probabilities from equally likely outcomes, tables and Venn diagrams.</li>
<li>Using the addition and multiplication rules, tree diagrams and conditional probability.</li>
</ul>

<h3>Collecting data and sampling</h3>
<p>A population is the whole group you want to know about; a sample is the part you actually measure. A census measures everyone and is accurate but expensive; a sample is cheaper but may be biased. A random sample gives every member of the population an equal chance of being chosen. A stratified sample takes a number from each group in proportion to the group's size: if a school has 600 students in Years 7 to 9 and 400 in Years 10 to 11, a sample of 100 should contain 60 and 40 respectively.</p>
<p>A questionnaire must have clear, non-leading questions and response boxes that cover every possible answer without overlapping. "How much exercise do you do?" is vague; "How many minutes of moderate exercise did you do yesterday?" with bands 0&ndash;29, 30&ndash;59, 60&ndash;89 and 90+ is answerable and analysable. Avoid questions that suggest the answer ("Don't you agree that homework is too long?") and avoid asking about two things at once ("Do you eat fruit and vegetables?").</p>
<p>Bias can enter through the sampling method, the question wording, the time and place of the survey, or non-response. A survey conducted outside a gym will over-represent people who exercise. A voluntary online poll over-represents people with strong opinions. When a question asks why a sample might be biased, name the specific group that is over- or under-represented and say how that affects the conclusion.</p>

<h3>Averages, spread and frequency tables</h3>
<p>The mean is the total divided by the count. The median is the middle value when the data are ordered; with an even number of values, it is the mean of the two middle values. The mode is the most frequent value, and the range is the largest minus the smallest. The mean uses every value but is affected by outliers; the median is resistant to outliers; the mode is useful for categories. Choose the average that suits the data and be ready to justify the choice.</p>
<p>For a frequency table, the mean is the sum of (value &times; frequency) divided by the total frequency. For grouped data, use the midpoint of each class as the value; the result is an estimate because the individual values are unknown. The class 10 &le; x &lt; 20 has midpoint 15. The modal class is the class with the highest frequency, not the midpoint of that class.</p>
<table border="1" cellpadding="6">
<tr><th>Value</th><th>Frequency</th><th>Value &times; frequency</th></tr>
<tr><td>1</td><td>4</td><td>4</td></tr>
<tr><td>2</td><td>7</td><td>14</td></tr>
<tr><td>3</td><td>6</td><td>18</td></tr>
<tr><td>4</td><td>3</td><td>12</td></tr>
</table>
<p>The total frequency is 20 and the total of the products is 48, so the mean is 2.4. The median is the mean of the 10th and 11th values in order. There are 4 ones and 7 twos, so the 10th and 11th values are both 2; the median is 2. The mode is 2 and the range is 3.</p>
<p>Adding a value changes the mean by a predictable amount. If the mean of 8 numbers is 12, their total is 96. Adding a 9th number of 21 gives a total of 117 and a new mean of 13. Working with totals rather than averages is almost always faster and avoids rounding errors.</p>

<h3>Cumulative frequency, quartiles and box plots</h3>
<p>A cumulative frequency table adds the frequencies as you go. The cumulative frequency graph plots the upper class boundary against the running total. To find the median, read across from half the total frequency; to find the lower quartile, read across from one quarter; the upper quartile is at three quarters. The interquartile range is upper quartile minus lower quartile and measures the spread of the middle half of the data.</p>
<p>For 80 values, the median is at cumulative frequency 40, the lower quartile at 20 and the upper quartile at 60. Read the value from the horizontal axis, not the vertical one. A box plot shows the lowest value, lower quartile, median, upper quartile and highest value; the box is the interquartile range and the whiskers extend to the extremes. When comparing two box plots, compare a measure of average (the median) and a measure of spread (the interquartile range), and say which is larger in context.</p>
<p>An outlier is a value that lies far outside the rest of the data. A common rule is a value more than 1.5 interquartile ranges below the lower quartile or above the upper quartile. Outliers can be genuine extreme values or errors; do not delete them without a reason, and comment on their effect on the mean and range.</p>

<h3>Histograms and scatter graphs</h3>
<p>A histogram is used for continuous data with unequal class widths. The area of each bar is proportional to the frequency, so the vertical axis is frequency density = frequency &divide; class width. A class 10 &le; x &lt; 20 has width 10; if its frequency is 30, its frequency density is 3. To estimate a frequency from a histogram, multiply the height by the width. A common error is to read the height as the frequency; on an unequal-width histogram, the tallest bar is not necessarily the most common class.</p>
<p>A scatter graph plots one variable against another. Positive correlation means both increase together; negative correlation means one increases as the other decreases; no correlation means no straight-line pattern. Correlation does not prove causation: ice-cream sales and drowning incidents both rise in summer, but ice cream does not cause drowning. An outlier on a scatter graph may be a data error or a genuinely unusual case; describe it rather than ignoring it.</p>
<p>A line of best fit passes through the middle of the points, with roughly equal numbers above and below, and should not be forced through the origin. Use it to estimate values within the range of the data (interpolation); extrapolating far beyond the data is unreliable because the relationship may change.</p>

<h3>Probability basics</h3>
<p>Probability is a number from 0 to 1. The probability of an event is the number of favourable outcomes divided by the total number of equally likely outcomes. The probability of an event not happening is 1 minus the probability that it happens. If the probability of rain is 0.3, the probability of no rain is 0.7. Probabilities of mutually exclusive events add: the probability of rolling a 2 or a 5 on a fair die is 1/6 + 1/6 = 1/3.</p>
<p>For two independent events, multiply the probabilities. The probability of two heads in two coin tosses is 1/2 &times; 1/2 = 1/4. For events that are not independent, the second probability changes after the first: drawing two red counters from a bag without replacement, the denominator falls by one and the numerator falls by one if a red counter was removed. "Without replacement" is the signal to adjust the second probability.</p>
<p>Experimental probability comes from data: the number of successes divided by the number of trials. It approaches the theoretical probability as the number of trials increases, but it is not a guarantee for any finite number of trials. A question that gives a relative frequency expects you to use it as the probability for a prediction, and to state the assumption that the future behaves like the past.</p>

<h3>Tree diagrams, Venn diagrams and conditional probability</h3>
<p>A tree diagram shows successive events. Multiply along a branch to find the probability of a combination, and add the probabilities of the branches that satisfy the question. Always check that the probabilities leaving each node add to 1. For two draws without replacement from 5 red and 3 blue counters, the first branch has 5/8 and 3/8; after a red, the second branch has 4/7 and 3/7. The probability of two reds is 5/8 &times; 4/7 = 20/56 = 5/14.</p>
<p>A Venn diagram shows sets and their overlap. The probability of A or B is the probability of A plus the probability of B minus the probability of both, because the overlap is counted twice. The conditional probability of A given B is the probability of both divided by the probability of B. If P(A and B) = 0.2 and P(B) = 0.5, then P(A | B) = 0.4. On a Venn diagram, restrict the sample space to the B region and read the proportion of that region inside A.</p>
<p>Two-way tables are often the simplest way to handle conditional probability. Put the totals on the edges and read the required cell over the correct total. If 30 of 50 students study French and 12 of those also study Spanish, the probability that a French student studies Spanish is 12/30 = 0.4, not 12/50. The denominator is the condition, not the whole sample.</p>

<h3>Worked example: a histogram and a probability tree</h3>
<p><strong>Question:</strong> The times, in minutes, taken by 60 students to travel to school are summarised by the histogram below: 0&ndash;10 minutes has frequency 12, 10&ndash;20 has frequency 24, 20&ndash;30 has frequency 18, and 30&ndash;40 has frequency 6. (a) Find the frequency density of each class. (b) A student is chosen at random. Find the probability that the student takes at least 20 minutes. (c) Two students are chosen at random without replacement. Find the probability that both take at least 20 minutes.</p>
<p><strong>Part (a):</strong> Frequency density is frequency divided by class width. The widths are all 10, so the densities are 1.2, 2.4, 1.8 and 0.6. The total area is 10 &times; (1.2 + 2.4 + 1.8 + 0.6) = 60, which matches the total frequency.</p>
<p><strong>Part (b):</strong> At least 20 minutes includes the 20&ndash;30 and 30&ndash;40 classes: 18 + 6 = 24 students. The probability is 24/60 = 0.4. Do not include the 10&ndash;20 class; "at least 20" starts at the boundary.</p>
<p><strong>Part (c):</strong> The first student has probability 24/60 = 0.4. If the first takes at least 20 minutes, 23 of the remaining 59 do too, so the second probability is 23/59. The probability that both do is 24/60 &times; 23/59 = 552/3540 = 0.156 to 3 significant figures. The denominator falls to 59 because the first student is not replaced.</p>

<h3>Common mistakes</h3>
<ul>
<li>Reading the frequency instead of the frequency density from a histogram with unequal widths.</li>
<li>Using the midpoint of a modal class as the mode of grouped data; the answer is the class itself.</li>
<li>Forgetting to order the data before finding the median.</li>
<li>Comparing two distributions using only the mean and ignoring the spread.</li>
<li>Claiming causation from a correlation, or extrapolating a line of best fit far beyond the data.</li>
<li>Using the original denominator after a without-replacement draw.</li>
<li>Adding probabilities along a tree branch instead of multiplying, or forgetting to add all favourable branches.</li>
<li>Using the whole sample as the denominator for a conditional probability instead of the condition group.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> The mean of five numbers is 14. Four of the numbers are 9, 12, 15 and 18. Find the fifth number.</p>
<p><strong>Answer:</strong> The total of the five numbers is 5 &times; 14 = 70. The four known numbers total 9 + 12 + 15 + 18 = 54. The fifth number is 70 &minus; 54 = 16. Check: (9 + 12 + 15 + 18 + 16)/5 = 70/5 = 14.</p>
<p><strong>Question 2:</strong> A bag contains 6 red and 4 green counters. Two counters are taken without replacement. Find the probability that they are different colours.</p>
<p><strong>Answer:</strong> The probability of red then green is 6/10 &times; 4/9 = 24/90. The probability of green then red is 4/10 &times; 6/9 = 24/90. The probability of different colours is 48/90 = 8/15. The two orders are mutually exclusive, so add them; do not double-count the same branch.</p>
<p><strong>Question 3:</strong> In a group of 40 students, 25 play football, 18 play tennis and 8 play both. A student is chosen at random. Find the probability that the student plays football or tennis, and the probability that a tennis player also plays football.</p>
<p><strong>Answer:</strong> The number playing at least one is 25 + 18 &minus; 8 = 35, so the probability is 35/40 = 7/8. The conditional probability is 8/18 = 4/9, because the condition restricts the sample to the 18 tennis players. A Venn diagram with regions 17, 8, 10 and 5 makes both answers visible.</p>
<p><strong>Question 4:</strong> A cumulative frequency graph shows 100 values. The lower quartile is 18 and the upper quartile is 31. Explain what these values tell you about the data.</p>
<p><strong>Answer:</strong> About 25% of the values are below 18 and about 75% are below 31, so the middle 50% of the values lie between 18 and 31. The interquartile range is 31 &minus; 18 = 13. The range of the whole data set could be much larger; the quartiles describe the middle half and are not affected by outliers.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise reading graphs, not just drawing them. Take a cumulative frequency graph and a histogram from a past paper and write down five questions you could ask from each, then answer them. For probability, draw the tree or Venn diagram even when the question does not require it; the diagram turns a word problem into a counting problem and exposes the without-replacement change. Keep a list of the exact phrases that signal a rule: "at least" (1 minus), "without replacement" (adjust the denominator), "given that" (restrict the sample), "independent" (multiply). Finally, practise writing one-sentence conclusions that compare both an average and a spread; that sentence is often the final mark of a statistics question.</p>
`,
  },
];
