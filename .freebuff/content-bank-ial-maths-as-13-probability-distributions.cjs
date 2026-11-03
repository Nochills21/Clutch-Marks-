// OxfordAQA International A-Level Mathematics (9660) — AS, PSM1.
// Topic 3.2.5 "Probability Distributions": 24 questions, 8 per tier across
// three statements.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-2-5",
  title: "Probability Distributions — Topic Questions",
  questions: [
    // 3.2.5.1 Discrete random variables, expectation and variance
    { st: "3.2.5.1", d: "check", q: "What must the probabilities of a discrete random variable satisfy?", o: ["They must all be equal", "Each lies between 0 and 1 and together they total 1", "They must total the number of outcomes", "They must be integers"], c: 1, e: "A probability distribution assigns a valid chance to each value, so the chances are non-negative and sum to 1." },
    { st: "3.2.5.1", d: "check", q: "How is the expectation E(X) of a discrete random variable calculated?", o: ["The sum of each value multiplied by its probability","The largest probability","The middle value of the distribution","The sum of the values divided by how many there are"], c: 0, e: "E(X) is the probability-weighted average, so each value contributes in proportion to how likely it is." },
    { st: "3.2.5.1", d: "check", q: "Which expression gives the variance of X?", o: ["E(X) squared","E(X squared) plus E(X)","E(X squared) minus the square of E(X)","The square of E(X) minus E(X squared)"], c: 2, e: "The variance is the mean of the squares minus the square of the mean, and the subtraction order matters because variance cannot be negative." },
    { st: "3.2.5.1", d: "drill", q: "X takes the values 1, 2 and 3 with probabilities 0.2, 0.5 and 0.3. What is E(X)?", o: ["1.9","3","2","2.1"], c: 3, e: "The weighted sum is 0.2 plus 1.0 plus 0.9, which gives 2.1." },
    { st: "3.2.5.1", d: "drill", q: "A random variable has E(X) = 2 and E(X squared) = 5. What is its variance?", o: ["3", "9", "1", "21"], c: 2, e: "The variance is 5 minus 4, which is 1: the mean of the squares minus the square of the mean." },
    { st: "3.2.5.1", d: "drill", q: "What is the expected value of a single fair die roll?", o: ["3", "3.5", "4", "2.5"], c: 1, e: "Each face has probability one sixth, so the total of 1 to 6 divided by 6 gives 3.5." },
    { st: "3.2.5.1", d: "exam", q: "X takes 0, 1 and 2 with probabilities 0.3, 0.4 and 0.3. What is the variance of X?", o: ["0.6", "0.4", "1.0", "0.36"], c: 0, e: "E(X) is 1.0 and E(X squared) is 1.6, so the variance is 0.6." },
    { st: "3.2.5.1", d: "exam", q: "A distribution has P(X=1) = k, P(X=2) = 2k and P(X=3) = 3k. What is k?", o: ["1/3","1","1/2","1/6"], c: 3, e: "The probabilities total 6k, which must equal 1, so k is one sixth." },

    // 3.2.5.2 The binomial distribution
    { st: "3.2.5.2", d: "check", q: "Which set of conditions describes a binomial distribution?", o: ["A fixed number of independent trials with two outcomes and constant probability", "Trials that depend on the previous result", "Any experiment with more than two outcomes", "A continuous range of values"], c: 0, e: "The binomial model needs a fixed n, independence, two possible outcomes per trial and the same p each time." },
    { st: "3.2.5.2", d: "check", q: "For X following a binomial distribution with n trials and probability p, P(X = r) equals which expression?", o: ["p to the power r", "n choose r times p to the power r times (1 - p) to the power (n - r)", "n times p", "p times (1 - p) to the power n"], c: 1, e: "The binomial coefficient counts the orders in which the r successes can appear, and the powers count successes and failures." },
    { st: "3.2.5.2", d: "check", q: "What is the mean of a binomial distribution with n trials and probability p?", o: ["n times p times (1 - p)","n divided by p","n times p","p divided by n"], c: 2, e: "Each trial contributes an expected p successes, so n trials give an expected np." },
    { st: "3.2.5.2", d: "drill", q: "X is binomial with 10 trials and probability 0.3. What is P(X = 3)?", o: ["0.300","0.900","0.027","0.267"], c: 3, e: "The coefficient 120 times 0.027 times about 0.0824 gives roughly 0.267." },
    { st: "3.2.5.2", d: "drill", q: "X is binomial with 20 trials and probability 0.4. What are its mean and variance?", o: ["Mean 8, variance 4.8", "Mean 8, variance 8", "Mean 0.4, variance 0.24", "Mean 12, variance 4.8"], c: 0, e: "The mean is 20 times 0.4 and the variance is 20 times 0.4 times 0.6, which is 4.8." },
    { st: "3.2.5.2", d: "drill", q: "X is binomial with 5 trials and probability 0.5. What is P(X = 2)?", o: ["0.4","0.3125","0.5","0.15625"], c: 1, e: "The coefficient is 10 and each term in the powers is 1/32, so the probability is 10/32, which is 0.3125." },
    { st: "3.2.5.2", d: "exam", q: "X is binomial with 8 trials and probability 0.2. What is P(X is at least 1)?", o: ["0.200","0.800","0.832","0.168"], c: 2, e: "The complement is eight failures in a row, 0.8 to the power 8, about 0.168, so the answer is 1 minus that." },
    { st: "3.2.5.2", d: "exam", q: "X is binomial with 4 trials and probability 0.6. What are E(X) and Var(X)?", o: ["2.4 and 1.44","0.6 and 0.24","4 and 2.4","2.4 and 0.96"], c: 3, e: "The mean is 4 times 0.6 and the variance is 4 times 0.6 times 0.4, which is 0.96." },

    // 3.2.5.3 Combinations of independent discrete random variables
    { st: "3.2.5.3", d: "check", q: "What is E(X + Y) equal to?", o: ["E(X) times E(Y)", "E(X) plus E(Y)", "E(X) minus E(Y)", "The larger of the two expectations"], c: 1, e: "Expectation is linear, so sums of expectations add whether or not the variables are independent." },
    { st: "3.2.5.3", d: "check", q: "For independent X and Y, what is Var(X + Y)?", o: ["Var(X) plus Var(Y)", "Var(X) times Var(Y)", "Var(X) minus Var(Y)", "The square of the sum of the means"], c: 0, e: "Independent variations combine additively, which is why the variances add rather than multiply." },
    { st: "3.2.5.3", d: "exam", q: "What is Var(aX) equal to?", o: ["Var(X) plus a","a times Var(X)","a squared times Var(X)","Var(X) divided by a"], c: 2, e: "Scaling multiplies every deviation by a, and variance squares deviations, so the factor enters squared." },
    { st: "3.2.5.3", d: "drill", q: "E(X) = 3 and E(Y) = 4. What is E(X + Y)?", o: ["12","1","5","7"], c: 3, e: "Expectations add, giving 7. Multiplying would be the rule for the expectation of a product of independent variables." },
    { st: "3.2.5.3", d: "drill", q: "Var(X) = 4 and Var(Y) = 9, with X and Y independent. What is Var(X + Y)?", o: ["13", "36", "5", "6"], c: 0, e: "Independent variances add, so the total is 13." },
    { st: "3.2.5.3", d: "exam", q: "Var(X) = 4. What is Var(3X)?", o: ["12", "36", "9", "4"], c: 1, e: "The multiplier is squared, so 9 times 4 gives 36." },
    { st: "3.2.5.3", d: "exam", q: "E(X) = 5 and Var(X) = 2. What is E(2X - 1)?", o: ["8","4","9","10"], c: 2, e: "Expectation is linear, so doubling gives 10 and subtracting 1 leaves 9." },
    { st: "3.2.5.3", d: "exam", q: "Var(X) = 3 and Var(Y) = 5, with X and Y independent. What is Var(2X - Y)?", o: ["7","1","11","17"], c: 3, e: "The multiplier on X is squared to give 12, and subtraction still adds the variance of Y because variation cannot cancel reliably." },
  ],
};
