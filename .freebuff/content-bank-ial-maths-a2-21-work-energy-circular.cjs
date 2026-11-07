// OxfordAQA International A-Level Mathematics (9660) — A2, M2 Mechanics.
// Topic 3.5.5 "Work, Energy and Circular Motion": 24 questions, 8 per tier across
// three statements.
module.exports = {
  subject: "mathematics-ial",
  level: "A2",
  topicSlug: "3-5-5",
  title: "Work, Energy and Circular Motion — Topic Questions",
  questions: [
    // 3.5.5.1 Work, kinetic and potential energy
    { st: "3.5.5.1", d: "check", q: "How is the work done by a constant force calculated?", o: ["Force times the distance moved in the direction of the force", "Force times the total distance regardless of direction", "Force divided by distance", "Force times time"], c: 0, e: "Only the component of displacement along the force contributes to work." },
    { st: "3.5.5.1", d: "check", q: "What is the kinetic energy of a body of mass m moving at speed v?", o: ["Half m v","Half m v squared","m v squared","m v"], c: 1, e: "Kinetic energy grows with the square of the speed, which is why stopping distances rise steeply." },
    { st: "3.5.5.1", d: "check", q: "What is the gain in potential energy when a mass m rises through a height h?", o: ["m g divided by h","m h","m g h","Half m g h"], c: 2, e: "Lifting against gravity stores energy equal to the weight multiplied by the height gained." },
    { st: "3.5.5.1", d: "drill", q: "What is the kinetic energy of a 2 kg body moving at 3 m/s?", o: ["18 J","6 J","3 J","9 J"], c: 3, e: "Half of 2 times 9 gives 9 J, since the speed enters squared." },
    { st: "3.5.5.1", d: "drill", q: "How much work does a 10 N force do moving a body 4 m in its direction?", o: ["40 J", "2.5 J", "14 J", "0.4 J"], c: 0, e: "Work is force times displacement, so 40 J." },
    { st: "3.5.5.1", d: "exam", q: "A body falls 5 m from rest. What is its speed on landing, taking g as 9.8?", o: ["2.2 m/s","9.9 m/s","7.0 m/s","49 m/s"], c: 1, e: "Equating mgh to half mv squared gives a speed of about 9.9 m/s." },
    { st: "3.5.5.1", d: "exam", q: "A 3 kg block slides down a rough slope losing 20 J to friction and falling 4 m. What is its speed at the bottom if it started from rest, taking g as 9.8?", o: ["About 11.4 m/s","About 5.5 m/s","About 7.9 m/s","About 8.9 m/s"], c: 2, e: "The gain is 117.6 J less 20 J, and solving for the speed gives about 7.9 m/s." },
    { st: "3.5.5.1", d: "exam", q: "Why can the work-energy principle replace resolving forces in many problems?", o: ["It ignores friction entirely","It applies only to circular motion","It removes the need for mass","It relates speeds and heights without needing the forces at every stage"], c: 3, e: "Energy accounting tracks the whole journey at once, which is simpler when the path or forces vary." },

    // 3.5.5.2 Power
    { st: "3.5.5.2", d: "check", q: "How is average power defined?", o: ["Work done divided by the time taken", "Work done multiplied by the time", "Force divided by time", "Energy times distance"], c: 0, e: "Power measures the rate of transfer of energy, so it is energy per unit time." },
    { st: "3.5.5.2", d: "check", q: "Which expression gives the power of a constant force acting on a body moving at speed v?", o: ["Force times time","Force times speed","Force divided by speed","Half force times speed squared"], c: 1, e: "Work per unit time becomes force times distance per unit time." },
    { st: "3.5.5.2", d: "check", q: "What is the SI unit of power", o: ["The newton","The newton second","The watt","The joule"], c: 2, e: "One watt is one joule per second, the SI rate of energy transfer." },
    { st: "3.5.5.2", d: "drill", q: "How much power is developed doing 300 J of work in 5 s?", o: ["1500 W","0.017 W","305 W","60 W"], c: 3, e: "Dividing the work by the time gives 60 W." },
    { st: "3.5.5.2", d: "drill", q: "A car experiences 500 N of resistance at a steady 20 m/s. What power is needed to maintain that speed?", o: ["10 kW", "25 kW", "0.5 kW", "100 kW"], c: 0, e: "Power is force times speed, so 500 times 20 gives 10000 W." },
    { st: "3.5.5.2", d: "drill", q: "A motor lifts a 50 kg load at 2 m/s. What power is required, taking g as 9.8?", o: ["1960 W","980 W","490 W","100 W"], c: 1, e: "The lifting force equals the weight, so 490 N times 2 m/s gives 980 W." },
    { st: "3.5.5.2", d: "exam", q: "A car of 1200 kg accelerates from rest to 20 m/s in 10 s against 400 N of resistance. What average power is needed?", o: ["About 32 kW","About 12 kW","About 28 kW","About 24 kW"], c: 2, e: "The kinetic energy gain is 240 kJ and the work against resistance 80 kJ, giving about 32 kW in total." },
    { st: "3.5.5.2", d: "exam", q: "Why does the power needed to climb a hill at constant speed exceed that needed on the flat?", o: ["The engine becomes less efficient uphill","Friction disappears on a slope","The mass increases","An extra force must overcome the component of weight along the slope"], c: 3, e: "Power is force times speed, and the slope adds a weight component to the resistance already present." },

    // 3.5.5.3 Uniform circular motion
    { st: "3.5.5.3", d: "check", q: "What is the acceleration of a body moving in a circle of radius r at speed v?", o: ["v squared divided by r, directed towards the centre", "v divided by r, directed outwards", "v squared times r, directed along the tangent", "Zero, since the speed is constant"], c: 0, e: "The speed is constant but the direction changes, so there is a centripetal acceleration towards the centre." },
    { st: "3.5.5.3", d: "exam", q: "What force is required to keep a mass m moving in a circle of radius r at speed v?", o: ["No force is needed","m v squared divided by r, towards the centre","m v divided by r, away from the centre","m r v squared, along the tangent"], c: 1, e: "Newton's second law turns the centripetal acceleration into a net inward force." },
    { st: "3.5.5.3", d: "check", q: "How is angular speed related to linear speed on a circle?", o: ["They are equal","Linear speed equals radius divided by angular speed","Linear speed equals radius times angular speed","Linear speed equals angular speed divided by radius"], c: 2, e: "A point further from the centre covers more arc for the same angle turned." },
    { st: "3.5.5.3", d: "drill", q: "What is the acceleration of a body moving at 6 m/s on a circle of radius 2 m?", o: ["3 m/s squared","72 m/s squared","12 m/s squared","18 m/s squared"], c: 3, e: "Squaring the speed and dividing by the radius gives 18." },
    { st: "3.5.5.3", d: "drill", q: "What force keeps a 2 kg body moving at 4 m/s on a circle of radius 0.5 m?", o: ["64 N", "16 N", "8 N", "4 N"], c: 0, e: "The centripetal force is 2 times 16 divided by 0.5, which is 64 N." },
    { st: "3.5.5.3", d: "drill", q: "A body moves at 10 m/s on a circle of radius 2 m. What is its angular speed?", o: ["2 radians per second","5 radians per second","20 radians per second","0.2 radians per second"], c: 1, e: "Dividing the linear speed by the radius gives 5 radians per second." },
    { st: "3.5.5.3", d: "exam", q: "A car of 800 kg takes a bend of radius 50 m at 20 m/s. What friction is needed, and in which direction?", o: ["320 N towards the centre","160000 N towards the centre","6400 N towards the centre of the bend","6400 N away from the centre"], c: 2, e: "The centripetal force is 800 times 400 divided by 50, which is 6400 N inward, supplied by friction." },
    { st: "3.5.5.3", d: "exam", q: "At the top of a vertical loop, which forces act towards the centre?", o: ["Only the normal reaction acts","Only the weight acts upward","Neither acts towards the centre","The weight and the normal reaction both act downward"], c: 3, e: "Both the weight and the reaction from the track point inward at the highest point, together providing the centripetal force." },
  ],
};
