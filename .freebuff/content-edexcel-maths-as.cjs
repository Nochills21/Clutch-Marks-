// Edexcel International A Level Mathematics (YMA01) — AS notes.
//
// Units: WMA11 Pure Mathematics 1, WMA12 Pure Mathematics 2, WST01 Statistics 1.
// House shape from docs/notes-depth.md. Every opening names Edexcel and YMA01;
// no note is copied from the Cambridge 9709 or OxfordAQA cells.
module.exports = [
  {
    topicSlug: "pure-mathematics-1",
    title: "AS Level Maths (Edexcel): Pure Mathematics 1",
    html: `
<h2>AS Level Mathematics (Edexcel): Pure Mathematics 1</h2>
<p>Edexcel International A Level Mathematics (YMA01) begins with Pure Mathematics 1, unit WMA11. The unit is worth 75 marks and 16.67% of the full International A Level, and it builds the algebra, graphs, calculus and coordinate geometry that every later pure unit assumes. This note works through the whole unit in the order the questions usually test it: indices and surds, quadratics, functions and transformations, straight lines and circles, sequences and the binomial expansion, differentiation, and integration. Each method is shown with the working an examiner expects, including the lines that earn method marks when the arithmetic slips.</p>

<h3>What WMA11 asks of you</h3>
<p>The specification expects fluency rather than recognition. A question may ask you to complete the square and then use the result to find a vertex, or to differentiate and then use the gradient to find a normal. The paper is calculator-free in the algebraic sense but calculator-allowed in the arithmetic sense; exact surds and fractions are often required, so do not turn every answer into a decimal. "Show that" questions need every algebraic step, and "hence" questions expect you to use the previous part rather than start again.</p>
<ul>
<li>Simplifying expressions using index laws and surds, including rationalising denominators.</li>
<li>Solving quadratic equations by factorising, completing the square and the formula.</li>
<li>Sketching and transforming graphs, including quadratics and cubics.</li>
<li>Finding equations of straight lines and circles, and solving intersection problems.</li>
<li>Using arithmetic and geometric sequences, and expanding binomials.</li>
<li>Differentiating polynomials and using derivatives for tangents, normals and stationary points.</li>
<li>Integrating polynomials and evaluating definite integrals to find areas.</li>
</ul>

<h3>Indices, surds and algebraic manipulation</h3>
<p>Use the index laws consistently: a&#7506; &times; a&#8319; = a&#7506;&#8314;&#8319;, a&#7506; &divide; a&#8319; = a&#7506;&#8315;&#8319;, (a&#7506;)&#8319; = a&#7506;&#8319;, a&#8304; = 1 and a&#8315;&#8319; = 1/a&#8319;. A fractional index is a root: a&#185;&#8260;&#178; = &radic;a, and a&#178;&#8260;&#179; = the cube root of a&sup2;. Simplify 8&#178;&#8260;&#179; by writing 8 = 2&sup3;, so the result is 2&sup2; = 4. When an expression has several terms, factorise before cancelling; cancelling a term rather than a factor is the most common algebraic error.</p>
<p>A surd is simplified by extracting the largest square factor: &radic;72 = &radic;(36 &times; 2) = 6&radic;2. Add and subtract like surds only. To rationalise a denominator, multiply by the surd or by the conjugate. 1/&radic;5 becomes &radic;5/5. For 3/(2 + &radic;7), multiply numerator and denominator by (2 &minus; &radic;7); the denominator becomes 4 &minus; 7 = &minus;3, so the result is &minus;(2 &minus; &radic;7) = &radic;7 &minus; 2. The conjugate removes the surd because (a + b)(a &minus; b) = a&sup2; &minus; b&sup2;.</p>
<p>Factorising is the reverse of expanding. Always take out the highest common factor first, then look for a difference of two squares or a quadratic pattern. x&sup3; &minus; 4x = x(x&sup2; &minus; 4) = x(x &minus; 2)(x + 2). For 2x&sup2; + 7x + 3, split the middle term into 6x + x and factorise in pairs: (2x + 1)(x + 3). Check by expanding.</p>

<h3>Quadratics and inequalities</h3>
<p>A quadratic can be written in three forms, and each one answers a different question. The factorised form gives the roots; the completed-square form gives the vertex and the minimum or maximum; the expanded form gives the y-intercept. Completing the square for x&sup2; + bx + c uses (x + b/2)&sup2; &minus; b&sup2;/4 + c. For x&sup2; &minus; 6x + 11, this is (x &minus; 3)&sup2; + 2, so the minimum is 2 at x = 3. The vertex form also proves that the quadratic is always positive when the constant term is positive.</p>
<p>The discriminant b&sup2; &minus; 4ac decides the number of real roots. A positive discriminant gives two distinct roots, zero gives one repeated root, and a negative discriminant gives no real roots. For 2x&sup2; + 3x + 5, the discriminant is 9 &minus; 40 = &minus;31, so the graph does not cross the x-axis. The quadratic formula is x = (&minus;b &plusmn; &radic;(b&sup2; &minus; 4ac))/2a; write the discriminant separately before substituting so an arithmetic slip is visible.</p>
<p>Quadratic inequalities need a sketch, not just algebra. To solve x&sup2; &minus; x &minus; 6 &lt; 0, factorise to (x &minus; 3)(x + 2) &lt; 0. The parabola opens upwards and is below the axis between the roots, so &minus;2 &lt; x &lt; 3. For x&sup2; &minus; x &minus; 6 &gt; 0, the solution is x &lt; &minus;2 or x &gt; 3. A common error is to write the answer as a single interval when the graph is above the axis on two separate intervals.</p>

<h3>Functions, graphs and transformations</h3>
<p>A function maps each input to exactly one output. The domain is the set of allowed inputs; the range is the set of outputs. For f(x) = &radic;(x &minus; 3), the domain is x &ge; 3 and the range is f(x) &ge; 0. For a quadratic, completing the square gives the range: f(x) = (x &minus; 2)&sup2; &minus; 5 has range f(x) &ge; &minus;5. The graph of an inverse function is the reflection of the original graph in the line y = x, and the domain of the inverse is the range of the original.</p>
<p>Transformations follow a small set of rules. y = f(x) + a shifts the graph up by a; y = f(x + a) shifts it left by a; y = af(x) stretches it vertically by a; y = f(ax) stretches it horizontally by 1/a. A reflection in the x-axis is y = &minus;f(x); a reflection in the y-axis is y = f(&minus;x). For a modulus graph, reflect the part below the x-axis above it. Apply transformations in the order the expression dictates, and check one point to confirm the direction of a horizontal shift.</p>
<p>Sketching a curve requires the intercepts, the stationary points and the behaviour at infinity. A positive cubic rises at the right and falls at the left; a negative cubic does the opposite. A reciprocal graph y = 1/x has asymptotes at x = 0 and y = 0. Mark the asymptotes as dashed lines and label the intercepts; a sketch without them is incomplete.</p>

<h3>Coordinate geometry: lines and circles</h3>
<p>The gradient of a line through (x&#8321;, y&#8321;) and (x&#8322;, y&#8322;) is (y&#8322; &minus; y&#8321;)/(x&#8322; &minus; x&#8321;). The equation of a line is y &minus; y&#8321; = m(x &minus; x&#8321;), or y = mx + c. Parallel lines have equal gradients; perpendicular lines have gradients whose product is &minus;1. The perpendicular to a line of gradient 3/4 has gradient &minus;4/3. The midpoint is the average of the coordinates, and the distance between two points is &radic;((x&#8322; &minus; x&#8321;)&sup2; + (y&#8322; &minus; y&#8321;)&sup2;).</p>
<p>A circle with centre (a, b) and radius r has equation (x &minus; a)&sup2; + (y &minus; b)&sup2; = r&sup2;. The expanded form x&sup2; + y&sup2; + 2gx + 2fy + c = 0 is converted by completing the square: the centre is (&minus;g, &minus;f) and the radius is &radic;(g&sup2; + f&sup2; &minus; c). For x&sup2; + y&sup2; &minus; 6x + 4y &minus; 12 = 0, the centre is (3, &minus;2) and the radius is &radic;(9 + 4 + 12) = 5. Check the radius is real; if the expression under the root is negative, the equation is not a circle.</p>
<p>A line and a circle can intersect twice, touch once, or not intersect. Substitute the line into the circle to get a quadratic, then use the discriminant. A tangent has a repeated root, so the discriminant is zero. The tangent to a circle is perpendicular to the radius at the point of contact, which is often the fastest route to its equation.</p>

<h3>Sequences, series and the binomial expansion</h3>
<p>An arithmetic sequence has a common difference d and nth term a + (n &minus; 1)d. Its sum is n/2[2a + (n &minus; 1)d]. A geometric sequence has a common ratio r and nth term ar&#8319;&#8315;&sup1;; its sum is a(1 &minus; r&#8319;)/(1 &minus; r) for r &ne; 1. For 3, 7, 11, 15, the difference is 4 and the nth term is 4n &minus; 1. For 2, 6, 18, 54, the ratio is 3 and the nth term is 2 &times; 3&#8319;&#8315;&sup1;. A series converges only when |r| &lt; 1; the sum to infinity is a/(1 &minus; r).</p>
<p>The binomial theorem expands (a + b)&#8319; for a positive integer n. The general term is C(n, r) a&#8319;&#8315;&#7471; b&#7471;, where C(n, r) = n!/(r!(n &minus; r)!). The coefficients come from Pascal's triangle or the calculator. For (1 + 2x)&#8308;, the expansion is 1 + 8x + 24x&sup2; + 32x&sup3; + 16x&#8308;. To find a particular coefficient, write the general term and solve for r; do not expand the whole expression unless n is small.</p>
<p>Sigma notation is a compact way to write a sum. &Sigma; from r = 1 to n of (2r + 1) means add 3, 5, 7, ..., 2n + 1. The sum of the first n integers is n(n + 1)/2, and the sum of the first n squares is n(n + 1)(2n + 1)/6. These standard results save time when a series is a combination of them.</p>

<h3>Differentiation</h3>
<p>The derivative of x&#8319; is nx&#8319;&#8315;&sup1;. Differentiate term by term; constants differentiate to zero. For y = 3x&#8308; &minus; 2x&sup2; + 7x &minus; 5, dy/dx = 12x&sup3; &minus; 4x + 7. The gradient at a point is the value of the derivative at that x. The tangent at that point has the same gradient; the normal has gradient &minus;1/m. The equation of the tangent to y = x&sup2; at x = 3 is y &minus; 9 = 6(x &minus; 3), because the gradient is 6; the normal is y &minus; 9 = &minus;(1/6)(x &minus; 3).</p>
<p>Stationary points occur where dy/dx = 0. Solve the derivative, then use the second derivative to classify: d&sup2;y/dx&sup2; &gt; 0 is a minimum, &lt; 0 is a maximum, and = 0 needs a sign test. For y = x&sup3; &minus; 3x&sup2; + 4, dy/dx = 3x&sup2; &minus; 6x = 3x(x &minus; 2), so the stationary points are at x = 0 and x = 2. The second derivative is 6x &minus; 6; at x = 0 it is &minus;6 (maximum), and at x = 2 it is 6 (minimum). The y-values are 4 and 0.</p>
<p>Increasing and decreasing functions are decided by the sign of the derivative. A function is increasing where dy/dx &gt; 0 and decreasing where dy/dx &lt; 0. A point of inflection is where the concavity changes; the second derivative is zero there, but a zero second derivative alone does not prove an inflection. Check the sign of the first derivative on both sides.</p>

<h3>Integration</h3>
<p>Integration reverses differentiation: the integral of x&#8319; is x&#8319;&#8314;&sup1;/(n + 1) + C for n &ne; &minus;1. For a polynomial, integrate term by term. The definite integral from a to b gives the signed area between the curve and the x-axis; areas below the axis count as negative. To find the total area, split the integral at the x-intercepts and add the absolute values of each part.</p>
<p>The area between two curves is the integral of the upper curve minus the lower curve between their intersection points. Find the intersections first, decide which curve is above, then integrate the difference. For y = x and y = x&sup2;, the intersections are x = 0 and x = 1, and x is above x&sup2; on that interval, so the area is &int;(x &minus; x&sup2;)dx from 0 to 1 = 1/2 &minus; 1/3 = 1/6.</p>
<p>Do not forget the constant of integration for an indefinite integral, and do not include it for a definite integral. If a question gives a gradient function and a point on the curve, integrate and then substitute the point to find C. This is the standard "find the equation of the curve" question.</p>

<h3>Worked example: a cubic, its tangent and an area</h3>
<p><strong>Question:</strong> The curve has equation y = x&sup3; &minus; 6x&sup2; + 9x. (a) Find dy/dx. (b) Find the stationary points and classify them. (c) Find the equation of the tangent at x = 2. (d) Find the area under the curve between x = 0 and x = 3.</p>
<p><strong>Part (a):</strong> dy/dx = 3x&sup2; &minus; 12x + 9 = 3(x&sup2; &minus; 4x + 3) = 3(x &minus; 1)(x &minus; 3).</p>
<p><strong>Part (b):</strong> The stationary points are at x = 1 and x = 3. The y-values are 1 &minus; 6 + 9 = 4 and 27 &minus; 54 + 27 = 0. The second derivative is 6x &minus; 12: at x = 1 it is &minus;6, a maximum; at x = 3 it is 6, a minimum. So (1, 4) is a maximum and (3, 0) is a minimum.</p>
<p><strong>Part (c):</strong> At x = 2, y = 8 &minus; 24 + 18 = 2. The gradient is 3(4) &minus; 24 + 9 = &minus;3. The tangent is y &minus; 2 = &minus;3(x &minus; 2), or y = &minus;3x + 8. The normal would have gradient 1/3 and equation y &minus; 2 = (1/3)(x &minus; 2).</p>
<p><strong>Part (d):</strong> &int;(x&sup3; &minus; 6x&sup2; + 9x)dx = x&#8308;/4 &minus; 2x&sup3; + (9/2)x&sup2;. Evaluate at 3: 81/4 &minus; 54 + 81/2 = 20.25 &minus; 54 + 40.5 = 6.75. Evaluate at 0: 0. The area is 6.75 square units. The curve crosses the axis at x = 0 and x = 3, and is above the axis between them, so no splitting is needed.</p>

<h3>Common mistakes</h3>
<ul>
<li>Cancelling terms instead of factors in an algebraic fraction.</li>
<li>Forgetting the &plusmn; when solving an equation by square-rooting, and losing the negative root.</li>
<li>Completing the square with the wrong sign for the vertex.</li>
<li>Using the wrong gradient for a normal; it is the negative reciprocal, not the reciprocal.</li>
<li>Forgetting to convert a circle equation to centre-radius form before reading the centre.</li>
<li>Using the arithmetic formula for a geometric series, or forgetting that the sum to infinity needs |r| &lt; 1.</li>
<li>Differentiating x&#8319; as x&#8319;&#8315;&sup1; without multiplying by n.</li>
<li>Treating a definite integral as an area without checking whether the curve crosses the axis.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Solve 2x&sup2; &minus; 5x &minus; 3 = 0 by factorising.</p>
<p><strong>Answer:</strong> The product is &minus;6 and the sum is &minus;5, so split &minus;5x into &minus;6x + x: 2x&sup2; &minus; 6x + x &minus; 3 = 2x(x &minus; 3) + 1(x &minus; 3) = (2x + 1)(x &minus; 3). The roots are x = &minus;1/2 and x = 3.</p>
<p><strong>Question 2:</strong> The line y = 2x + 1 meets the circle x&sup2; + y&sup2; = 25. Find the coordinates of the intersection points.</p>
<p><strong>Answer:</strong> Substitute: x&sup2; + (2x + 1)&sup2; = 25, so 5x&sup2; + 4x &minus; 24 = 0. Factorise or use the formula: x = (&minus;4 &plusmn; &radic;(16 + 480))/10 = (&minus;4 &plusmn; 4&radic;31)/10. The exact coordinates are messy; the method mark is for the substitution and the quadratic. If the question expects integers, check the line and circle for a copying error.</p>
<p><strong>Question 3:</strong> Find the coefficient of x&sup3; in the expansion of (2 + 3x)&#8309;.</p>
<p><strong>Answer:</strong> The general term is C(5, r) 2&#8309;&#8315;&#7471; (3x)&#7471;. For x&sup3;, r = 3: C(5, 3) = 10, 2&sup2; = 4, 3&sup3; = 27, so the coefficient is 10 &times; 4 &times; 27 = 1,080.</p>
<p><strong>Question 4:</strong> Find the area between y = 4 &minus; x&sup2; and the x-axis from x = &minus;2 to x = 2.</p>
<p><strong>Answer:</strong> The curve is above the axis on the whole interval. &int;(4 &minus; x&sup2;)dx = 4x &minus; x&sup3;/3. At 2: 8 &minus; 8/3 = 16/3. At &minus;2: &minus;8 + 8/3 = &minus;16/3. The area is 16/3 &minus; (&minus;16/3) = 32/3 square units.</p>

<h3>Revision routine that moves the grade</h3>
<p>Keep a one-page method sheet for each topic: surds, completing the square, transformations, circle equations, sequences, differentiation and integration. Cover it and reproduce it weekly. Do one exam-style question per topic every other day, and mark the method lines rather than only the answer. For calculus, always write the derivative or integral before substituting; most lost marks come from algebraic slips in that line, not from the calculus itself. Finally, practise exact answers: leave surds and fractions in simplest form unless the question asks for a decimal.</p>
`,
  },
  {
    topicSlug: "pure-mathematics-2",
    title: "AS Level Maths (Edexcel): Pure Mathematics 2",
    html: `
<h2>AS Level Mathematics (Edexcel): Pure Mathematics 2</h2>
<p>Edexcel International A Level Mathematics (YMA01) Pure Mathematics 2, unit WMA12, extends the algebra of P1 into proof, functions, exponentials and logarithms, trigonometry and the first techniques of calculus. The unit is worth 75 marks and 16.67% of the International A Level. This note covers the factor and remainder theorems, domain and range, composite and inverse functions, log laws, trigonometric identities and equations, the chain rule, and the standard integrals. The worked example combines a factor theorem question with a logarithm and a trigonometric equation, which is the kind of multi-step question the paper favours.</p>

<h3>What WMA12 asks of you</h3>
<p>The specification expects you to prove simple statements, manipulate functions, solve equations exactly, and use calculus in context. The exam often gives a result and asks you to "show that" it, so the intermediate lines matter. For trigonometry, work in radians unless the question states degrees, and give all solutions in the required interval. For logarithms, state the domain restriction: log x is defined only for x &gt; 0.</p>
<ul>
<li>Constructing a proof by deduction, exhaustion or counter-example.</li>
<li>Using the factor theorem and remainder theorem, and dividing polynomials.</li>
<li>Finding domains and ranges, and forming composite and inverse functions.</li>
<li>Using the laws of logarithms and solving exponential equations.</li>
<li>Using trigonometric identities and solving equations in a given interval.</li>
<li>Differentiating using the chain rule and applying it to rates of change.</li>
<li>Integrating standard functions and using definite integrals.</li>
</ul>

<h3>Proof</h3>
<p>A proof by deduction starts from known facts and reaches the statement by logical steps. To prove that the sum of two odd numbers is even, write them as 2m + 1 and 2n + 1; their sum is 2(m + n + 1), which is even. The algebra must be general: using 3 and 5 as examples proves nothing. A proof by exhaustion checks every possible case, which is only practical when the cases are finite, such as the last digit of a square. A disproof by counter-example needs one case where the statement fails.</p>
<p>A common proof style is to complete the square to show a quadratic is always positive. For x&sup2; + 4x + 7 = (x + 2)&sup2; + 3, the square is at least zero, so the expression is at least 3 for all real x. This is a deduction, not an example. Another is to use the difference of two squares: a&sup2; &minus; b&sup2; = (a + b)(a &minus; b), which proves that the difference of two squares is always factorisable.</p>
<p>When a question says "prove that", do not substitute numbers and stop. State the general form, show the algebra, and finish with the required conclusion. If the statement is false, a single counter-example is enough, but say explicitly that it disproves the statement.</p>

<h3>Factor theorem, remainder theorem and division</h3>
<p>The factor theorem says that (x &minus; a) is a factor of f(x) if and only if f(a) = 0. The remainder theorem says that when f(x) is divided by (x &minus; a), the remainder is f(a). For f(x) = 2x&sup3; &minus; 5x&sup2; &minus; 4x + 3, f(1) = 2 &minus; 5 &minus; 4 + 3 = &minus;4, so (x &minus; 1) is not a factor and the remainder is &minus;4. f(3) = 54 &minus; 45 &minus; 12 + 3 = 0, so (x &minus; 3) is a factor.</p>
<p>Polynomial division finds the quotient. Divide 2x&sup3; &minus; 5x&sup2; &minus; 4x + 3 by (x &minus; 3): the quotient is 2x&sup2; + x &minus; 1, because 2x&sup2;(x &minus; 3) = 2x&sup3; &minus; 6x&sup2;, leaving x&sup2; &minus; 4x + 3; then x(x &minus; 3) = x&sup2; &minus; 3x, leaving &minus;x + 3; then &minus;1(x &minus; 3) = &minus;x + 3, leaving zero. Factorise the quotient to find the other roots: 2x&sup2; + x &minus; 1 = (2x &minus; 1)(x + 1), so the roots are x = 3, x = 1/2 and x = &minus;1.</p>
<p>For a divisor of the form (ax &minus; b), evaluate f(b/a) to test the factor. For a remainder after dividing by (ax &minus; b), the remainder is f(b/a). If the divisor is quadratic, divide to a linear remainder; the remainder theorem then applies with two values.</p>

<h3>Functions: domain, range, composite and inverse</h3>
<p>The domain is the set of inputs for which the function is defined; the range is the set of outputs. For f(x) = 1/(x &minus; 2), the domain is x &ne; 2, and the range is f(x) &ne; 0. For f(x) = x&sup2; with domain x &ge; 0, the range is f(x) &ge; 0; with domain all real numbers, the function is not one-to-one and has no inverse unless the domain is restricted.</p>
<p>A composite function fg(x) means apply g first, then f. The domain of fg is the set of x for which g(x) is defined and g(x) lies in the domain of f. For f(x) = &radic;x and g(x) = x &minus; 3, fg(x) = &radic;(x &minus; 3), so the domain is x &ge; 3. The order matters: gf(x) = &radic;x &minus; 3, which is different and is defined for x &ge; 0.</p>
<p>An inverse function undoes the original. To find it, write y = f(x), swap x and y, and solve for y. For f(x) = (2x + 1)/3, the inverse is f&#8315;&sup1;(x) = (3x &minus; 1)/2. The domain of the inverse is the range of the original, and the range of the inverse is the domain of the original. The graphs are reflections in y = x.</p>

<h3>Exponentials and logarithms</h3>
<p>An exponential function has the form y = a&#8319; with a &gt; 0. The natural exponential e&#8319; has the property that its derivative is itself, which is why it appears throughout calculus. The logarithm is the inverse: log&#8336; y = x means a&#8319; = y. The natural logarithm ln x has base e. The laws of logarithms are log(ab) = log a + log b, log(a/b) = log a &minus; log b, and log(a&#8319;) = n log a. These laws hold for any base, but use the same base throughout a calculation.</p>
<p>To solve 3&#8319; = 20, take logs of both sides: x log 3 = log 20, so x = log 20/log 3 = 2.727 to 3 decimal places. To solve e&#178;&#8319; = 7, take natural logs: 2x = ln 7, so x = ln 7/2 = 0.973. To solve log&#8322;(x + 1) = 4, rewrite as x + 1 = 2&#8308; = 16, so x = 15. Always check the solution is in the domain; log(x + 1) requires x &gt; &minus;1.</p>
<p>An exponential model y = Ae&#7506;&#8319; becomes a straight line when you plot ln y against x: ln y = ln A + kx, with gradient k and intercept ln A. This is the standard way to test whether data is exponential. Similarly, y = ax&#8319; becomes log y = log a + n log x, a straight line with gradient n.</p>

<h3>Trigonometry: identities and equations</h3>
<p>Work in radians for calculus and for most A-level trigonometry. &pi; radians = 180&deg;. The exact values to know are sin, cos and tan of 0, &pi;/6, &pi;/4, &pi;/3 and &pi;/2. The identities sin&sup2;&theta; + cos&sup2;&theta; = 1 and tan&theta; = sin&theta;/cos&theta; are used constantly. The double-angle identities are sin 2&theta; = 2 sin&theta; cos&theta; and cos 2&theta; = cos&sup2;&theta; &minus; sin&sup2;&theta; = 2cos&sup2;&theta; &minus; 1 = 1 &minus; 2sin&sup2;&theta;.</p>
<p>To solve sin&theta; = 0.5 in the interval 0 &le; &theta; &lt; 2&pi;, the principal value is &pi;/6, and the second solution is &pi; &minus; &pi;/6 = 5&pi;/6. For cos&theta; = 0.5, the solutions are &pi;/3 and 2&pi; &minus; &pi;/3 = 5&pi;/3. For tan&theta; = 1, the solutions repeat every &pi;, so &pi;/4 and 5&pi;/4. Use the symmetry of the graphs, or the CAST diagram, to find every solution in the interval; missing one is a common lost mark.</p>
<p>For an equation like 2sin&sup2;x + sin x &minus; 1 = 0, treat sin x as a variable and factorise: (2sin x &minus; 1)(sin x + 1) = 0. Then solve sin x = 1/2 and sin x = &minus;1 separately, and combine the solutions in the interval. For an equation with different arguments, such as sin(2x) = 0.5, first solve for 2x over the doubled interval, then halve every solution.</p>

<h3>Differentiation: the chain rule</h3>
<p>The chain rule differentiates a function of a function: dy/dx = dy/du &times; du/dx. For y = (3x + 1)&#8309;, let u = 3x + 1, so y = u&#8309;, dy/du = 5u&#8308; and du/dx = 3; the derivative is 15(3x + 1)&#8308;. For y = &radic;(x&sup2; + 1), write y = (x&sup2; + 1)&#185;&#8260;&#178;; the derivative is (1/2)(x&sup2; + 1)&#8315;&#185;&#8260;&#178; &times; 2x = x/&radic;(x&sup2; + 1).</p>
<p>The chain rule also handles connected rates of change. If a sphere's radius grows at 2 cm/s and V = (4/3)&pi;r&sup3;, then dV/dt = dV/dr &times; dr/dt = 4&pi;r&sup2; &times; 2 = 8&pi;r&sup2; cm&sup3;/s. At r = 5, that is 200&pi; cm&sup3;/s. Write the chain explicitly so the units and the quantities are clear.</p>
<p>Differentiate e&#8319; to get e&#8319;, and ln x to get 1/x. For sin x and cos x, the derivatives are cos x and &minus;sin x; for tan x, the derivative is sec&sup2;x. These standard results combine with the chain rule: the derivative of e&#179;&#8319; is 3e&#179;&#8319;, and the derivative of ln(2x + 1) is 2/(2x + 1).</p>

<h3>Integration: standard functions</h3>
<p>Integrate polynomials term by term, and use the standard results &int;(1/x)dx = ln|x| + C, &int;e&#8319;dx = e&#8319; + C, &int;sin x dx = &minus;cos x + C and &int;cos x dx = sin x + C. The modulus in ln|x| matters because 1/x is defined for negative x as well. For &int;(2x + 3)&#8309;dx, use the reverse chain rule: (2x + 3)&#8310;/12 + C, because the inner derivative is 2.</p>
<p>Definite integrals give signed area. To find the area between the curve and the x-axis, split at the roots and add the absolute values. For &int; from 1 to e of (1/x)dx, the value is ln e &minus; ln 1 = 1. For &int; from 0 to &pi;/2 of sin x dx, the value is &minus;cos(&pi;/2) + cos 0 = 1.</p>
<p>When the integrand is a fraction, check whether the numerator is the derivative of the denominator. If it is, the integral is a logarithm. For &int;(2x/(x&sup2; + 1))dx, the numerator is the derivative of the denominator, so the result is ln(x&sup2; + 1) + C. This pattern is faster and less error-prone than substitution.</p>

<h3>Worked example: a factor, a log and a trigonometric equation</h3>
<p><strong>Question:</strong> f(x) = x&sup3; &minus; 4x&sup2; + x + 6. (a) Show that (x &minus; 2) is a factor. (b) Factorise f(x) completely. (c) Solve 2&#8319; = 5, giving your answer to 3 decimal places. (d) Solve 2sin&sup2;&theta; &minus; sin&theta; &minus; 1 = 0 for 0 &le; &theta; &lt; 2&pi;.</p>
<p><strong>Part (a):</strong> f(2) = 8 &minus; 16 + 2 + 6 = 0, so by the factor theorem (x &minus; 2) is a factor.</p>
<p><strong>Part (b):</strong> Divide: x&sup3; &minus; 4x&sup2; + x + 6 = (x &minus; 2)(x&sup2; &minus; 2x &minus; 3) = (x &minus; 2)(x &minus; 3)(x + 1). The roots are 2, 3 and &minus;1.</p>
<p><strong>Part (c):</strong> Take logs: x log 2 = log 5, so x = log 5/log 2 = 2.322 to 3 decimal places. Check: 2&#178;&#183;&#179;&#178;&#178; &asymp; 5.</p>
<p><strong>Part (d):</strong> Factorise: (2sin&theta; + 1)(sin&theta; &minus; 1) = 0. So sin&theta; = &minus;1/2 or sin&theta; = 1. For sin&theta; = &minus;1/2, the solutions are &theta; = 7&pi;/6 and 11&pi;/6. For sin&theta; = 1, &theta; = &pi;/2. All three lie in the interval.</p>

<h3>Common mistakes</h3>
<ul>
<li>Proving a general statement with one example instead of algebra.</li>
<li>Using f(a) = 0 but forgetting to divide to find the other factors.</li>
<li>Writing the inverse function without restricting the domain of the original.</li>
<li>Applying log laws across a sum: log(a + b) is not log a + log b.</li>
<li>Forgetting that log x is defined only for x &gt; 0.</li>
<li>Missing a trigonometric solution outside the principal range.</li>
<li>Differentiating (3x + 1)&#8309; as 5(3x + 1)&#8308; and forgetting the inner derivative 3.</li>
<li>Omitting the modulus in &int;(1/x)dx, or the constant of integration.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Prove that the product of two consecutive even numbers is divisible by 4.</p>
<p><strong>Answer:</strong> Let the numbers be 2n and 2n + 2. Their product is 4n(n + 1), which is 4 times an integer, so it is divisible by 4. The proof is general because n is any integer.</p>
<p><strong>Question 2:</strong> Find the inverse of f(x) = 2x &minus; 5 and state its domain.</p>
<p><strong>Answer:</strong> Write y = 2x &minus; 5, swap x and y: x = 2y &minus; 5, so y = (x + 5)/2. The domain is all real numbers, because the original function has range all real numbers.</p>
<p><strong>Question 3:</strong> Solve ln(2x + 1) = 2.</p>
<p><strong>Answer:</strong> Rewrite as 2x + 1 = e&sup2;, so x = (e&sup2; &minus; 1)/2 = 3.194 to 3 decimal places. The argument 2x + 1 must be positive; the solution satisfies that.</p>
<p><strong>Question 4:</strong> Differentiate y = (x&sup2; + 3)&#8308;.</p>
<p><strong>Answer:</strong> Let u = x&sup2; + 3, so dy/dx = 4u&sup3; &times; 2x = 8x(x&sup2; + 3)&sup3;. The inner derivative 2x must be included.</p>

<h3>Revision routine that moves the grade</h3>
<p>Write the standard results for logs, trig identities, derivatives and integrals on one card; cover and reproduce them weekly. Do one proof, one function question, one log question, one trig equation and one calculus question each week, marking the method lines. For trigonometry, sketch the graph and mark every solution in the interval before writing the final list. For calculus, write the inner function and its derivative explicitly; the chain rule is the most common place to lose a factor.</p>
`,
  },
  {
    topicSlug: "statistics-1",
    title: "AS Level Maths (Edexcel): Statistics 1",
    html: `
<h2>AS Level Mathematics (Edexcel): Statistics 1</h2>
<p>Edexcel International A Level Mathematics (YMA01) Statistics 1, unit WST01, turns data into evidence. You will summarise a data set, describe its shape and spread, calculate probabilities, fit a regression line, and model a random variable. The unit is worth 75 marks and 16.67% of the International A Level. This note covers the data presentation and summary measures, probability, correlation and regression, discrete random variables, and the normal distribution, with worked examples that show the calculator values and the interpretation the mark scheme expects.</p>

<h3>What WST01 asks of you</h3>
<p>The specification expects you to choose and calculate appropriate summary statistics, interpret them in context, and use probability models. The exam often asks for a comment rather than a number: whether a correlation is strong, whether a normal model is suitable, or what a standard deviation shows about consistency. A correct calculation with no interpretation can lose the final mark.</p>
<ul>
<li>Presenting data in tables, histograms, stem-and-leaf diagrams and box plots.</li>
<li>Calculating mean, median, mode, range, interquartile range, variance and standard deviation.</li>
<li>Using the addition and multiplication rules for probability, including conditional probability.</li>
<li>Drawing and interpreting scatter diagrams, correlation coefficients and regression lines.</li>
<li>Finding the expectation and variance of a discrete random variable.</li>
<li>Using the normal distribution and the inverse normal function.</li>
</ul>

<h3>Presenting data and choosing an average</h3>
<p>A frequency table summarises repeated values; a grouped frequency table summarises continuous data in classes. For grouped data, use the midpoint of each class for calculations, and remember that the mean is an estimate because the individual values are unknown. The class 10 &le; x &lt; 20 has midpoint 15 and width 10. A histogram for unequal class widths has frequency density on the vertical axis: frequency density = frequency/class width, and the area of each bar is proportional to the frequency.</p>
<p>The mean uses every value and is affected by outliers. The median is the middle value and is resistant to outliers. The mode is the most frequent value and is useful for categorical data. Choose the average that suits the data: the median for skewed data, the mean for roughly symmetric data with no extreme values. State the reason; "the median is more representative because the data is skewed" earns the interpretation mark.</p>
<p>The range is the largest minus the smallest and is easy to calculate but sensitive to outliers. The interquartile range is the upper quartile minus the lower quartile and describes the middle half of the data. The standard deviation measures the spread about the mean; a larger standard deviation means the values are more spread out. For a sample, use the sample standard deviation (denominator n &minus; 1) unless the question says the data is a population.</p>
<p>A box plot shows the minimum, lower quartile, median, upper quartile and maximum. The box is the interquartile range and the whiskers show the extremes. When comparing two box plots, compare the medians for average and the interquartile ranges for spread, and say which group is more consistent. A histogram and a box plot together show the shape, centre and spread.</p>

<h3>Measures of location and spread</h3>
<p>For a data set x&#8321;, ..., x&#8319;, the mean is &Sigma;x/n. The variance is &Sigma;(x &minus; x&#772;)&sup2;/(n &minus; 1) for a sample, and the standard deviation is its square root. The computational formula &Sigma;x&sup2;/n &minus; x&#772;&sup2; is faster but loses precision if the mean is large; use the calculator's statistics mode and quote the sample standard deviation. For 4, 7, 9, 11, 14, the mean is 9 and the deviations are &minus;5, &minus;2, 0, 2, 5; the sum of squares is 25 + 4 + 0 + 4 + 25 = 58, so the sample variance is 58/4 = 14.5 and the standard deviation is 3.81 to 3 significant figures.</p>
<p>For a frequency table, replace each x by its frequency f and use &Sigma;fx/&Sigma;f for the mean. The variance uses &Sigma;f(x &minus; x&#772;)&sup2;/(&Sigma;f &minus; 1) for a sample. For grouped data, use midpoints and accept that the result is an estimate. Do not use the class width as the value; that is a common and costly error.</p>
<p>Linear coding changes the mean and standard deviation in predictable ways. If y = ax + b, the mean of y is a(mean of x) + b, and the standard deviation of y is |a| times the standard deviation of x. The variance is multiplied by a&sup2;. Adding a constant shifts the data but does not change the spread; multiplying by a constant stretches it. This is often faster than recalculating from the coded data.</p>

<h3>Probability</h3>
<p>For equally likely outcomes, P(A) = number of favourable outcomes/total outcomes. The complement rule is P(A') = 1 &minus; P(A). The addition rule is P(A &cup; B) = P(A) + P(B) &minus; P(A &cap; B); for mutually exclusive events, the intersection is empty and the probabilities add. The multiplication rule is P(A &cap; B) = P(A)P(B|A); for independent events, P(B|A) = P(B), so the probabilities multiply.</p>
<p>A two-way table or Venn diagram makes conditional probability visible. If 40 students study French, 25 study Spanish and 15 study both, the probability a student studies French or Spanish is (40 + 25 &minus; 15)/100 = 0.5 if there are 100 students. The probability a French student also studies Spanish is 15/40 = 0.375, because the condition restricts the sample to the 40 French students.</p>
<p>A tree diagram handles successive events. Multiply along a branch and add the probabilities of the branches that satisfy the question. For two draws without replacement, the second probability changes: if a bag has 5 red and 3 blue counters, the probability of red then blue is (5/8)(3/7) = 15/56. Always check that the probabilities leaving each node add to 1.</p>

<h3>Correlation and regression</h3>
<p>A scatter diagram shows the relationship between two variables. Positive correlation means both increase together; negative correlation means one increases as the other decreases. The product moment correlation coefficient r measures the strength of a linear relationship and lies between &minus;1 and 1. Values near &plusmn;1 are strong, values near 0 are weak. Correlation does not prove causation; a third variable may explain both.</p>
<p>The regression line of y on x has equation y = a + bx, where b = S&#8339;&#8339;/S&#8339;&#8339; and a = y&#772; &minus; b x&#772;. The line passes through the mean point (x&#772;, y&#772;). Use it to predict y for a given x within the range of the data; extrapolating far beyond the data is unreliable. The regression line of x on y is a different line; do not rearrange the y-on-x equation to predict x.</p>
<p>The coefficient of determination r&sup2; is the proportion of the variation in y explained by the regression on x. An r of 0.9 gives r&sup2; = 0.81, so 81% of the variation is explained and 19% is due to other factors. This is a useful interpretation mark. An outlier can strongly affect both r and the regression line; identify it and consider whether it should be excluded, with a reason.</p>

<h3>Discrete random variables</h3>
<p>A discrete random variable takes a countable set of values with probabilities. The probability distribution must have probabilities between 0 and 1 that sum to 1. The expectation is E(X) = &Sigma;xP(X = x), and the variance is Var(X) = E(X&sup2;) &minus; [E(X)]&sup2;. For a fair die, E(X) = 3.5 and Var(X) = 35/12 = 2.917. The standard deviation is the square root of the variance.</p>
<p>A linear transformation of a random variable has E(aX + b) = aE(X) + b and Var(aX + b) = a&sup2;Var(X). Adding a constant does not change the variance; multiplying by a constant multiplies the variance by the square. This is the same coding rule as for data, and it is often used to find the mean and variance of a total cost or a converted score.</p>
<p>The expectation of a function of X is E(g(X)) = &Sigma;g(x)P(X = x). To find E(X&sup2;), square each value, multiply by its probability and add. Do not square the expectation; E(X&sup2;) is not [E(X)]&sup2; unless the variable is constant. This distinction is the source of most variance errors.</p>

<h3>The normal distribution</h3>
<p>A normal distribution is symmetric and bell-shaped, described by its mean &mu; and standard deviation &sigma;. About 68% of values lie within one standard deviation of the mean, 95% within two, and 99.7% within three. The standard normal variable is Z = (X &minus; &mu;)/&sigma;, with mean 0 and standard deviation 1. Use the calculator's normal cumulative distribution function for P(X &lt; x), and the inverse normal function to find a value corresponding to a given probability.</p>
<p>For X ~ N(50, 4&sup2;), P(X &lt; 56) = P(Z &lt; 1.5) = 0.9332. P(X &gt; 45) = P(Z &gt; &minus;1.25) = 0.8944. To find the value that 90% of the distribution is below, use the inverse normal with area 0.9, mean 50 and standard deviation 4, giving 55.13. Always sketch the normal curve and shade the required region; it prevents the wrong tail.</p>
<p>The normal distribution is a model, so check its assumptions. The data should be roughly symmetric and continuous, with no extreme outliers. A histogram or a normal probability plot can help. If the data is skewed, a transformation or a different model may be more appropriate. State the assumption when you use the model, and interpret the answer in context.</p>

<h3>Worked example: summary statistics, probability and the normal model</h3>
<p><strong>Question:</strong> The times, in minutes, taken by 10 students to travel to school are 12, 15, 15, 18, 20, 22, 25, 25, 30, 38. (a) Find the mean and sample standard deviation. (b) Find the median and interquartile range. (c) A student is chosen at random; find the probability the time is more than 24 minutes. (d) A second sample is modelled by N(20, 5&sup2;); find the probability a time is between 15 and 25 minutes.</p>
<p><strong>Part (a):</strong> The total is 220, so the mean is 22. The deviations are &minus;10, &minus;7, &minus;7, &minus;4, &minus;2, 0, 3, 3, 8, 16; the sum of squares is 100 + 49 + 49 + 16 + 4 + 0 + 9 + 9 + 64 + 256 = 556. The sample variance is 556/9 = 61.78, so the standard deviation is 7.86 minutes to 3 significant figures.</p>
<p><strong>Part (b):</strong> The median is the mean of the 5th and 6th values: (20 + 22)/2 = 21. With 10 values, the lower quartile is the 3rd value (15) and the upper quartile is the 8th value (25) under the common convention; the interquartile range is 10 minutes. State the convention you used if the data is close to a boundary.</p>
<p><strong>Part (c):</strong> Four values are more than 24 (25, 25, 30, 38), so the probability is 4/10 = 0.4.</p>
<p><strong>Part (d):</strong> X ~ N(20, 25). P(15 &lt; X &lt; 25) = P(&minus;1 &lt; Z &lt; 1) = 0.8413 &minus; 0.1587 = 0.6826, about 68%. This is the one-standard-deviation band.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using class widths instead of midpoints for grouped data.</li>
<li>Using the population standard deviation when the question says sample, or vice versa.</li>
<li>Reading a histogram height as the frequency when the class widths are unequal.</li>
<li>Confusing P(A|B) with P(B|A), or using the whole sample as the denominator.</li>
<li>Assuming correlation proves causation.</li>
<li>Using the regression line of y on x to predict x.</li>
<li>Calculating E(X&sup2;) as [E(X)]&sup2;.</li>
<li>Forgetting to sketch the normal curve and shading the wrong tail.</li>
<li>Giving a calculation without the interpretation in context that the mark scheme asks for.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> The mean of 5 numbers is 12. Four are 8, 10, 15 and 16. Find the fifth.</p>
<p><strong>Answer:</strong> The total is 5 &times; 12 = 60. The four known numbers total 49, so the fifth is 11.</p>
<p><strong>Question 2:</strong> A bag has 4 red and 6 green balls. Two are drawn without replacement. Find the probability both are red.</p>
<p><strong>Answer:</strong> P(red then red) = (4/10)(3/9) = 12/90 = 2/15. The denominator falls because the first ball is not replaced.</p>
<p><strong>Question 3:</strong> For X ~ N(30, 6&sup2;), find P(X &gt; 36).</p>
<p><strong>Answer:</strong> Z = (36 &minus; 30)/6 = 1, so P(X &gt; 36) = P(Z &gt; 1) = 0.1587. Sketch the curve and shade the right tail.</p>
<p><strong>Question 4:</strong> A random variable X has P(X = 1) = 0.2, P(X = 2) = 0.5 and P(X = 3) = 0.3. Find E(X) and Var(X).</p>
<p><strong>Answer:</strong> E(X) = 1(0.2) + 2(0.5) + 3(0.3) = 2.1. E(X&sup2;) = 1(0.2) + 4(0.5) + 9(0.3) = 4.9. Var(X) = 4.9 &minus; 4.41 = 0.49. The standard deviation is 0.7.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise the calculator functions for mean, standard deviation, normal probabilities and inverse normal until they are automatic, but write the method as if the calculator were not available. Make a table of summary measures with their strengths and weaknesses, and use it to justify a choice in context. For probability, draw the tree or Venn diagram before calculating. For regression, always state the interpretation of the gradient and r&sup2;. Finally, do one full past paper under timed conditions and mark the interpretation marks separately from the calculation marks.</p>
`,
  },
];
