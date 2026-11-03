// OxfordAQA International A-Level Physics (9630) — AS, 4.2 Electricity.
// Topic 4.2.1 "Electric circuits": 28 questions across seven statements, four
// per statement, with at least eight in each tier.
module.exports = {
  subject: "physics-ial",
  level: "AS",
  topicSlug: "4-2-1",
  title: "Electric Circuits — Topic Questions",
  questions: [
    // 4.2.1.1 Electric current and charge
    { st: "4.2.1.1", d: "check", q: "How is electric current defined?", o: ["The rate of flow of charge", "The energy per unit charge", "The resistance of a conductor", "The charge stored in a cell"], c: 0, e: "Current is charge passing a point per second, which is why it is measured in coulombs per second." },
    { st: "4.2.1.1", d: "check", q: "What does the equation charge equals current times time describe?", o: ["The power dissipated in a resistor","The charge that flows when a steady current runs for a given time","The energy delivered by a cell","The resistance of a wire"], c: 1, e: "Multiplying the current in amperes by the time in seconds gives the charge in coulombs." },
    { st: "4.2.1.1", d: "drill", q: "How much charge flows when a current of 2 A runs for 30 s?", o: ["0.067 C","32 C","60 C","15 C"], c: 2, e: "Charge is current times time, so 2 multiplied by 30 gives 60 C." },
    { st: "4.2.1.1", d: "exam", q: "Taking the charge on an electron as 1.6 × 10^-19 C, how many electrons carry 1 C?", o: ["About 1.6 × 10^19","About 6.25 × 10^20","About 1.6 × 10^-19","About 6.25 × 10^18"], c: 3, e: "Dividing 1 C by 1.6 × 10^-19 C per electron gives about 6.25 × 10^18 electrons." },

    // 4.2.1.2 Resistance and resistivity
    { st: "4.2.1.2", d: "check", q: "How is the resistance of a component defined?", o: ["The potential difference across it divided by the current through it", "The current through it divided by the potential difference", "The power it dissipates divided by the current", "The charge it stores divided by the voltage"], c: 0, e: "Resistance is the opposition to current, measured as the volts needed per ampere." },
    { st: "4.2.1.2", d: "check", q: "Which equation gives the resistivity of a material?", o: ["Area divided by resistance times length","Resistance times area divided by length","Resistance times length divided by area","Resistance divided by area times length"], c: 1, e: "Rearranging resistance equals resistivity times length over area isolates the resistivity." },
    { st: "4.2.1.2", d: "drill", q: "A 1 m wire of area 1 × 10^-6 square metres has resistivity 1.7 × 10^-8 ohm metres. What is its resistance?", o: ["0.0017 ohm","1.7 ohm","0.017 ohm","0.17 ohm"], c: 2, e: "Multiplying the resistivity by the length and dividing by the area gives 0.017 ohm." },
    { st: "4.2.1.2", d: "exam", q: "A wire is replaced by one of twice the length and half the cross-sectional area, of the same material. How does its resistance change?", o: ["It doubles","It stays the same","It halves","It becomes four times larger"], c: 3, e: "Doubling the length doubles the resistance and halving the area doubles it again, so the total is four times." },

    // 4.2.1.3 E.M.F. and p.d.
    { st: "4.2.1.3", d: "check", q: "What is the electromotive force of a source?", o: ["The energy transferred to each unit of charge by the source", "The energy transferred from each unit of charge by a component", "The total charge the source can deliver", "The resistance inside the source"], c: 0, e: "E.m.f. is energy per unit charge supplied, measured in volts, which are joules per coulomb." },
    { st: "4.2.1.3", d: "check", q: "Why is the volt equivalent to a joule per coulomb?", o: ["Because a coulomb is a watt second","E.m.f. and p.d. are both defined as energy transferred per unit charge","Because a volt is a newton per metre","Because charge is measured in joules"], c: 1, e: "Both quantities measure energy per charge, so their unit is the joule divided by the coulomb." },
    { st: "4.2.1.3", d: "drill", q: "A supply of e.m.f. 12 V transfers energy to 3 C of charge. How much energy is transferred?", o: ["0.25 J","15 J","36 J","4 J"], c: 2, e: "Energy is e.m.f. times charge, so 12 multiplied by 3 gives 36 J." },
    { st: "4.2.1.3", d: "exam", q: "Why is the terminal p.d. of a battery lower than its e.m.f. while it is delivering current?", o: ["The e.m.f. falls permanently once current flows","Charge leaks out of the connecting wires","The voltmeter takes most of the current","Energy per unit charge is dissipated in the battery's internal resistance"], c: 3, e: "The lost volts are the current times the internal resistance, so the terminal p.d. is the e.m.f. minus them." },

    // 4.2.1.4 Electrical power
    { st: "4.2.1.4", d: "check", q: "Which expression gives the power dissipated by a component?", o: ["Current times potential difference", "Current divided by potential difference", "Potential difference divided by current", "Charge times potential difference"], c: 0, e: "Power is energy per second, and each coulomb carries energy equal to the p.d." },
    { st: "4.2.1.4", d: "drill", q: "A resistor carries 2 A with 6 V across it. What power does it dissipate?", o: ["4 W","12 W","3 W","8 W"], c: 1, e: "Multiplying the current by the potential difference gives 12 W." },
    { st: "4.2.1.4", d: "exam", q: "A 2 kW kettle runs for 3 minutes. How much energy does it transfer?", o: ["36 kJ","600 kJ","360 kJ","6 kJ"], c: 2, e: "Three minutes is 180 s, and 2000 W times 180 s gives 360 000 J." },
    { st: "4.2.1.4", d: "exam", q: "Why is power also equal to the current squared times the resistance?", o: ["Because resistance is power per ampere","Because current is squared in every circuit equation","Because energy is always proportional to resistance","Substituting the potential difference as current times resistance into power equals current times p.d. gives it"], c: 3, e: "The two forms are equivalent, and the squared form is useful when the resistance is known rather than the p.d." },

    // 4.2.1.5 Internal resistance
    { st: "4.2.1.5", d: "check", q: "What is the internal resistance of a cell?", o: ["The resistance of the cell's own materials to the current it supplies", "The resistance of the external circuit", "The resistance of the voltmeter used to measure it", "The charge stored in the cell"], c: 0, e: "Every source has some internal resistance, which is why its terminal p.d. falls as the current rises." },
    { st: "4.2.1.5", d: "drill", q: "A cell of e.m.f. 6 V and internal resistance 0.5 ohm delivers 2 A. What is its terminal p.d.?", o: ["4 V","5 V","6 V","7 V"], c: 1, e: "The lost volts are 2 times 0.5, which is 1 V, so the terminal p.d. is 5 V." },
    { st: "4.2.1.5", d: "drill", q: "What current flows when a cell of e.m.f. 9 V and internal resistance 1 ohm is connected to an 8 ohm resistor?", o: ["8 A","0.11 A","1 A","9 A"], c: 2, e: "The total resistance is 9 ohm, so the current is 9 V divided by 9 ohm." },
    { st: "4.2.1.5", d: "exam", q: "For that circuit, what is the terminal p.d. of the cell?", o: ["9 V","1 V","7 V","8 V"], c: 3, e: "The lost volts are 1 A times 1 ohm, so the terminal p.d. is 9 V minus 1 V." },

    // 4.2.1.6 Kirchhoff's laws
    { st: "4.2.1.6", d: "check", q: "What does Kirchhoff's first law express?", o: ["Conservation of charge at a junction", "Conservation of energy around a loop", "The resistance of a series circuit", "The power dissipated in a resistor"], c: 0, e: "Charge cannot accumulate at a junction, so the currents in equal the currents out." },
    { st: "4.2.1.6", d: "drill", q: "A junction has 5 A entering and 2 A leaving along one branch. What current leaves along the other branch?", o: ["5 A","3 A","7 A","2.5 A"], c: 1, e: "Charge is conserved at the junction, so the missing current is 5 minus 2." },
    { st: "4.2.1.6", d: "drill", q: "Two resistors of 6 ohm and 3 ohm are connected in parallel. What is their combined resistance?", o: ["4.5 ohm","18 ohm","2 ohm","9 ohm"], c: 2, e: "The reciprocal sum is one sixth plus one third, which is one half, so the resistance is 2 ohm." },
    { st: "4.2.1.6", d: "exam", q: "What does Kirchhoff's second law express?", o: ["Conservation of charge at a junction","The rule that current is the same everywhere","The relation between power and resistance","Conservation of energy around a closed loop"], c: 3, e: "The e.m.f.s around a loop equal the potential differences, because energy per charge is conserved." },

    // 4.2.1.7 Potential dividers
    { st: "4.2.1.7", d: "check", q: "What does a potential divider circuit do?", o: ["It splits the supply voltage between components in proportion to their resistances", "It converts alternating current to direct current", "It stores charge for later use", "It measures the internal resistance of a cell"], c: 0, e: "Because the same current flows through both resistors, each takes a share of the p.d. set by its resistance." },
    { st: "4.2.1.7", d: "drill", q: "A 12 V supply is divided between a 2 kilo-ohm and a 4 kilo-ohm resistor in series. What is the p.d. across the 4 kilo-ohm resistor?", o: ["12 V","8 V","4 V","6 V"], c: 1, e: "The 4 kilo-ohm resistor takes two thirds of the total resistance, so two thirds of 12 V is 8 V." },
    { st: "4.2.1.7", d: "exam", q: "A thermistor forms the lower resistor of a potential divider. As it warms, its resistance falls. What happens to the p.d. across it?", o: ["It stays the same","It becomes zero immediately","It falls, because the thermistor now takes a smaller share of the supply","It rises, because the current increases"], c: 2, e: "Its share of the total resistance falls, so its share of the supply voltage falls with it." },
    { st: "4.2.1.7", d: "exam", q: "Why is a potential divider with a thermistor useful as a temperature sensor?", o: ["It produces a fixed voltage at every temperature","It measures the resistance of the supply","It converts temperature into charge directly","The output p.d. changes continuously with temperature, so it can drive a meter or a control circuit"], c: 3, e: "A changing p.d. is easy to measure and to compare with a reference, which is what a thermostat needs." },
  ],
};
