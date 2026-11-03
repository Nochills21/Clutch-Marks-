// OxfordAQA International A-Level Mathematics (9660) — AS, P1.
// Topic 3.1.6 "Integration": 24 questions, 8 per tier across three statements.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-1-6",
  title: "Integration — Topic Questions",
  questions: [
    // 3.1.6.1 Basic indefinite integration
    { st: "3.1.6.1", d: "check", q: "Integrate 6x with respect to x.", o: ["6x^2 + c", "3x^2 + c", "6 + c", "x^3 + c"], c: 1, e: "Raise the power to 2 and divide by it: 6x^2/2 = 3x^2, plus the constant of integration." },
    { st: "3.1.6.1", d: "check", q: "What must always be added to an indefinite integral?", o: ["A constant of integration", "A coefficient", "A limit", "A derivative"], c: 0, e: "Every constant differentiates to zero, so an indefinite integral represents a family of curves and needs the + c." },
    { st: "3.1.6.1", d: "check", q: "Integrate x^3 with respect to x.", o: ["3x^2 + c", "x^4 + c", "x^4/4 + c", "4x^4 + c"], c: 2, e: "Increase the power to 4 and divide by 4, giving x^4/4 + c. Differentiating 3x^2 would go the wrong way." },
    { st: "3.1.6.1", d: "drill", q: "Integrate 4x^3 - 2x + 7 with respect to x.", o: ["12x^2 - 2 + c", "x^4 - x^2 + c", "4x^4 - x^2 + 7x + c", "x^4 - x^2 + 7x + c"], c: 3, e: "Integrating term by term gives x^4, -x^2 and 7x, plus c. Losing the 7x term or leaving a coefficient of 4 on x^4 both break the check by differentiation." },
    { st: "3.1.6.1", d: "drill", q: "Integrate 1/x^2 with respect to x.", o: ["ln x + c", "x^(-1) + c", "-1/x + c", "-2x^(-3) + c"], c: 2, e: "Write it as x^(-2), then raise the power to -1 and divide by -1, giving -x^(-1) = -1/x. Differentiating this returns 1/x^2." },
    { st: "3.1.6.1", d: "drill", q: "Integrate 3x^(1/2) with respect to x.", o: ["1.5x^(-1/2) + c", "2x^(3/2) + c", "1.5x^(3/2) + c", "6x^(3/2) + c"], c: 1, e: "Divide by the new power 3/2: 3 ÷ (3/2) = 2, so the result is 2x^(3/2) + c. Multiplying by the power instead differentiates." },
    { st: "3.1.6.1", d: "exam", q: "A curve has f'(x) = 2x and passes through (1, 4). Find f(x).", o: ["x^2 + 3", "x^2 + 4", "2x^2 + 2", "x^2 - 3"], c: 0, e: "Integrating gives x^2 + c, and substituting (1, 4) gives c = 3. Using the point's y value as c ignores the x^2 term." },
    { st: "3.1.6.1", d: "exam", q: "f'(x) = 6x^2 - 2 and f(1) = 5. Find f(2).", o: ["11", "21", "13", "17"], c: 3, e: "Integrating gives 2x^3 - 2x + c, and f(1) = c = 5, so f(2) = 16 - 4 + 5 = 17." },

    // 3.1.6.2 Definite integration
    { st: "3.1.6.2", d: "check", q: "A definite integral evaluates to which type of quantity?", o: ["A function of x", "A constant of integration", "A number", "A gradient"], c: 2, e: "The limits remove both the variable and the constant, leaving a single numerical value." },
    { st: "3.1.6.2", d: "check", q: "After integrating, how are the limits applied?", o: ["Upper limit value minus lower limit value", "The two limits added", "The limits are ignored", "The limits multiplied"], c: 0, e: "Substitute the upper limit, substitute the lower limit, and subtract the second from the first." },
    { st: "3.1.6.2", d: "drill", q: "Evaluate the integral of 2x from 0 to 3.", o: ["6", "9", "18", "3"], c: 1, e: "The integral is x^2, so the value is 9 - 0 = 9. Forgetting to square gives 6, which is the integrand at the limit." },
    { st: "3.1.6.2", d: "drill", q: "Evaluate the integral of 3x^2 from 1 to 2.", o: ["3", "9", "21", "7"], c: 3, e: "The integral is x^3, so the value is 8 - 1 = 7. Subtracting in the wrong order gives -7." },
    { st: "3.1.6.2", d: "drill", q: "Evaluate the integral of x from -1 to 1.", o: ["1", "2", "0", "-2"], c: 2, e: "The integral is x^2/2, giving 0.5 - 0.5 = 0. The negative and positive halves of the region cancel exactly." },
    { st: "3.1.6.2", d: "exam", q: "Evaluate the integral of (4x - 1) from 0 to 2.", o: ["4", "7", "6", "8"], c: 2, e: "The integral is 2x^2 - x, so the value is 8 - 2 = 6. Omitting the -x term leaves 8." },
    { st: "3.1.6.2", d: "exam", q: "Evaluate the integral of 1/x^2 from 1 to 2.", o: ["0.5", "1.5", "-0.5", "2"], c: 0, e: "The integral is -1/x, giving -0.5 + 1 = 0.5. Reversing the limits would give the negative of this." },
    { st: "3.1.6.2", d: "exam", q: "The integral of f from 0 to 4 is 10. What is the integral of f from 4 to 0?", o: ["10", "-10", "0", "40"], c: 1, e: "Swapping the limits negates the integral, so the answer is -10. The value of 10 applies only in the original direction." },

    // 3.1.6.3 Areas under curves
    { st: "3.1.6.3", d: "check", q: "How is the area between a curve, the x-axis and two vertical lines found?", o: ["By differentiating the curve", "By multiplying the coordinates", "By finding the gradient", "By definite integration"], c: 3, e: "The area is the definite integral of the function between the two x values, which is why integration is described as the reverse of differentiation." },
    { st: "3.1.6.3", d: "check", q: "If a curve lies below the x-axis over an interval, its definite integral is what?", o: ["Positive", "Negative", "Zero", "Undefined"], c: 1, e: "The integral accumulates signed area, so a region below the axis contributes a negative value." },
    { st: "3.1.6.3", d: "check", q: "Area is always which kind of quantity?", o: ["Positive", "Negative", "Imaginary", "Zero"], c: 0, e: "A physical area cannot be negative, so a negative integral means the region lies below the axis and its area is the modulus of that value." },
    { st: "3.1.6.3", d: "drill", q: "Find the area under y = x between x = 0 and x = 4.", o: ["4", "16", "8", "2"], c: 2, e: "The integral of x is x^2/2, evaluated from 0 to 4 gives 8. Multiplying the limits gives 16, which is not an area." },
    { st: "3.1.6.3", d: "drill", q: "Find the area under y = x^2 from x = 0 to x = 3.", o: ["27", "9", "3", "18"], c: 1, e: "Integrating gives x^3/3, and at x = 3 that is 9. The value 27 is the cube without dividing by 3." },
    { st: "3.1.6.3", d: "exam", q: "Find the area between y = x^2, the x-axis, and the lines x = -2 and x = 2.", o: ["8/3", "0", "4/3", "16/3"], c: 3, e: "The integral is x^3/3, giving 8/3 minus -8/3, which is 16/3. The two halves add rather than cancel because both lie above the axis." },
    { st: "3.1.6.3", d: "exam", q: "Find the area between y = 4 - x^2 and the x-axis.", o: ["32/3", "16/3", "8", "64/3"], c: 0, e: "The curve meets the axis at ±2, and the integral 4x - x^3/3 gives 32/3 over that interval." },
    { st: "3.1.6.3", d: "exam", q: "A region below the x-axis has a definite integral of -6. What is its area?", o: ["-6", "0", "6", "36"], c: 2, e: "Area is the modulus of the signed integral, so the region has area 6. Reporting -6 confuses signed area with physical area." },
  ],
};
