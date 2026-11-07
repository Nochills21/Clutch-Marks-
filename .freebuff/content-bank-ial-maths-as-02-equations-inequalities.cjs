// OxfordAQA International A-Level Mathematics (9660) — AS, P1.
// Topic 3.1.2 "Equations and Inequalities": 24 questions, 8 per tier, six per
// statement (two in each tier) so all four statements are tested.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-1-2",
  title: "Equations and Inequalities — Topic Questions",
  questions: [
    // 3.1.2.1 Quadratic equations and the discriminant
    { st: "3.1.2.1", d: "check", q: "How many distinct real roots does a quadratic have when its discriminant is negative?", o: ["Two", "None", "One repeated root", "Infinitely many"], c: 1, e: "A negative discriminant makes the square root in the formula imaginary, so there are no real roots at all." },
    { st: "3.1.2.1", d: "check", q: "What is the discriminant of 2x^2 + 3x - 5?", o: ["-31", "31", "49", "9"], c: 2, e: "b^2 - 4ac = 9 - 4(2)(-5) = 9 + 40 = 49. Losing the sign of the constant gives 9 - 40 instead." },
    { st: "3.1.2.1", d: "drill", q: "Solve 2x^2 - 7x + 3 = 0.", o: ["x = 3 or x = 0.5", "x = -3 or x = -0.5", "x = 3 or x = -0.5", "x = 1 or x = 1.5"], c: 0, e: "The discriminant is 49, so the roots are (7 ± 7)/4, giving 3 and 0.5. Both roots of this equation are positive because the product of the roots is positive." },
    { st: "3.1.2.1", d: "drill", q: "Find the values of k for which x^2 + kx + 16 = 0 has equal roots.", o: ["k = 8 only", "k = 4 only", "k = ±4", "k = ±8"], c: 3, e: "Equal roots need k^2 - 64 = 0, so k = 8 or k = -8. Reporting only the positive value loses one of the two answers." },
    { st: "3.1.2.1", d: "exam", q: "For which set of values of c does x^2 + 4x + c = 0 have two distinct real roots?", o: ["c greater than 4", "c equal to 4", "c less than 4", "c less than 16"], c: 2, e: "Two distinct roots need 16 - 4c to be positive, so 4c is less than 16 and c is less than 4. Setting the discriminant to zero would give the equal-roots case." },
    { st: "3.1.2.1", d: "exam", q: "A quadratic has discriminant -7. What can you conclude about its graph?", o: ["It crosses the x-axis twice", "It does not meet the x-axis", "It touches the x-axis once", "It passes through the origin"], c: 1, e: "With no real roots the curve never reaches y = 0, so it stays entirely above or entirely below the x-axis depending on the sign of a." },

    // 3.1.2.2 Simultaneous equations
    { st: "3.1.2.2", d: "check", q: "Solve the simultaneous equations x + y = 7 and x - y = 3.", o: ["x = 3, y = 4", "x = 7, y = 0", "x = 2, y = 5", "x = 5, y = 2"], c: 3, e: "Adding the equations gives 2x = 10, so x = 5 and y = 2. Substituting back into either equation confirms the pair." },
    { st: "3.1.2.2", d: "check", q: "Which operation eliminates y from 2x + 3y = 12 and 4x - 3y = 6?", o: ["Add the two equations", "Subtract the first from the second", "Multiply the first by 4", "Divide the second by 2"], c: 0, e: "The y terms are +3y and -3y, so adding cancels them and leaves 6x = 18. Subtracting would double the y term instead of removing it." },
    { st: "3.1.2.2", d: "drill", q: "Solve 3x + 2y = 12 and x - 2y = 4.", o: ["x = 2, y = 3", "x = 4, y = 0", "x = 0, y = 6", "x = 3, y = 1.5"], c: 1, e: "Adding eliminates y and gives 4x = 16, so x = 4. Substituting into x - 2y = 4 gives 2y = 0, so y = 0." },
    { st: "3.1.2.2", d: "drill", q: "Solve the simultaneous equations y = x + 1 and y = x^2 - 1.", o: ["x = 2 or x = 1", "x = -2 or x = 1", "x = 2 or x = -1", "x = 3 or x = 0"], c: 2, e: "Setting the two expressions for y equal gives x^2 - x - 2 = 0, which factorises to (x - 2)(x + 1). The corresponding y values are 3 and 0." },
    { st: "3.1.2.2", d: "exam", q: "Two numbers have a sum of 23 and a difference of 5. What is the larger number?", o: ["14", "18", "9", "12"], c: 0, e: "The equations a + b = 23 and a - b = 5 add to 2a = 28, so the larger number is 14 and the smaller is 9." },
    { st: "3.1.2.2", d: "exam", q: "For which value of k does the pair y = 2x + k and y = x^2 have exactly one solution?", o: ["k = 1", "k = 0", "k = -2", "k = -1"], c: 3, e: "Substituting gives x^2 - 2x - k = 0, and one solution means the discriminant is zero: 4 + 4k = 0, so k = -1." },

    // 3.1.2.3 Polynomial equations
    { st: "3.1.2.3", d: "check", q: "If (x - 2) is a factor of a cubic, which value of x is a root?", o: ["x = -2", "x = 0", "x = 2", "x = 4"], c: 2, e: "A factor of (x - 2) means the value at x = 2 is zero, so 2 is a root. The sign inside the bracket is what decides the root." },
    { st: "3.1.2.3", d: "check", q: "How many roots does a polynomial equation of degree 3 have at most?", o: ["1", "2", "4", "3"], c: 3, e: "A polynomial of degree n has at most n roots, so a cubic has at most three, counting repeated roots separately." },
    { st: "3.1.2.3", d: "drill", q: "Solve the equation x^3 - 4x = 0, giving every real root.", o: ["x = 0 only", "x = 0, 2 or -2", "x = 2 or -2", "x = 4 or -4"], c: 1, e: "Factorise as x(x - 2)(x + 2) = 0, giving x = 0, 2 and -2. Dividing by x first would lose the root at zero." },
    { st: "3.1.2.3", d: "drill", q: "Given f(x) = x^3 - 7x + 6 and f(1) = 0, factorise f(x) fully.", o: ["(x - 1)(x - 2)(x + 3)", "(x + 1)(x - 2)(x - 3)", "(x - 1)(x + 2)(x + 3)", "(x - 1)(x - 2)(x - 3)"], c: 0, e: "Dividing by (x - 1) leaves x^2 + x - 6, which factorises to (x + 3)(x - 2). Expanding the choice checks that the constant term comes back as 6." },
    { st: "3.1.2.3", d: "exam", q: "The equation x^3 + ax^2 + bx + 6 = 0 has roots 1, 2 and 3. Find a + b.", o: ["6", "11", "-5", "5"], c: 3, e: "The sum of the roots is 6, so a = -6. The sum of pairwise products is 11, so b = 11, and a + b = 5. Mixing up the signs of the coefficient relations is the usual error." },
    { st: "3.1.2.3", d: "exam", q: "How many real roots does x^4 + 3x^2 + 2 = 0 have?", o: ["4", "0", "2", "1"], c: 1, e: "Let u = x^2: then u^2 + 3u + 2 = 0 gives u = -1 or u = -2. A square cannot be negative, so there are no real roots." },

    // 3.1.2.4 Linear and quadratic inequalities
    { st: "3.1.2.4", d: "check", q: "Solve the inequality 3x - 5 is less than 7.", o: ["x is less than 4", "x is greater than 4", "x is less than 12", "x is greater than 12"], c: 0, e: "Add 5 to both sides to get 3x is less than 12, then divide by 3 for x is less than 4. Dividing by a positive number keeps the direction." },
    { st: "3.1.2.4", d: "check", q: "When you multiply both sides of an inequality by a negative number, what happens to the inequality sign?", o: ["It stays the same", "It becomes an equals sign", "It reverses", "It disappears"], c: 2, e: "Multiplying by a negative reverses the direction, which is why solving -2x is less than 6 gives x is greater than -3." },
    { st: "3.1.2.4", d: "drill", q: "Solve x^2 - 5x + 6 is less than 0.", o: ["x is less than 2 or x is greater than 3", "x is greater than 3", "x is less than 2", "x is between 2 and 3"], c: 3, e: "The expression factorises as (x - 2)(x - 3). A positive quadratic dips below zero between its roots, so the solution is the interval between 2 and 3." },
    { st: "3.1.2.4", d: "drill", q: "Solve the inequality 2x + 1 is at least 9.", o: ["x is at least 5", "x is at least 4", "x is at most 4", "x is at most 5"], c: 1, e: "Subtract 1 to get 2x at least 8, then halve: x is at least 4. The boundary stays included because the inequality is not strict." },
    { st: "3.1.2.4", d: "exam", q: "Find the values of x for which x^2 is less than 4x.", o: ["x is between -4 and 0", "x is greater than 4", "x is between 0 and 4", "x is less than 0"], c: 2, e: "Rearrange to x^2 - 4x is less than 0, which is x(x - 4) less than 0. The product of a negative and a positive is negative only between the roots, so 0 is less than x is less than 4." },
    { st: "3.1.2.4", d: "exam", q: "The inequality x^2 + 2x + k is greater than 0 for all real x. What is the condition on k?", o: ["k is greater than 1", "k is less than 1", "k is greater than 4", "k equals 1"], c: 0, e: "An upward quadratic is always positive when it has no real roots, so 4 - 4k is negative, giving k greater than 1." },
  ],
};
