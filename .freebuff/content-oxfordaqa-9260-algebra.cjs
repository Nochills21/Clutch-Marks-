// OxfordAQA International GCSE Mathematics 9260 — topic 3.2 Algebra.
// Statements covered: 3.2.1 Notation and manipulation, 3.2.2 Functions, graphs
// and calculus, 3.2.3 Solving equations and inequalities, 3.2.4 Sequences.
//
// 9260 is an algebra-heavy specification and the Extension paper carries the
// calculus that most IGCSE courses leave to A level, so the differentiation and
// the straight-line work are given the same space as the equation solving.
module.exports = {
  topicSlug: "algebra",
  title: "IGCSE Mathematics (OxfordAQA): Algebra",
  html: `<h2>Algebra</h2>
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
</ul>`,
};
