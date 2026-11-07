// OxfordAQA International A-Level Mathematics (9660) — AS, PSM1.
// Topic 3.2.3 "Exponentials and Logarithms": 24 questions, 8 per tier across
// three statements.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-2-3",
  title: "Exponentials and Logarithms — Topic Questions",
  questions: [
    // 3.2.3.1 Exponential functions
    { st: "3.2.3.1", d: "check", q: "For a greater than 1, the graph of y = a^x has which shape?", o: ["Falling throughout", "Rising throughout, through the point (0, 1)", "A parabola", "A straight line"], c: 1, e: "Any positive base greater than 1 gives steady growth, and every such curve passes through (0, 1) because a to the power 0 is 1." },
    { st: "3.2.3.1", d: "check", q: "Where does the graph of y = 2^x cross the y-axis?", o: ["At 1","At 2","It never crosses it","At 0"], c: 0, e: "Setting x to 0 gives 2 to the power 0, which is 1, so the intercept is 1." },
    { st: "3.2.3.1", d: "check", q: "What happens to y = a^x when a is between 0 and 1?", o: ["It is undefined","It rises","It falls as x increases","It is constant"], c: 2, e: "A base between 0 and 1 describes decay, so the curve falls towards zero as x grows." },
    { st: "3.2.3.1", d: "drill", q: "What is the value of 3^0?", o: ["3","Undefined","0","1"], c: 3, e: "Any non-zero number to the power 0 equals 1, which is why every exponential curve passes through (0, 1)." },
    { st: "3.2.3.1", d: "drill", q: "If y = 2^x and x = 4, what is y?", o: ["8", "16", "6", "32"], c: 1, e: "The fourth power of 2 is 16. Doubling four times from 1 gives 2, 4, 8 and 16." },
    { st: "3.2.3.1", d: "drill", q: "Can y = 2^x ever equal 0?", o: ["Yes, when x is 0", "Yes, when x is negative", "No, it tends to 0 but never reaches it", "Only for negative bases"], c: 2, e: "Raising 2 to any power gives a positive value, so the curve approaches the x-axis without touching it." },
    { st: "3.2.3.1", d: "exam", q: "A population starts at 100 and doubles every hour. Which expression gives the population after t hours?", o: ["100 times 2^t","2 times 100^t","100 times t^2","100 + 2t"], c: 0, e: "Repeated doubling is multiplication by a constant factor, so the model is exponential, 100 times 2 to the power t." },
    { st: "3.2.3.1", d: "exam", q: "For y = 5^x, what happens as x becomes very negative?", o: ["y becomes negative","y oscillates","y grows without limit","y approaches 0 from above"], c: 3, e: "A reciprocal power of a number greater than 1 is small, so the curve flattens towards the x-axis but stays positive." },

    // 3.2.3.2 Laws of logarithms
    { st: "3.2.3.2", d: "check", q: "The logarithm of a product equals which expression?", o: ["The product of the logarithms", "The sum of the logarithms", "The difference of the logarithms", "The logarithm of the sum"], c: 1, e: "Multiplying numbers adds their logarithms, which is exactly why logs turned multiplication into addition historically." },
    { st: "3.2.3.2", d: "check", q: "log(a^n) equals which expression?", o: ["n log a", "log a divided by n", "(log a)^n", "log a plus n"], c: 0, e: "A power inside the logarithm becomes a multiplier outside it." },
    { st: "3.2.3.2", d: "check", q: "The logarithm of a quotient equals which expression?", o: ["The logarithm of the difference","The sum of the logarithms","The difference of the logarithms","The quotient of the logarithms"], c: 2, e: "Dividing numbers subtracts their logarithms, mirroring the product rule." },
    { st: "3.2.3.2", d: "drill", q: "Express log 8 + log 5 as a single logarithm.", o: ["log 1.6","log 3","log 13","log 40"], c: 3, e: "Adding logarithms multiplies the numbers, so the sum is the logarithm of 40." },
    { st: "3.2.3.2", d: "drill", q: "Write 3 log 2 as a single logarithm.", o: ["log 6", "log 8", "log 9", "log 32"], c: 1, e: "The multiplier becomes a power, so 3 log 2 is log of 2 cubed, which is log 8." },
    { st: "3.2.3.2", d: "exam", q: "Given log 2 = 0.301, what is log 8?", o: ["0.903", "0.602", "2.408", "0.100"], c: 0, e: "Since 8 is 2 cubed, log 8 is three times 0.301, giving about 0.903." },
    { st: "3.2.3.2", d: "exam", q: "Simplify log 12 - log 3.", o: ["log 15","log 9","log 4","log 36"], c: 2, e: "Subtracting logarithms divides the numbers, so the expression is the logarithm of 4." },
    { st: "3.2.3.2", d: "exam", q: "What is the logarithm of 1 to any base?", o: ["1","The base itself","Undefined","0"], c: 3, e: "Any base raised to the power 0 gives 1, so the logarithm of 1 is always 0." },

    // 3.2.3.3 Exponential equations
    { st: "3.2.3.3", d: "check", q: "What is the first step in solving 3^x = 20?", o: ["Divide both sides by 3", "Take logarithms of both sides", "Square both sides", "Subtract 3 from both sides"], c: 1, e: "Taking logs brings the unknown down from the exponent, since log of 3 to the x is x times log 3." },
    { st: "3.2.3.3", d: "check", q: "Solve the equation 2^x = 8 for x.", o: ["x = 3","x = 4","x = 8","x = 2"], c: 0, e: "8 is 2 cubed, so the exponents must match and x is 3." },
    { st: "3.2.3.3", d: "drill", q: "Solve the equation 5^x = 125 for x.", o: ["x = 5","x = 2","x = 3","x = 25"], c: 2, e: "125 is 5 cubed, so x is 3. Dividing 125 by 5 gives the base, not the exponent." },
    { st: "3.2.3.3", d: "drill", q: "Solve 2^(x + 1) = 32.", o: ["x = 6","x = 16","x = 5","x = 4"], c: 3, e: "32 is 2 to the power 5, so x + 1 equals 5 and x is 4." },
    { st: "3.2.3.3", d: "drill", q: "Solve the equation 3^(2x) = 81 for x.", o: ["x = 2", "x = 4", "x = 1.5", "x = 3"], c: 0, e: "81 is 3 to the power 4, so 2x equals 4 and x is 2. Forgetting to halve gives 4." },
    { st: "3.2.3.3", d: "exam", q: "Solve 2^x = 10, taking log 2 as 0.301. Give x to one decimal place.", o: ["10.3","3.3","5.0","2.0"], c: 1, e: "Taking logs gives x as log 10 divided by log 2, which is 1 divided by 0.301, about 3.32." },
    { st: "3.2.3.3", d: "exam", q: "Solve e^x = 5, giving x to two decimal places.", o: ["5.00","2.30","1.61","0.70"], c: 2, e: "The natural logarithm undoes the exponential, so x is ln 5, which is about 1.61." },
    { st: "3.2.3.3", d: "exam", q: "Solve the equation 10^x = 0.01 for x.", o: ["x = 2","x = -1","x = 0.01","x = -2"], c: 3, e: "0.01 is 10 to the power -2, so the exponent is -2." },
  ],
};
