// OxfordAQA International A-Level Mathematics (9660) — AS, PSM1.
// Topic 3.2.2 "Trigonometry": 24 questions, 8 per tier across five statements.
module.exports = {
  subject: "mathematics-ial",
  level: "AS",
  topicSlug: "3-2-2",
  title: "Trigonometry — Topic Questions",
  questions: [
    // 3.2.2.1 Sine and cosine rules, including the area formula
    { st: "3.2.2.1", d: "check", q: "Which rule links a side to the angle opposite it and the other side-angle pairs?", o: ["The cosine rule", "The sine rule", "Pythagoras' theorem", "The area formula"], c: 1, e: "The sine rule states that a divided by sin A equals b divided by sin B, and each pair is a side with its opposite angle." },
    { st: "3.2.2.1", d: "check", q: "The area of a triangle is given by which expression?", o: ["Half a b sin C", "a b cos C", "Half a b cos C", "a b sin C"], c: 0, e: "The area is half the product of two sides times the sine of the angle between them, and the angle must be the included one." },
    { st: "3.2.2.1", d: "drill", q: "A triangle has a = 8, b = 5 and included angle C = 30 degrees. What is its area?", o: ["17.3","40","10","20"], c: 2, e: "Half of 8 times 5 is 20, and multiplying by sin 30 of 0.5 gives 10." },
    { st: "3.2.2.1", d: "drill", q: "In a triangle, angle A = 40 degrees, angle B = 60 degrees and a = 7. Find b.", o: ["6.19","7.00","5.20","9.43"], c: 3, e: "The sine rule gives b as 7 times sin 60 divided by sin 40, which is about 9.43. Using the cosines here is the usual slip." },
    { st: "3.2.2.1", d: "exam", q: "A triangle has sides 5, 7 and 8. What is the size of the largest angle?", o: ["81.8 degrees", "60 degrees", "38.2 degrees", "120 degrees"], c: 0, e: "The largest angle faces the side 8, and the cosine rule gives cos C as 10/70, so C is about 81.8 degrees." },

    // 3.2.2.2 Radian measure, arc length and sector area
    { st: "3.2.2.2", d: "check", q: "How many radians are there in a full turn?", o: ["pi", "2 pi", "pi divided by 2", "360"], c: 1, e: "A full turn is 360 degrees, which is 2 pi radians, since pi radians is half a turn." },
    { st: "3.2.2.2", d: "check", q: "The arc length of a sector with radius r and angle theta radians is which expression?", o: ["r squared theta","2 r theta","r theta","half r theta"], c: 2, e: "Arc length is the fraction of the circumference, so it equals r times the angle in radians." },
    { st: "3.2.2.2", d: "drill", q: "A sector has radius 6 and angle 1.5 radians. What is the arc length?", o: ["4","18","3","9"], c: 3, e: "Arc length is r theta, so 6 times 1.5 gives 9. Halving for the area formula is a different calculation." },
    { st: "3.2.2.2", d: "drill", q: "A sector of radius 4 has area 12. What is its angle in radians?", o: ["1.5", "3", "0.75", "6"], c: 0, e: "Half r squared is 8, so 8 theta equals 12 and theta is 1.5. Forgetting the half gives 0.75." },
    { st: "3.2.2.2", d: "exam", q: "Convert 150 degrees to radians, in terms of pi.", o: ["7 pi / 6","5 pi / 6","3 pi / 4","2 pi / 3"], c: 1, e: "Multiplying by pi over 180 gives 150 pi over 180, which simplifies to 5 pi over 6." },

    // 3.2.2.3 Trigonometric graphs
    { st: "3.2.2.3", d: "check", q: "What is the period of y = sin x, measured in degrees?", o: ["90", "180", "360", "720"], c: 2, e: "The sine curve repeats every full turn, so its period is 360 degrees." },
    { st: "3.2.2.3", d: "check", q: "What is the amplitude of y = 3 cos x?", o: ["6","2 pi","1","3"], c: 3, e: "The multiplier in front sets the amplitude, so the curve oscillates 3 units either side of its central value." },
    { st: "3.2.2.3", d: "drill", q: "How many solutions does sin x = 0.5 have for x between 0 and 360 degrees?", o: ["1", "2", "3", "4"], c: 1, e: "Sine is positive in two quadrants, so there are solutions at 30 and at 150 degrees." },
    { st: "3.2.2.3", d: "drill", q: "The graph of y = tan x has vertical asymptotes how far apart, in degrees?", o: ["180","360","45","90"], c: 0, e: "Tangent repeats every 180 degrees and is undefined at each odd multiple of 90 degrees." },
    { st: "3.2.2.3", d: "exam", q: "What is the period of y = sin 2x, in degrees?", o: ["90","720","180","360"], c: 2, e: "Doubling the angle halves the period, so the curve repeats every 180 degrees." },

    // 3.2.2.4 Trigonometric identities
    { st: "3.2.2.4", d: "check", q: "Which identity is true for every value of x?", o: ["sin^2 x - cos^2 x = 1","tan x = cos x divided by sin x","sin x + cos x = 1","sin^2 x + cos^2 x = 1"], c: 3, e: "The point (cos x, sin x) lies on the unit circle, so the squares of the coordinates add to 1." },
    { st: "3.2.2.4", d: "check", q: "tan x equals which ratio of sine and cosine?", o: ["cos x divided by sin x", "sin x divided by cos x", "sin x times cos x", "1 divided by sin x"], c: 1, e: "Tangent is sine over cosine, which is why it is undefined wherever cosine is zero." },
    { st: "3.2.2.4", d: "drill", q: "Given sin x = 0.6 and x is acute, what is cos x?", o: ["0.8", "0.4", "0.6", "0.36"], c: 0, e: "The identity gives cos squared as 1 minus 0.36, which is 0.64, and the positive root is 0.8 because x is acute." },
    { st: "3.2.2.4", d: "exam", q: "Given tan x = 3/4 and x is acute, what is sin x?", o: ["0.75","1.33","0.6","0.8"], c: 2, e: "A 3-4-5 triangle gives sine of 0.6 and cosine of 0.8, and their ratio is 0.75 as required." },
    { st: "3.2.2.4", d: "exam", q: "If cos x = 1/2, what is sin^2 x?", o: ["1/4","1/2","3/2","3/4"], c: 3, e: "The identity gives sin squared as 1 minus a quarter, which is three quarters." },

    // 3.2.2.5 Trigonometric equations
    { st: "3.2.2.5", d: "exam", q: "What is the principal value of the solution to sin x = 0.5?", o: ["30 degrees", "150 degrees", "60 degrees", "45 degrees"], c: 0, e: "The principal value is the one the inverse function returns, 30 degrees, and the second solution comes from the symmetry of the curve." },
    { st: "3.2.2.5", d: "drill", q: "Solve cos x = 0.5 for x between 0 and 360 degrees.", o: ["120 and 240","60 and 300","30 and 150","60 and 120"], c: 1, e: "Cosine is positive in the first and fourth quadrants, giving 60 and 360 minus 60, which is 300." },
    { st: "3.2.2.5", d: "exam", q: "Solve tan x = 1 for x between 0 and 360 degrees.", o: ["135 and 315","45 only","45 and 225","45 and 135"], c: 2, e: "Tangent repeats every 180 degrees, so the second solution is 45 plus 180, which is 225." },
    { st: "3.2.2.5", d: "exam", q: "Solve 2 sin x = 1 for x between 0 and 360 degrees.", o: ["60 and 300","30 and 330","30 only","30 and 150"], c: 3, e: "Dividing first gives sin x = 0.5, whose solutions in the full turn are 30 and 150 degrees." },
  ],
};
