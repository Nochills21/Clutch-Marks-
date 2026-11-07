// OxfordAQA International A-Level Mathematics (9660) — AS, PSM1.
// Topic 3.2.4 "Probability": 24 questions, 8 per tier, twelve per statement.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-2-4",
  title: "Probability — Topic Questions",
  questions: [
    // 3.2.4.1 Basic probability, including tree diagrams
    { st: "3.2.4.1", d: "check", q: "The probabilities of all the mutually exclusive outcomes of an experiment add up to what?", o: ["The number of outcomes", "1", "0", "It depends on the experiment"], c: 1, e: "The outcomes cover every possibility exactly once, so their probabilities must total 1." },
    { st: "3.2.4.1", d: "check", q: "If the probability of an event A is 0.3, what is the probability that A does not happen?", o: ["0.7","1.3","0","0.3"], c: 0, e: "The event and its complement exhaust the possibilities, so the two probabilities add to 1." },
    { st: "3.2.4.1", d: "check", q: "For two mutually exclusive events, what is the probability that either happens?", o: ["The difference of their probabilities","Always 1","The sum of their probabilities","The product of their probabilities"], c: 2, e: "They cannot both occur, so nothing is counted twice and the probabilities simply add." },
    { st: "3.2.4.1", d: "check", q: "On a tree diagram, how are the probabilities along one branch combined?", o: ["By subtracting them","By averaging them","By adding them","By multiplying them"], c: 3, e: "A branch represents one sequence of events happening together, and consecutive events combine multiplicatively." },
    { st: "3.2.4.1", d: "drill", q: "A fair die is rolled once. What is the probability of an even number?", o: ["1/6", "1/3", "1/2", "2/3"], c: 2, e: "Three of the six outcomes, 2, 4 and 6, are even, so the probability is 3/6, which is 1/2." },
    { st: "3.2.4.1", d: "drill", q: "Two fair coins are tossed. What is the probability that both show heads?", o: ["1/4", "1/2", "1/3", "3/4"], c: 0, e: "The coins are independent, so the probabilities multiply: one half times one half is one quarter." },
    { st: "3.2.4.1", d: "drill", q: "A bag holds 3 red and 5 blue counters. One counter is taken at random. What is the probability that it is red?", o: ["3/5", "3/8", "5/8", "1/3"], c: 1, e: "There are 3 favourable counters out of 8 in total, so the probability is 3/8." },
    { st: "3.2.4.1", d: "drill", q: "Events A and B are mutually exclusive with P(A) = 0.4 and P(B) = 0.5. What is P(A or B)?", o: ["0.1","1.0","0.2","0.9"], c: 3, e: "Mutually exclusive events add, so the answer is 0.9. Multiplying would be the rule for independent events." },
    { st: "3.2.4.1", d: "exam", q: "A bag holds 4 red and 6 green counters. Two are taken without replacement. What is the probability that both are red?", o: ["2/15", "4/25", "1/5", "8/45"], c: 0, e: "The first red has probability 4/10 and the second 3/9, and multiplying gives 12/90, which is 2/15." },
    { st: "3.2.4.1", d: "exam", q: "Two independent events have P(A) = 0.5 and P(B) = 0.4. What is the probability that both occur?", o: ["0.9", "0.2", "0.1", "0.45"], c: 1, e: "Independence allows multiplication, so 0.5 times 0.4 gives 0.2." },
    { st: "3.2.4.1", d: "exam", q: "A fair coin is tossed three times. What is the probability of at least one head?", o: ["1/8", "3/8", "7/8", "1/2"], c: 2, e: "The only outcome with no head is three tails at 1/8, so the complement gives 7/8." },
    { st: "3.2.4.1", d: "exam", q: "A spinner has four sections with probabilities 0.1, 0.2, 0.4 and x. What is x?", o: ["0.2","0.4","0.7","0.3"], c: 3, e: "The four probabilities must total 1, and the three given values already make 0.7." },

    // 3.2.4.2 Independent and conditional probability
    { st: "3.2.4.2", d: "check", q: "Two events are independent when which relationship holds?", o: ["P(A and B) equals P(A) times P(B)", "P(A and B) equals zero", "P(A or B) equals 1", "P(A) equals P(B)"], c: 0, e: "Independence means one event's outcome carries no information about the other, so their probabilities multiply." },
    { st: "3.2.4.2", d: "check", q: "How is the conditional probability P(A given B) calculated?", o: ["P(A) plus P(B)", "P(A and B) divided by P(B)", "P(A) divided by P(B)", "P(A and B) times P(B)"], c: 1, e: "Restricting to the cases where B happened shrinks the sample space, so the joint probability is divided by P(B)." },
    { st: "3.2.4.2", d: "check", q: "Why can two events with non-zero probabilities not be both independent and mutually exclusive?", o: ["They can be both","Because their probabilities would have to be equal","Because knowing one occurred would make the other impossible","Because mutually exclusive events always have probability 1"], c: 2, e: "Mutually exclusive events cannot happen together, so one occurring tells you the other did not, which is dependence." },
    { st: "3.2.4.2", d: "check", q: "Which formula gives P(A or B) for any two events?", o: ["P(A) minus P(B)","P(A) plus P(B)","P(A) times P(B)","P(A) plus P(B) minus P(A and B)"], c: 3, e: "Adding the two probabilities counts the overlap twice, so P(A and B) is subtracted once." },
    { st: "3.2.4.2", d: "drill", q: "Events A and B are independent with P(A) = 0.5 and P(B) = 0.6. What is P(A and B)?", o: ["0.3", "1.1", "0.1", "0.8"], c: 0, e: "Independence means multiply, so 0.5 times 0.6 gives 0.3." },
    { st: "3.2.4.2", d: "drill", q: "P(A and B) = 0.2 and P(B) = 0.5. What is P(A given B)?", o: ["0.1", "0.4", "0.7", "2.5"], c: 1, e: "Dividing the joint probability by P(B) gives 0.2 over 0.5, which is 0.4." },
    { st: "3.2.4.2", d: "drill", q: "Two fair dice are rolled. What is the probability that both show a six?", o: ["1/12", "1/6", "1/36", "1/3"], c: 2, e: "The rolls are independent, so the probabilities multiply to give 1/36." },
    { st: "3.2.4.2", d: "drill", q: "P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.1. What is P(A or B)?", o: ["0.9","0.2","0.1","0.8"], c: 3, e: "Adding gives 0.9, and subtracting the overlap of 0.1 leaves 0.8." },
    { st: "3.2.4.2", d: "exam", q: "A bag holds 5 red and 3 blue counters. Two are taken without replacement. What is the probability that the second is red, given that the first was red?", o: ["4/7", "5/8", "4/8", "5/7"], c: 0, e: "One red has gone, so 4 red remain in a bag of 7 counters." },
    { st: "3.2.4.2", d: "exam", q: "In a group, 60 percent study French, 30 percent study German and 10 percent study both. What is the probability that a student studies German, given that they study French?", o: ["1/2","1/6","1/3","1/10"], c: 1, e: "Dividing the overlap of 0.1 by P(French) of 0.6 gives one sixth." },
    { st: "3.2.4.2", d: "exam", q: "Independent events have P(A) = 0.3 and P(B) = 0.5. What is the probability that neither occurs?", o: ["0.15","0.65","0.35","0.2"], c: 2, e: "The complements have probabilities 0.7 and 0.5, and multiplying them gives 0.35." },
    { st: "3.2.4.2", d: "exam", q: "A tree has P(A) = 0.6, then P(B given A) = 0.5 and P(B given not A) = 0.2. What is P(B)?", o: ["0.30","0.70","0.50","0.38"], c: 3, e: "The two branch products are 0.3 and 0.08, and adding them gives 0.38." },
  ],
};
