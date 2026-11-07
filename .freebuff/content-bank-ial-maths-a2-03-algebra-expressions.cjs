// OxfordAQA International A-Level Mathematics (9660) — A2, P2 Pure Maths.
// Topic 3.3.3 "Algebra and Expressions": 24 questions, 8 per tier, eight per
// statement.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-3-3",
  title: "Algebra and Expressions — Topic Questions",
  questions: [
    // 3.3.3.1 Algebraic fractions
    { st: "3.3.3.1", d: "check", q: "What must be true before algebraic fractions can be added or subtracted?", o: ["They must share a common denominator", "Their numerators must be equal", "Their denominators must be constants", "Their degrees must match"], c: 0, e: "Fractions only combine when the parts being counted are the same size, which means a common denominator." },
    { st: "3.3.3.1", d: "check", q: "How is an algebraic fraction simplified?", o: ["Subtract the denominator from the numerator","Factorise the top and bottom, then cancel common factors","Cancel the largest terms directly","Multiply both parts by the denominator"], c: 1, e: "Cancelling is only valid for factors, so both parts must be factorised before any cancellation." },
    { st: "3.3.3.1", d: "check", q: "Dividing by an algebraic fraction is equivalent to which operation?", o: ["Subtracting it from 1","Squaring it","Multiplying by its reciprocal","Multiplying by its denominator"], c: 2, e: "Turning the division into a multiplication by the flipped fraction is what makes the factors cancel." },
    { st: "3.3.3.1", d: "drill", q: "Simplify (x^2 - 4)/(x - 2).", o: ["x - 2","x^2 - 2","2x","x + 2"], c: 3, e: "The numerator factorises to (x - 2)(x + 2), and the factor x - 2 cancels with the denominator." },
    { st: "3.3.3.1", d: "drill", q: "Simplify (x^2 - 9)/(x^2 + 7x + 12).", o: ["(x - 3)/(x + 4)", "(x + 3)/(x + 4)", "(x - 3)/(x + 3)", "(x + 3)/(x - 4)"], c: 0, e: "The top is (x - 3)(x + 3) and the bottom is (x + 3)(x + 4), so only x + 3 cancels." },
    { st: "3.3.3.1", d: "drill", q: "Write 2x/(x + 3) + x/(x + 3) as a single fraction.", o: ["3/(x + 3)","3x/(x + 3)","3x^2/(x + 3)","2x^2/(x + 3)"], c: 1, e: "The denominators already match, so the numerators add directly." },
    { st: "3.3.3.1", d: "exam", q: "Write 1/(x + 1) - 1/(x - 1) as a single fraction.", o: ["-2x/((x + 1)(x - 1))","(2x)/((x + 1)(x - 1))","-2/((x + 1)(x - 1))","2/((x + 1)(x - 1))"], c: 2, e: "Over the common denominator the numerators become (x - 1) minus (x + 1), which is -2." },
    { st: "3.3.3.1", d: "exam", q: "Simplify ((x^2 - 1)/(x + 2)) divided by ((x - 1)/(x^2 + 4x + 4)).", o: ["(x - 1)(x + 2)","(x + 1)/(x + 2)","(x + 2)/(x + 1)","(x + 1)(x + 2)"], c: 3, e: "Multiplying by the reciprocal cancels one factor of x + 2 and the factor x - 1, leaving (x + 1)(x + 2)." },

    // 3.3.3.2 Polynomial division and the factor theorem
    { st: "3.3.3.2", d: "check", q: "According to the factor theorem, (x - a) is a factor of f(x) exactly when which is true?", o: ["f(a) = 0", "f(0) = a", "f(-a) = 0", "f(a) = a"], c: 0, e: "Substituting the value that makes the bracket zero must give zero remainder, which is what the theorem states." },
    { st: "3.3.3.2", d: "check", q: "When a cubic is divided by a linear factor, what is the degree of the remainder?", o: ["3","0, so the remainder is a constant","1","2"], c: 1, e: "The remainder must have lower degree than the divisor, so dividing by a linear expression leaves a constant." },
    { st: "3.3.3.2", d: "check", q: "What can be concluded when a polynomial division by (x - a) leaves remainder zero?", o: ["The polynomial has degree 2","The polynomial has no other roots","(x - a) is a factor of the polynomial","a is a root of the quotient"], c: 2, e: "Zero remainder is the definition of exact division, so the divisor is a factor." },
    { st: "3.3.3.2", d: "drill", q: "Divide x^3 - 2x^2 + x - 4 by (x - 2). What is the remainder?", o: ["2","0","-4","-2"], c: 3, e: "Evaluating at x = 2 gives 8 minus 8 plus 2 minus 4, which is -2." },
    { st: "3.3.3.2", d: "drill", q: "f(x) = x^3 + 2x^2 - 5x - 6. What is f(2)?", o: ["0", "2", "-4", "6"], c: 0, e: "Substituting 2 gives 8 plus 8 minus 10 minus 6, so x = 2 is a root and (x - 2) a factor." },
    { st: "3.3.3.2", d: "drill", q: "For f(x) = x^3 - 4x^2 + x + 6, which of these is a factor?", o: ["(x + 1)","(x - 2)","(x - 1)","(x + 2)"], c: 1, e: "Only x = 2 makes f zero, since the other candidates give non-zero values." },
    { st: "3.3.3.2", d: "exam", q: "Find k so that (x - 3) is a factor of x^3 - kx + 6.", o: ["k = 6","k = 3","k = 11","k = 9"], c: 2, e: "The factor theorem requires 27 minus 3k plus 6 to be zero, which solves to k = 11." },
    { st: "3.3.3.2", d: "exam", q: "Factorise 2x^3 + 3x^2 - 11x - 6 completely.", o: ["(x + 2)(2x - 1)(x - 3)","(x - 2)(x + 1)(2x + 3)","(x - 1)(2x + 3)(x + 2)","(x - 2)(2x + 1)(x + 3)"], c: 3, e: "x = 2 is a root, and dividing by x - 2 leaves 2x^2 + 7x + 3, which factorises into the other two brackets." },

    // 3.3.3.3 Partial fractions
    { st: "3.3.3.3", d: "check", q: "For distinct linear factors, what form does the partial fraction decomposition take?", o: ["A/(x - a) plus B/(x - b)", "A/(x - a) squared", "Ax + B over the product", "A alone"], c: 0, e: "Each distinct factor needs its own constant numerator over a single power of that factor." },
    { st: "3.3.3.3", d: "check", q: "What must a decomposition include for a repeated factor (x - a) squared?", o: ["A quadratic numerator","A term for each power, so A/(x - a) plus B/(x - a) squared","Only B/(x - a) squared","A single constant over the square"], c: 1, e: "Each power of the repeated factor can appear separately, so both terms are needed to cover every possibility." },
    { st: "3.3.3.3", d: "exam", q: "What must be done first when the algebraic fraction is improper?", o: ["Square the numerator","Ignore the degree","Divide to produce a polynomial part before splitting the remainder","Add the denominator to the numerator"], c: 2, e: "Partial fractions apply to a proper fraction, so polynomial division is needed to separate the whole part." },
    { st: "3.3.3.3", d: "drill", q: "(5x + 1)/((x - 1)(x + 2)) = A/(x - 1) + B/(x + 2). What is A?", o: ["3","1","5","2"], c: 3, e: "Substituting x = 1 into 5x + 1 = A(x + 2) + B(x - 1) gives 6 = 3A, so A is 2." },
    { st: "3.3.3.3", d: "drill", q: "For that second fraction, what value does the coefficient B take?", o: ["1","-1/2","1/2","3/2"], c: 2, e: "Substituting x = -2 gives -9 = -3B, so B is 3." },
    { st: "3.3.3.3", d: "exam", q: "(x + 4)/((x + 1)(x + 3)) equals A/(x + 1) + B/(x + 3). What is A?", o: ["4","3/2","1/2","2"], c: 1, e: "Substituting x = -1 into x + 4 = A(x + 3) gives 3 = 2A, so A is 3/2." },
    { st: "3.3.3.3", d: "exam", q: "Using the same second fraction, what is the value of B?", o: ["1/2", "3/2", "1", "-1/2"], c: 0, e: "Substituting x = -3 gives 1 = -2B, so B is -1/2, and the two terms must sum back to the original fraction." },
    { st: "3.3.3.3", d: "exam", q: "Express (x^2 + 1)/(x(x - 1)) in the form A + B/x + C/(x - 1).", o: ["1 + 1/x + 2/(x - 1)","x - 1/x + 2/(x - 1)","1 - 2/x + 1/(x - 1)","1 - 1/x + 2/(x - 1)"], c: 3, e: "Dividing gives a whole part of 1 and a remainder whose split is minus 1 over x plus 2 over x - 1." },
  ],
};
