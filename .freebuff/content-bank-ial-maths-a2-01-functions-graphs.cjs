// OxfordAQA International A-Level Mathematics (9660) — A2, P2 Pure Maths.
// Topic 3.3.1 "Functions and Graphs": 24 questions, 8 per tier across five
// statements.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-3-1",
  title: "Functions and Graphs — Topic Questions",
  questions: [
    // 3.3.1.1 Function notation, domain and range
    { st: "3.3.1.1", d: "check", q: "The domain of a function is which set of values?", o: ["The outputs it produces", "The inputs it accepts", "The gradients of its graph", "The points where it crosses the axes"], c: 1, e: "The domain is the set of input values for which the function is defined; the outputs form the range." },
    { st: "3.3.1.1", d: "check", q: "The range of a function is which set of values?", o: ["The outputs it actually produces", "The inputs it accepts", "The asymptotes of its graph", "Its turning points"], c: 0, e: "The range collects every output value the function takes on its domain." },
    { st: "3.3.1.1", d: "drill", q: "The function f(x) = 1/(x - 2) is defined for which values of x?", o: ["x greater than 2 only","x greater than 0 only","All real x except 2","All real x"], c: 2, e: "Division by zero is undefined, so the single excluded input is x = 2." },
    { st: "3.3.1.1", d: "drill", q: "The function f(x) = x^2 + 1 has which range?", o: ["y greater than 0","y at most 1","All real values","y at least 1"], c: 3, e: "A square is never negative, so the smallest output is 1, reached at x = 0." },
    { st: "3.3.1.1", d: "exam", q: "For f(x) = sqrt(9 - x^2), what are the natural domain and range?", o: ["Domain x between -3 and 3, range y between 0 and 3", "Domain x at least 0, range y at least 0", "Domain all real x, range y between 0 and 3", "Domain x between 0 and 3, range y between 0 and 9"], c: 0, e: "The expression under the root must not be negative, and the root itself is never negative, so both ends are bounded." },

    // 3.3.1.2 Composite and inverse functions
    { st: "3.3.1.2", d: "check", q: "In the composite function gf(x), which function is applied first?", o: ["g, then f", "f, then g", "Both at once", "The order never matters"], c: 1, e: "The notation reads from the inside out, so the input meets f first and the result is then fed to g." },
    { st: "3.3.1.2", d: "check", q: "An inverse function exists only when the original function is which type?", o: ["Periodic","Many-to-one","One-to-one","Even"], c: 2, e: "Reversing a function needs each output to have come from exactly one input, which is one-to-one behaviour." },
    { st: "3.3.1.2", d: "drill", q: "f(x) = 2x + 1 and g(x) = x^2. What is gf(2)?", o: ["9","5","16","25"], c: 3, e: "f(2) is 5, and squaring that gives 25; squaring first would be the other order." },
    { st: "3.3.1.2", d: "drill", q: "f(x) = 3x - 4. What is f^-1(x)?", o: ["(x + 4)/3", "(x - 4)/3", "3x + 4", "1/(3x - 4)"], c: 0, e: "Swapping x and y then solving for y gives (x + 4)/3, which undoes subtracting 4 and dividing by 3." },
    { st: "3.3.1.2", d: "exam", q: "f(x) = x^2 + 2 for x at least 0. What are f^-1(x) and its domain?", o: ["sqrt(x - 2), domain x at least 0","sqrt(x - 2), domain x at least 2","sqrt(x) - 2, domain x at least 0","x^2 - 2, domain x at least 2"], c: 1, e: "Inverting gives sqrt(x - 2), and the range of f becomes the domain of the inverse, so x starts at 2." },

    // 3.3.1.3 Transformations of graphs
    { st: "3.3.1.3", d: "check", q: "The graph of y = f(x) + 3 is which transformation of y = f(x)?", o: ["A stretch by factor 3 vertically","A reflection in the x-axis","A translation 3 units up","A translation 3 units right"], c: 2, e: "Adding outside the function lifts every output by 3 without changing the x coordinates." },
    { st: "3.3.1.3", d: "drill", q: "The graph of y = f(x - 2) is which transformation of y = f(x)?", o: ["A translation 2 units to the left","A stretch by factor 2 parallel to the x-axis","A translation 2 units up","A translation 2 units to the right"], c: 3, e: "The input is replaced by x minus 2, which delays each output by 2 and shifts the graph right." },
    { st: "3.3.1.3", d: "drill", q: "The graph of y = f(2x) is which transformation of y = f(x)?", o: ["A stretch by factor 1/2 parallel to the x-axis", "A stretch by factor 2 parallel to the x-axis", "A stretch by factor 2 parallel to the y-axis", "A translation 2 units right"], c: 0, e: "Doubling the input makes the same output arrive at half the x value, compressing horizontally." },
    { st: "3.3.1.3", d: "exam", q: "Starting from y = f(x), which sequence produces y = 2f(x) + 1?", o: ["Translate 1 unit right, then stretch by factor 2 vertically","Stretch by factor 2 parallel to the y-axis, then translate 1 unit up","Translate 1 unit up, then stretch by factor 2 parallel to the y-axis","Stretch by factor 1/2 parallel to the y-axis, then translate 1 unit up"], c: 1, e: "The multiplier acts on the outputs before the addition, so the stretch comes first and the shift moves the stretched graph." },
    { st: "3.3.1.3", d: "exam", q: "Which list of transformations maps y = f(x) to y = 3f(x + 1) - 2?", o: ["Stretch by factor 3 vertically, translate 1 unit right, translate 2 units up","Translate 1 unit left, translate 2 units down, stretch by factor 3 vertically","Translate 1 unit left, stretch by factor 3 vertically, translate 2 units down","Translate 1 unit right, stretch by factor 3 horizontally, translate 2 units down"], c: 2, e: "Inside the bracket shifts horizontally, the outside multiplier stretches vertically, and the outside subtraction shifts down." },

    // 3.3.1.4 Modulus graphs
    { st: "3.3.1.4", d: "check", q: "What does the graph of y = |f(x)| do to the graph of y = f(x)?", o: ["Reflects any part left of the y-axis","Moves the whole graph up","Stretches the graph vertically","Reflects any part below the x-axis above it"], c: 3, e: "A modulus makes negative outputs positive, so the part under the axis is reflected while the rest is unchanged." },
    { st: "3.3.1.4", d: "check", q: "Where is the vertex of the graph of y = |x|?", o: ["At the origin", "At (1, 0)", "At (0, 1)", "There is no vertex"], c: 0, e: "The two branches meet at the lowest point, which is the origin." },
    { st: "3.3.1.4", d: "drill", q: "Where is the vertex of the graph of y = |x - 3|?", o: ["At (0, -3)","At (3, 0)","At (-3, 0)","At (0, 3)"], c: 1, e: "The expression inside is zero at x = 3, so the vertex sits on the x-axis there." },
    { st: "3.3.1.4", d: "exam", q: "What is the minimum value of y = |2x - 6| and where does it occur?", o: ["0, at x = 6","-6, at x = 3","0, at x = 3","6, at x = 0"], c: 2, e: "A modulus is never negative, and it reaches zero where the inside is zero, which is x = 3." },
    { st: "3.3.1.4", d: "exam", q: "Where does the graph of y = |x^2 - 4| meet the x-axis?", o: ["At x = 2 only","At x = -2, x = 0 and x = 2","Nowhere","At x = -2 and x = 2 only"], c: 3, e: "The modulus is zero exactly where x squared equals 4, so the graph touches the axis at those two points." },

    // 3.3.1.5 Reciprocal and rational graphs
    { st: "3.3.1.5", d: "check", q: "Which asymptotes does the graph of y = 1/x have?", o: ["x = 0 and y = 0", "x = 1 and y = 1", "x = 0 only", "It has none"], c: 0, e: "The function is undefined at x = 0 and tends to zero as x grows, giving one asymptote of each kind." },
    { st: "3.3.1.5", d: "drill", q: "What is the vertical asymptote of y = 1/(x + 3)?", o: ["y = 0","x = -3","x = 3","y = -3"], c: 1, e: "The denominator vanishes at x = -3, so the graph is unbounded there." },
    { st: "3.3.1.5", d: "exam", q: "For y = (2x + 1)/(x - 1), what are the vertical and horizontal asymptotes?", o: ["x = -1 and y = 2","x = 2 and y = 1","x = 1 and y = 2","x = 1 and y = 1"], c: 2, e: "The denominator vanishes at x = 1, while dividing leading coefficients gives the horizontal asymptote y = 2." },
    { st: "3.3.1.5", d: "exam", q: "Which vertical asymptotes does y = x/(x^2 - 4) have?", o: ["x = 2 only","x = 4 and x = -4","None","x = 2 and x = -2"], c: 3, e: "The denominator factorises to (x - 2)(x + 2), so it vanishes at both 2 and -2." },
  ],
};
