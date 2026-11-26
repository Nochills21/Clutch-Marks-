/**
 * Edexcel International A Level Mathematics (YMA01) — A2 notes.
 * Units: P3 (WMA13), P4 (WMA14), S2 (WST02).
 */
module.exports = [
  {
    topicSlug: "pure-mathematics-3",
    title: "A Level Maths (Edexcel): Pure Mathematics 3",
    html: `
<h2>A Level Mathematics (Edexcel): Pure Mathematics 3</h2>
<p>Edexcel International A Level Mathematics (YMA01) Pure Mathematics 3, unit WMA13, is the first A2 pure unit. It is worth 75 marks and 16.67% of the International A Level. It carries the algebra and calculus of P1 and P2 into proof and functions, exponential and logarithmic models, the reciprocal trigonometric functions, compound-angle identities, advanced differentiation and integration, and numerical methods. The questions connect these ideas: an identity may be needed before an integral, and a sketch may decide where a numerical method starts. This note explains each technique, shows the reasoning that earns method marks, and ends with worked and exam-style practice.</p>

<h3>What WMA13 asks of you</h3>
<p>The specification expects fluent algebra and a clear argument. A final answer with no working rarely earns full marks, and a sketch is often the difference between one root and all of them. The paper has no coursework and no data booklet for the pure content, so the standard derivatives, integrals and identities have to be known.</p>
<ul>
<li>Construct a proof by deduction, exhaustion or counterexample, and understand the role of each step.</li>
<li>Find domains, ranges, composites and inverses, and work with the modulus function.</li>
<li>Use the laws of logarithms and the exponential function, including models that reduce to a straight line.</li>
<li>Work with secant, cosecant and cotangent, and solve trigonometric equations over a given interval.</li>
<li>Use addition, double-angle and R-form identities to rewrite expressions and find maxima and minima.</li>
<li>Differentiate products, quotients, composites, implicit relations and parametric curves.</li>
<li>Integrate with substitution, by parts and partial fractions, and evaluate definite integrals.</li>
<li>Locate roots by sign change, use fixed-point iteration and the Newton-Raphson method, and estimate an integral with the trapezium rule.</li>
</ul>

<h3>Proof and functions</h3>
<p>A deduction starts from known facts and reaches the claim one justified step at a time. A proof by exhaustion splits the claim into a finite number of cases and checks every one; it is only a proof when the list is genuinely complete. A disproof needs one counterexample, and the counterexample must satisfy the hypothesis while breaking the conclusion. For example, the claim that n&sup2; + n + 41 is prime for every positive integer n is disproved by n = 41, because 41&sup2; + 41 + 41 = 41(41 + 1 + 1) = 41 &times; 43.</p>
<p>A function is a rule that assigns exactly one output to each input in its domain. The range is the set of outputs actually taken. For f(x) = x&sup2; with domain x &ge; 2, the range is f(x) &ge; 4; the same rule with domain all real numbers has range f(x) &ge; 0. Always state the domain when you define a function, and find the range from the graph or by completing the square.</p>
<p>A one-to-one function has an inverse. To find it, write y = f(x), rearrange for x, then swap x and y and state the domain of the inverse, which is the range of the original. The graphs of f and its inverse are reflections in the line y = x. A composite fg means apply g first, then f; its domain is the set of x for which g(x) is defined and lies in the domain of f. Order matters: fg is usually not gf.</p>
<p>The modulus function |x| returns the distance from zero, so |x| = x for x &ge; 0 and |x| = &minus;x for x &lt; 0. The graph of y = |f(x)| reflects any part of f below the x-axis above it, while y = f(|x|) discards the left-hand part and reflects the right-hand part across the y-axis. Equations such as |2x &minus; 3| = 5 split into 2x &minus; 3 = 5 and 2x &minus; 3 = &minus;5, giving x = 4 and x = &minus;1. Sketch first, then solve, so no branch is lost.</p>

<h3>Exponential and logarithmic functions</h3>
<p>The exponential function e<sup>x</sup> is its own derivative, and its inverse is the natural logarithm ln x, defined for x &gt; 0. The laws of logarithms turn products into sums, quotients into differences and powers into multiples: ln(ab) = ln a + ln b, ln(a/b) = ln a &minus; ln b, and ln(a<sup>k</sup>) = k ln a. Also ln 1 = 0, ln e = 1, and log<sub>a</sub> x = ln x/ln a. These laws are the main tool for solving equations where the unknown is an exponent.</p>
<p>To solve e<sup>2x</sup> &minus; 5e<sup>x</sup> + 6 = 0, let u = e<sup>x</sup>. Then u&sup2; &minus; 5u + 6 = 0, so u = 2 or u = 3, and x = ln 2 or x = ln 3. The substitution is valid because e<sup>x</sup> &gt; 0, and both roots are positive. Check that each answer lies in the domain and, where the question gives a context, that it makes sense. An equation such as ln(x + 1) + ln(x &minus; 1) = ln 8 combines to ln(x&sup2; &minus; 1) = ln 8, so x&sup2; &minus; 1 = 8 and x = 3, since x = &minus;3 fails the domain x &gt; 1.</p>
<p>Exponential models have the form y = Ae<sup>kt</sup> or y = Ab<sup>t</sup>. A positive k describes growth, a negative k describes decay, and the doubling time or half-life follows from solving e<sup>kt</sup> = 2 or e<sup>kt</sup> = 1/2. To test whether data is exponential, take logs: ln y = ln A + kt, so a graph of ln y against t is a straight line with gradient k and intercept ln A. This linearisation is a standard exam question; plot the transformed points, draw the line, and interpret both constants in the context of the model.</p>

<h3>Reciprocal trigonometric functions</h3>
<p>The reciprocal functions are sec &theta; = 1/cos &theta;, cosec &theta; = 1/sin &theta; and cot &theta; = 1/tan &theta; = cos &theta;/sin &theta;. They are undefined wherever the denominator is zero, which produces vertical asymptotes on the graph. The Pythagorean identities follow from dividing sin&sup2;&theta; + cos&sup2;&theta; = 1: dividing by cos&sup2;&theta; gives 1 + tan&sup2;&theta; = sec&sup2;&theta;, and dividing by sin&sup2;&theta; gives 1 + cot&sup2;&theta; = cosec&sup2;&theta;.</p>
<p>To solve an equation such as 2 sec&sup2;&theta; &minus; 5 tan &theta; = 1, replace sec&sup2;&theta; with 1 + tan&sup2;&theta; and obtain a quadratic in tan &theta;. Solve for tan &theta;, then find every angle in the required interval, using the period of tan (180&deg; or &pi;) and checking the boundaries. For equations in sin and cos, rearrange to a single function first; for equations in sec, cosec or cot, convert to sin, cos and tan unless a reciprocal identity is clearly faster.</p>
<p>The inverse trigonometric functions have restricted ranges so that they remain one-to-one: arcsin has range &minus;&pi;/2 to &pi;/2, arccos has range 0 to &pi;, and arctan has range &minus;&pi;/2 to &pi;/2. When an equation has a solution outside these ranges, the inverse function returns the principal value and you must find the others from the symmetry of the graph. A sketch of the curve over the given interval is the safest way to count solutions.</p>

<h3>Compound-angle and double-angle identities</h3>
<p>The addition formulae are sin(A + B) = sin A cos B + cos A sin B, cos(A + B) = cos A cos B &minus; sin A sin B, and tan(A + B) = (tan A + tan B)/(1 &minus; tan A tan B). Replace B with &minus;B for the difference forms. The double-angle formulae follow by setting B = A: sin 2A = 2 sin A cos A, cos 2A = cos&sup2;A &minus; sin&sup2;A = 2cos&sup2;A &minus; 1 = 1 &minus; 2sin&sup2;A, and tan 2A = 2tan A/(1 &minus; tan&sup2;A). The three forms of cos 2A matter because the right choice turns an expression into a single squared term.</p>
<p>The R-form writes a sin &theta; + b cos &theta; as R sin(&theta; + &alpha;), where R = &radic;(a&sup2; + b&sup2;) and tan &alpha; = b/a, with &alpha; chosen in the correct quadrant. For 3 sin &theta; + 4 cos &theta;, R = 5 and tan &alpha; = 4/3, so the expression is 5 sin(&theta; + 0.927) radians. The maximum is 5, reached when &theta; + 0.927 = &pi;/2, and the minimum is &minus;5. This form is the standard way to solve an equation such as 3 sin &theta; + 4 cos &theta; = 2: rewrite, solve sin(&theta; + &alpha;) = 0.4, and list every angle in the interval.</p>
<p>To prove an identity, start from the more complicated side and transform it into the simpler one, or work from both ends towards a common expression. Never treat the identity as an equation and multiply both sides by something that might be zero; that is not a proof. Substitute the definitions, combine fractions, and use the Pythagorean identities. For example, (1 &minus; cos 2&theta;)/sin 2&theta; = (2 sin&sup2;&theta;)/(2 sin &theta; cos &theta;) = tan &theta;, provided sin 2&theta; is not zero.</p>

<h3>Differentiation techniques</h3>
<p>The chain rule differentiates a composite: if y = f(u) and u = g(x), then dy/dx = f'(u) &times; g'(x). The product rule gives (uv)' = u'v + uv', and the quotient rule gives (u/v)' = (u'v &minus; uv')/v&sup2;. The standard results to know are d/dx(e<sup>kx</sup>) = k e<sup>kx</sup>, d/dx(ln x) = 1/x, d/dx(sin x) = cos x, d/dx(cos x) = &minus;sin x, and d/dx(tan x) = sec&sup2;x. For a function of a function, such as ln(3x + 1), the derivative is 3/(3x + 1); the inner derivative is not optional.</p>
<p>Implicit differentiation differentiates both sides with respect to x, treating y as a function of x. For x&sup2; + y&sup2; = 25, 2x + 2y(dy/dx) = 0, so dy/dx = &minus;x/y. For a product such as xy, use the product rule: d/dx(xy) = y + x(dy/dx). Substitute the coordinates of the point after differentiating, not before, and remember that a vertical tangent corresponds to a zero denominator.</p>
<p>Parametric curves are differentiated with dy/dx = (dy/dt)/(dx/dt), provided dx/dt is not zero. For x = t&sup2;, y = 2t, dy/dx = 2/(2t) = 1/t. The second derivative needs care: d&sup2;y/dx&sup2; = (d/dt)(dy/dx) &divide; (dx/dt), not the derivative of dy/dx with respect to t alone. The tangent at a point uses the gradient at that parameter value, and the normal uses the negative reciprocal.</p>
<p>Stationary points satisfy dy/dx = 0. Classify them with the second derivative where it is easy to compute: d&sup2;y/dx&sup2; &gt; 0 gives a minimum, &lt; 0 gives a maximum, and = 0 is inconclusive, so use a sign table. For a curve given parametrically, find the parameter values where dy/dx = 0, then substitute to get the coordinates. Connected rates of change use the chain rule in the form dV/dt = (dV/dr)(dr/dt), which is how a volume and a radius changing together are related.</p>

<h3>Integration techniques</h3>
<p>Integration reverses differentiation, and the standard integrals follow from the derivatives: &int; e<sup>kx</sup> dx = (1/k)e<sup>kx</sup> + C, &int; (1/x) dx = ln|x| + C, &int; cos x dx = sin x + C, &int; sin x dx = &minus;cos x + C, and &int; sec&sup2;x dx = tan x + C. A definite integral is evaluated by substituting the limits into the antiderivative and subtracting; the constant C cancels.</p>
<p>Substitution handles a composite whose inner derivative is present. For &int; x&radic;(x&sup2; + 1) dx, let u = x&sup2; + 1, so du = 2x dx and the integral becomes (1/2)&int; u<sup>1/2</sup> du = (1/3)(x&sup2; + 1)<sup>3/2</sup> + C. For a definite integral, change the limits to u-values as well, or substitute back before evaluating; mixing the two is a common source of wrong answers.</p>
<p>Integration by parts uses &int; u(dv/dx) dx = uv &minus; &int; v(du/dx) dx. Choose u so that it becomes simpler when differentiated; ln x, x, and inverse trigonometric functions are usual choices. For &int; x e<sup>2x</sup> dx, take u = x and dv/dx = e<sup>2x</sup>, so v = e<sup>2x</sup>/2 and the integral is (x/2)e<sup>2x</sup> &minus; (1/4)e<sup>2x</sup> + C. Some integrals need two applications, and some return the original integral, which is then solved algebraically.</p>
<p>Partial fractions turn a rational function into simpler pieces that integrate to logarithms. For (3x + 5)/((x + 1)(x + 2)), write A/(x + 1) + B/(x + 2), multiply out to get A(x + 2) + B(x + 1) = 3x + 5, and compare coefficients: A + B = 3 and 2A + B = 5, so A = 2 and B = 1. The integral is 2 ln|x + 1| + ln|x + 2| + C. A repeated factor needs a term for each power, and an improper fraction must be divided first.</p>

<h3>Numerical methods</h3>
<p>A root of f(x) = 0 is located by finding a sign change on an interval where f is continuous. If f(1) = &minus;4 and f(2) = 5, there is a root between 1 and 2; the change of sign is evidence, not proof, but it is what the exam expects you to state. Refine the interval by evaluating the midpoint and keeping the half with the sign change. A sketch helps you count the roots and choose brackets that contain one each.</p>
<p>Fixed-point iteration rewrites the equation as x = g(x) and computes x<sub>n+1</sub> = g(x<sub>n</sub>). The iteration converges near a root when |g'(x)| &lt; 1 there, and diverges when the derivative is larger than 1 in size. Different rearrangements of the same equation can converge or diverge, so choose the form whose derivative is small near the root, and show the values to the required number of decimal places.</p>
<p>The Newton-Raphson method uses x<sub>n+1</sub> = x<sub>n</sub> &minus; f(x<sub>n</sub>)/f'(x<sub>n</sub>). It usually converges quickly but can fail if the starting value is near a stationary point, if the derivative is zero, or if the tangent leads away from the root. For f(x) = x&sup3; + 2x &minus; 7, f'(x) = 3x&sup2; + 2; starting at x<sub>0</sub> = 1.5 gives x<sub>1</sub> = 1.5 + 0.625/8.75 = 1.5714, and the next iterate is 1.5691, close to the root 1.569.</p>
<p>The trapezium rule estimates a definite integral by joining successive points with straight lines: the area is h/2 times the sum of the first and last ordinates plus twice every interior ordinate, where h is the strip width. It underestimates a curve that is concave upwards and overestimates one that is concave downwards. Increasing the number of strips reduces the error, and the size of the error can be estimated by comparing two strip counts.</p>

<h3>Worked example: identities, integration and a root</h3>
<p><strong>Question:</strong> (a) Express 3 sin &theta; + 4 cos &theta; in the form R sin(&theta; + &alpha;), where R &gt; 0 and 0 &lt; &alpha; &lt; &pi;/2. (b) Hence find the maximum value and the smallest positive &theta; at which it occurs. (c) Find &int; x e<sup>2x</sup> dx. (d) Show that x&sup3; + 2x &minus; 7 = 0 has a root between 1 and 2, and use one Newton-Raphson step from 1.5 to improve it.</p>
<p><strong>Part (a):</strong> R = &radic;(3&sup2; + 4&sup2;) = 5, and tan &alpha; = 4/3, so &alpha; = 0.927 radians. Therefore 3 sin &theta; + 4 cos &theta; = 5 sin(&theta; + 0.927). Expanding the right side gives 5 sin &theta; cos 0.927 + 5 cos &theta; sin 0.927 = 3 sin &theta; + 4 cos &theta;, which checks the constants.</p>
<p><strong>Part (b):</strong> The sine term has maximum 1, so the expression has maximum 5. This occurs when &theta; + 0.927 = &pi;/2, so &theta; = 1.571 &minus; 0.927 = 0.644 radians. The smallest positive value is required, and adding 2&pi; would give a larger one.</p>
<p><strong>Part (c):</strong> Take u = x and dv/dx = e<sup>2x</sup>. Then du/dx = 1 and v = e<sup>2x</sup>/2, so the integral is (x/2)e<sup>2x</sup> &minus; &int; (1/2)e<sup>2x</sup> dx = (x/2)e<sup>2x</sup> &minus; (1/4)e<sup>2x</sup> + C. Differentiating the answer gives e<sup>2x</sup>(x/2 + 1/2) &minus; (1/2)e<sup>2x</sup> = x e<sup>2x</sup>, which confirms it.</p>
<p><strong>Part (d):</strong> f(1) = 1 + 2 &minus; 7 = &minus;4 and f(2) = 8 + 4 &minus; 7 = 5, so the continuous function changes sign and has a root in (1, 2). With f'(x) = 3x&sup2; + 2, x<sub>1</sub> = 1.5 &minus; (&minus;0.625)/8.75 = 1.5714. Evaluating again gives 1.5691, so the root is 1.569 to four significant figures.</p>

<h3>Common mistakes</h3>
<ul>
<li>Forgetting the inner derivative in the chain rule, especially for e<sup>kx</sup> and ln(ax + b).</li>
<li>Differentiating a product as the product of the derivatives instead of using the product rule.</li>
<li>Losing the negative sign in the quotient rule or in the derivative of cos x.</li>
<li>Treating dy/dx for a parametric curve as (dy/dt)/(dx/dt) upside down.</li>
<li>Computing the second derivative of a parametric curve by differentiating dy/dx with respect to t only.</li>
<li>Substituting back in a definite integral but leaving the original limits, or changing limits and substituting back as well.</li>
<li>Choosing u in integration by parts so that the integral becomes harder rather than simpler.</li>
<li>Omitting the modulus in ln|x| or the constant of integration.</li>
<li>Using the inverse trigonometric principal value as the only solution in an interval.</li>
<li>Claiming a root from a sign change without stating that the function is continuous.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Solve e<sup>2x</sup> &minus; 5e<sup>x</sup> + 6 = 0.</p>
<p><strong>Answer:</strong> Let u = e<sup>x</sup>, so u&sup2; &minus; 5u + 6 = 0 and u = 2 or 3. Hence x = ln 2 or x = ln 3. Both values are valid because e<sup>x</sup> is positive.</p>
<p><strong>Question 2:</strong> Differentiate y = ln(3x + 1) and find the gradient at x = 1.</p>
<p><strong>Answer:</strong> dy/dx = 3/(3x + 1). At x = 1 the gradient is 3/4. The inner derivative 3 is required; omitting it gives 1/(3x + 1), which is wrong.</p>
<p><strong>Question 3:</strong> Find &int; x&radic;(x&sup2; + 1) dx.</p>
<p><strong>Answer:</strong> Let u = x&sup2; + 1, so du = 2x dx. The integral becomes (1/2)&int; u<sup>1/2</sup> du = (1/3)u<sup>3/2</sup> + C = (1/3)(x&sup2; + 1)<sup>3/2</sup> + C.</p>
<p><strong>Question 4:</strong> Solve 2 sin&sup2;x + sin x &minus; 1 = 0 for 0 &le; x &lt; 360&deg;.</p>
<p><strong>Answer:</strong> Factor as (2 sin x &minus; 1)(sin x + 1) = 0, so sin x = 1/2 or sin x = &minus;1. The solutions are x = 30&deg;, 150&deg; and 270&deg;. Check each in the original equation.</p>
<p><strong>Question 5:</strong> The curve x&sup2; + y&sup2; = 25 has a tangent at (3, 4). Find its gradient and equation.</p>
<p><strong>Answer:</strong> Implicit differentiation gives 2x + 2y(dy/dx) = 0, so dy/dx = &minus;x/y = &minus;3/4 at (3, 4). The tangent is y &minus; 4 = (&minus;3/4)(x &minus; 3), or 3x + 4y = 25.</p>

<h3>Revision routine that moves the grade</h3>
<p>Build a one-page sheet of standard derivatives, integrals and identities, then test yourself by reproducing it from memory each week. For each topic, do three questions in increasing order of difficulty: a routine fluency question, a two-step exam question, and a question that combines the topic with an earlier one. Mark the method marks explicitly, because a correct answer with a missing justification still loses marks. Keep a log of errors by type rather than by question, and revisit the type until it stops appearing.</p>
`,
  },
  {
    topicSlug: "pure-mathematics-4",
    title: "A Level Maths (Edexcel): Pure Mathematics 4",
    html: `
<h2>A Level Mathematics (Edexcel): Pure Mathematics 4</h2>
<p>Edexcel International A Level Mathematics (YMA01) Pure Mathematics 4, unit WMA14, is the second A2 pure unit. It is worth 75 marks and 16.67% of the International A Level. It brings together proof, partial fractions, the binomial series for rational powers, sequences and series, parametric and implicit calculus, integration, first-order differential equations and vectors. The unit rewards a clear route through a multi-step problem: choose the form, transform the expression, then integrate or solve. This note sets out each method with the conditions for using it, works a full question, and ends with exam-style practice and a revision plan.</p>

<h3>What WMA14 asks of you</h3>
<p>The paper is longer and more algebraic than P3. Partial fractions and the binomial expansion often appear as the first part of a question whose later parts depend on them, so an error early costs the whole question. Vectors and differential equations carry a large share of the marks, and both need a reliable routine rather than inspiration.</p>
<ul>
<li>Prove statements by contradiction and by deduction, and disprove a universal claim with one counterexample.</li>
<li>Decompose a rational function into partial fractions, including repeated and improper cases.</li>
<li>Expand (1 + x)<sup>n</sup> for negative and fractional n, and state the range of validity.</li>
<li>Use arithmetic and geometric sequences, sums, and the method of differences.</li>
<li>Differentiate parametric and implicit curves, and find tangents, normals and stationary points.</li>
<li>Integrate by substitution, by parts and by partial fractions, and find volumes of revolution.</li>
<li>Solve first-order separable differential equations and use them as models.</li>
<li>Work with vectors in two and three dimensions: lines, scalar product, angles and intersections.</li>
</ul>

<h3>Proof and partial fractions</h3>
<p>Proof by contradiction assumes the opposite of the claim and derives a contradiction. A classic example proves that &radic;2 is irrational: suppose &radic;2 = p/q in lowest terms, square to get p&sup2; = 2q&sup2;, so p is even; write p = 2k, substitute to get 4k&sup2; = 2q&sup2;, so q is even too, contradicting the assumption that p and q have no common factor. The contradiction proves the claim. Proof by deduction chains known results, and exhaustion checks every case in a finite list.</p>
<p>Partial fractions reverse the addition of fractions. For a proper fraction with distinct linear factors, write (3x + 5)/((x + 1)(x + 2)) = A/(x + 1) + B/(x + 2). Multiplying by the denominator gives A(x + 2) + B(x + 1) = 3x + 5. Comparing coefficients gives A + B = 3 and 2A + B = 5, so A = 2 and B = 1. Substituting x = &minus;1 and x = &minus;2 is faster and is the method to use when the factors are distinct.</p>
<p>A repeated factor needs one term for each power: (x + 3)/((x &minus; 1)&sup2;(x + 2)) = A/(x &minus; 1) + B/(x &minus; 1)&sup2; + C/(x + 2). An improper fraction, where the numerator degree is at least the denominator degree, must be divided first; polynomial division gives a quotient plus a proper remainder, and only the remainder is decomposed. Always check the decomposition by substituting a value or comparing coefficients.</p>

<h3>Binomial expansion for rational powers</h3>
<p>The expansion (1 + x)<sup>n</sup> = 1 + nx + n(n &minus; 1)x&sup2;/2! + n(n &minus; 1)(n &minus; 2)x&sup3;/3! + ... holds for any rational n, provided |x| &lt; 1. For a negative or fractional power the series is infinite, and the range of validity is essential: without it the expansion does not represent the function. For (1 + x)<sup>1/2</sup>, the first terms are 1 + x/2 &minus; x&sup2;/8 + x&sup3;/16, valid for |x| &lt; 1.</p>
<p>For (a + bx)<sup>n</sup>, first factor out a to get a<sup>n</sup>(1 + (b/a)x)<sup>n</sup>, then expand and multiply by a<sup>n</sup>. The validity condition becomes |(b/a)x| &lt; 1. For (2 &minus; x)<sup>&minus;1</sup>, write 2<sup>&minus;1</sup>(1 &minus; x/2)<sup>&minus;1</sup> = (1/2)(1 + x/2 + x&sup2;/4 + ...), valid for |x| &lt; 2. The factor outside the bracket is the most commonly forgotten part.</p>
<p>Expansions are used to approximate a value or to find a limit. To approximate (1.01)<sup>1/2</sup>, substitute x = 0.01 into the expansion and truncate at the required power; the error is bounded by the next term for an alternating series. To find a limit, expand both numerator and denominator and cancel the leading power of x. State how many terms you are keeping and why, especially when the question asks for an approximation correct to a given number of decimal places.</p>

<h3>Sequences and series</h3>
<p>An arithmetic sequence has a constant difference d, with nth term a + (n &minus; 1)d and sum S<sub>n</sub> = n/2[2a + (n &minus; 1)d]. A geometric sequence has a constant ratio r, with nth term ar<sup>n&minus;1</sup> and sum S<sub>n</sub> = a(1 &minus; r<sup>n</sup>)/(1 &minus; r) for r &ne; 1. When |r| &lt; 1, the sum to infinity is a/(1 &minus; r). These formulae solve problems about savings, depreciation and repeating patterns, but the context decides whether n is an integer and whether the series is finite.</p>
<p>The method of differences sums a series whose terms split into a difference of consecutive values of a simpler sequence. If the general term is 1/(r(r + 1)), write it as 1/r &minus; 1/(r + 1); summing from r = 1 to n cancels every interior term and leaves 1 &minus; 1/(n + 1). The sum to infinity is then 1. The key is to write out the first few and last few terms so the cancellation is visible; do not guess the result.</p>
<p>Sigma notation is a compact way to write a sum. Manipulate it with the standard results &Sigma;r = n(n + 1)/2, &Sigma;r&sup2; = n(n + 1)(2n + 1)/6 and &Sigma;r&sup3; = [n(n + 1)/2]&sup2;, and remember that a constant factor comes outside while a constant term is summed n times. A sum from r = k to n is the sum to n minus the sum to k &minus; 1; getting the lower limit right is worth a mark.</p>

<h3>Parametric equations and implicit differentiation</h3>
<p>A parametric curve gives x and y separately in terms of a parameter t. The gradient is dy/dx = (dy/dt)/(dx/dt), and the second derivative is the derivative of dy/dx with respect to t divided by dx/dt. For x = t&sup2;, y = 2t, dy/dx = 1/t and d&sup2;y/dx&sup2; = (&minus;1/t&sup2;)/(2t) = &minus;1/(2t&sup3;). The tangent at t = 1 has gradient 1 and passes through (1, 2); the normal has gradient &minus;1.</p>
<p>To convert a parametric curve to Cartesian form, eliminate t. From x = t&sup2; and y = 2t, t = y/2 and x = y&sup2;/4, so y&sup2; = 4x. Not every curve converts neatly, and some questions are easier left parametric. When finding intersections with a line, substitute the parametric forms into the line equation and solve for t; each valid t gives one point.</p>
<p>Implicit differentiation treats y as a function of x throughout. For a relation such as x&sup2; + xy + y&sup2; = 7, differentiate term by term: 2x + y + x(dy/dx) + 2y(dy/dx) = 0, so dy/dx = &minus;(2x + y)/(x + 2y). At a point, substitute both coordinates. A point where the denominator is zero has a vertical tangent; a point where the numerator is zero has a horizontal tangent.</p>

<h3>Integration techniques</h3>
<p>Substitution is the reverse of the chain rule. Choose u so that du appears in the integrand, change the limits for a definite integral, and substitute back only if the limits were not changed. For &int; 2x(x&sup2; + 3)<sup>5</sup> dx, u = x&sup2; + 3 gives du = 2x dx, so the integral is (x&sup2; + 3)<sup>6</sup>/6 + C. For a trigonometric integral such as &int; sin&sup3;x dx, write sin&sup3;x = sin x(1 &minus; cos&sup2;x) and substitute u = cos x.</p>
<p>Integration by parts handles a product: &int; u dv = uv &minus; &int; v du. Choose u to simplify on differentiation and dv to be integrable. For &int; x ln x dx, take u = ln x and dv = x dx, giving (x&sup2;/2)ln x &minus; &int; (x/2) dx = (x&sup2;/2)ln x &minus; x&sup2;/4 + C. For &int; e<sup>x</sup> sin x dx, apply by parts twice and solve the resulting equation for the integral.</p>
<p>Partial fractions make many rational integrals into logarithms or simple powers. After decomposing, integrate each term: A/(x + a) gives A ln|x + a|, and B/(x + a)&sup2; gives &minus;B/(x + a). For a quadratic denominator that does not factor, complete the square and use the arctangent form, or split the numerator into a multiple of the derivative plus a constant.</p>
<p>A volume of revolution about the x-axis is &pi;&int; y&sup2; dx between the limits. Square the function before integrating, and use the correct limits from the intersections. For y = x&sup2; between x = 0 and x = 2, the volume is &pi;&int; x<sup>4</sup> dx = 32&pi;/5. About the y-axis, the formula is &pi;&int; x&sup2; dy, with the limits in y and x expressed in terms of y.</p>

<h3>First-order differential equations</h3>
<p>A separable differential equation can be written with all y terms on one side and all x terms on the other. For dy/dx = 2xy, separate to dy/y = 2x dx, integrate to ln|y| = x&sup2; + C, and exponentiate to y = Ae<sup>x&sup2;</sup>. The constant becomes a multiplicative factor, and the initial condition fixes it: y(0) = 3 gives A = 3.</p>
<p>Some equations need an integrating factor. A linear equation dy/dx + P(x)y = Q(x) has integrating factor e<sup>&int;P dx</sup>; multiplying through makes the left side the derivative of (integrating factor &times; y), which can then be integrated. This method is not always required, but recognising the form saves time when separation is impossible.</p>
<p>Differential equations model growth, decay, cooling and mixing. Interpret the constants in context, state the domain of the model, and check the long-term behaviour: a population model with a carrying capacity should approach it, and a cooling model should approach the surroundings. A solution that predicts a negative population or a temperature below the surroundings has exposed a limitation of the model, which is often worth a mark.</p>

<h3>Vectors</h3>
<p>A vector has magnitude and direction. In three dimensions, a = (a<sub>1</sub>, a<sub>2</sub>, a<sub>3</sub>) has magnitude &radic;(a<sub>1</sub>&sup2; + a<sub>2</sub>&sup2; + a<sub>3</sub>&sup2;). The scalar product is a&middot;b = a<sub>1</sub>b<sub>1</sub> + a<sub>2</sub>b<sub>2</sub> + a<sub>3</sub>b<sub>3</sub> = |a||b|cos &theta;, which gives the angle between two vectors. Perpendicular vectors have scalar product zero; parallel vectors are multiples of each other.</p>
<p>A line has equation r = a + &lambda;b, where a is a point on the line and b is a direction vector. Two lines intersect if there are values of their parameters that give the same position vector; solve the three coordinate equations, and if the first two give a consistent pair that fails the third, the lines are skew. A line and a plane, or two planes, are handled by substituting the line into the plane equation and solving for the parameter.</p>
<p>The distance from a point to a line uses the perpendicular direction: find the foot of the perpendicular by projecting, then calculate the distance between the two points. The shortest distance between skew lines is along their common perpendicular, found by taking the scalar product of the direction vectors with the vector joining general points and setting both scalar products to zero. These are multi-step questions; draw a diagram and label the vectors before calculating.</p>

<h3>Worked example: partial fractions, binomial and a differential equation</h3>
<p><strong>Question:</strong> (a) Express (3x + 5)/((x + 1)(x + 2)) in partial fractions. (b) Expand (1 + x)<sup>1/2</sup> up to the term in x&sup3; and state the range of validity. (c) Solve dy/dx = 2xy with y = 3 when x = 0. (d) Find the angle between the vectors a = (1, 2, 2) and b = (2, &minus;1, 2).</p>
<p><strong>Part (a):</strong> Write A/(x + 1) + B/(x + 2), so A(x + 2) + B(x + 1) = 3x + 5. Setting x = &minus;1 gives A = 2; setting x = &minus;2 gives &minus;B = &minus;1, so B = 1. The decomposition is 2/(x + 1) + 1/(x + 2), which checks at x = 0: 2 + 1/2 = 2.5, and 5/2 = 2.5.</p>
<p><strong>Part (b):</strong> Using n = 1/2, the coefficients are 1, 1/2, (1/2)(&minus;1/2)/2 = &minus;1/8, and (1/2)(&minus;1/2)(&minus;3/2)/6 = 1/16. So (1 + x)<sup>1/2</sup> = 1 + x/2 &minus; x&sup2;/8 + x&sup3;/16 + ..., valid for |x| &lt; 1. The next term is negative, so truncating after the x&sup3; term overestimates the value for positive x.</p>
<p><strong>Part (c):</strong> Separate to dy/y = 2x dx, integrate to ln|y| = x&sup2; + C, and exponentiate to y = Ae<sup>x&sup2;</sup>. The condition y = 3 at x = 0 gives A = 3, so y = 3e<sup>x&sup2;</sup>. Differentiating gives dy/dx = 6x e<sup>x&sup2;</sup> = 2xy, which confirms the solution.</p>
<p><strong>Part (d):</strong> a&middot;b = 2 &minus; 2 + 4 = 4. |a| = &radic;9 = 3 and |b| = &radic;9 = 3, so cos &theta; = 4/9 and &theta; = 1.11 radians, or 63.6&deg;. The positive scalar product confirms an acute angle.</p>

<h3>Common mistakes</h3>
<ul>
<li>Forgetting to divide an improper fraction before writing partial fractions.</li>
<li>Omitting a term for a repeated factor, or giving the repeated factor only one power.</li>
<li>Expanding (a + bx)<sup>n</sup> without factoring out a, so the constants are wrong.</li>
<li>Stating a binomial expansion without its range of validity.</li>
<li>Using the arithmetic sum formula for a geometric series, or confusing n with n &minus; 1.</li>
<li>Treating the sum to infinity as valid when |r| &ge; 1.</li>
<li>Differentiating a parametric curve's y with respect to x by dividing the wrong way.</li>
<li>Forgetting the product rule when differentiating xy implicitly.</li>
<li>Changing limits in a substitution but then substituting back to x as well.</li>
<li>Separating a differential equation and losing the constant, or exponentiating ln|y| without the modulus.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Expand (2 &minus; x)<sup>&minus;1</sup> up to the term in x&sup2;, stating the range of validity.</p>
<p><strong>Answer:</strong> (2 &minus; x)<sup>&minus;1</sup> = (1/2)(1 &minus; x/2)<sup>&minus;1</sup> = (1/2)(1 + x/2 + x&sup2;/4 + ...) = 1/2 + x/4 + x&sup2;/8 + ..., valid for |x| &lt; 2.</p>
<p><strong>Question 2:</strong> Find &int; x ln x dx.</p>
<p><strong>Answer:</strong> Take u = ln x and dv = x dx, so du = dx/x and v = x&sup2;/2. The integral is (x&sup2;/2)ln x &minus; &int; x/2 dx = (x&sup2;/2)ln x &minus; x&sup2;/4 + C.</p>
<p><strong>Question 3:</strong> A curve has x = t&sup2; and y = 2t. Find dy/dx and the equation of the tangent at t = 2.</p>
<p><strong>Answer:</strong> dy/dx = (dy/dt)/(dx/dt) = 2/(2t) = 1/t, so the gradient at t = 2 is 1/2. The point is (4, 4), so the tangent is y &minus; 4 = (1/2)(x &minus; 4), or y = x/2 + 2.</p>
<p><strong>Question 4:</strong> Solve dy/dx = y/x for x &gt; 0, given y = 2 when x = 1.</p>
<p><strong>Answer:</strong> Separate to dy/y = dx/x, integrate to ln y = ln x + C, so y = Ax. The condition gives A = 2, so y = 2x. The domain x &gt; 0 keeps the logarithm defined.</p>
<p><strong>Question 5:</strong> The lines r = (1, 0, 2) + &lambda;(2, 1, &minus;1) and r = (3, 1, 1) + &mu;(1, &minus;1, 1) meet at a point. Find it.</p>
<p><strong>Answer:</strong> Equate coordinates: 1 + 2&lambda; = 3 + &mu;, &lambda; = 1 &minus; &mu;, and 2 &minus; &lambda; = 1 + &mu;. From the second, &lambda; + &mu; = 1; substituting into the first gives 1 + 2&lambda; = 3 + 1 &minus; &lambda;, so 3&lambda; = 3 and &lambda; = 1, &mu; = 0. The point is (3, 1, 1), which satisfies the third equation.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise recognising the form of a question before calculating: is the fraction proper, is the power negative or fractional, is the differential equation separable? Write a checklist for each family and use it at the start of every question. Do partial fractions and binomial expansions daily until they are automatic, because they feed later parts. For vectors, draw the configuration and label the known and unknown vectors before writing equations. Finish with a timed paper and mark the method steps, not just the final answers.</p>
`,
  },
  {
    topicSlug: "statistics-2",
    title: "A Level Maths (Edexcel): Statistics 2",
    html: `
<h2>A Level Mathematics (Edexcel): Statistics 2</h2>
<p>Edexcel International A Level Mathematics (YMA01) Statistics 2, unit WST02, is worth 75 marks and 16.67% of the International A Level. It moves from describing data to modelling it: the binomial and Poisson distributions, the normal distribution and its use as an approximation, hypothesis tests for a proportion and a mean, chi-squared tests for goodness of fit and association, and continuous random variables. The exam rewards a clear statement of the model, the hypotheses and the conclusion in context. This note builds each distribution from its assumptions, works the standard tests, and ends with exam-style practice.</p>

<h3>What WST02 asks of you</h3>
<p>The specification expects you to choose a probability model, justify the choice from the context, and carry out a test with the correct tail and the correct conclusion. A calculation without a conclusion earns little; a conclusion without a justified model earns less. The tables or calculator functions are available, but you must know which function to use and what each parameter means.</p>
<ul>
<li>Recognise and use the binomial distribution, including its mean and variance.</li>
<li>Recognise and use the Poisson distribution, including its additive property.</li>
<li>Use the normal distribution, and approximate binomial and Poisson distributions with it, including continuity corrections.</li>
<li>Carry out one- and two-tailed hypothesis tests for a binomial proportion and a Poisson mean.</li>
<li>Carry out chi-squared goodness-of-fit and contingency-table tests.</li>
<li>Work with a continuous random variable given by its probability density function, including mean, variance and median.</li>
<li>Interpret a test conclusion in the context of the original problem.</li>
</ul>

<h3>The binomial distribution</h3>
<p>X ~ B(n, p) counts the number of successes in n independent trials, each with the same probability p of success. The assumptions are a fixed number of trials, two outcomes on each trial, independence, and a constant probability. If any of these fails, the binomial model is not appropriate. The probability of exactly r successes is P(X = r) = C(n, r)p<sup>r</sup>(1 &minus; p)<sup>n&minus;r</sup>, where C(n, r) = n!/(r!(n &minus; r)!).</p>
<p>The mean is np and the variance is np(1 &minus; p). For X ~ B(10, 0.3), the mean is 3 and the variance is 2.1. To find P(X &ge; 8), add the probabilities for 8, 9 and 10: C(10,8)(0.3)<sup>8</sup>(0.7)&sup2; + C(10,9)(0.3)<sup>9</sup>(0.7) + (0.3)<sup>10</sup>, which is about 0.00159. Use the cumulative function for ranges, and write the event carefully: "at least 8" is not the same as "more than 8".</p>
<p>When p is unknown, estimate it from data as the number of successes divided by the number of trials. A test of a proportion uses the binomial distribution directly, not a normal approximation, unless n is large and the question invites it. State H<sub>0</sub>: p = p<sub>0</sub> and H<sub>1</sub>: p &gt; p<sub>0</sub>, p &lt; p<sub>0</sub> or p &ne; p<sub>0</sub>, depending on the wording of the question.</p>

<h3>The Poisson distribution</h3>
<p>X ~ Po(&lambda;) counts the number of events in a fixed interval of time or space, when events occur independently at a constant average rate &lambda; and two events cannot occur at exactly the same instant. The probability of r events is P(X = r) = e<sup>&minus;&lambda;</sup>&lambda;<sup>r</sup>/r!. Both the mean and the variance equal &lambda;, which gives a quick check: if the sample variance is much larger than the mean, the Poisson model may be too simple.</p>
<p>For X ~ Po(4), P(X &le; 2) = e<sup>&minus;4</sup>(1 + 4 + 8) = 13e<sup>&minus;4</sup> = 0.2381. For a range, use the cumulative function; for "at least one", use 1 &minus; P(X = 0) = 1 &minus; e<sup>&minus;&lambda;</sup>. When the interval changes, the mean changes in proportion: if events occur at 3 per hour, the count in 20 minutes is Po(1).</p>
<p>Independent Poisson variables add: if X ~ Po(&lambda;<sub>1</sub>) and Y ~ Po(&lambda;<sub>2</sub>) are independent, then X + Y ~ Po(&lambda;<sub>1</sub> + &lambda;<sub>2</sub>). This is the reason to convert every interval to the same unit before adding. A Poisson test uses the total count and the total expected mean, and the hypotheses are about &lambda;, not about the individual counts.</p>

<h3>The normal distribution and approximations</h3>
<p>If X ~ N(&mu;, &sigma;&sup2;), then Z = (X &minus; &mu;)/&sigma; is standard normal. Use the cumulative normal function for P(X &lt; x), and the inverse normal function when the probability is given and the value is unknown. Always sketch the curve and shade the region; it prevents the wrong tail and shows whether the answer should be above or below the mean. For X ~ N(50, 4&sup2;), P(X &lt; 56) = P(Z &lt; 1.5) = 0.9332.</p>
<p>A binomial distribution can be approximated by a normal when n is large and p is close to 0.5, with the working rule np &gt; 5 and n(1 &minus; p) &gt; 5. Use &mu; = np and &sigma;&sup2; = np(1 &minus; p), and apply a continuity correction: P(X &le; 35) becomes P(X &lt; 35.5), while P(X &ge; 35) becomes P(X &gt; 34.5). For X ~ B(100, 0.4), P(X &le; 35) is approximated by P(Z &lt; (35.5 &minus; 40)/4.899) = P(Z &lt; &minus;0.918) = 0.179.</p>
<p>A Poisson distribution can be approximated by a normal when &lambda; is large, commonly &lambda; &gt; 15. Use &mu; = &sigma;&sup2; = &lambda; and the same continuity correction: P(X &ge; 60) with &lambda; = 50 becomes P(X &gt; 59.5), giving P(Z &gt; 1.344) = 0.0895. The approximation improves as &lambda; grows, and the continuity correction matters most when the interval is short.</p>

<h3>Hypothesis testing</h3>
<p>A hypothesis test sets H<sub>0</sub>, the default claim, against H<sub>1</sub>, the claim the evidence is trying to support. The significance level &alpha; is the probability of rejecting H<sub>0</sub> when it is true. A one-tailed test puts all of &alpha; in one tail; a two-tailed test splits it between both tails. The critical region is the set of values for which H<sub>0</sub> is rejected, and the p-value is the probability of a result at least as extreme as the observed one, assuming H<sub>0</sub>.</p>
<p>For a binomial test, calculate the probability of the observed value and every more extreme value in the direction of H<sub>1</sub>. For X ~ B(20, 0.5) tested against p &gt; 0.5 at the 5% level, an observation of 15 gives P(X &ge; 15) = 0.0207, which is below 0.05, so reject H<sub>0</sub>. For a two-tailed test, double the smaller tail probability before comparing with &alpha;. For a Poisson test, use the Poisson probabilities in the same way.</p>
<p>The conclusion must be in context: "there is sufficient evidence at the 5% level to reject the claim that the proportion is 0.5" is complete; "reject H<sub>0</sub>" alone is not. Failing to reject H<sub>0</sub> is not proof that H<sub>0</sub> is true, only that the evidence is insufficient. State the direction of the evidence and avoid claiming more than the test supports.</p>

<h3>Chi-squared tests</h3>
<p>A goodness-of-fit test compares observed frequencies with the frequencies expected under a proposed model. The statistic is &chi;&sup2; = &Sigma;(O &minus; E)&sup2;/E, where each expected frequency should be at least 5; combine categories if they are smaller. The degrees of freedom are the number of categories minus 1, minus the number of parameters estimated from the data. A large statistic relative to the critical value is evidence against the model.</p>
<p>A contingency table tests whether two categorical variables are associated. The expected frequency in each cell is (row total &times; column total)/grand total, and the degrees of freedom are (rows &minus; 1)(columns &minus; 1). The hypotheses are H<sub>0</sub>: the variables are independent, against H<sub>1</sub>: they are associated. The calculation is the same sum of (O &minus; E)&sup2;/E, and the conclusion is about association, not causation.</p>
<p>For a die rolled 120 times with observed frequencies 15, 22, 18, 25, 20 and 20, the expected frequency is 20 for each face. The statistic is (25 + 4 + 4 + 25 + 0 + 0)/20 = 2.9 with 5 degrees of freedom. The 5% critical value is 11.07, so 2.9 is well below it and there is no evidence that the die is biased. Report the degrees of freedom and the critical value with the conclusion.</p>

<h3>Continuous random variables</h3>
<p>A continuous random variable is described by a probability density function f(x), which is non-negative and integrates to 1 over its support. Probabilities are areas: P(a &lt; X &lt; b) = &int; f(x) dx from a to b. For a continuous variable, P(X = x) = 0, so the inequalities at the endpoints do not change the probability. The cumulative distribution function is F(x) = P(X &le; x), obtained by integrating f from the lower limit to x.</p>
<p>The mean is E(X) = &int; x f(x) dx, and the variance is Var(X) = &int; x&sup2;f(x) dx &minus; [E(X)]&sup2;, with both integrals over the support. The median m satisfies F(m) = 0.5, and the lower and upper quartiles satisfy F(q) = 0.25 and 0.75. The mode is the value where f is largest, found by differentiating f or by inspecting its graph.</p>
<p>For f(x) = 3x&sup2;/8 on 0 &le; x &le; 2, the integral of f is 1. E(X) = &int; 3x&sup3;/8 dx = 3x<sup>4</sup>/32 from 0 to 2 = 1.5. E(X&sup2;) = &int; 3x<sup>4</sup>/8 dx = 3x<sup>5</sup>/40 from 0 to 2 = 2.4, so Var(X) = 2.4 &minus; 2.25 = 0.15. The median solves F(m) = m&sup3;/8 = 0.5, so m = 4<sup>1/3</sup> = 1.587.</p>

<h3>Worked example: a test, a chi-squared test and a density</h3>
<p><strong>Question:</strong> (a) A coin is tossed 20 times and lands heads 15 times. Test at the 5% level whether the coin is biased towards heads. (b) A die is rolled 120 times with the frequencies above; test at the 5% level whether it is fair. (c) For f(x) = 3x&sup2;/8 on 0 &le; x &le; 2, find E(X), Var(X) and the median.</p>
<p><strong>Part (a):</strong> H<sub>0</sub>: p = 0.5, H<sub>1</sub>: p &gt; 0.5. Under H<sub>0</sub>, X ~ B(20, 0.5). P(X &ge; 15) = 0.0207, which is less than 0.05, so reject H<sub>0</sub>. There is sufficient evidence at the 5% level that the coin is biased towards heads. The test is one-tailed because the alternative specifies a direction.</p>
<p><strong>Part (b):</strong> H<sub>0</sub>: the die is fair; H<sub>1</sub>: it is not. The expected frequency is 20 per face and &chi;&sup2; = 2.9 with 5 degrees of freedom. The 5% critical value is 11.07; 2.9 &lt; 11.07, so do not reject H<sub>0</sub>. There is insufficient evidence that the die is biased. Note that the conclusion is about the model, not about any single face.</p>
<p><strong>Part (c):</strong> E(X) = 1.5 and Var(X) = 0.15 as computed above. The cumulative function is F(x) = x&sup3;/8 for 0 &le; x &le; 2. Setting F(m) = 0.5 gives m&sup3; = 4, so m = 1.587 to four significant figures. The median lies below the mean, which tells you the density is skewed towards the lower end.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using the binomial when the trials are not independent or the probability is not constant.</li>
<li>Forgetting the continuity correction when approximating a discrete distribution by a normal.</li>
<li>Applying a one-tailed critical region to a two-tailed test, or doubling a probability twice.</li>
<li>Writing a conclusion that does not mention the context or the significance level.</li>
<li>Saying that failing to reject H<sub>0</sub> proves H<sub>0</sub> is true.</li>
<li>Using expected frequencies below 5 without combining categories.</li>
<li>Using the wrong degrees of freedom in a chi-squared test, especially after estimating a parameter.</li>
<li>Treating the expected frequency in a contingency table as the row total divided by the number of columns.</li>
<li>Integrating a density outside its support, or forgetting that the total area must be 1.</li>
<li>Finding the median by setting f(x) = 0.5 instead of F(x) = 0.5.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> X ~ Po(3). Find P(X &ge; 2).</p>
<p><strong>Answer:</strong> P(X &ge; 2) = 1 &minus; P(X = 0) &minus; P(X = 1) = 1 &minus; e<sup>&minus;3</sup>(1 + 3) = 1 &minus; 0.1991 = 0.8009.</p>
<p><strong>Question 2:</strong> X ~ B(100, 0.4). Use a normal approximation to estimate P(X &le; 35).</p>
<p><strong>Answer:</strong> &mu; = 40 and &sigma;&sup2; = 24, so &sigma; = 4.899. With the continuity correction, P(X &le; 35) &asymp; P(Z &lt; (35.5 &minus; 40)/4.899) = P(Z &lt; &minus;0.918) = 0.179.</p>
<p><strong>Question 3:</strong> A test of H<sub>0</sub>: p = 0.3 against H<sub>1</sub>: p &lt; 0.3 uses 20 trials and observes 3 successes. Find the p-value.</p>
<p><strong>Answer:</strong> Under H<sub>0</sub>, X ~ B(20, 0.3). P(X &le; 3) = P(0) + P(1) + P(2) + P(3) = 0.0008 + 0.0068 + 0.0278 + 0.0716 = 0.107. This is above 0.05, so do not reject H<sub>0</sub>.</p>
<p><strong>Question 4:</strong> A 2 &times; 2 contingency table has degrees of freedom 1. The statistic is 6.2. Test at the 5% level.</p>
<p><strong>Answer:</strong> The 5% critical value for 1 degree of freedom is 3.84. Since 6.2 &gt; 3.84, reject H<sub>0</sub>; there is evidence of an association between the two variables. The result does not establish causation.</p>
<p><strong>Question 5:</strong> For f(x) = kx on 0 &le; x &le; 2, find k, E(X) and Var(X).</p>
<p><strong>Answer:</strong> The area is &int; kx dx = 2k = 1, so k = 1/2. E(X) = &int; x&sup2;/2 dx = 4/3. E(X&sup2;) = &int; x&sup3;/2 dx = 2, so Var(X) = 2 &minus; 16/9 = 2/9.</p>

<h3>Revision routine that moves the grade</h3>
<p>Make a table of the three distributions with their assumptions, parameters, mean, variance and typical wording. For each hypothesis test, write the hypotheses before touching the calculator and finish with a sentence that names the context. Practise the continuity correction on both tails until it is automatic. For chi-squared, check the expected frequencies before calculating and write down the degrees of freedom with the reason. End with a timed paper and re-read every conclusion as if you were the examiner.</p>
`,
  },
];
