// The three topics in the live estate with no notes row at all.
// Written to the same bar as the rest of the estate: h2 + introduction, 8+ h3
// sections, a table, worked examples, mistakes, exam-style questions and a
// checklist. Applied by .freebuff/seed-missing-notes.cjs (INSERT ... where not exists).
module.exports = {
  notes: [
    {
      subject: "Mathematics",
      level: "A2",
      topicSlug: "differential-equations",
      title: "A Level Mathematics: Differential Equations",
      content: `
<h2>A Level Mathematics: Differential Equations</h2>
<p>Differential equations are where the calculus you have learned stops being a technique and starts being a language for change. Cambridge 9709 Paper 3 asks you to form an equation from a rate statement, solve it by separating the variables or by an integrating factor, and then interpret the constant of integration in the context of the model. This note builds the whole chain in order: what a differential equation is, why separation works, how to form one from a sentence, how the integrating factor turns a product rule back into ordinary integration, and how to read the solution curve you end up with. Every worked example shows the relation, the substitution and the result, because the marks are awarded for that route rather than for a number.</p>

<h3>What a differential equation actually is</h3>
<p>A differential equation is an equation that relates a function to one or more of its derivatives. The order is the highest derivative present, so dy/dx = 3x is first order and d²y/dx² + 4y = 0 is second order. Paper 3 works almost entirely with first order equations, and they come in two shapes: separable equations, where the two variables can be moved to opposite sides, and linear equations of the form dy/dx + P(x)y = Q(x), which need an integrating factor.</p>
<p>Solving one produces a family of curves rather than a single curve, because integration introduces an arbitrary constant. That family is the general solution. A point given in the question, called an initial condition or boundary condition, fixes the constant and gives the particular solution. This distinction is worth a mark on its own: a general solution without the constant evaluated is incomplete when the question supplied a condition.</p>
<table border="1" cellpadding="6">
<tr><th>Term</th><th>Meaning</th><th>What the examiner looks for</th></tr>
<tr><td>Order</td><td>highest derivative in the equation</td><td>state it, do not just imply it</td></tr>
<tr><td>General solution</td><td>solution with an arbitrary constant</td><td>the plus C must be present</td></tr>
<tr><td>Particular solution</td><td>constant evaluated from a given point</td><td>the working that evaluates C</td></tr>
<tr><td>Separable</td><td>can be written as a function of y times a function of x</td><td>the rearrangement before integrating</td></tr>
<tr><td>Equilibrium solution</td><td>constant y that makes dy/dx zero</td><td>identified separately, since dividing by it loses it</td></tr>
</table>

<h3>Why separating the variables works</h3>
<p>If dy/dx can be written as f(x) g(y), then dividing both sides by g(y) and multiplying by dx gives an equation in which every y sits with dy and every x sits with dx. Integrating both sides is legitimate because the chain rule says the integral of (1/g(y)) dy/dx with respect to x is the same as the integral of 1/g(y) with respect to y. In practice you write the separated form and integrate each side, adding one constant at the end rather than one on each side, because two constants can always be combined into one.</p>
<p>The method hides two traps. First, dividing by g(y) assumes g(y) is not zero, so any constant solution where g(y) = 0 has to be recorded separately; a question that says find the general solution will usually accept it, but a modelling question about a population dying out depends on it. Second, the constant is not always best written as C: when the left side integrates to a logarithm, writing the constant as ln A often gives a tidier final answer, because the exponential of the constant soaks up the A.</p>

<h3>Worked example: a separable equation with a condition</h3>
<p>Solve dy/dx = 2xy given that y = 3 when x = 0.</p>
<p>Separate first, then integrate each side. The relation is the separated equation, the substitution replaces y and x with their integrated forms, and the result applies the condition.</p>
<pre>dy/y = 2x dx
integral of 1/y dy = integral of 2x dx
ln y = x squared + C            (y is positive, so no modulus is needed here)
x = 0, y = 3:   ln 3 = 0 + C, so C = ln 3
ln y = x squared + ln 3
y = 3 e^(x squared)</pre>
<p>The final line uses the index law e^(a+b) = e^a e^b, with e^(ln 3) = 3. Checking the answer is quick and worth doing: differentiating y = 3e^(x squared) gives dy/dx = 3e^(x squared) times 2x = 2xy, which is the original equation, and x = 0 gives y = 3 as required.</p>

<h3>Forming the equation from a rate statement</h3>
<p>Most Paper 3 modelling questions begin with words rather than symbols, and the wording maps onto a small number of standard forms. Learn the translation, not the example.</p>
<ul>
<li>"The rate of change of y with respect to t is proportional to y" becomes dy/dt = k y, with k positive for growth and negative for decay.</li>
<li>"The rate of decrease is proportional to the amount remaining" becomes dN/dt = minus k N, which integrates to N = N zero e to the minus k t.</li>
<li>"The rate of cooling is proportional to the excess temperature above the surroundings" becomes dθ/dt = minus k (θ minus θ surroundings), whose solution is an exponential approach to the surroundings.</li>
<li>"The rate of growth slows as the population approaches a limit" becomes a logistic equation such as dP/dt = k P (1 minus P/L).</li>
</ul>
<p>Two details decide whether a model earns full marks. State the meaning of each constant in context, and state the domain over which the solution is physically sensible. A population model that predicts a non-integer number of animals, or a mass that becomes negative, is being used outside its domain even though the algebra is correct.</p>

<h3>Worked example: exponential decay and half-life</h3>
<p>A sample of 800 units decays at a rate proportional to the amount present, with dN/dt = minus 0.05 N where t is in years. Find the amount after 10 years and the half-life.</p>
<pre>dN/N = minus 0.05 dt
ln N = minus 0.05 t + C
N = A e to the minus 0.05 t,  and N = 800 when t = 0, so A = 800
N = 800 e to the minus 0.05 t
t = 10:  N = 800 e to the minus 0.5 = 800 x 0.6065 = 485 units (3 s.f.)
half-life:  N = 400 when e to the minus 0.05 t = 0.5
0.05 t = ln 2, so t = 0.6931 / 0.05 = 13.9 years</pre>
<p>The half-life is independent of the starting amount, which is the defining property of exponential decay and a frequent one-mark explanation. The time to fall to a quarter is two half-lives, 27.7 years, which is faster than solving 200 = 800e^(minus 0.05t) might suggest if you divide rather than count halvings.</p>

<h3>Worked example: Newton's law of cooling</h3>
<p>A object at 90 degrees Celsius is placed in a room at 20 degrees Celsius. After 10 minutes its temperature is 60 degrees Celsius. Find the rate constant and the time at which it reaches 30 degrees Celsius.</p>
<pre>dθ/dt = minus k (θ minus 20)
integral of 1/(θ minus 20) dθ = integral of minus k dt
ln (θ minus 20) = minus k t + C
θ = 20 + A e to the minus k t,  θ = 90 at t = 0, so A = 70
t = 10, θ = 60:  40 = 70 e to the minus 10 k
e to the minus 10 k = 4/7, so k = ln(7/4) / 10 = 0.5596 / 10 = 0.0560 per minute
θ = 30:  10 = 70 e to the minus k t, so t = ln 7 / 0.0560 = 1.9459 / 0.0560 = 34.8 minutes</pre>
<p><em>Key:</em> θ is the object's temperature in degrees Celsius, k is the cooling constant in min⁻¹ and t is the time in minutes; the bracket (θ minus 20) is the excess temperature that drives the cooling.</p>
<p>Notice the shape of the answer rather than the arithmetic: the temperature difference above the room halves in the same time regardless of the starting difference, so the last 30 degrees takes far longer than the first 30. That is the signature of an exponential approach, and it is what a sketch should show.</p>

<h3>The integrating factor for a linear first order equation</h3>
<p>When the equation is dy/dx + P(x) y = Q(x), the variables cannot be separated, because Q(x) and y are added rather than multiplied. The integrating factor turns the left side into the derivative of a product. Define I(x) = e to the integral of P dx. Multiplying the whole equation by I gives I dy/dx + I P y = I Q, and the left side is exactly d/dx (I y) because the derivative of I is I P. Both sides then integrate directly.</p>
<p>Three habits prevent almost every error here. First, divide through so that the coefficient of dy/dx is exactly 1 before reading off P; if the equation arrives as x dy/dx + 2y = 4x squared, then P is 2/x after dividing by x, not 2. Second, the integrating factor is never given a plus C, because any one antiderivative works and the simplest is intended. Third, after multiplying, check that the left side really is a perfect derivative before integrating; if it is not, P was read wrongly.</p>

<h3>Worked example: an integrating factor with a power of x</h3>
<p>Solve dy/dx + (2/x) y = 4x given that y = 3 when x = 1.</p>
<pre>P = 2/x, so integral P dx = 2 ln x = ln(x squared)
I = e to the ln(x squared) = x squared
x squared dy/dx + 2x y = 4 x cubed
d/dx (x squared y) = 4 x cubed
x squared y = x to the fourth + C
y = x squared + C / x squared
x = 1, y = 3:  3 = 1 + C, so C = 2
y = x squared + 2 / x squared</pre>
<p>The check is again differentiation: y = x squared + 2x to the minus 2 gives dy/dx = 2x minus 4x to the minus 3, and (2/x)y = 2x + 4x to the minus 3, whose sum is 4x, as the original equation demands.</p>

<h3>Worked example: an integrating factor with an exponential</h3>
<p>Solve dy/dx + y = e to the 2x.</p>
<pre>P = 1, so I = e to the x
e to the x dy/dx + e to the x y = e to the 3x
d/dx (e to the x y) = e to the 3x
e to the x y = (1/3) e to the 3x + C
y = (1/3) e to the 2x + C e to the minus x</pre>
<p>The solution is the sum of two behaviours: a term that follows the forcing e to the 2x, and a term that decays away. That structure is general for linear equations with constant coefficients, and it is worth naming in a modelling answer, because the decaying term is the transient and the other is the long-term response.</p>

<h3>Equilibrium solutions and the shape of a solution curve</h3>
<p>For an equation of the form dy/dx = f(y), the equilibrium solutions are the constants where f(y) = 0. For dy/dx = y(1 minus y) they are y = 0 and y = 1. Between them f(y) is positive, so solutions rise towards 1; above 1 f(y) is negative, so they fall back towards 1; below 0 they fall away from 0. This sign analysis answers sketch questions without solving anything, and it is usually worth more marks than the algebra.</p>
<p>Separating the logistic equation gives ln(y/(1 minus y)) = x + C, which rearranges to y = 1/(1 + A e to the minus x). As x grows the exponential vanishes and y tends to 1, confirming the sign analysis. The constant A is fixed by the starting value: y = 0.2 at x = 0 gives A = 4.</p>
<p>When a question asks you to describe the behaviour, name the feature rather than the formula: an asymptote at the equilibrium value, an increasing curve with decreasing gradient, and a domain restriction if the model breaks down. A solution that predicts a negative concentration or a population above the carrying capacity has left its valid range, and saying so is part of interpreting the model.</p>

<h3>Command words and where the marks sit</h3>
<table border="1" cellpadding="6">
<tr><th>Command word</th><th>What to write</th><th>Typical mark split</th></tr>
<tr><td>Form a differential equation</td><td>define the variables in words, then translate the rate statement</td><td>1 for the equation, 1 for defining a symbol</td></tr>
<tr><td>Solve</td><td>separate or find the integrating factor, integrate, then evaluate the constant if a condition is given</td><td>method, accuracy, constant, final form</td></tr>
<tr><td>Find the particular solution</td><td>the constant must be evaluated, not left as C</td><td>1 for using the condition</td></tr>
<tr><td>Show that</td><td>work forwards to the printed result; do not verify backwards from it</td><td>all method marks require the forward route</td></tr>
<tr><td>Interpret</td><td>say what a constant or term means in the context, with units</td><td>1 for meaning, 1 for units</td></tr>
<tr><td>Sketch</td><td>mark the equilibrium value, the starting value and the asymptote</td><td>shape, intercept, asymptote</td></tr>
</table>

<h3>Typical mistakes and exam traps</h3>
<ul>
<li><strong>Losing the constant solution.</strong> Dividing by y discards y = 0; state it separately when it is a solution.</li>
<li><strong>Using P before dividing.</strong> The integrating factor needs the coefficient of dy/dx to be 1, so divide the whole equation first.</li>
<li><strong>Adding C too early.</strong> One constant at the end is enough; two constants that are then combined waste time and invite arithmetic slips.</li>
<li><strong>Forgetting the modulus.</strong> When the integral gives ln of a quantity whose sign is unknown, write the modulus, or justify why it is positive in the model.</li>
<li><strong>Evaluating the constant with the wrong point.</strong> Substitute the given pair into the integrated form, not into the original derivative.</li>
<li><strong>Sign errors in decay models.</strong> A decay equation carries a negative k; writing dN/dt = k N with k positive turns decay into growth.</li>
<li><strong>Ignoring the domain.</strong> A model valid for t greater than or equal to zero is not automatically valid for negative t; physical constraints belong in the answer.</li>
<li><strong>Rounding too early.</strong> Keep the constant and intermediate values to at least four significant figures, then round the final answer to three.</li>
<li><strong>Mixing degrees and radians.</strong> Any trigonometric integral in these questions assumes radians; a calculator in degree mode silently gives the wrong constant.</li>
</ul>

<h3>Exam-style questions and answers</h3>
<ol>
<li><strong>Separable, with a condition.</strong> Solve dy/dx = 3x squared y given y = 2 when x = 0. <em>Answer:</em> dy/y = 3x squared dx, so ln y = x cubed + C. The condition gives C = ln 2, hence y = 2 e to the x cubed.</li>
<li><strong>Separable, implicit form.</strong> Solve dy/dx = 2x/y given y = 3 when x = 2. <em>Answer:</em> y dy = 2x dx, so y squared / 2 = x squared + C. The condition gives 9/2 = 4 + C, so C = 1/2 and y squared = 2x squared + 1, with y positive, so y = the square root of (2x squared + 1).</li>
<li><strong>Forming the equation.</strong> A population P grows at a rate proportional to P and doubles in 5 years. Form and solve the equation. <em>Answer:</em> dP/dt = k P with P = P zero e to the k t. Doubling gives e to the 5k = 2, so k = ln 2 / 5 = 0.139 per year and P = P zero e to the 0.139 t.</li>
<li><strong>Cooling.</strong> A body cools from 100 to 70 degrees Celsius in 8 minutes in a room at 25 degrees Celsius. Find the temperature after 20 minutes. <em>Answer:</em> θ = 25 + 75 e to the minus k t. At t = 8, 45 = 75 e to the minus 8k, so k = ln(5/3)/8 = 0.0638 per minute. At t = 20, θ = 25 + 75 e to the minus 1.277 = 25 + 20.9 = 45.9 degrees Celsius.</li>
<li><strong>Integrating factor.</strong> Solve dy/dx + y/x = 3 given y = 0 when x = 1. <em>Answer:</em> I = x, so x dy/dx + y = 3x, that is d/dx(xy) = 3x. Then xy = 1.5 x squared + C, and the condition gives C = minus 1.5, so y = 1.5x minus 1.5/x.</li>
<li><strong>Integrating factor with a forcing term.</strong> Solve dy/dx plus 2y = 4 given y = 1 when x = 0. <em>Answer:</em> I = e to the 2x, so d/dx(e to the 2x y) = 4 e to the 2x. Then e to the 2x y = 2 e to the 2x + C, so y = 2 + C e to the minus 2x, and the condition gives C = minus 1, so y = 2 minus e to the minus 2x.</li>
<li><strong>Behaviour.</strong> Explain why every solution of dy/dx = y(1 minus y) with 0 less than y zero less than 1 increases and tends to 1. <em>Answer:</em> For y between 0 and 1 the product y(1 minus y) is positive, so the gradient is positive and y increases; as y approaches 1 the factor (1 minus y) approaches zero, so the gradient approaches zero and the solution approaches the equilibrium y = 1 asymptotically.</li>
<li><strong>Interpretation.</strong> In N = 500 e to the minus 0.2 t, state what 500 and 0.2 represent and give the half-life. <em>Answer:</em> 500 is the initial amount at t = 0; 0.2 per unit time is the decay constant, the probability per unit time that a given unit decays; the half-life is ln 2 / 0.2 = 3.47 time units.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
<li>I can name the order of a differential equation and say whether it is separable or linear.</li>
<li>I can separate the variables, integrate both sides and add a single constant.</li>
<li>I can evaluate a constant from an initial condition and state the particular solution.</li>
<li>I can translate a rate sentence into a differential equation and define each symbol.</li>
<li>I can find an integrating factor, including reading P only after dividing by the coefficient of dy/dx.</li>
<li>I can verify a solution by differentiating it and substituting back.</li>
<li>I can identify equilibrium solutions and use a sign argument to sketch a solution curve.</li>
<li>I can interpret constants, units and the valid domain of a model in context.</li>
</ul>
<p>Next, carry these skills into the integration and numerical methods topics: the same separation step is what makes a first order equation solvable, and the same habit of checking by differentiation is what keeps a numerical solution honest.</p>
`,
    },
    {
      subject: "Physics",
      level: "AS",
      topicSlug: "physical-quantities-and-measurement",
      title: "AS Level Physics: Physical Quantities and Measurement",
      content: `
<h2>AS Level Physics: Physical Quantities and Measurement</h2>
<p>Every number in physics is a claim about the world, and a claim is only worth something if you can say how precisely it was measured. Cambridge 9702 opens with physical quantities and units for exactly this reason: the rest of the course is built on being able to express a quantity in base units, check that an equation is consistent, add vectors correctly, and attach a defensible uncertainty to a result. This note covers the seven SI base quantities, prefixes and standard form, scalars and vectors, the uncertainty rules, the difference between systematic and random errors, and how to read a vernier caliper and a micrometer. Each worked example shows the relation, the substitution and the result with units.</p>

<h3>The seven base quantities and their units</h3>
<p>All mechanical and electrical quantities in the course can be built from a small set of base quantities. The syllabus uses the SI set, and knowing which are base and which are derived is the difference between writing a unit and guessing one.</p>
<table border="1" cellpadding="6">
<tr><th>Base quantity</th><th>Symbol</th><th>SI base unit</th><th>Unit symbol</th></tr>
<tr><td>Mass</td><td>m</td><td>kilogram</td><td>kg</td></tr>
<tr><td>Length</td><td>l</td><td>metre</td><td>m</td></tr>
<tr><td>Time</td><td>t</td><td>second</td><td>s</td></tr>
<tr><td>Electric current</td><td>I</td><td>ampere</td><td>A</td></tr>
<tr><td>Thermodynamic temperature</td><td>T</td><td>kelvin</td><td>K</td></tr>
<tr><td>Amount of substance</td><td>n</td><td>mole</td><td>mol</td></tr>
<tr><td>Luminous intensity</td><td>I v</td><td>candela</td><td>cd</td></tr>
</table>
<p>Everything else is derived: speed is m s to the minus 1, force is kg m s to the minus 2, energy is kg m squared s to the minus 2, and charge is A s. The kilogram is the only base unit that still carries a prefix, which is why the gram is never used as the base for unit algebra.</p>

<h3>Derived units and checking an equation by homogeneity</h3>
<p>An equation is homogeneous when both sides have the same base units. This is not a proof that the equation is correct, but it is a fast way to reject a wrong one, and the syllabus expects you to use it. Work through each term separately, replace every derived unit with its base form, and compare.</p>
<p><strong>Worked example:</strong> check that s = ut + one half a t squared is homogeneous.</p>
<pre>left:  [s] = m
term 1: [u t] = (m s to the minus 1)(s) = m
term 2: [a t squared] = (m s to the minus 2)(s squared) = m
all three have the base unit m, so the equation is homogeneous</pre>
<p>The constant one half has no units, which matters: a numerical constant cannot repair a mismatch. A term that works out as m s to the minus 1 cannot be added to a term in m, however small it is.</p>
<p><strong>Worked example:</strong> derive the base units of the pascal, the unit of pressure.</p>
<pre>pressure = force / area
[force] = kg m s to the minus 2
[area] = m squared
[p] = kg m s to the minus 2 / m squared = kg m to the minus 1 s to the minus 2</pre>

<h3>Prefixes, standard form and the square and cube trap</h3>
<p>Prefixes are multipliers, and the exam expects them converted before substitution rather than during it. Convert first, then calculate, then attach units.</p>
<table border="1" cellpadding="6">
<tr><th>Prefix</th><th>Symbol</th><th>Multiplier</th><th>Example</th></tr>
<tr><td>giga</td><td>G</td><td>10 to the 9</td><td>2.4 GHz = 2.4 x 10 to the 9 Hz</td></tr>
<tr><td>mega</td><td>M</td><td>10 to the 6</td><td>5.0 MV = 5.0 x 10 to the 6 V</td></tr>
<tr><td>kilo</td><td>k</td><td>10 to the 3</td><td>3.0 kW = 3.0 x 10 to the 3 W</td></tr>
<tr><td>centi</td><td>c</td><td>10 to the minus 2</td><td>25 cm = 0.25 m</td></tr>
<tr><td>milli</td><td>m</td><td>10 to the minus 3</td><td>2.0 mA = 2.0 x 10 to the minus 3 A</td></tr>
<tr><td>micro</td><td>micro sign</td><td>10 to the minus 6</td><td>50 micro m = 5.0 x 10 to the minus 5 m</td></tr>
<tr><td>nano</td><td>n</td><td>10 to the minus 9</td><td>600 nm = 6.0 x 10 to the minus 7 m</td></tr>
</table>
<p>The trap is area and volume. A length conversion factor has to be squared or cubed with the unit: 1 cm = 10 to the minus 2 m, so 1 cm squared = 10 to the minus 4 m squared, not 10 to the minus 2. Likewise 1 cm cubed = 10 to the minus 6 m cubed. Densities are usually quoted in g cm to the minus 3 and must become kg m to the minus 3 by multiplying by 1000, because the mass factor is 10 to the minus 3 and the volume factor is 10 to the minus 6.</p>

<h3>Scalars and vectors</h3>
<p>A scalar has magnitude only; a vector has magnitude and direction. Mass, time, speed, energy and temperature are scalars. Displacement, velocity, acceleration, force, momentum and electric field strength are vectors. The distinction is not decoration: adding a 3.0 N force and a 4.0 N force gives 7.0 N if they are parallel, 1.0 N if they are opposite, and 5.0 N if they are perpendicular.</p>
<p>Vectors add tip to tail, and the resultant is the single vector from the tail of the first to the tip of the last. Two perpendicular vectors are added with Pythagoras and a tangent; two vectors at an arbitrary angle need the cosine rule or, more usually, resolution into perpendicular components.</p>

<h3>Worked example: resolving and recombining vectors</h3>
<p>Two forces of 6.0 N and 8.0 N act at 60 degrees to each other. Find the magnitude of the resultant and its angle to the 8.0 N force.</p>
<pre>cosine rule: R squared = 6.0 squared + 8.0 squared + 2(6.0)(8.0) cos 60
cos 60 = 0.5, so R squared = 36 + 64 + 48 = 148
R = 12.2 N (3 s.f.)
sine rule for the angle: sin A / 6.0 = sin 60 / 12.2
sin A = 6.0 x 0.8660 / 12.2 = 0.426, so A = 25 degrees from the 8.0 N force</pre>
<p>By components the same answer appears: the 8.0 N force is (8.0, 0) and the 6.0 N force is (6.0 cos 60, 6.0 sin 60) = (3.0, 5.20). The sum is (11.0, 5.20), whose magnitude is the square root of (121 + 27.0) = 12.2 N, and whose angle is the inverse tangent of 5.20/11.0 = 25.3 degrees. Doing it both ways is a good check in an exam when time allows.</p>
<p>Resolving is the reverse: a vector of magnitude F at angle θ to the horizontal has horizontal component F cos θ and vertical component F sin θ. Choose the axes so that as many forces as possible lie along them, and state the convention you used.</p>

<h3>Uncertainty: absolute, fractional and percentage</h3>
<p>An uncertainty is a statement about the range within which the true value probably lies. The absolute uncertainty carries the unit of the quantity; the fractional uncertainty is the absolute uncertainty divided by the value; the percentage uncertainty is the fractional one multiplied by 100. They are the same information in three forms, and the question usually dictates which is wanted.</p>
<table border="1" cellpadding="6">
<tr><th>Operation</th><th>Rule</th><th>Example</th></tr>
<tr><td>Adding or subtracting</td><td>add the absolute uncertainties</td><td>(12.0 plus or minus 0.1) minus (5.0 plus or minus 0.1) = 7.0 plus or minus 0.2</td></tr>
<tr><td>Multiplying or dividing</td><td>add the percentage uncertainties</td><td>R = V/I with 2.0 percent and 3.0 percent gives 5.0 percent</td></tr>
<tr><td>Raising to a power</td><td>multiply the percentage uncertainty by the power</td><td>V of a sphere depends on r cubed, so 1.0 percent in r gives 3.0 percent in V</td></tr>
<tr><td>Repeated readings</td><td>half the range, or the reading uncertainty if larger</td><td>times 2.10, 2.14, 2.12 s give a range of 0.04 s and an uncertainty of 0.02 s</td></tr>
</table>
<p>The rule for repeated readings deserves care. Half the range is an estimate of the spread of the readings, not of the instrument; if the spread is smaller than the resolution of the stopwatch, the resolution sets the floor. An uncertainty quoted as plus or minus 0.001 s from a stopwatch reading to 0.01 s is not credible.</p>

<h3>Worked example: combining uncertainties in a derived quantity</h3>
<p>A potential difference of 6.00 plus or minus 0.05 V drives a current of 2.00 plus or minus 0.02 A. Find the resistance and its absolute uncertainty.</p>
<pre>R = V / I = 6.00 / 2.00 = 3.00 ohms
percentage in V = 0.05 / 6.00 x 100 = 0.83 percent
percentage in I = 0.02 / 2.00 x 100 = 1.00 percent
percentage in R = 0.83 + 1.00 = 1.83 percent
absolute in R = 1.83 percent of 3.00 = 0.055, so R = 3.00 plus or minus 0.06 ohms</pre>
<p>Round the uncertainty to one significant figure, then round the value to the same decimal place. Reporting 3.00 plus or minus 0.055 ohms overstates the precision of the uncertainty itself.</p>
<p><strong>Worked example:</strong> the mass of a metal cube is 50.0 plus or minus 0.1 g and its side is 20.00 plus or minus 0.01 mm. Find the density and its percentage uncertainty.</p>
<pre>V = (2.000 cm) cubed = 8.000 cm cubed
density = 50.0 / 8.000 = 6.25 g cm to the minus 3
percentage in mass = 0.1 / 50.0 x 100 = 0.20 percent
percentage in side = 0.01 / 20.00 x 100 = 0.05 percent, and cubing triples it to 0.15 percent
total = 0.35 percent, so density = 6.25 plus or minus 0.02 g cm to the minus 3</pre>

<h3>Precision, accuracy, and the two kinds of error</h3>
<p>Precision is about repeatability: a precise set of readings clusters tightly, whether or not it is near the true value. Accuracy is about closeness to the true value. A measurement can be precise and inaccurate at the same time, which is the signature of a systematic error, and that combination is the most commonly examined idea in this topic.</p>
<table border="1" cellpadding="6">
<tr><th>Feature</th><th>Systematic error</th><th>Random error</th></tr>
<tr><td>Effect on readings</td><td>all shifted the same way by the same amount</td><td>scattered above and below the true value</td></tr>
<tr><td>Typical cause</td><td>zero error, a mis-calibrated scale, a consistent parallax habit</td><td>fluctuating conditions, reaction time, reading a fluctuating display</td></tr>
<tr><td>Effect of repeating</td><td>does not average out</td><td>averages towards zero</td></tr>
<tr><td>Remedy</td><td>calibrate, check the zero, correct the reading</td><td>take repeats and average, use a more precise instrument</td></tr>
</table>
<p>Resolution is the smallest change an instrument can detect, and it sets the reading uncertainty. A ruler marked in millimetres has a resolution of 1 mm and a reading uncertainty of about 0.5 mm. Parallax is a reading error caused by viewing a scale from an angle; it is avoided by placing the eye level with the pointer, and it becomes systematic if you always view from the same side.</p>

<h3>Reading a vernier caliper and a micrometer</h3>
<p>Both instruments beat a ruler because their scales subdivide the smallest main-scale division. The vernier caliper reads to 0.1 mm by finding which vernier division lines up with a main-scale mark; the micrometer reads to 0.01 mm by combining the main scale with a rotating thimble of 50 divisions.</p>
<p><strong>Worked example:</strong> a vernier caliper has a main scale in millimetres and a vernier with 10 divisions. The zero of the vernier is past the 23 mm mark and the fourth vernier division coincides with a main-scale mark. The reading is 23.0 + 0.4 = 23.4 mm.</p>
<p><strong>Worked example:</strong> a micrometer reads 3.5 mm on the main scale and 27 divisions on the thimble, and its zero error is plus 0.02 mm.</p>
<pre>raw reading = 3.5 + 27 x 0.01 = 3.5 + 0.27 = 3.77 mm
zero error is positive, so the instrument reads too high: corrected = 3.77 minus 0.02 = 3.75 mm</pre>
<p>The sign of the zero error is the part students lose marks on. If the instrument reads a positive value when fully closed, it adds that value to every measurement, so subtract it. If it reads below zero when closed, add the correction. Always record the zero error before measuring, and always report the corrected value rather than the raw one.</p>

<h3>Designing a measurement that can be defended</h3>
<p>A good practical answer states the instrument, the range, the resolution, and the number of repeats, and then says how the uncertainty will be reduced. Choose an instrument whose resolution is a small fraction of the quantity: a micrometer for a wire diameter, a vernier for a block, a ruler for a pendulum length. Measure the quantity that appears in the formula in the way that minimises percentage uncertainty, which usually means measuring a multiple and dividing: the thickness of one sheet is better found from 100 sheets, and the period of a pendulum from 20 oscillations.</p>
<p>For a graph, the gradient carries the physics. Plot the quantity that should be linear, draw a best-fit line, and estimate the uncertainty in the gradient from the steepest and shallowest lines that still fit the points. An intercept that should be zero but is not is evidence of a systematic error, and saying so is often worth a mark.</p>
<p><strong>Worked example:</strong> a student times 20 oscillations of a pendulum five times, obtaining 40.2, 40.4, 40.3, 40.5 and 40.3 s. Find the period and its uncertainty.</p>
<pre>mean of the 20-oscillation times = 40.34 s
range = 0.3 s, so half-range = 0.15 s on the group time
period = 40.34 / 20 = 2.017 s
uncertainty in period = 0.15 / 20 = 0.0075 s, so T = 2.02 plus or minus 0.01 s</pre>

<h3>Exam-style questions and answers</h3>
<ol>
<li><strong>(Base units)</strong> Express the watt in base units. <em>Answer:</em> power is energy per time, energy is force times distance, so W = kg m squared s to the minus 2 divided by s = kg m squared s to the minus 3.</li>
<li><strong>(Homogeneity)</strong> Show that v squared = u squared + 2as is homogeneous. <em>Answer:</em> each term has units (m s to the minus 1) squared = m squared s to the minus 2; the term 2as has m s to the minus 2 times m = m squared s to the minus 2, so all terms agree.</li>
<li><strong>(Prefixes)</strong> Convert 4.5 micro coulombs and 0.25 mm squared to SI units. <em>Answer:</em> 4.5 x 10 to the minus 6 C; 0.25 mm squared = 0.25 x (10 to the minus 3 m) squared = 2.5 x 10 to the minus 7 m squared.</li>
<li><strong>(Vectors)</strong> A 10.0 N force acts at 30 degrees above the horizontal. Find its horizontal and vertical components. <em>Answer:</em> horizontal = 10.0 cos 30 = 8.66 N; vertical = 10.0 sin 30 = 5.00 N.</li>
<li><strong>(Resultant)</strong> Two perpendicular forces of 5.0 N and 12.0 N act on a point. Find the magnitude and direction of the resultant. <em>Answer:</em> R = the square root of (25 + 144) = 13.0 N, at the inverse tangent of 12/5 = 67.4 degrees to the 5.0 N force.</li>
<li><strong>(Uncertainty)</strong> The diameter of a wire is 0.50 plus or minus 0.01 mm. Find the percentage uncertainty in its cross-sectional area. <em>Answer:</em> area is proportional to diameter squared, so the fractional uncertainty in area is twice that in diameter; 2 x (0.01/0.50) = 0.04, which is 4.0 percent.</li>
<li><strong>(Errors)</strong> A student always reads a thermometer from above, so the meniscus appears higher than it is. State the type of error and how to remove it. <em>Answer:</em> systematic, because every reading is shifted the same way; view the meniscus level with the eye, or correct the readings by the same offset.</li>
<li><strong>(Instruments)</strong> State one advantage of a micrometer over a ruler for measuring the thickness of a wire. <em>Answer:</em> the micrometer resolves 0.01 mm against about 0.5 mm for a ruler; for a 0.50 mm wire the percentage uncertainty is 0.01/0.50 = 2 percent instead of 0.5/0.50 = 100 percent, so the precision improves fiftyfold.</li>
</ol>

<h3>Typical mistakes and exam traps</h3>
<ul>
<li><strong>Squaring the conversion, not the unit.</strong> 1 cm squared is 10 to the minus 4 m squared; writing 10 to the minus 2 is the commonest unit error in the paper.</li>
<li><strong>Mixing prefixes mid-calculation.</strong> Convert every quantity to SI before substituting, and write the converted value down.</li>
<li><strong>Adding percentage uncertainties for a sum.</strong> Addition and subtraction use absolute uncertainties; only products, quotients and powers use percentages.</li>
<li><strong>Forgetting the power rule.</strong> A quantity cubed carries three times the percentage uncertainty of its measurement.</li>
<li><strong>Quoting more precision than the data supports.</strong> An uncertainty to one significant figure, and the value to the same decimal place, is the house form.</li>
<li><strong>Treating a precise set of readings as accurate.</strong> Precision is repeatability; only a comparison with a known value tests accuracy.</li>
<li><strong>Getting the zero-error sign backwards.</strong> A positive zero error is subtracted from the reading.</li>
<li><strong>Adding scalars and vectors as if both were scalars.</strong> Direction changes the answer, so draw the vector triangle before calculating.</li>
<li><strong>Leaving units off a derived quantity.</strong> A number without units is not a physical answer, and the unit is often a separate mark.</li>
</ul>

<h3>Revision checklist</h3>
<ul>
<li>I can list the seven SI base quantities and their units.</li>
<li>I can express a derived unit in base units and check an equation for homogeneity.</li>
<li>I can convert prefixes, including areas and volumes, before substituting.</li>
<li>I can add vectors by scale drawing, by Pythagoras and by components.</li>
<li>I can resolve a vector into perpendicular components at any angle.</li>
<li>I can combine uncertainties for sums, products, quotients and powers.</li>
<li>I can distinguish systematic from random errors and say how each is reduced.</li>
<li>I can read a vernier caliper and a micrometer, including a zero-error correction.</li>
<li>I can describe a measurement plan with instrument, resolution, repeats and uncertainty.</li>
</ul>
<p>Next, these tools are used immediately in kinematics and dynamics, where every graph gradient and every resolved force depends on the units and uncertainties established here.</p>
`,
    },
    {
      subject: "Physics",
      level: "A2",
      topicSlug: "medical-physics",
      title: "A Level Physics: Medical Physics",
      content: `
<h2>A Level Physics: Medical Physics</h2>
<p>Medical physics is the part of the Cambridge 9702 course where the physics you have learned is asked to justify a clinical choice: which imaging method shows a broken bone, which shows a tumour using sugar metabolism, and why one of those costs the patient a radiation dose. The topic has three technical cores — ultrasound produced by the piezoelectric effect and reflected at impedance boundaries, X-rays produced by thermionic emission and attenuated exponentially, and positron emission tomography built on annihilation — plus the reasoning that chooses between them. This note works through each mechanism, the arithmetic that goes with it, and the exam language that earns the marks.</p>

<h3>What each modality can and cannot answer</h3>
<p>No single method images everything, and the syllabus expects you to compare them on physical grounds rather than by name. Ultrasound reflects at boundaries between media of different acoustic impedance, so it shows structure and fluid-filled spaces but reflects almost completely at a gas boundary. X-rays are attenuated by electron density, so bone absorbs far more than soft tissue and a shadow image appears; a CT scan reconstructs many such projections into a slice. PET does not show structure at all: it shows where a radioactive tracer accumulates, which is a statement about biochemistry rather than anatomy.</p>
<table border="1" cellpadding="6">
<tr><th>Method</th><th>Physical signal</th><th>Best at</th><th>Main cost or limit</th></tr>
<tr><td>Ultrasound</td><td>reflection of sound at impedance boundaries</td><td>soft tissue, fetal imaging, heart valves</td><td>cannot pass through bone or gas; operator dependent</td></tr>
<tr><td>Plain X-ray</td><td>differential attenuation of photons</td><td>bone, chest, dental</td><td>ionising dose; overlapping structures in one projection</td></tr>
<tr><td>CT</td><td>many X-ray projections reconstructed</td><td>3D structure, trauma, tumours</td><td>higher dose than a plain film</td></tr>
<tr><td>PET</td><td>annihilation photons from a positron emitter</td><td>metabolic activity, cancer staging</td><td>ionising dose, poor spatial resolution, cyclotron-produced tracer</td></tr>
</table>

<h3>Producing ultrasound: the piezoelectric effect</h3>
<p>An alternating voltage applied across a piezoelectric crystal such as lead zirconate titanate makes the crystal change thickness at the driving frequency, launching a pressure wave into the tissue. The same crystal, when a returning pressure wave squeezes it, produces a small voltage: one transducer both transmits and receives, which is why the technique is called pulse-echo. Medical frequencies run from about 1 MHz to 15 MHz, well above the 20 kHz limit of human hearing.</p>
<p>Frequency is a trade-off rather than a free choice. Resolution improves as wavelength falls, because a shorter pulse can distinguish two reflectors that are closer together, and for a fixed speed the wavelength falls as frequency rises. But attenuation in tissue rises with frequency, so a high-frequency probe images detail near the surface while a low-frequency probe reaches deeper organs. An abdominal scan at 3 MHz and an eye scan at 10 MHz are the same physics applied at different depths.</p>
<p><strong>Worked example:</strong> find the wavelength of a 5.0 MHz ultrasound pulse in soft tissue, where the speed is 1540 m s to the minus 1.</p>
<pre>λ = c / f = 1540 / (5.0 x 10 to the 6) = 3.08 x 10 to the minus 4 m = 0.31 mm</pre>
<p><em>Key:</em> λ is the wavelength in metres, c is the speed of sound in the medium in m s⁻¹ and f is the frequency in hertz. The wavelength sets the smallest separation the pulse can resolve.</p>
<p>The axial resolution is of the order of a wavelength or half of it, so this probe cannot separate two surfaces less than a few tenths of a millimetre apart. That number, not the electronics, is what limits the image.</p>

<h3>Acoustic impedance and the reflection coefficient</h3>
<p>The acoustic impedance of a medium is Z = density times speed of sound, measured in kg m to the minus 2 s to the minus 1 (the rayl). A boundary between two media reflects a fraction of the incident intensity that depends only on the two impedances:</p>
<pre>fraction reflected = (Z2 minus Z1) squared / (Z2 plus Z1) squared
fraction transmitted = 4 Z1 Z2 / (Z2 plus Z1) squared</pre>
<p><em>Key:</em> Z1 and Z2 are the acoustic impedances of the two media either side of the boundary, in rayl (kg m⁻² s⁻¹). Both fractions are dimensionless, and the reflected and transmitted fractions add to 1.</p>
<p>The two fractions add to one, which is a useful check. The important consequence is that a small impedance mismatch reflects very little, and a large one reflects almost everything.</p>
<table border="1" cellpadding="6">
<tr><th>Medium</th><th>Density (kg m to the minus 3)</th><th>Speed (m s to the minus 1)</th><th>Impedance (10 to the 6 rayl)</th></tr>
<tr><td>Air</td><td>1.3</td><td>330</td><td>0.00043</td></tr>
<tr><td>Fat</td><td>950</td><td>1450</td><td>1.38</td></tr>
<tr><td>Soft tissue</td><td>1060</td><td>1540</td><td>1.63</td></tr>
<tr><td>Muscle</td><td>1070</td><td>1540</td><td>1.65</td></tr>
<tr><td>Bone</td><td>1900</td><td>4000</td><td>7.6</td></tr>
</table>
<p><strong>Worked example:</strong> calculate the fraction of intensity reflected at a fat-muscle boundary.</p>
<pre>Z1 = 1.38 x 10 to the 6, Z2 = 1.65 x 10 to the 6
difference = 0.27 x 10 to the 6, sum = 3.03 x 10 to the 6
fraction reflected = (0.27 / 3.03) squared = (0.0891) squared = 0.0079
so about 0.8 percent is reflected and 99.2 percent is transmitted</pre>
<p>The same calculation at an air-tissue boundary gives a fraction reflected of about 0.999, which is why a coupling gel is essential: without it, the probe-air interface would return almost the entire pulse and nothing would enter the body. The gel is not a lubricant; it is an impedance-matching medium.</p>

<h3>Pulse-echo timing and A-scan versus B-scan</h3>
<p>If a pulse returns after a time t, it has travelled to the reflector and back, so the depth is d = c t / 2. The factor of two is the most frequently dropped mark in the topic. An A-scan displays returned amplitude against time along a single line, which is enough to measure distances such as the length of an eye. A B-scan sweeps the beam and maps echo amplitude to brightness, producing a two-dimensional slice.</p>
<p><strong>Worked example:</strong> an echo returns 52 microseconds after transmission in soft tissue of speed 1540 m s to the minus 1. Find the depth of the reflector.</p>
<pre>d = c t / 2 = 1540 x 52 x 10 to the minus 6 / 2
d = 0.0801 / 2 = 0.0400 m = 4.0 cm</pre>
<p><em>Key:</em> d is the depth to the reflector in metres, c is the speed of sound in soft tissue (about 1540 m s⁻¹) and t is the round-trip time in seconds; the factor of 2 is the return journey.</p>
<p>For a B-scan, the time base is converted to depth by the same relation, and the brightness of each pixel records the strength of the echo. Strong reflectors such as bone appear bright, and fluid-filled spaces appear dark because there is little within them to reflect.</p>

<h3>Producing X-rays in a tube</h3>
<p>A tungsten filament is heated by a current, and thermionic emission releases electrons from it. A high voltage between the filament (cathode) and a metal target (anode) accelerates those electrons, which strike the target and lose energy in two ways: deceleration in the Coulomb field of target nuclei produces a continuous bremsstrahlung spectrum, and ejection of inner-shell electrons produces sharp characteristic peaks at energies fixed by the target element. Most of the energy becomes heat, which is why the anode rotates — a stationary target would melt under the focused beam.</p>
<p>The shortest wavelength produced corresponds to an electron losing all of its kinetic energy in one collision:</p>
<pre>e V = h c / λ minimum
λ minimum = h c / (e V)</pre>
<p><em>Key:</em> λ minimum is the shortest wavelength in metres, h is the Planck constant (6.63 × 10⁻³⁴ J s), c is the speed of light (3.00 × 10⁸ m s⁻¹), e is the elementary charge (1.60 × 10⁻¹⁹ C) and V is the accelerating voltage in volts.</p>
<p><strong>Worked example:</strong> find the minimum wavelength from a tube operating at 80 kV.</p>
<pre>λ minimum = (6.63 x 10 to the minus 34)(3.00 x 10 to the 8) / (1.60 x 10 to the minus 19)(80 x 10 to the 3)
numerator = 1.989 x 10 to the minus 25
denominator = 1.28 x 10 to the minus 14
λ minimum = 1.55 x 10 to the minus 11 m = 0.0155 nm</pre>
<p>Increasing the tube voltage lowers the minimum wavelength and raises the energy of every photon, which penetrates further. Increasing the filament current increases the number of electrons, and therefore the intensity, without changing the spectrum's shape.</p>

<h3>Attenuation, half-value thickness and contrast</h3>
<p>A beam passing through material loses intensity exponentially, because each thin layer removes the same fraction of what reaches it:</p>
<pre>I = I zero e to the minus mu x
half-value thickness x half = ln 2 / mu</pre>
<p><em>Key:</em> I is the transmitted intensity and I zero the incident intensity (both W m⁻²), μ is the attenuation coefficient in m⁻¹ or mm⁻¹, x is the thickness in the unit matching μ, and x half is the thickness that halves the intensity.</p>
<p>Bone has a much larger attenuation coefficient than soft tissue at diagnostic energies, so the transmitted intensity differs and a shadow image forms. A low-energy component of the beam would be absorbed in the skin and contribute dose without contributing contrast, so it is removed by an aluminium filter, a process called beam hardening.</p>
<p><strong>Worked example:</strong> a material has an attenuation coefficient of 0.30 mm to the minus 1. Find the thickness that reduces the intensity to 10 percent, and the half-value thickness.</p>
<pre>0.10 = e to the minus 0.30 x, so 0.30 x = ln 10 = 2.303
x = 2.303 / 0.30 = 7.7 mm
half-value thickness = ln 2 / 0.30 = 0.693 / 0.30 = 2.3 mm</pre>
<p>The two answers are consistent: 7.7 mm is a little more than three half-value thicknesses, and three halvings leave 12.5 percent, which is close to the 10 percent asked for.</p>

<h3>CT scanning and why it costs more dose</h3>
<p>A plain radiograph collapses a three-dimensional body onto one plane, so a rib can hide a lung lesion. A CT scanner rotates an X-ray tube and detector array around the patient, recording hundreds of projections, and a computer reconstructs the attenuation of each voxel. The result is a slice in which overlapping structures are separated, at the cost of a dose several times that of a single film because the same region is irradiated from many angles.</p>
<p>The physics in the answer is the reconstruction, not the computer: each projection measures a line integral of attenuation, and the set of line integrals at different angles determines the distribution of attenuation inside. That is the same exponential attenuation law applied along many directions.</p>

<h3>PET: annihilation and coincidence detection</h3>
<p>A positron-emitting tracer is attached to a molecule the body uses, most commonly fluorine-18 attached to deoxyglucose, which cells with high metabolism take up but do not fully break down. When a positron is emitted it travels a short distance, then annihilates with an electron. The masses convert to energy as two gamma photons, each of 0.511 MeV, emitted almost exactly back to back.</p>
<pre>e plus  +  e minus  gives  2 gamma
energy of each photon = mass of electron x c squared = 0.511 MeV
total energy = 1.022 MeV, and total momentum is zero, so the photons are opposite</pre>
<p>Two detectors on opposite sides of the patient register the photons within a few nanoseconds, and the annihilation must have occurred somewhere on the line joining them. Coincidence detection is what gives PET its localisation without a collimator, and the back-to-back emission is a direct consequence of momentum conservation.</p>
<p><strong>Worked example:</strong> show that the two photons must carry equal energy.</p>
<pre>total momentum before annihilation is approximately zero
two photons travelling in opposite directions with equal energies have total momentum zero
if the energies were unequal, the total momentum would be non-zero, which is forbidden
so each photon carries half of 1.022 MeV = 0.511 MeV</pre>
<p>PET's spatial resolution is limited by the distance the positron travels before annihilating and by the size of the detectors, so it is coarser than CT. Modern scanners combine the two: CT supplies the anatomy and PET supplies the metabolic map.</p>

<h3>Choosing a tracer and estimating the dose</h3>
<p>A diagnostic tracer must emit gamma radiation that escapes the body, so alpha and beta emitters are unsuitable: alpha is absorbed in a few centimetres of tissue and beta is absorbed locally, delivering dose without reaching a detector. The half-life must be long enough to prepare and administer the dose but short enough to decay away afterwards; technetium-99m, with a half-life of 6 hours, is the standard example, and fluorine-18 has 110 minutes. The chemistry must let the tracer concentrate in the organ of interest.</p>
<p>Dose is quoted as absorbed dose in gray (joules per kilogram) and as equivalent dose in sievert, which weights the same absorbed dose by the harmfulness of the radiation type. The principles are justification, optimisation and dose limitation: every exposure must have a clinical reason, the dose must be as low as reasonably practicable, and the benefit must exceed the risk. That is the reasoning a comparison question wants, not a list of machine names.</p>

<h3>Command words and what the examiner rewards</h3>
<table border="1" cellpadding="6">
<tr><th>Command word</th><th>What to include</th><th>Common loss</th></tr>
<tr><td>Explain why a gel is used</td><td>impedance of air is much lower than tissue, so almost all intensity would be reflected at the probe-air boundary</td><td>saying "to make contact" without the impedance reasoning</td></tr>
<tr><td>State the advantage of a higher frequency</td><td>shorter wavelength, so better resolution</td><td>omitting the corresponding loss of penetration</td></tr>
<tr><td>Calculate the depth</td><td>d = c t / 2 and the factor of two justified as the return journey</td><td>forgetting the factor of two</td></tr>
<tr><td>Explain the origin of the continuous spectrum</td><td>electrons decelerated by nuclei lose varying amounts of energy as bremsstrahlung</td><td>confusing it with characteristic peaks</td></tr>
<tr><td>Compare CT with a plain film</td><td>many projections reconstruct a slice, removing overlap, at a higher dose</td><td>claiming CT uses no radiation</td></tr>
<tr><td>Explain coincidence detection</td><td>two 0.511 MeV photons emitted back to back, detected simultaneously</td><td>saying the tracer emits gamma directly, missing annihilation</td></tr>
</table>

<h3>Typical mistakes and exam traps</h3>
<ul>
<li><strong>Forgetting the factor of two.</strong> An echo travels to the reflector and back, so the depth is half the total distance.</li>
<li><strong>Using the wrong speed.</strong> Soft tissue is about 1540 m s to the minus 1; using the speed of sound in air changes the answer by a factor of nearly five.</li>
<li><strong>Confusing impedance with intensity.</strong> Z has units and a value; the reflection coefficient is a dimensionless fraction between zero and one.</li>
<li><strong>Adding percentages instead of fractions.</strong> The reflected and transmitted fractions must sum to one, so a quick check catches arithmetic slips.</li>
<li><strong>Mixing up the two X-ray spectra.</strong> The continuous part comes from deceleration; the peaks come from inner-shell transitions in the target atoms.</li>
<li><strong>Using the tube voltage in volts.</strong> In λ minimum = hc/eV, V must be in volts, so 80 kV is 80,000 V.</li>
<li><strong>Treating a half-value thickness as an arbitrary distance.</strong> It is ln 2 divided by mu, and three of them leave one eighth, not one tenth.</li>
<li><strong>Assuming PET detects the positron.</strong> The positron annihilates within millimetres; what the detectors see is the pair of gamma photons.</li>
<li><strong>Ignoring the risk side of a comparison.</strong> Any answer that says one method is better without mentioning dose, resolution or availability is incomplete.</li>
</ul>

<h3>Exam-style questions and answers</h3>
<ol>
<li><strong>(Ultrasound generation)</strong> Describe how a piezoelectric transducer both emits and detects ultrasound. <em>Answer:</em> an alternating voltage across the crystal makes it vibrate at the driving frequency and launch a pressure wave; a returning wave compresses the crystal and generates a small alternating voltage across it, which is detected.</li>
<li><strong>(Wavelength)</strong> Calculate the wavelength of 3.5 MHz ultrasound in tissue of speed 1540 m s to the minus 1. <em>Answer:</em> λ = 1540 / (3.5 x 10 to the 6) = 4.4 x 10 to the minus 4 m = 0.44 mm.</li>
<li><strong>(Reflection)</strong> Calculate the fraction of intensity reflected at a soft tissue-bone boundary, taking Z of tissue as 1.63 and of bone as 7.6, both times 10 to the 6 rayl. <em>Answer:</em> difference = 5.97, sum = 9.23, ratio = 0.647, squared = 0.42, so about 42 percent is reflected.</li>
<li><strong>(Depth)</strong> An echo from a boundary returns after 26 microseconds. Find the depth, taking c = 1540 m s to the minus 1. <em>Answer:</em> d = 1540 x 26 x 10 to the minus 6 / 2 = 0.0200 m = 2.0 cm.</li>
<li><strong>(X-ray production)</strong> Explain why the anode rotates. <em>Answer:</em> most of the electrons' kinetic energy becomes heat in a small focal spot; rotating the anode spreads that power over a larger area so the target does not melt, while keeping the focal spot small for a sharp image.</li>
<li><strong>(Minimum wavelength)</strong> Find the minimum wavelength from a tube at 60 kV. <em>Answer:</em> λ minimum = (6.63 x 10 to the minus 34)(3.00 x 10 to the 8) / (1.60 x 10 to the minus 19)(60 x 10 to the 3) = 2.07 x 10 to the minus 11 m = 0.0207 nm.</li>
<li><strong>(Attenuation)</strong> A beam's intensity falls to one eighth after 9.0 mm. Find μ and the half-value thickness. <em>Answer:</em> one eighth is three halvings, so the half-value thickness is 9.0/3 = 3.0 mm; then μ = ln 2 / 3.0 = 0.693/3.0 = 0.23 mm to the minus 1.</li>
<li><strong>(PET)</strong> Explain why the two annihilation photons are emitted in opposite directions and why this is useful. <em>Answer:</em> the positron and electron have negligible total momentum before annihilation, so the two photons must carry equal and opposite momenta, which for photons means opposite directions; detectors on opposite sides can therefore use coincidence timing to locate the event on the line between them.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
<li>I can compare ultrasound, plain X-ray, CT and PET by signal, strength and cost.</li>
<li>I can explain the piezoelectric effect and why one crystal both transmits and receives.</li>
<li>I can calculate wavelength, and explain the resolution-penetration trade-off.</li>
<li>I can calculate acoustic impedance from density and speed.</li>
<li>I can calculate the fraction of intensity reflected and transmitted, and explain the coupling gel.</li>
<li>I can convert echo time to depth with the factor of two.</li>
<li>I can describe X-ray production and calculate the minimum wavelength.</li>
<li>I can apply I = I zero e to the minus mu x, including half-value thickness.</li>
<li>I can explain CT reconstruction and why it carries a higher dose.</li>
<li>I can explain positron annihilation, the 0.511 MeV photons and coincidence detection.</li>
<li>I can justify a tracer choice and state the dose principles.</li>
</ul>
<p>Next, the nuclear physics topic supplies the decay and dosimetry background these techniques rely on, and the oscillations topic supplies the wave language that ultrasound is built from.</p>
`,
    },
  ],
};
