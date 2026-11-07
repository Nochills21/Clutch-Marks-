// OxfordAQA International A-Level Mathematics (9660) — A2, S2 Statistics.
// Topic 3.4.1 "Probability Distributions": 24 questions, 8 per tier across five
// statements.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-4-1",
  title: "Probability Distributions — Topic Questions",
  questions: [
    // 3.4.1.1 Poisson distribution
    { st: "3.4.1.1", d: "check", q: "For a Poisson distribution, how do the mean and variance compare?", o: ["They are equal", "The variance is the square of the mean", "The variance is twice the mean", "They are unrelated"], c: 0, e: "The single parameter lambda serves as both mean and variance, which is what makes the model so compact." },
    { st: "3.4.1.1", d: "check", q: "Which situation is modelled by a Poisson distribution?", o: ["The sum of two unrelated quantities","Counts of rare events in a fixed interval of time or space","The number of successes in a fixed number of trials","A continuous measurement"], c: 1, e: "The Poisson model counts events occurring independently at a constant average rate." },
    { st: "3.4.1.1", d: "check", q: "Which expression gives the probability of exactly r events when the mean is lambda?", o: ["e to the minus r times lambda to the r","lambda times e to the minus r","e to the minus lambda times lambda to the r over r factorial","lambda to the r over r factorial"], c: 2, e: "The exponential factor normalises the probabilities so that they sum to one over all possible counts." },
    { st: "3.4.1.1", d: "drill", q: "With a Poisson mean of 3, what is the probability of exactly 2 events, to 3 significant figures?", o: ["0.149","0.448","0.672","0.224"], c: 3, e: "The expression gives e to the minus 3 times 9 over 2, which is about 0.224." },
    { st: "3.4.1.1", d: "exam", q: "With a Poisson mean of 2, what is the probability of at least one event, to 3 significant figures?", o: ["0.865", "0.135", "0.594", "0.271"], c: 0, e: "The complement is no events at all, e to the minus 2, so subtracting from 1 gives about 0.865." },

    // 3.4.1.2 Continuous random variables
    { st: "3.4.1.2", d: "check", q: "What must the total area under a probability density function equal?", o: ["The variance","1","0","The mean"], c: 1, e: "Probabilities are areas, and the whole range must carry probability one." },
    { st: "3.4.1.2", d: "check", q: "How is the expectation of a continuous random variable found?", o: ["By integrating the density alone","By taking the square root of the variance","By integrating x times the density over its range","By summing x times the probability"], c: 2, e: "The sum of a discrete distribution becomes an integral when the variable is continuous." },
    { st: "3.4.1.2", d: "drill", q: "What is the median of a continuous distribution?", o: ["The most likely value","The midpoint of the range","The mean value","The value where the cumulative probability reaches one half"], c: 3, e: "The median splits the total probability into two equal halves." },
    { st: "3.4.1.2", d: "drill", q: "A density is kx on the interval from 0 to 2. What is k?", o: ["0.5", "1", "2", "0.25"], c: 0, e: "Integrating kx gives k times 2 over the interval, and setting that to 1 makes k one half." },
    { st: "3.4.1.2", d: "exam", q: "For a continuous variable with a symmetric density on 0 to 4, what is the probability of a value below 2?", o: ["1","0.5","0.25","0.75"], c: 1, e: "Symmetry about the midpoint puts half the total probability on each side." },

    // 3.4.1.3 Exponential distribution
    { st: "3.4.1.3", d: "check", q: "What is the density of an exponential distribution with rate lambda?", o: ["lambda x for non-negative x","1 over lambda times x","lambda times e to the minus lambda x for non-negative x","e to the minus x for all x"], c: 2, e: "The rate parameter scales both the height and the speed of the decay." },
    { st: "3.4.1.3", d: "drill", q: "What is the mean of an exponential distribution with rate lambda?", o: ["lambda","lambda squared","e to the minus lambda","1 divided by lambda"], c: 3, e: "A higher rate means a shorter typical waiting time, so the mean is the reciprocal." },
    { st: "3.4.1.3", d: "drill", q: "With rate 0.5, what is the probability that a waiting time exceeds 2, to 3 significant figures?", o: ["0.368", "0.632", "0.500", "0.736"], c: 0, e: "The tail probability is e to the minus lambda x, which here is e to the minus 1." },
    { st: "3.4.1.3", d: "exam", q: "What are the mean and variance of an exponential distribution with rate 4?", o: ["Mean 4 and variance 16","Mean 0.25 and variance 0.0625","Mean 4 and variance 4","Mean 0.25 and variance 0.25"], c: 1, e: "Both come from the reciprocal of the rate, with the variance being its square." },
    { st: "3.4.1.3", d: "exam", q: "Why is the exponential distribution used for waiting times between rare events?", o: ["It counts events rather than timing them","It applies only to whole numbers","It models the time until the next event of a Poisson process","It has a symmetrical shape"], c: 2, e: "The Poisson process counts events, and the gaps between them follow the exponential law." },

    // 3.4.1.4 Normal distribution
    { st: "3.4.1.4", d: "check", q: "Which symmetry does the normal distribution have?", o: ["It is symmetric about its standard deviation","It has no symmetry","It is symmetric about zero only","It is symmetric about its mean"], c: 3, e: "The curve mirrors either side of the mean, which is why tables often give only the upper half." },
    { st: "3.4.1.4", d: "drill", q: "How is a normal variable standardised?", o: ["Subtract the mean and divide by the standard deviation", "Divide by the mean and subtract the standard deviation", "Subtract the variance and divide by the mean", "Square the value and divide by the variance"], c: 0, e: "The transformation rescales the variable to a standard normal with mean zero and variance one." },
    { st: "3.4.1.4", d: "check", q: "In a normal distribution, roughly what proportion of values lies within one standard deviation of the mean?", o: ["About 99 percent","About 68 percent","About 50 percent","About 95 percent"], c: 1, e: "The well-known 68, 95, 99.7 rule describes the proportions within one, two and three standard deviations." },
    { st: "3.4.1.4", d: "drill", q: "For a normal distribution, what is the probability a value is below the mean plus one standard deviation?", o: ["About 0.500","About 0.977","About 0.841","About 0.159"], c: 2, e: "Half the distribution lies below the mean and about 0.341 more lies between the mean and one deviation above." },
    { st: "3.4.1.4", d: "exam", q: "A normal variable has mean 50 and standard deviation 10. What is the probability a value exceeds 65, to 3 significant figures?", o: ["0.933","0.159","0.0228","0.0668"], c: 3, e: "The standardised value is 1.5, and the upper tail beyond that is about 0.0668." },

    // 3.4.1.5 Combinations of independent Poisson and normal variables
    { st: "3.4.1.5", d: "exam", q: "What is the distribution of the sum of two independent Poisson variables?", o: ["Poisson with the rates added", "Normal with the means added", "Poisson with the rates multiplied", "Binomial with the rates added"], c: 0, e: "Independent Poisson counts combine into one Poisson count whose parameter is the sum of the rates." },
    { st: "3.4.1.5", d: "drill", q: "Independent normal variables have means 10 and 15 with variances 4 and 9. What are the mean and variance of their sum?", o: ["Mean 25 and variance 36","Mean 25 and variance 13","Mean 25 and variance 5","Mean 12.5 and variance 6.5"], c: 1, e: "Means add directly and, because the variables are independent, so do the variances." },
    { st: "3.4.1.5", d: "exam", q: "X is Poisson with mean 2 and Y is independent Poisson with mean 3. What is the probability that X plus Y equals 1?", o: ["About 0.0404","About 0.271","About 0.0337","About 0.149"], c: 2, e: "The sum is Poisson with mean 5, so the probability of one event is e to the minus 5 times 5." },
    { st: "3.4.1.5", d: "exam", q: "Why must independence be checked before adding variances of normal variables?", o: ["Dependence changes the mean","Variances always add whatever the dependence","Normal variables are never independent","Dependence can make the variance of the sum smaller or larger than the sum of variances"], c: 3, e: "Only independent variation adds cleanly; correlated variables can reinforce or cancel one another." },
  ],
};
