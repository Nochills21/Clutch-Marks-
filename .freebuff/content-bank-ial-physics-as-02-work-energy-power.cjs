// OxfordAQA International A-Level Physics (9630) — AS, 4.1 Mechanics.
// Topic 4.1.2 "Work, energy and power": 24 questions, 8 per tier across four statements.
module.exports = {
  subject: "physics-ial",
  level: "AS",
  topicSlug: "4-1-2",
  title: "Work, Energy and Power — Topic Questions",
  questions: [
    // 4.1.2.1 Work, energy and power
    { st: "4.1.2.1", d: "check", q: "How is the work done by a constant force defined?", o: ["Force times the distance moved in the direction of the force", "Force times the time taken", "Force divided by the distance moved", "Mass times acceleration"], c: 0, e: "Only the displacement along the force counts, which is why a force at right angles to the motion does no work." },
    { st: "4.1.2.1", d: "check", q: "What is the SI unit of work and of energy?", o: ["The kilogram","The joule","The newton","The watt"], c: 1, e: "One joule is the work done by one newton acting through one metre." },
    { st: "4.1.2.1", d: "drill", q: "A force of 20 N moves a box 3 m in its own direction. How much work is done?", o: ["6.7 J","0.15 J","60 J","23 J"], c: 2, e: "Work is force times displacement, so 20 multiplied by 3 gives 60 J." },
    { st: "4.1.2.1", d: "drill", q: "A horizontal force of 5 N pulls a case 4 m while friction is 3 N. How much work does friction do against the motion?", o: ["20 J","8 J","2 J","12 J"], c: 3, e: "Friction acts backwards, and its magnitude times the distance is 3 multiplied by 4, which is 12 J." },
    { st: "4.1.2.1", d: "exam", q: "A rope pulls a sledge with 50 N at 30 degrees above the horizontal over 10 m. What work does the pull do?", o: ["About 433 J", "About 500 J", "About 250 J", "About 87 J"], c: 0, e: "Only the horizontal component of 50 cos 30 does work along the 10 m, giving about 433 J." },
    { st: "4.1.2.1", d: "exam", q: "A person carries a 20 kg box horizontally at constant height. What work does the upward force do against gravity?", o: ["196 J per metre","No work, because the force is perpendicular to the motion","400 J per metre","200 J per metre"], c: 1, e: "The supporting force is vertical while the displacement is horizontal, so there is no displacement along the force." },

    // 4.1.2.2 Kinetic and potential energy
    { st: "4.1.2.2", d: "check", q: "What is the kinetic energy of a body of mass m moving at speed v?", o: ["m v","Half m v","Half m v squared","m v squared"], c: 2, e: "Kinetic energy grows with the square of the speed, which is why braking distances rise so steeply." },
    { st: "4.1.2.2", d: "check", q: "What is the gain in gravitational potential energy when a mass m rises through a height h?", o: ["m h","Half m g h","m g divided by h","m g h"], c: 3, e: "Lifting stores energy equal to the weight multiplied by the height gained." },
    { st: "4.1.2.2", d: "drill", q: "What is the kinetic energy of a 4 kg body moving at 5 m/s?", o: ["50 J", "20 J", "100 J", "10 J"], c: 0, e: "Kinetic energy is half the mass times the square of the speed, so half of 4 times 25 gives 50 J." },
    { st: "4.1.2.2", d: "drill", q: "How much potential energy does a 3 kg mass gain when lifted 2 m, taking g as 9.8?", o: ["About 15 J","About 59 J","About 29 J","About 6 J"], c: 1, e: "Mass times g times height gives 3 times 9.8 times 2, which is about 59 J." },
    { st: "4.1.2.2", d: "exam", q: "A 2 kg ball falls 5 m from rest. What is its speed just before landing, taking g as 9.8?", o: ["About 49 m/s","About 4.9 m/s","About 9.9 m/s","About 7.0 m/s"], c: 2, e: "Equating the potential energy lost to the kinetic energy gained gives a speed of about 9.9 m/s." },
    { st: "4.1.2.2", d: "exam", q: "A 0.5 kg ball moving at 8 m/s is brought to rest. How much energy is dissipated?", o: ["4 J","32 J","8 J","16 J"], c: 3, e: "The kinetic energy is half of 0.5 times 64, which is 16 J, and all of it is dissipated." },

    // 4.1.2.3 Power
    { st: "4.1.2.3", d: "check", q: "How is average power defined?", o: ["Energy transferred divided by the time taken", "Energy multiplied by the time taken", "Force divided by the time taken", "Work multiplied by the distance moved"], c: 0, e: "Power is the rate of energy transfer, so it is energy per unit time." },
    { st: "4.1.2.3", d: "check", q: "Which expression gives the power of a force acting along the direction of motion at speed v?", o: ["Half force times speed squared","Force times speed","Force times time","Force divided by speed"], c: 1, e: "Work per unit time becomes force times distance per unit time, which is force times speed." },
    { st: "4.1.2.3", d: "drill", q: "A motor does 600 J of work in 4 s. What is its power?", o: ["0.0067 W","604 W","150 W","2400 W"], c: 2, e: "Dividing the work by the time gives 150 W." },
    { st: "4.1.2.3", d: "drill", q: "What power is needed to raise a 20 kg load at 0.5 m/s, taking g as 9.8?", o: ["About 196 W","About 49 W","About 10 W","About 98 W"], c: 3, e: "The lifting force equals the 196 N weight, and 196 times 0.5 gives about 98 W." },
    { st: "4.1.2.3", d: "exam", q: "A car experiences 800 N of total resistance at 25 m/s. What power must the engine deliver to hold that speed?", o: ["20 kW", "32 kW", "0.8 kW", "200 kW"], c: 0, e: "Power is force times speed, so 800 multiplied by 25 gives 20000 W." },
    { st: "4.1.2.3", d: "exam", q: "A pump raises 300 kg of water through 10 m every minute, taking g as 9.8. What useful output power is that?", o: ["About 2940 W","About 490 W","About 29 kW","About 8.2 W"], c: 1, e: "The work is 300 times 9.8 times 10, which is 29400 J, and dividing by 60 s gives about 490 W." },

    // 4.1.2.4 Conservation of energy
    { st: "4.1.2.4", d: "check", q: "What does the principle of conservation of energy state?", o: ["Energy can be created by doing work","Only kinetic energy is conserved","Energy can be transferred between forms but is never created or destroyed","Energy is always lost as heat"], c: 2, e: "Energy is conserved overall, though it may end up in a less useful form such as heat." },
    { st: "4.1.2.4", d: "check", q: "How is the efficiency of a device defined?", o: ["Total input energy divided by useful output energy","Useful power multiplied by the time taken","Input energy minus output energy","Useful output energy divided by total input energy"], c: 3, e: "Efficiency compares what the device delivers with what it was given, and is often quoted as a percentage." },
    { st: "4.1.2.4", d: "drill", q: "A lamp takes 100 J of electrical energy and gives out 20 J of light. What is its efficiency?", o: ["20 per cent", "80 per cent", "5 per cent", "120 per cent"], c: 0, e: "The useful output divided by the input is 20 over 100, which is 20 per cent; the rest becomes heat." },
    { st: "4.1.2.4", d: "drill", q: "A ball dropped from 5 m bounces back to 3 m. What fraction of its energy is lost at the bounce?", o: ["67 per cent","40 per cent","60 per cent","20 per cent"], c: 1, e: "The rebound height is 3 of the original 5, so the loss is 2 parts in 5, which is 40 per cent." },
    { st: "4.1.2.4", d: "exam", q: "A 1200 kg car brakes from 20 m/s to rest. If half of the energy heats the brakes, how much heat is produced?", o: ["About 480 kJ","About 60 kJ","About 120 kJ","About 240 kJ"], c: 2, e: "The kinetic energy is half of 1200 times 400, which is 240 kJ, and half of that is 120 kJ." },
    { st: "4.1.2.4", d: "exam", q: "A roller coaster car starts 30 m up and reaches the bottom at 20 m/s. Taking g as 9.8, what fraction of its initial energy was lost to friction?", o: ["About 68 per cent","About 50 per cent","About 12 per cent","About 32 per cent"], c: 3, e: "Each kilogram starts with 294 J and arrives with 200 J, so 94 J of the 294 J is lost, about 32 per cent." },
  ],
};
