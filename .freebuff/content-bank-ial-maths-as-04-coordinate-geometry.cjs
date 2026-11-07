// OxfordAQA International A-Level Mathematics (9660) — AS, P1.
// Topic 3.1.4 "Coordinate Geometry": 24 questions, 8 per tier, twelve per
// statement because the topic has two.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-1-4",
  title: "Coordinate Geometry — Topic Questions",
  questions: [
    // 3.1.4.1 Straight-line graphs and gradients
    { st: "3.1.4.1", d: "check", q: "What is the gradient of the line y = 3x - 7?", o: ["3", "-7", "7", "-3"], c: 0, e: "In y = mx + c the gradient is the coefficient of x, so it is 3. The -7 is the y-intercept, not the gradient." },
    { st: "3.1.4.1", d: "check", q: "What is the gradient of the line through (1, 2) and (4, 11)?", o: ["1/3", "9", "3", "-3"], c: 2, e: "Gradient is the change in y over the change in x: (11 - 2)/(4 - 1) = 9/3 = 3. Inverting the fraction gives 1/3." },
    { st: "3.1.4.1", d: "check", q: "In the equation y = mx + c, what does c represent?", o: ["The gradient", "The y-intercept", "The x-intercept", "The angle of slope"], c: 1, e: "Setting x = 0 leaves y = c, so c is where the line crosses the y-axis." },
    { st: "3.1.4.1", d: "check", q: "A line with gradient 0 is which kind of line?", o: ["Vertical", "Diagonal", "Through the origin", "Horizontal"], c: 3, e: "No change in y as x increases means the line is horizontal. A vertical line has an undefined gradient instead." },
    { st: "3.1.4.1", d: "drill", q: "Find the equation of the line with gradient 2 passing through (1, 5).", o: ["y = 2x + 5", "y = 2x - 3", "y = 2x + 3", "y = 5x + 2"], c: 2, e: "Using y - 5 = 2(x - 1) gives y = 2x + 3. Substituting (1, 5) back into the answer checks the constant term." },
    { st: "3.1.4.1", d: "drill", q: "Find the gradient of the line 4x + 2y = 10.", o: ["-2", "2", "-4", "0.5"], c: 0, e: "Rearranging gives y = -2x + 5, so the gradient is -2. Reading the coefficient of x before dividing by 2 is the common slip." },
    { st: "3.1.4.1", d: "drill", q: "Find the midpoint of (2, -3) and (8, 5).", o: ["(10, 2)", "(3, 4)", "(6, 8)", "(5, 1)"], c: 3, e: "The midpoint averages the coordinates: ((2 + 8)/2, (-3 + 5)/2) = (5, 1). Adding without halving gives the endpoint-style answer." },
    { st: "3.1.4.1", d: "drill", q: "Find the distance between (1, 2) and (4, 6).", o: ["7", "5", "25", "4"], c: 1, e: "The differences are 3 and 4, so the distance is the square root of 9 + 16 = 25, which is 5. Forgetting the square root gives 25." },
    { st: "3.1.4.1", d: "exam", q: "A line passes through (0, -1) and (3, 5). What is its equation?", o: ["y = 3x - 1", "y = 2x - 1", "y = 2x + 1", "y = -2x - 1"], c: 1, e: "The gradient is (5 + 1)/3 = 2 and the intercept is given as -1, so y = 2x - 1. Using the y-intercept as the gradient gives a different line." },
    { st: "3.1.4.1", d: "exam", q: "Where does the line y = 5 - 2x cross the x-axis?", o: ["x = 5", "x = -2.5", "x = 0.4", "x = 2.5"], c: 3, e: "Setting y = 0 gives 2x = 5, so x = 2.5. Dividing the constant by the gradient without changing the sign is the usual error." },
    { st: "3.1.4.1", d: "exam", q: "A(1, 1) and B(5, 9) are two points. C divides AB in the ratio 1:3. Find C.", o: ["(3, 5)", "(4, 7)", "(2, 3)", "(1.5, 2)"], c: 2, e: "C is one quarter of the way from A to B: (1 + 1, 1 + 2) = (2, 3). Using the ratio the other way round places C nearer B." },
    { st: "3.1.4.1", d: "exam", q: "A line with gradient 0.5 passes through (4, 1). What is its y-intercept?", o: ["-1", "1", "3", "-3"], c: 0, e: "Substituting into y = mx + c gives 1 = 2 + c, so c = -1. Adding instead of subtracting the product is the likely mistake." },

    // 3.1.4.2 Parallel and perpendicular lines
    { st: "3.1.4.2", d: "check", q: "Parallel lines have gradients that are what?", o: ["Negative reciprocals", "Equal", "Always positive", "Zero"], c: 1, e: "Parallel lines never meet, which requires the same gradient. Negative reciprocals belong to perpendicular lines." },
    { st: "3.1.4.2", d: "check", q: "What is the gradient of a line perpendicular to one with gradient 3?", o: ["-1/3", "1/3", "3", "-3"], c: 0, e: "Perpendicular gradients multiply to -1, so the answer is the negative reciprocal -1/3. Changing only the sign is the common slip." },
    { st: "3.1.4.2", d: "check", q: "What is the product of the gradients of two perpendicular lines?", o: ["0", "1", "-1", "Infinity"], c: 2, e: "Perpendicularity means the gradients multiply to -1, which is why each is the negative reciprocal of the other." },
    { st: "3.1.4.2", d: "check", q: "Which line is parallel to y = 4x + 1?", o: ["y = -4x + 2", "y = 0.25x + 5", "y = -0.25x", "y = 4x - 9"], c: 3, e: "A parallel line needs the same gradient of 4, and only the last option has it. The constant term does not affect parallelism." },
    { st: "3.1.4.2", d: "drill", q: "Find the equation of the line parallel to y = 3x + 2 through (1, 1).", o: ["y = 3x + 1", "y = -1/3x + 4", "y = 3x + 4", "y = 3x - 2"], c: 3, e: "Parallel means gradient 3, so y - 1 = 3(x - 1) gives y = 3x - 2. Substitute (1, 1) to check the constant." },
    { st: "3.1.4.2", d: "drill", q: "Find the equation of the line perpendicular to y = 2x through (4, 1).", o: ["y = 2x - 7", "y = -0.5x + 3", "y = -2x + 9", "y = 0.5x - 1"], c: 1, e: "The perpendicular gradient is -0.5, so y - 1 = -0.5(x - 4) gives y = -0.5x + 3. Keeping the original gradient produces a parallel line instead." },
    { st: "3.1.4.2", d: "drill", q: "The line through (0, 5) perpendicular to y = -4x + 1 has which gradient?", o: ["1/4", "-4", "4", "-1/4"], c: 0, e: "The negative reciprocal of -4 is 1/4. Negating without inverting gives 4, which is the wrong transformation." },
    { st: "3.1.4.2", d: "drill", q: "Are the lines 2x + 3y = 6 and 3x - 2y = 7 parallel, perpendicular, or neither?", o: ["Parallel", "Neither", "Perpendicular", "The same line"], c: 2, e: "The gradients are -2/3 and 3/2, whose product is -1, so the lines are perpendicular. Comparing intercepts would say nothing about the angle." },
    { st: "3.1.4.2", d: "exam", q: "Line l has gradient -3/4. What is the gradient of the line perpendicular to l?", o: ["-4/3", "3/4", "4/3", "-3/4"], c: 2, e: "Invert and negate: the negative reciprocal of -3/4 is 4/3. Inverting without negating leaves the sign wrong." },
    { st: "3.1.4.2", d: "exam", q: "Find the perpendicular bisector of the segment joining (0, 0) and (6, 4).", o: ["y = 2/3x + 2", "y = -2/3x + 4", "y = 3/2x - 2", "y = -3/2x + 6.5"], c: 3, e: "The midpoint is (3, 2) and the segment's gradient is 2/3, so the perpendicular gradient is -3/2, giving y = -3/2x + 6.5." },
    { st: "3.1.4.2", d: "exam", q: "Line p is y = 5x - 2. Line q passes through (5, 3) and is perpendicular to p. What is the equation of q?", o: ["y = -0.2x + 4", "y = 5x - 22", "y = 0.2x + 2", "y = -5x + 28"], c: 0, e: "The perpendicular gradient is -1/5, so y - 3 = -0.2(x - 5) gives y = -0.2x + 4. Reusing the gradient of p gives a parallel line." },
    { st: "3.1.4.2", d: "exam", q: "A(0, 0), B(2, 2) and C(4, 0) form which kind of triangle?", o: ["Equilateral", "Right-angled isosceles", "Right-angled scalene", "Isosceles without a right angle"], c: 1, e: "AB and BC have gradients 1 and -1, so the angle at B is a right angle, and AB equals BC in length, making the triangle right-angled isosceles." },
  ],
};
