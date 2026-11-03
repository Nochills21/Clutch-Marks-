// OxfordAQA International A-Level Mathematics (9660) — A2, P2 Pure Maths.
// Topic 3.3.7 "Exponentials and Logarithms": 24 questions, 8 per tier, twelve per
// statement.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-3-7",
  title: "Exponentials and Logarithms — Topic Questions",
  questions: [
    // 3.3.7.1 Exponential functions, including e^x and ln x
    { st: "3.3.7.1", d: "check", q: "What is the value of ln e?", o: ["1", "0", "e", "10"], c: 0, e: "The natural logarithm asks what power of e gives the argument, and e to the power 1 is e." },
    { st: "3.3.7.1", d: "check", q: "What is the value of e to the power 0?", o: ["Undefined","1","0","e"], c: 1, e: "Any non-zero number raised to the power zero equals 1, including e." },
    { st: "3.3.7.1", d: "check", q: "For which values of x is ln x defined?", o: ["x at least 0","x not equal to 0","x greater than 0","Every real x"], c: 2, e: "The exponential is always positive, so its inverse only accepts positive inputs." },
    { st: "3.3.7.1", d: "check", q: "ln(ab) equals which expression?", o: ["ln a times ln b","ln a - ln b","a ln b","ln a + ln b"], c: 3, e: "Logarithms turn multiplication into addition, which is the property that makes them useful for solving." },
    { st: "3.3.7.1", d: "drill", q: "Which statement about the graph of y = e to the power x is true?", o: ["It is always positive and increasing", "It crosses the x-axis at 1", "It is always negative", "It has a maximum turning point"], c: 0, e: "The exponential never reaches zero and rises ever more steeply, with the x-axis as an asymptote." },
    { st: "3.3.7.1", d: "drill", q: "Solve e to the power x equals 5, giving x to 3 significant figures.", o: ["2.30","1.61","0.70","5.00"], c: 1, e: "Taking natural logarithms of both sides gives x equal to ln 5, which is about 1.61." },
    { st: "3.3.7.1", d: "drill", q: "Solve ln x = 2, giving x to 3 significant figures.", o: ["0.69","100","7.39","2.00"], c: 2, e: "Rewriting in exponential form gives x equal to e squared, which is about 7.39." },
    { st: "3.3.7.1", d: "drill", q: "Simplify e to the power ln 3.", o: ["ln 3","e","1","3"], c: 3, e: "The exponential and the natural logarithm are inverse functions, so they cancel each other." },
    { st: "3.3.7.1", d: "drill", q: "Solve e to the power 2x equals 7, giving x to 3 significant figures.", o: ["0.973", "1.95", "2.00", "0.486"], c: 0, e: "Taking logarithms gives 2x equal to ln 7, so x is half of about 1.946." },
    { st: "3.3.7.1", d: "exam", q: "Simplify ln 8 - 2 ln 2.", o: ["0","ln 2","ln 4","ln 6"], c: 1, e: "The second term is ln 4, and subtracting logarithms divides, giving ln 2." },
    { st: "3.3.7.1", d: "exam", q: "Solve ln(x + 1) - ln x = 1, giving x in exact form.", o: ["1/(e + 1)","e - 1","1/(e - 1)","e/(e - 1)"], c: 2, e: "Combining the logarithms gives (x + 1)/x equal to e, which rearranges to x equal to one over e minus one." },
    { st: "3.3.7.1", d: "exam", q: "Solve 3 e to the power 2x equals 12, giving the exact value of x.", o: ["ln 4","2 ln 2","ln 3","ln 2"], c: 3, e: "Dividing by 3 leaves e to the 2x equal to 4, so 2x is ln 4 and x is ln 2." },

    // 3.3.7.2 Exponential growth and decay
    { st: "3.3.7.2", d: "check", q: "Which model describes exponential growth or decay?", o: ["N equals N0 times e to the power kt", "N equals N0 plus kt", "N equals kt squared", "N equals N0 divided by t"], c: 0, e: "The exponential model changes by a constant proportion per unit time rather than a constant amount." },
    { st: "3.3.7.2", d: "check", q: "What does a negative value of k mean in the model N = N0 e to the power kt?", o: ["The model has no meaning","The quantity decays","The quantity grows","The quantity is constant"], c: 1, e: "A negative exponent makes the factor smaller than 1, so the quantity falls as time passes." },
    { st: "3.3.7.2", d: "check", q: "What is the half-life of a decaying quantity?", o: ["The time for it to reach zero","The rate of decay per year","The time for it to fall to half its value","The time for it to double"], c: 2, e: "Half-life is measured in time, not in a rate, and the same halving time applies at every stage." },
    { st: "3.3.7.2", d: "check", q: "What does N0 represent in N = N0 e to the power kt?", o: ["The final value","The rate of change","The half-life","The value at time zero"], c: 3, e: "Setting t to zero makes the exponential factor 1, leaving N0 as the starting amount." },
    { st: "3.3.7.2", d: "drill", q: "A quantity decays with k equal to -0.05 per year. What fraction remains after 10 years?", o: ["About 0.607", "About 0.500", "About 0.951", "About 0.393"], c: 0, e: "The exponent is minus 0.5, and e to the minus 0.5 is about 0.607." },
    { st: "3.3.7.2", d: "drill", q: "A population doubles every 20 years. What is k, to 3 significant figures?", o: ["0.0139","0.0347","0.0500","0.693"], c: 1, e: "Doubling requires e to the 20k to equal 2, so k is ln 2 divided by 20." },
    { st: "3.3.7.2", d: "drill", q: "A substance has a half-life of 8 days. What is k, to 3 significant figures?", o: ["-0.693","-0.0087","-0.0866","-0.125"], c: 2, e: "Setting the exponential factor to one half over 8 days gives k equal to minus ln 2 over 8." },
    { st: "3.3.7.2", d: "exam", q: "A colony grows as N = 200 e to the power 0.15t. After how many years does it reach 1000, to 1 decimal place?", o: ["5.0","16.1","33.3","10.7"], c: 3, e: "Dividing gives e to the 0.15t equal to 5, so t is ln 5 over 0.15, about 10.7 years." },
    { st: "3.3.7.2", d: "exam", q: "A car worth 20000 pounds depreciates continuously at 12 percent per year. What is its value after 3 years, to the nearest pound?", o: ["13963", "13824", "17600", "14000"], c: 0, e: "The exponent is minus 0.36, so multiplying 20000 by e to the minus 0.36 gives about 13963." },
    { st: "3.3.7.2", d: "exam", q: "A sample of half-life 30 years is measured after 90 years. What percentage of the original remains?", o: ["50 percent","12.5 percent","25 percent","33.3 percent"], c: 1, e: "Ninety years is three half-lives, and halving three times leaves one eighth." },
    { st: "3.3.7.2", d: "exam", q: "A quantity is 500 at t = 0 and 2000 at t = 6. What is k, to 3 significant figures?", o: ["0.116","2.00","0.231","0.347"], c: 2, e: "The value has quadrupled, so e to the 6k equals 4 and k is ln 4 over 6." },
    { st: "3.3.7.2", d: "exam", q: "Why does an exponential decay model never predict a value of exactly zero?", o: ["Because the rate changes sign","Because N0 is not zero","Because time is always positive","Because the exponential factor never reaches zero"], c: 3, e: "The exponential function approaches the axis asymptotically, so the model only becomes arbitrarily small." },
  ],
};
