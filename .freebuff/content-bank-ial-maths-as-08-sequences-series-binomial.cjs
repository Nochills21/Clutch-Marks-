// OxfordAQA International A-Level Mathematics (9660) — AS, P1.
// Topic 3.1.8 "Sequences, Series and Binomial Expansion": 24 questions,
// 8 per tier, six per statement across its four statements.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-1-8",
  title: "Sequences, Series and Binomial Expansion — Topic Questions",
  questions: [
    // 3.1.8.1 Arithmetic sequences and series
    { st: "3.1.8.1", d: "check", q: "In an arithmetic sequence, each term is found by doing what to the previous term?", o: ["Multiplying by a constant ratio", "Adding a constant difference", "Squaring it", "Halving it"], c: 1, e: "Arithmetic sequences change by a fixed addition, which is why they graph as a straight line against the term number." },
    { st: "3.1.8.1", d: "check", q: "The nth term of an arithmetic sequence with first term a and common difference d is which expression?", o: ["a + (n - 1)d","a times d to the power n","n(a + d)","a + nd"], c: 0, e: "The first term has no difference added, the second has one, so the nth has n - 1 additions of d." },
    { st: "3.1.8.1", d: "drill", q: "Find the 10th term of the arithmetic sequence 3, 7, 11 and so on.", o: ["43","36","39","40"], c: 2, e: "Here a is 3 and d is 4, so the 10th term is 3 plus 9 times 4, which is 39. Using 10 times 4 adds one difference too many." },
    { st: "3.1.8.1", d: "drill", q: "Find the sum of the first 20 terms of the series 2 + 5 + 8 and so on.", o: ["620","305","590","610"], c: 3, e: "The sum formula gives 10 times (4 + 19 times 3), which is 10 times 61, so the total is 610." },
    { st: "3.1.8.1", d: "exam", q: "An arithmetic sequence has fifth term 17 and ninth term 33. What are its first term and common difference?", o: ["a = 1, d = 4", "a = 5, d = 4", "a = 1, d = 5", "a = 17, d = 4"], c: 0, e: "Subtracting the terms gives 4d = 16, so d is 4, and then a + 16 = 17 gives a = 1." },
    { st: "3.1.8.1", d: "exam", q: "How many terms of the series 4 + 7 + 10 and so on are needed for the total to first become greater than 100?", o: ["7", "8", "9", "10"], c: 1, e: "Seven terms total 91 and eight terms total 116, so the eighth term is the first to carry the sum past 100." },

    // 3.1.8.2 Geometric sequences and series
    { st: "3.1.8.2", d: "check", q: "In a geometric sequence, each term is found by doing what to the previous term?", o: ["Doubling the index","Adding a constant","Multiplying by a constant ratio","Taking the square root"], c: 2, e: "A geometric sequence has a common ratio, so consecutive terms divide to the same value throughout." },
    { st: "3.1.8.2", d: "check", q: "The sum to infinity of a geometric series exists only when which condition holds?", o: ["The first term is negative","The ratio is greater than 1","The ratio is exactly 1","The size of the ratio is less than 1"], c: 3, e: "Only a ratio smaller than 1 in size makes the terms shrink towards zero quickly enough for the total to settle." },
    { st: "3.1.8.2", d: "drill", q: "Find the fifth term of the geometric sequence 2, 6, 18 and so on.", o: ["54", "162", "486", "108"], c: 1, e: "The ratio is 3, so the fifth term is 2 times 3 to the power 4, which is 162. Using 3 to the power 5 gives the sixth term." },
    { st: "3.1.8.2", d: "drill", q: "Find the sum of the first six terms of 1 + 2 + 4 and so on.", o: ["63", "64", "32", "31"], c: 0, e: "The terms are 1, 2, 4, 8, 16 and 32, which add to 63. The value 64 is the next power of two, not the sum." },
    { st: "3.1.8.2", d: "exam", q: "A geometric series has first term 8 and ratio 0.5. What is its sum to infinity?", o: ["12","4","16","8"], c: 2, e: "The sum to infinity is a divided by (1 - r), so 8 divided by 0.5 gives 16." },
    { st: "3.1.8.2", d: "exam", q: "Find the sum to infinity of 12 + 4 + 4/3 and so on.", o: ["16","24","20","18"], c: 3, e: "The ratio is 1/3, so the total is 12 divided by 2/3, which is 18." },

    // 3.1.8.3 Recurrence relations
    { st: "3.1.8.3", d: "check", q: "A recurrence relation defines each term of a sequence using what?", o: ["Only the term number", "One or more earlier terms", "The sum to infinity", "The common ratio alone"], c: 1, e: "A recurrence gives the next term from previous ones, so the sequence is built step by step from the starting values." },
    { st: "3.1.8.3", d: "check", q: "A sequence satisfies u(n+1) = 3u(n) - 2 with u(1) = 2. What is u(2)?", o: ["4", "6", "2", "8"], c: 0, e: "Substituting u(1) gives 3 times 2 minus 2, which is 4." },
    { st: "3.1.8.3", d: "drill", q: "A sequence satisfies u(n+1) = 2u(n) + 1 with u(1) = 1. What is u(3)?", o: ["3","9","7","5"], c: 2, e: "The second term is 3 and the third is 2 times 3 plus 1, which is 7. Stopping after one step gives 3." },
    { st: "3.1.8.3", d: "drill", q: "A sequence satisfies u(n+1) = 0.5u(n) + 3 with u(1) = 8. What is u(3)?", o: ["7","7.5","5","6.5"], c: 3, e: "The second term is 7 and the third is 3.5 plus 3, which is 6.5." },
    { st: "3.1.8.3", d: "exam", q: "A sequence satisfies u(n+1) = 3u(n) + c with u(1) = 2 and u(3) = 26. What is c?", o: ["2", "4", "6", "3"], c: 0, e: "The second term is 6 + c, so the third is 18 + 3c + c, which equals 26 and gives c = 2." },
    { st: "3.1.8.3", d: "exam", q: "A sequence satisfies u(n+1) = u(n)/2 + 1 with u(1) = 10. What happens to the terms in the long run?", o: ["They tend towards 0","They tend towards 2","They grow without limit","They alternate in sign"], c: 1, e: "The values fall towards the fixed point where u equals u/2 + 1, which solves to u = 2, so the sequence converges to 2." },

    // 3.1.8.4 Binomial expansion for a positive integer index
    { st: "3.1.8.4", d: "check", q: "The expansion of (a + b)^n for a positive integer n contains how many terms?", o: ["n squared","n","n + 1","2n"], c: 2, e: "The powers of b run from 0 up to n inclusive, which is n + 1 terms." },
    { st: "3.1.8.4", d: "check", q: "In the expansion of (a + b)^n, the coefficient of the term in a^(n-r) b^r is which quantity?", o: ["r squared","n factorial","n + r","n choose r"], c: 3, e: "Each coefficient is a binomial coefficient, read as n choose r and equal to n! divided by r!(n - r)!." },
    { st: "3.1.8.4", d: "drill", q: "Find the coefficient of x^3 in the expansion of (1 + x)^7.", o: ["35", "21", "42", "7"], c: 0, e: "The coefficient is 7 choose 3, which is 35. Choosing 3 out of 7 rather than the power of x is what the notation asks for." },
    { st: "3.1.8.4", d: "drill", q: "Find the coefficient of x^2 in the expansion of (1 + 2x)^5.", o: ["10","40","20","80"], c: 1, e: "The term is 5 choose 2 times (2x)^2, which is 10 times 4x^2, so the coefficient is 40." },
    { st: "3.1.8.4", d: "exam", q: "Find the coefficient of x^3 in the expansion of (2 + x)^6.", o: ["80","20","160","120"], c: 2, e: "The term is 6 choose 3 times 2 cubed times x cubed, which is 20 times 8, giving 160." },
    { st: "3.1.8.4", d: "exam", q: "What is the sum of all the coefficients in the expansion of (1 + x)^4?", o: ["8","4","32","16"], c: 3, e: "Setting x = 1 turns every coefficient into its own value, and 2 to the power 4 is 16." },
  ],
};
