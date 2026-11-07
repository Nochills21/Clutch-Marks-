// OxfordAQA International A-Level Mathematics (9660) — AS, P1 Pure Maths.
// Topic 3.1.1 "Algebra and Expressions" — recall deck.
//
// 40 cards at the estate's bar, ten per area of the topic. The card tag uses the
// three-part section code (3.1.1) because the deck seeder's tag validator accepts
// at most three parts, and it names the topic's own specification section.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  specCode: "9660",
  topicSlug: "3-1-1",
  setTitle: "Algebra and Expressions — Key Terms & Definitions",
  cards: [
    // Indices and surds
    { t: "3.1.1", f: "Index law for multiplying powers of the same base", b: "a^m × a^n = a^(m+n): add the indices and keep the base unchanged." },
    { t: "3.1.1", f: "Index law for dividing powers of the same base", b: "a^m ÷ a^n = a^(m-n): subtract the indices and keep the base." },
    { t: "3.1.1", f: "What a negative index means", b: "a^(-n) = 1/a^n, so a negative index is a reciprocal and never a negative value." },
    { t: "3.1.1", f: "What a fractional index means", b: "a^(1/n) is the nth root of a, and a^(m/n) is that root raised to the power m." },
    { t: "3.1.1", f: "Value of a^0 for any non-zero a", b: "1, because a^m ÷ a^m = a^0 and any non-zero quantity divided by itself is 1." },
    { t: "3.1.1", f: "How to simplify a surd such as √50", b: "Take out the largest square factor: 50 = 25 × 2, so √50 simplifies to 5√2." },
    { t: "3.1.1", f: "The rule for √a multiplied by √b", b: "√a × √b = √(ab), so roots can be combined under one sign before simplifying." },
    { t: "3.1.1", f: "How to rationalise a denominator of 1/√2", b: "Multiply top and bottom by √2 to get √2/2, leaving no surd in the denominator." },
    { t: "3.1.1", f: "The conjugate of a + √b", b: "a - √b. Multiplying by it removes the surd from a denominator because the cross terms cancel." },
    { t: "3.1.1", f: "Simplified form of (x^3)^2", b: "x^6: raising a power to a power multiplies the indices rather than adding them." },

    // Expanding and factorising
    { t: "3.1.1", f: "Expansion of (x + a)(x + b)", b: "x^2 + (a+b)x + ab: the middle coefficient is the sum and the constant is the product." },
    { t: "3.1.1", f: "Difference of two squares", b: "a^2 - b^2 factorises to (a - b)(a + b), with no middle term appearing." },
    { t: "3.1.1", f: "Expansion of (a + b)^2", b: "a^2 + 2ab + b^2. The middle term is doubled, so a^2 + b^2 alone is the classic error." },
    { t: "3.1.1", f: "How to factorise x^2 + bx + c", b: "Find two numbers that multiply to c and add to b, then write them as (x + p)(x + q)." },
    { t: "3.1.1", f: "How to factorise 2x^2 + 5x + 3", b: "Split the middle term into 2x + 3x, group the terms, and take out (2x + 3)(x + 1)." },
    { t: "3.1.1", f: "First step when factorising any expression", b: "Take out the highest common factor of every term before looking at any other pattern." },
    { t: "3.1.1", f: "Fully factorised form of 6x^2 + 9x", b: "3x(2x + 3): the common factor 3x is removed completely, leaving no shared factor inside." },
    { t: "3.1.1", f: "Sign of the constant term in (x + 3)(x - 5)", b: "Negative, because 3 × -5 = -15, so the expanded constant is -15." },
    { t: "3.1.1", f: "How to simplify an algebraic fraction", b: "Factorise numerator and denominator, cancel the common bracket, and state the x value that would make it zero." },
    { t: "3.1.1", f: "Why the order of brackets does not matter when expanding", b: "Multiplication is commutative, so (x+1)(x+2) and (x+2)(x+1) expand to the same quadratic." },

    // Quadratics and completing the square
    { t: "3.1.1", f: "The quadratic formula", b: "x = (-b ± √(b^2 - 4ac)) / 2a, applied to ax^2 + bx + c = 0 with a not zero." },
    { t: "3.1.1", f: "What the discriminant b^2 - 4ac tells you", b: "Positive gives two real roots, zero gives one repeated root, negative gives no real roots." },
    { t: "3.1.1", f: "Completed-square form of a quadratic", b: "(x + p)^2 + q, where p is half the coefficient of x and q corrects the constant." },
    { t: "3.1.1", f: "Completing the square for x^2 + 6x + 5", b: "(x + 3)^2 - 4, because (x+3)^2 supplies 9 where the expression needs 5." },
    { t: "3.1.1", f: "Minimum value of (x - 4)^2 + 5", b: "5, reached when x = 4, since a square can never be negative." },
    { t: "3.1.1", f: "Line of symmetry of y = x^2 + 2x + 5", b: "x = -1, the x value that makes the completed square zero." },
    { t: "3.1.1", f: "Condition for a quadratic to have equal roots", b: "The discriminant equals zero, so b^2 = 4ac." },
    { t: "3.1.1", f: "Roots of x^2 - 5x + 6 = 0", b: "x = 2 and x = 3, from factorising to (x - 2)(x - 3)." },
    { t: "3.1.1", f: "Why a negative discriminant means no real roots", b: "The formula requires the square root of a negative number, which has no real value." },
    { t: "3.1.1", f: "Turning point of y = x^2 + 2x + 5", b: "(-1, 4): the vertex is where the completed square is zero, giving the minimum y." },

    // Polynomial division, remainder and factor theorems
    { t: "3.1.1", f: "The remainder theorem", b: "The remainder when f(x) is divided by (x - a) is f(a)." },
    { t: "3.1.1", f: "The factor theorem", b: "(x - a) is a factor of f(x) exactly when f(a) = 0." },
    { t: "3.1.1", f: "Remainder when x^3 - 2x^2 + 4x - 7 is divided by (x - 1)", b: "-4, obtained by substituting x = 1 into the polynomial." },
    { t: "3.1.1", f: "What a zero remainder tells you", b: "The divisor divides exactly, so it is a factor of the polynomial." },
    { t: "3.1.1", f: "First step of algebraic long division", b: "Divide the leading term of the polynomial by the leading term of the divisor to get the first quotient term." },
    { t: "3.1.1", f: "Degree of the quotient when a cubic is divided by a linear factor", b: "Quadratic, one degree lower than the cubic being divided." },
    { t: "3.1.1", f: "Quickest check on a long-division answer", b: "Multiply the quotient by the divisor and add the remainder; it must reproduce the original polynomial." },
    { t: "3.1.1", f: "How to find an unknown coefficient using the factor theorem", b: "Substitute the known root into f(x), set the result to zero, and solve for the unknown." },
    { t: "3.1.1", f: "Factorisation of x^3 - 6x^2 + 11x - 6 given roots at 1 and 2", b: "(x - 1)(x - 2)(x - 3): each known root supplies one linear factor, and the last comes from the remaining root." },
    { t: "3.1.1", f: "Why the factor theorem beats long division for a yes/no factor test", b: "One substitution decides whether the divisor divides exactly, with no quotient to compute." },
  ],
};
