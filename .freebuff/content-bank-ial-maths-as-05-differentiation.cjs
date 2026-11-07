// OxfordAQA International A-Level Mathematics (9660) — AS, P1.
// Topic 3.1.5 "Differentiation": 24 questions, 8 per tier across three
// statements (3 / 3 / 2 in the check tier, and so on).
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-1-5",
  title: "Differentiation — Topic Questions",
  questions: [
    // 3.1.5.1 Basic differentiation
    { st: "3.1.5.1", d: "check", q: "Differentiate y = 5x^3 with respect to x.", o: ["15x^2", "5x^2", "15x^4", "3x^5"], c: 0, e: "Multiply by the power and reduce it by one: 5 × 3 gives 15 and the power falls to 2. Leaving the power unchanged gives 5x^2." },
    { st: "3.1.5.1", d: "check", q: "Differentiate y = 7x.", o: ["7x", "7", "0", "x"], c: 1, e: "A linear term differentiates to its coefficient, so the derivative is 7. Differentiating 7x to 0 confuses it with a constant." },
    { st: "3.1.5.1", d: "check", q: "What is the derivative of a constant?", o: ["The constant itself", "1", "0", "Undefined"], c: 2, e: "A constant has no rate of change, so its derivative is zero. This is why the constant term disappears when you differentiate." },
    { st: "3.1.5.1", d: "drill", q: "Differentiate y = 4x^3 - 6x + 2.", o: ["4x^2 - 6", "12x^2 - 6x", "12x^3 - 6", "12x^2 - 6"], c: 3, e: "Differentiate term by term: 12x^2, then -6, and the constant 2 vanishes. Keeping an x on the -6 term is the usual mistake." },
    { st: "3.1.5.1", d: "drill", q: "Differentiate y = 2x^(1/2).", o: ["4x^(1/2)", "x^(-1/2)", "x^(3/2)", "2x^(-1/2)"], c: 1, e: "Bring down the half and subtract one from the power: 2 × 1/2 = 1 and 1/2 - 1 = -1/2, giving x^(-1/2)." },
    { st: "3.1.5.1", d: "drill", q: "Differentiate y = 3/x.", o: ["-3x^(-2)", "3x^(-2)", "-3x^(-1)", "-1/(3x^2)"], c: 0, e: "Write 3/x as 3x^(-1), then multiply by -1 and lower the power, giving -3x^(-2). Dropping the minus sign is the common error." },
    { st: "3.1.5.1", d: "exam", q: "Find the gradient of the curve y = x^3 - 3x at x = 2.", o: ["3", "6", "12", "9"], c: 3, e: "The derivative is 3x^2 - 3, and substituting 2 gives 12 - 3 = 9. Using the original expression instead of the derivative gives 2." },
    { st: "3.1.5.1", d: "exam", q: "Find the coordinates of the point where y = x^2 - 6x has gradient 0.", o: ["(0, 0)", "(6, 0)", "(3, -9)", "(3, 9)"], c: 2, e: "Set 2x - 6 = 0 to get x = 3, then substitute to find y = -9. Reporting x without the y coordinate is incomplete." },

    // 3.1.5.2 Tangents and normals
    { st: "3.1.5.2", d: "check", q: "The tangent to a curve at a point has the same what as the curve there?", o: ["y-intercept", "Gradient", "Area", "Length"], c: 1, e: "The tangent touches the curve and shares its gradient at that point, which is what the derivative measures." },
    { st: "3.1.5.2", d: "check", q: "The normal to a curve is perpendicular to which line?", o: ["The x-axis", "The y-axis", "The chord", "The tangent"], c: 3, e: "The normal is defined as perpendicular to the tangent at the point of contact, so its gradient is the negative reciprocal." },
    { st: "3.1.5.2", d: "drill", q: "The gradient of a tangent is 4. What is the gradient of the normal?", o: ["-1/4", "1/4", "4", "-4"], c: 0, e: "The normal's gradient is the negative reciprocal of the tangent's, so -1/4. Negating alone gives -4, which is not perpendicular." },
    { st: "3.1.5.2", d: "drill", q: "Find the gradient of the tangent to y = x^2 at x = 3.", o: ["3", "9", "6", "2"], c: 2, e: "The derivative is 2x, so at x = 3 the gradient is 6. Substituting into the original gives 9, which is the y value rather than the slope." },
    { st: "3.1.5.2", d: "drill", q: "Find the equation of the tangent to y = x^2 at (2, 4).", o: ["y = 2x", "y = 4x - 4", "y = 4x + 4", "y = -0.25x + 4.5"], c: 1, e: "The gradient at x = 2 is 4, so y - 4 = 4(x - 2) gives y = 4x - 4. Using the point's coordinates as the gradient is the common slip." },
    { st: "3.1.5.2", d: "exam", q: "Find the equation of the normal to y = x^2 at (2, 4).", o: ["y = 4x - 4", "y = -4x + 12", "y = -0.25x + 4.5", "y = 0.25x + 3.5"], c: 2, e: "The tangent gradient is 4, so the normal's is -0.25, giving y - 4 = -0.25(x - 2). Reusing the tangent gradient would produce the tangent itself." },
    { st: "3.1.5.2", d: "exam", q: "What is the gradient of the normal to y = x^3 at (1, 1)?", o: ["3", "-3", "1/3", "-1/3"], c: 3, e: "The derivative 3x^2 gives a tangent gradient of 3 at x = 1, so the normal's gradient is -1/3." },
    { st: "3.1.5.2", d: "exam", q: "At which point does the tangent to y = x^2 - 4x + 1 have gradient 2?", o: ["(3, -2)", "(1, -2)", "(2, -3)", "(3, 4)"], c: 0, e: "Setting 2x - 4 = 2 gives x = 3, and substituting returns y = -2. Solving 2x - 4 = 0 instead finds the stationary point." },

    // 3.1.5.3 Stationary points, optimisation and second derivatives
    { st: "3.1.5.3", d: "check", q: "A stationary point occurs where the derivative is what?", o: ["1", "Undefined", "0", "Negative"], c: 2, e: "At a stationary point the curve is momentarily flat, so the gradient and therefore the derivative is zero." },
    { st: "3.1.5.3", d: "check", q: "If the second derivative is positive at a stationary point, what kind of point is it?", o: ["A minimum", "A maximum", "A point of inflection", "Not stationary"], c: 0, e: "A positive second derivative means the gradient is increasing through zero, which is the shape of a minimum." },
    { st: "3.1.5.3", d: "check", q: "What is the second derivative of y = x^3?", o: ["3x", "x^2", "6", "6x"], c: 3, e: "The first derivative is 3x^2, and differentiating again gives 6x. Answering 3x stops after one differentiation." },
    { st: "3.1.5.3", d: "drill", q: "Find the stationary point of y = x^2 - 8x + 3.", o: ["(4, 13)", "(4, -13)", "(-4, 51)", "(8, 3)"], c: 1, e: "Setting 2x - 8 = 0 gives x = 4, and substituting returns -13. A sign error when substituting produces the positive value." },
    { st: "3.1.5.3", d: "drill", q: "y = x^3 - 3x is stationary at x = 1 and x = -1. Which is the maximum?", o: ["x = 1", "Both are maxima", "Neither is a maximum", "x = -1"], c: 3, e: "The second derivative is 6x, which is -6 at x = -1, so that point is the maximum. At x = 1 it is positive, giving the minimum." },
    { st: "3.1.5.3", d: "exam", q: "A rectangle has a perimeter of 20 cm. What is its maximum area?", o: ["25 cm^2", "20 cm^2", "50 cm^2", "100 cm^2"], c: 0, e: "With length plus width equal to 10, the area l(10 - l) is greatest when l = 5, giving 25 square centimetres." },
    { st: "3.1.5.3", d: "exam", q: "How many stationary points does y = x^3 - 6x^2 + 9x have?", o: ["1", "3", "2", "0"], c: 2, e: "The derivative 3x^2 - 12x + 9 factorises to 3(x - 1)(x - 3), so there are two stationary points, at x = 1 and x = 3." },
    { st: "3.1.5.3", d: "exam", q: "y = x^4 - 2x^2 has stationary points at x = 0 and x = ±1. What is the nature of the point at x = 0?", o: ["Minimum", "Maximum", "Point of inflection", "Cannot be determined"], c: 1, e: "The second derivative 12x^2 - 4 equals -4 at x = 0, so the point is a maximum. The ±1 points have a positive second derivative." },
  ],
};
