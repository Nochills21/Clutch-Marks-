// OxfordAQA International A-Level Mathematics (9660) — A2, P2 Pure Maths.
// Topic 3.3.6 "Trigonometry": 24 questions, 8 per tier across five statements.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-3-6",
  title: "Trigonometry — Topic Questions",
  questions: [
    // 3.3.6.1 Reciprocal and inverse trigonometric functions
    { st: "3.3.6.1", d: "check", q: "The function sec theta is defined as which quotient?", o: ["1 divided by cos theta", "1 divided by sin theta", "1 divided by tan theta", "cos theta divided by sin theta"], c: 0, e: "Secant is the reciprocal of cosine, just as cosecant pairs with sine and cotangent with tangent." },
    { st: "3.3.6.1", d: "check", q: "The principal value of arcsin x lies in which interval?", o: ["Between 90 and 270 degrees","Between -90 and 90 degrees","Between 0 and 180 degrees","Between 0 and 360 degrees"], c: 1, e: "The inverse sine is defined on that range so that each input has exactly one output." },
    { st: "3.3.6.1", d: "drill", q: "Given that sin theta equals 3/5 for an acute angle, what is cosec theta?", o: ["4/5","5/4","5/3","3/5"], c: 2, e: "Cosecant is the reciprocal of sine, so flipping three fifths gives five thirds." },
    { st: "3.3.6.1", d: "drill", q: "Which expression is equivalent to 1 + tan squared theta?", o: ["cosec squared theta","cot squared theta","cos squared theta","sec squared theta"], c: 3, e: "Dividing the identity for sine squared plus cosine squared by cosine squared produces this result." },
    { st: "3.3.6.1", d: "exam", q: "Solve sec theta = 2 for theta between 0 and 360 degrees.", o: ["60 and 300 degrees", "60 and 120 degrees", "30 and 330 degrees", "120 and 240 degrees"], c: 0, e: "The equation means cos theta is one half, which holds at 60 degrees and at its reflection in 360." },

    // 3.3.6.2 Trigonometric identities
    { st: "3.3.6.2", d: "check", q: "Which identity links sine squared and cosine squared of the same angle?", o: ["Their sum equals 0","Their sum equals 1","Their difference equals 1","Their product equals 1"], c: 1, e: "This Pythagorean identity holds for every angle and underpins most trigonometric simplification." },
    { st: "3.3.6.2", d: "check", q: "tan theta can be written as which quotient?", o: ["1 over sin theta","sin theta times cos theta","sin theta over cos theta","cos theta over sin theta"], c: 2, e: "Tangent is the ratio of the opposite side to the adjacent side, which is sine over cosine." },
    { st: "3.3.6.2", d: "drill", q: "Simplify (1 - cos squared theta) divided by sin theta.", o: ["cos theta","tan theta","1","sin theta"], c: 3, e: "The numerator is sine squared theta, so dividing by sine theta leaves sine theta." },
    { st: "3.3.6.2", d: "drill", q: "Simplify sin squared theta multiplied by sec squared theta.", o: ["tan squared theta", "1", "cos squared theta", "cot squared theta"], c: 0, e: "Secant squared is one over cosine squared, and sine over cosine is tangent." },
    { st: "3.3.6.2", d: "exam", q: "Which expression is equal to (1 - cos squared theta) divided by (1 + sin theta)?", o: ["sin theta - 1","1 - sin theta","1 + sin theta","cos theta"], c: 1, e: "The numerator factorises as (1 - sin theta)(1 + sin theta), so the second bracket cancels." },

    // 3.3.6.3 Compound and double-angle formulae
    { st: "3.3.6.3", d: "check", q: "sin(A + B) expands to which expression?", o: ["cos A cos B - sin A sin B","sin A sin B + cos A cos B","sin A cos B + cos A sin B","sin A cos B - cos A sin B"], c: 2, e: "The compound angle formula adds the two mixed products; the cosine version has a minus sign instead." },
    { st: "3.3.6.3", d: "drill", q: "For an acute angle with sin A equal to 3/5 and cos A equal to 4/5, what is sin 2A?", o: ["12/25","7/25","3/4","24/25"], c: 3, e: "Doubling the product of sine and cosine gives twice twelve twenty-fifths, which is twenty-four twenty-fifths." },
    { st: "3.3.6.3", d: "drill", q: "Which expression gives cos 2A using only cos A?", o: ["2 cos squared A - 1", "1 - 2 cos squared A", "2 cos A - 1", "cos squared A - 1"], c: 0, e: "Substituting sine squared as one minus cosine squared turns the mixed form into this single-variable version." },
    { st: "3.3.6.3", d: "exam", q: "What is the exact value of sin 75 degrees?", o: ["root 2 divided by 2","(root 6 + root 2) divided by 4","(root 6 - root 2) divided by 4","(root 3 + 1) divided by 2"], c: 1, e: "Writing 75 as 45 plus 30 and applying the compound formula gives that surd expression." },
    { st: "3.3.6.3", d: "exam", q: "Given tan A equals 3/4 for an acute angle, what is tan 2A?", o: ["3/2","6/7","24/7","7/24"], c: 2, e: "The double angle formula gives three halves divided by seven sixteenths, which simplifies to twenty-four sevenths." },

    // 3.3.6.4 The R formula
    { st: "3.3.6.4", d: "check", q: "The expression 3 cos theta + 4 sin theta can be written as R cos(theta - alpha), where R equals what?", o: ["7","1","25","5"], c: 3, e: "R is the square root of the sum of the squares of the coefficients, so 9 plus 16 gives 25 and then 5." },
    { st: "3.3.6.4", d: "check", q: "What is the greatest value of 3 cos theta + 4 sin theta?", o: ["5", "7", "3", "4"], c: 0, e: "The combined cosine oscillates between plus and minus R, so its maximum is R." },
    { st: "3.3.6.4", d: "drill", q: "Writing 5 cos theta + 12 sin theta as R cos(theta - alpha), what is alpha to 1 decimal place?", o: ["112.6 degrees","67.4 degrees","22.6 degrees","45.0 degrees"], c: 1, e: "The angle satisfies tan alpha equal to twelve fifths, which is about 67.4 degrees." },
    { st: "3.3.6.4", d: "exam", q: "Writing sin theta + cos theta as R sin(theta + alpha), what are R and alpha?", o: ["R is root 2 and alpha is 90 degrees","R is 1 and alpha is 45 degrees","R is root 2 and alpha is 45 degrees","R is 2 and alpha is 45 degrees"], c: 2, e: "The coefficients are both 1, so R is root two and the phase shift is 45 degrees." },
    { st: "3.3.6.4", d: "exam", q: "Solve 3 cos theta + 4 sin theta = 5 for theta between 0 and 360 degrees.", o: ["53.1 and 306.9 degrees","53.1 and 126.9 degrees","No solutions","53.1 degrees only"], c: 3, e: "The left side reaches its maximum of 5 only where the combined cosine equals 1, which happens once in the interval." },

    // 3.3.6.5 Trigonometric equations
    { st: "3.3.6.5", d: "check", q: "How many solutions does sin theta = 0.5 have for theta between 0 and 360 degrees?", o: ["Two", "One", "Three", "Four"], c: 0, e: "The sine curve reaches one half twice in a full turn, at 30 degrees and at 150 degrees." },
    { st: "3.3.6.5", d: "drill", q: "Solve sin 2theta = 0.5 for theta between 0 and 180 degrees.", o: ["75 degrees only","15 and 75 degrees","30 and 150 degrees","15 degrees only"], c: 1, e: "Doubling the angle doubles the range, so the two solutions of the doubled angle halve to 15 and 75." },
    { st: "3.3.6.5", d: "exam", q: "Solve 2 sin squared theta - sin theta - 1 = 0 for theta between 0 and 360 degrees.", o: ["30, 150 and 270 degrees","90 only","90, 210 and 330 degrees","90 and 270 degrees"], c: 2, e: "Factorising in sine gives the values 1 and minus one half, and each contributes its own solutions in the range." },
    { st: "3.3.6.5", d: "exam", q: "Solve tan theta = 2 for theta between 0 and 720 degrees, giving all solutions to 1 decimal place.", o: ["63.4 and 243.4 degrees","63.4, 153.4, 243.4 and 333.4 degrees","63.4 degrees only","63.4, 243.4, 423.4 and 603.4 degrees"], c: 3, e: "Tangent repeats every 180 degrees, so the two solutions in the first turn repeat twice more across both turns." },
  ],
};
