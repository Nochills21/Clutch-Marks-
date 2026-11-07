// OxfordAQA International A-Level Mathematics (9660) — A2, P2 Pure Maths.
// Topic 3.3.8 "Differentiation": 24 questions, 8 per tier across five statements.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-3-8",
  title: "Differentiation — Topic Questions",
  questions: [
    // 3.3.8.1 Product, quotient and chain rules
    { st: "3.3.8.1", d: "check", q: "The product rule states that the derivative of uv is which expression?", o: ["u dv/dx plus v du/dx", "u du/dx plus v dv/dx", "u dv/dx minus v du/dx", "uv times du/dx"], c: 0, e: "Each factor is differentiated in turn while the other is held constant, and the two contributions are added." },
    { st: "3.3.8.1", d: "check", q: "The quotient rule gives the derivative of u/v as which expression?", o: ["du/dx divided by dv/dx","(v du/dx - u dv/dx) divided by v squared","(u dv/dx - v du/dx) divided by v squared","(v du/dx + u dv/dx) divided by v"], c: 1, e: "The denominator is squared and the subtraction order matters, because the rule is not symmetric." },
    { st: "3.3.8.1", d: "drill", q: "Differentiate y = x squared times e to the power x.", o: ["x squared e to the x","e to the x times (x squared - 2x)","e to the x times (x squared + 2x)","2x e to the x"], c: 2, e: "The product rule gives 2x e to the x plus x squared e to the x, which factorises with the exponential outside." },
    { st: "3.3.8.1", d: "drill", q: "Differentiate y = (x + 1)/(x - 1).", o: ["2 divided by (x - 1) squared","1 divided by (x - 1) squared","-1 divided by (x - 1)","-2 divided by (x - 1) squared"], c: 3, e: "The quotient rule gives (x - 1) minus (x + 1) over the squared denominator, which is minus 2." },
    { st: "3.3.8.1", d: "exam", q: "Differentiate y = (3x + 1) to the power 5.", o: ["15(3x + 1) to the power 4", "5(3x + 1) to the power 4", "15(3x + 1) to the power 5", "3(3x + 1) to the power 4"], c: 0, e: "The chain rule multiplies the outer derivative by the inner derivative of 3, giving 15 in front." },

    // 3.3.8.2 Implicit differentiation
    { st: "3.3.8.2", d: "check", q: "When differentiating an equation implicitly, what must be done to a term in y?", o: ["Divide it by dx","Differentiate it and multiply by dy/dx","Treat it as a constant","Differentiate it only"], c: 1, e: "Because y depends on x, the chain rule attaches a factor of dy/dx to every differentiated y term." },
    { st: "3.3.8.2", d: "drill", q: "For x squared + y squared = 25, what is dy/dx?", o: ["-y/x","-2x/2y squared","-x/y","x/y"], c: 2, e: "Differentiating gives 2x plus 2y dy/dx equal to zero, so the gradient is minus x over y." },
    { st: "3.3.8.2", d: "drill", q: "What is the gradient of x squared + y squared = 25 at the point (3, 4)?", o: ["3/4","-4/3","4/3","-3/4"], c: 3, e: "Substituting the coordinates into minus x over y gives minus three quarters." },
    { st: "3.3.8.2", d: "exam", q: "For x squared + xy = 6, what is the value of dy/dx at the point (2, 1)?", o: ["-5/2", "-2/5", "5/2", "-3"], c: 0, e: "Differentiating gives 2x plus y plus x dy/dx equal to zero, and substituting gives minus five halves." },
    { st: "3.3.8.2", d: "exam", q: "For x squared + y squared = 25, what is the equation of the tangent at (3, 4)?", o: ["x + y = 7","3x + 4y = 25","4x + 3y = 25","3x - 4y = 25"], c: 1, e: "The gradient is minus three quarters, and the tangent rearranges to the neat form 3x plus 4y equals 25." },

    // 3.3.8.3 Parametric differentiation
    { st: "3.3.8.3", d: "check", q: "For a curve given parametrically, dy/dx equals which ratio?", o: ["dy/dt multiplied by dx/dt","dt/dx divided by dt/dy","dy/dt divided by dx/dt","dx/dt divided by dy/dt"], c: 2, e: "The chain rule converts the parameter derivatives into a gradient in x and y." },
    { st: "3.3.8.3", d: "drill", q: "For x = t squared and y = t cubed, what is dy/dx at t = 3?", o: ["3","2","9","4.5"], c: 3, e: "The ratio is 3t squared over 2t, which is 3t/2, so at t = 3 it is 4.5." },
    { st: "3.3.8.3", d: "drill", q: "For x = 2t and y = t squared - 1, what is dy/dx at t = 3?", o: ["3", "2", "6", "1.5"], c: 0, e: "The derivatives are 2t and 2, so the gradient is t, which is 3 at that value." },
    { st: "3.3.8.3", d: "exam", q: "For x = cos t and y = sin 2t, what is dy/dx at t = 0?", o: ["1","2","0","-2"], c: 1, e: "The ratio is 2 cos 2t over minus sin t, and at t = 0 that is 2 divided by 0, so the tangent is vertical there." },
    { st: "3.3.8.3", d: "exam", q: "For x = e to the t and y = t squared, what is dy/dx at t = 1?", o: ["1/e","e/2","2/e","2e"], c: 2, e: "The derivatives are e to the t and 2t, so the gradient is 2 over e at that point." },

    // 3.3.8.4 Derivatives of trigonometric, exponential and logarithmic functions
    { st: "3.3.8.4", d: "check", q: "What is the derivative of e to the power 2x?", o: ["e to the power 2x","2x e to the power 2x","e to the power 2","2 e to the power 2x"], c: 3, e: "The chain rule brings down the inner derivative of 2 as a multiplier." },
    { st: "3.3.8.4", d: "check", q: "What is the derivative of ln x?", o: ["1/x", "ln x", "x", "1 divided by x squared"], c: 0, e: "The natural logarithm has the reciprocal as its derivative, which is why it appears when integrating 1/x." },
    { st: "3.3.8.4", d: "drill", q: "Differentiate y = x ln x.", o: ["1/x","ln x + 1","ln x","1 + x"], c: 1, e: "The product rule gives ln x plus x times one over x, and the second term simplifies to 1." },
    { st: "3.3.8.4", d: "check", q: "What is the derivative of tan x?", o: ["cot x","cos squared x","sec squared x","sec x tan x"], c: 2, e: "Differentiating sine over cosine and simplifying with the Pythagorean identity gives secant squared." },
    { st: "3.3.8.4", d: "exam", q: "Differentiate y = ln(3x + 2).", o: ["1 divided by (3x + 2)","3 ln(3x + 2)","1 divided by 3(3x + 2)","3 divided by (3x + 2)"], c: 3, e: "The chain rule multiplies the reciprocal of the inside by the inner derivative of 3." },

    // 3.3.8.5 Tangents and normals
    { st: "3.3.8.5", d: "check", q: "What is the gradient of the normal to a curve at a point where the tangent has gradient m?", o: ["-1/m", "m", "1/m", "-m"], c: 0, e: "The normal is perpendicular to the tangent, and perpendicular gradients multiply to minus one." },
    { st: "3.3.8.5", d: "drill", q: "What is the equation of the tangent to y = x squared at (3, 9)?", o: ["y = 9x - 18","y = 6x - 9","y = 6x + 9","y = 3x - 9"], c: 1, e: "The gradient there is 6, and substituting the point into the straight-line form gives the constant minus 9." },
    { st: "3.3.8.5", d: "exam", q: "What is the equation of the normal to y = x cubed at x = 1?", o: ["y = -3x + 4","y = x/3 + 2/3","y = -x/3 + 4/3","y = 3x - 2"], c: 2, e: "The tangent gradient is 3, so the normal has gradient minus one third through the point (1, 1)." },
    { st: "3.3.8.5", d: "exam", q: "What is the equation of the tangent to y = e to the power x at x = 0?", o: ["y = x","y = e x + 1","y = x - 1","y = x + 1"], c: 3, e: "The point is (0, 1) and the gradient there is 1, so the tangent is the line with intercept 1." },
  ],
};
