// OxfordAQA International A-Level Physics (9630) — AS, 4.2 Electricity.
// Topic 4.2.1 "Electric circuits" — 40 cards.
module.exports = {
  subject: "physics-ial",
  level: "AS",
  specCode: "9630",
  topicSlug: "4-2-1",
  setTitle: "Electric Circuits — Key Terms & Definitions",
  cards: [
    { t: "4.2.1.1", f: "Definition of electric current", b: "The rate of flow of charge past a point, measured in amperes." },
    { t: "4.2.1.1", f: "The equation for charge in terms of current", b: "Charge equals current multiplied by time, giving coulombs." },
    { t: "4.2.1.1", f: "Charge flowing when 2 A runs for 30 s", b: "60 C, from current multiplied by time." },
    { t: "4.2.1.1", f: "Number of electrons carrying 1 C", b: "About 6.25 × 10^18, from 1 C divided by 1.6 × 10^-19 C per electron." },
    { t: "4.2.1.1", f: "What one ampere means in base units", b: "One coulomb of charge passing a point each second." },
    { t: "4.2.1.1", f: "Why current is the same all round a series circuit", b: "Charge cannot pile up, so every coulomb passing one point must pass each other point." },

    { t: "4.2.1.2", f: "Definition of resistance", b: "The potential difference across a component divided by the current through it." },
    { t: "4.2.1.2", f: "Equation for resistivity", b: "Resistance times cross-sectional area divided by length." },
    { t: "4.2.1.2", f: "Unit of resistivity", b: "The ohm metre, from resistance times area over length." },
    { t: "4.2.1.2", f: "Resistance of 1 m of wire with resistivity 1.7 × 10^-8 and area 1 × 10^-6", b: "0.017 ohm, from the resistivity times 1 m divided by 1 × 10^-6 square metres." },
    { t: "4.2.1.2", f: "Effect of doubling length and halving area on resistance", b: "It becomes four times larger, since both changes double it." },
    { t: "4.2.1.2", f: "Why a metal's resistance rises with temperature", b: "Stronger lattice vibrations scatter the conduction electrons more often." },

    { t: "4.2.1.3", f: "Definition of electromotive force", b: "The energy transferred to each unit of charge by a source." },
    { t: "4.2.1.3", f: "Definition of potential difference", b: "The energy transferred from each unit of charge by a component." },
    { t: "4.2.1.3", f: "Why the volt is a joule per coulomb", b: "Both e.m.f. and p.d. measure energy transferred per unit charge." },
    { t: "4.2.1.3", f: "Energy transferred by a 12 V supply to 3 C", b: "36 J, from e.m.f. multiplied by charge." },
    { t: "4.2.1.3", f: "What the lost volts are", b: "The current multiplied by the internal resistance of the source." },
    { t: "4.2.1.3", f: "Why the terminal p.d. falls as current rises", b: "The lost volts grow with the current, so less of the e.m.f. reaches the external circuit." },

    { t: "4.2.1.4", f: "Power in terms of current and p.d.", b: "Power equals current multiplied by potential difference." },
    { t: "4.2.1.4", f: "Power in terms of current and resistance", b: "Power equals the current squared multiplied by the resistance." },
    { t: "4.2.1.4", f: "Power dissipated by 2 A at 6 V", b: "12 W, from current times potential difference." },
    { t: "4.2.1.4", f: "Energy used by a 2 kW kettle in 3 minutes", b: "360 kJ, from 2000 W times 180 s." },
    { t: "4.2.1.4", f: "How to find energy from power", b: "Energy equals power multiplied by the time it runs for." },
    { t: "4.2.1.4", f: "Why a resistor heats up when current flows", b: "Lattice collisions transfer the electrons' kinetic energy to the material as heat." },

    { t: "4.2.1.5", f: "Definition of internal resistance", b: "The resistance of the source's own materials to the current it supplies." },
    { t: "4.2.1.5", f: "Equation for terminal p.d.", b: "The e.m.f. minus the current times the internal resistance." },
    { t: "4.2.1.5", f: "Terminal p.d. of a 6 V cell with 0.5 ohm internal resistance at 2 A", b: "5 V, after the 1 V of lost volts." },
    { t: "4.2.1.5", f: "Current from a 9 V cell of 1 ohm internal resistance into 8 ohm", b: "1 A, from 9 V divided by the total 9 ohm." },
    { t: "4.2.1.5", f: "Terminal p.d. of that cell at 1 A", b: "8 V, from the e.m.f. minus the 1 V lost internally." },
    { t: "4.2.1.5", f: "Short-circuit current of a cell", b: "The e.m.f. divided by the internal resistance, the largest current it can deliver." },

    { t: "4.2.1.6", f: "Kirchhoff's first law", b: "The current entering a junction equals the current leaving it, conserving charge." },
    { t: "4.2.1.6", f: "Kirchhoff's second law", b: "The e.m.f.s around a closed loop equal the potential differences, conserving energy." },
    { t: "4.2.1.6", f: "Current leaving a junction with 5 A in and 2 A out on one branch", b: "3 A on the other branch." },
    { t: "4.2.1.6", f: "Combined resistance of 6 ohm and 3 ohm in parallel", b: "2 ohm, from a reciprocal sum of one sixth and one third." },
    { t: "4.2.1.6", f: "How resistances combine in series", b: "They add directly, so the total is larger than any one of them." },

    { t: "4.2.1.7", f: "What a potential divider does", b: "It splits the supply voltage in proportion to the resistances." },
    { t: "4.2.1.7", f: "Output p.d. of a divider across the lower resistor", b: "The supply times the lower resistance divided by the total resistance." },
    { t: "4.2.1.7", f: "P.d. across the 4 kilo-ohm resistor in a 2 and 4 kilo-ohm divider on 12 V", b: "8 V, since it takes two thirds of the supply." },
    { t: "4.2.1.7", f: "What happens to the p.d. across a thermistor as it warms", b: "It falls, because its resistance falls and it takes a smaller share of the supply." },
    { t: "4.2.1.7", f: "Why a divider with a thermistor makes a temperature sensor", b: "Its output p.d. changes continuously with temperature and can drive a meter or control circuit." },
  ],
};
