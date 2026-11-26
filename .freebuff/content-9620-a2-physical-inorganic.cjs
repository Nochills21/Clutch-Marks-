// OxfordAQA International AS/A-level Chemistry (9620) — A2 physical and inorganic chemistry.
module.exports = {
  level: "A2",
  topics: [
    {
      code: "3.1.8",
      name: "Thermodynamics",
      note: `
<h2>3.1.8 Thermodynamics</h2>
<p>Thermodynamics connects enthalpy, entropy and the feasibility of a reaction. Enthalpy tells us whether heat is released or absorbed; entropy tells us how the dispersal of energy changes; the Gibbs free-energy change combines both.</p>

<h3>Lattice enthalpy and Born&ndash;Haber cycles</h3>
<p>Lattice enthalpy is the enthalpy change when one mole of an ionic compound is formed from its gaseous ions (lattice formation), or when one mole of an ionic lattice is separated into gaseous ions (lattice dissociation). Lattice formation is exothermic; lattice dissociation is endothermic.</p>
<p>A Born&ndash;Haber cycle relates lattice enthalpy to other measurable enthalpy changes: enthalpy of formation of the compound, ionisation energies of the metal, electron affinity of the non-metal, atomisation enthalpies and, for some compounds, enthalpy of hydration. The cycle follows Hess's law: the direct route from elements to the ionic solid has the same enthalpy change as the indirect route through gaseous ions.</p>
<p>Lattice enthalpy becomes more exothermic when the ions are smaller and more highly charged, because the electrostatic attraction is stronger. MgO therefore has a much more exothermic lattice enthalpy than NaCl.</p>

<h3>Entropy and Gibbs free energy</h3>
<p>Entropy, <em>S</em>, is a measure of the number of ways energy can be distributed among particles. It increases when a solid melts, a liquid boils, a gas is produced, or a substance dissolves and spreads out. The standard entropy change of a reaction is &Delta;<em>S</em>&deg; = &Sigma;<em>S</em>&deg;(products) &minus; &Sigma;<em>S</em>&deg;(reactants).</p>
<p>The Gibbs free-energy change combines enthalpy and entropy at a given temperature:</p>
<p><strong>&Delta;G = &Delta;H &minus; T&Delta;S</strong></p>
<p>A reaction is feasible when &Delta;G is negative. If &Delta;H is negative and &Delta;S is positive, &Delta;G is negative at all temperatures. If &Delta;H is positive and &Delta;S is negative, the reaction is never feasible under these conditions. If both have the same sign, temperature determines feasibility: a reaction with positive &Delta;H and positive &Delta;S becomes feasible above a threshold temperature, while one with negative &Delta;H and negative &Delta;S becomes feasible below a threshold.</p>
<p>Feasibility is a thermodynamic prediction, not a guarantee. A reaction may be feasible but immeasurably slow because of a high activation energy; a catalyst can make it happen without changing &Delta;G.</p>

<h3>Worked example: feasibility</h3>
<p>For a reaction, &Delta;H = +50 kJ mol<sup>&minus;1</sup> and &Delta;S = +150 J K<sup>&minus;1</sup> mol<sup>&minus;1</sup>. Find the threshold temperature at which &Delta;G becomes negative.</p>
<p>Set &Delta;G = 0: 0 = 50 000 &minus; T(150), so T = 50 000 / 150 = 333 K. Above 333 K, T&Delta;S is larger than &Delta;H, so &Delta;G is negative and the reaction is feasible.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not say that a feasible reaction will definitely occur quickly; kinetics and activation energy also matter.</li>
<li>Use kJ and J consistently. Convert &Delta;S from J K<sup>&minus;1</sup> mol<sup>&minus;1</sup> to kJ K<sup>&minus;1</sup> mol<sup>&minus;1</sup> before combining it with &Delta;H.</li>
<li>For lattice enthalpy, distinguish formation (exothermic) from dissociation (endothermic).</li>
<li>In Born&ndash;Haber cycles, check that every arrow points in the direction of the enthalpy change you are using.</li>
<li>Entropy increases when the number of gas moles increases; this is often the quickest way to predict the sign of &Delta;S.</li>
</ul>
`,
      statements: [
        ["3.1.8.1", "Born-Haber cycles"],
        ["3.1.8.2", "Gibbs free-energy change, delta G, and entropy change, delta S"],
      ],
    },
    {
      code: "3.1.9",
      name: "Electrode potentials and electrochemical cells",
      note: `
<h2>3.1.9 Electrode potentials and electrochemical cells</h2>
<p>Electrode potentials measure the tendency of a species to gain electrons. They allow chemists to predict the direction of redox reactions and to construct electrochemical cells that convert chemical energy into electrical energy.</p>

<h3>Standard electrode potentials</h3>
<p>A standard electrode potential, <em>E</em>&deg;, is measured under standard conditions: 298 K, 100 kPa, and solutions of concentration 1 mol dm<sup>&minus;3</sup>. Potentials are measured relative to the standard hydrogen electrode (SHE), whose potential is defined as 0.00 V:</p>
<p><strong>2H<sup>+</sup>(aq) + 2e<sup>&minus;</sup> &hArr; H<sub>2</sub>(g)</strong></p>
<p>The more positive the electrode potential, the greater the tendency of the species to be reduced. A species with a more positive potential can oxidise a species with a more negative potential under standard conditions. The cell emf is <em>E</em>&deg;<sub>cell</sub> = <em>E</em>&deg;<sub>right</sub> &minus; <em>E</em>&deg;<sub>left</sub>, where the right-hand electrode is the positive terminal.</p>
<p>Cell notation is written with the anode (oxidation) on the left and the cathode (reduction) on the right, separated by a salt bridge. A vertical line represents a phase boundary and a double line represents the salt bridge, for example Zn(s) | Zn<sup>2+</sup>(aq) &Vert; Cu<sup>2+</sup>(aq) | Cu(s).</p>

<h3>Commercial applications</h3>
<p>Electrochemical cells are used in batteries and fuel cells. A primary cell is not rechargeable; a secondary cell can be recharged by reversing the reaction. In a lithium-ion cell, lithium ions move between electrodes during charge and discharge. The simplified reactions involve oxidation and reduction of lithium cobalt oxide and graphite.</p>
<p>Fuel cells produce electricity from a fuel such as hydrogen and oxygen, with water as the only product. They can be more efficient than combustion engines, but storing hydrogen and producing it sustainably remain challenges.</p>

<h3>Worked example: predicting a reaction</h3>
<p>Standard potentials: Zn<sup>2+</sup>/Zn = &minus;0.76 V; Cu<sup>2+</sup>/Cu = +0.34 V. Predict whether zinc will reduce copper(II) ions.</p>
<p>Zinc has the more negative potential, so it is more easily oxidised: Zn &rarr; Zn<sup>2+</sup> + 2e<sup>&minus;</sup>. Copper(II) has the more positive potential, so it is reduced: Cu<sup>2+</sup> + 2e<sup>&minus;</sup> &rarr; Cu. The overall reaction is Zn + Cu<sup>2+</sup> &rarr; Zn<sup>2+</sup> + Cu, with <em>E</em>&deg;<sub>cell</sub> = 0.34 &minus; (&minus;0.76) = +1.10 V. A positive cell potential means the reaction is feasible.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not reverse the sign of an electrode potential when writing a half-equation; the potential is a property of the reduction half-reaction as tabulated.</li>
<li>For a spontaneous cell, <em>E</em>&deg;<sub>cell</sub> must be positive; a negative value means the reaction is not feasible in that direction.</li>
<li>Standard conditions include 1 mol dm<sup>&minus;3</sup> for aqueous ions and 100 kPa for gases.</li>
<li>The SHE is a reference, not a practical everyday electrode; it is assigned 0.00 V by convention.</li>
<li>Do not confuse cell potential with reaction rate; a positive emf says nothing about how fast the reaction occurs.</li>
</ul>
`,
      statements: [
        ["3.1.9.1", "Electrode potentials and cells"],
        ["3.1.9.2", "Commercial applications of electrochemical cells"],
      ],
    },
    {
      code: "3.1.10",
      name: "Acids and bases",
      note: `
<h2>3.1.10 Acids and bases</h2>
<p>Acids and bases are central to aqueous chemistry. A Br&oslash;nsted&ndash;Lowry acid is a proton donor, and a base is a proton acceptor. When an acid donates a proton, it forms its conjugate base; when a base accepts one, it forms its conjugate acid.</p>

<h3>pH, Kw and strong acids</h3>
<p>pH is defined as <strong>pH = &minus;log<sub>10</sub>[H<sup>+</sup>]</strong>, where [H<sup>+</sup>] is in mol dm<sup>&minus;3</sup>. For a strong monoprotic acid, [H<sup>+</sup>] equals the acid concentration (assuming complete dissociation). For example, 0.010 mol dm<sup>&minus;3</sup> HCl has pH = &minus;log(0.010) = 2.0.</p>
<p>Water dissociates slightly: H<sub>2</sub>O &hArr; H<sup>+</sup> + OH<sup>&minus;</sup>. The ionic product of water is <strong>K<sub>w</sub> = [H<sup>+</sup>][OH<sup>&minus;</sup>]</strong>, equal to about 1.0 &times; 10<sup>&minus;14</sup> mol<sup>2</sup> dm<sup>&minus;6</sup> at 298 K. In pure water, [H<sup>+</sup>] = [OH<sup>&minus;</sup>] = 1.0 &times; 10<sup>&minus;7</sup> mol dm<sup>&minus;3</sup>, so pH = 7.0. <em>K</em><sub>w</sub> increases with temperature, so neutral pH is not exactly 7 at other temperatures.</p>
<p>For a strong base, calculate [OH<sup>&minus;</sup>] from the concentration, then use <em>K</em><sub>w</sub> to find [H<sup>+</sup>] and pH. For example, 0.010 mol dm<sup>&minus;3</sup> NaOH has [OH<sup>&minus;</sup>] = 0.010, so [H<sup>+</sup>] = 1.0 &times; 10<sup>&minus;14</sup> / 0.010 = 1.0 &times; 10<sup>&minus;12</sup> and pH = 12.0.</p>

<h3>Weak acids and Ka</h3>
<p>A weak acid dissociates only partially. For HA &hArr; H<sup>+</sup> + A<sup>&minus;</sup>, the acid dissociation constant is <strong>K<sub>a</sub> = [H<sup>+</sup>][A<sup>&minus;</sup>] / [HA]</strong> and p<em>K</em><sub>a</sub> = &minus;log<sub>10</sub><em>K</em><sub>a</sub>. A smaller <em>K</em><sub>a</sub> (larger p<em>K</em><sub>a</sub>) means a weaker acid.</p>
<p>For a weak acid, assume that [H<sup>+</sup>] &asymp; [A<sup>&minus;</sup>] and that the equilibrium concentration of HA is approximately the initial concentration. Then <em>K</em><sub>a</sub> &asymp; [H<sup>+</sup>]<sup>2</sup> / [HA]<sub>initial</sub>, so [H<sup>+</sup>] &asymp; &radic;(<em>K</em><sub>a</sub>[HA]).</p>

<h3>pH curves, indicators and buffers</h3>
<p>A pH curve shows pH against volume of titrant added. Strong acid&ndash;strong base titrations have a sharp vertical section around pH 7. Strong acid&ndash;weak base and weak acid&ndash;strong base curves have their equivalence points away from pH 7. An indicator must change colour within the sharp part of the curve; phenolphthalein is suitable for weak acid&ndash;strong base titrations, and methyl orange for strong acid&ndash;weak base titrations.</p>
<p>A buffer resists changes in pH when small amounts of acid or base are added. An acidic buffer contains a weak acid and its conjugate base in comparable amounts. Added H<sup>+</sup> reacts with the conjugate base; added OH<sup>&minus;</sup> reacts with the weak acid. The buffer pH is given by <strong>pH = p<em>K</em><sub>a</sub> + log([A<sup>&minus;</sup>]/[HA])</strong>. A buffer works best when the concentrations of the acid and conjugate base are similar, so pH &asymp; p<em>K</em><sub>a</sub>.</p>

<h3>Worked example: weak acid pH</h3>
<p>Calculate the pH of 0.100 mol dm<sup>&minus;3</sup> ethanoic acid, <em>K</em><sub>a</sub> = 1.7 &times; 10<sup>&minus;5</sup> mol dm<sup>&minus;3</sup>.</p>
<p>[H<sup>+</sup>] &asymp; &radic;(1.7 &times; 10<sup>&minus;5</sup> &times; 0.100) = &radic;(1.7 &times; 10<sup>&minus;6</sup>) = 1.3 &times; 10<sup>&minus;3</sup> mol dm<sup>&minus;3</sup>. pH = &minus;log(1.3 &times; 10<sup>&minus;3</sup>) = 2.89.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not assume a weak acid is "not acidic"; it is partially ionised, so it still has a measurable pH.</li>
<li>Use the approximation [H<sup>+</sup>] &asymp; [A<sup>&minus;</sup>] only when the acid is weak and not extremely dilute.</li>
<li>For a buffer, use the ratio of conjugate base to acid concentrations, not the sum.</li>
<li>Choose an indicator whose pH range lies within the vertical part of the titration curve.</li>
<li>Remember that <em>K</em><sub>w</sub> changes with temperature; pH 7 is neutral only at 298 K.</li>
</ul>
`,
      statements: [
        ["3.1.10.1", "Bronsted-Lowry acid-base equilibria in aqueous solution"],
        ["3.1.10.2", "Definition and determination of pH"],
        ["3.1.10.3", "The ionic product of water, Kw"],
        ["3.1.10.4", "Weak acids and bases; Ka for weak acids"],
        ["3.1.10.5", "pH curves, titrations and indicators"],
        ["3.1.10.6", "Buffer action"],
      ],
    },
    {
      code: "3.1.11",
      name: "Rate equations",
      note: `
<h2>3.1.11 Rate equations</h2>
<p>Rate equations relate the rate of reaction to the concentrations of reactants. They are determined experimentally, not from the balanced equation, and they give information about the reaction mechanism.</p>

<h3>Rate equations and orders</h3>
<p>For a reaction involving A and B, the rate equation often has the form <strong>rate = k[A]<sup>m</sup>[B]<sup>n</sup></strong>. The power <em>m</em> is the order with respect to A, and <em>n</em> is the order with respect to B. The overall order is <em>m</em> + <em>n</em>.</p>
<ul>
<li>Zero order: the rate is independent of concentration; a concentration&ndash;time graph is a straight line with a constant gradient.</li>
<li>First order: the rate is directly proportional to concentration; the half-life is constant.</li>
<li>Second order: the rate is proportional to the square of the concentration.</li>
</ul>
<p>The rate constant <em>k</em> is constant at a given temperature. Its units depend on the overall order; for a first-order reaction the units are s<sup>&minus;1</sup>, for a second-order reaction mol<sup>&minus;1</sup> dm<sup>3</sup> s<sup>&minus;1</sup>, and for a zero-order reaction mol dm<sup>&minus;3</sup> s<sup>&minus;1</sup>.</p>

<h3>Determining orders from experiment</h3>
<p>Initial-rate experiments compare the rate at different initial concentrations while keeping other concentrations constant. If doubling [A] doubles the rate, the reaction is first order in A. If doubling [A] has no effect, it is zero order. If doubling [A] quadruples the rate, it is second order.</p>
<p>Continuous monitoring methods follow concentration or a physical property over time. A colorimeter, pH meter, gas syringe or mass balance can produce a concentration&ndash;time curve. The gradient of the tangent at <em>t</em> = 0 gives the initial rate.</p>

<h3>Temperature and the Arrhenius equation</h3>
<p>The rate constant increases with temperature. The Arrhenius equation is <strong>k = A e<sup>&minus;Ea/RT</sup></strong>, where <em>A</em> is the pre-exponential factor, <em>E</em><sub>a</sub> is the activation energy, <em>R</em> is the gas constant and <em>T</em> is temperature in kelvin.</p>
<p>Taking natural logs gives <strong>ln k = &minus;E<sub>a</sub>/R &times; 1/T + ln A</strong>. A graph of ln <em>k</em> against 1/<em>T</em> is a straight line with gradient &minus;<em>E</em><sub>a</sub>/<em>R</em> and intercept ln <em>A</em>. This is a common way to determine activation energy from experimental data.</p>

<h3>Worked example: using initial rates</h3>
<p>Doubling the concentration of A doubles the rate, while doubling B has no effect. What is the rate equation?</p>
<p>The reaction is first order in A and zero order in B, so rate = k[A]. Doubling A doubles the rate; B does not appear in the rate equation because its concentration does not affect the rate.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not deduce orders from the stoichiometric coefficients; they must be found experimentally.</li>
<li>When comparing experiments, change only one concentration at a time.</li>
<li>Calculate the units of <em>k</em> from the overall order; do not simply copy a unit from a data sheet.</li>
<li>For a first-order reaction, a constant half-life is evidence for first order; for zero order, the half-life decreases as concentration falls.</li>
<li>The Arrhenius plot uses 1/<em>T</em>, not <em>T</em>; the gradient is negative, so <em>E</em><sub>a</sub> = &minus;gradient &times; <em>R</em>.</li>
</ul>
`,
      statements: [
        ["3.1.11.1", "Rate equations"],
        ["3.1.11.2", "Determination of rate equation"],
      ],
    },
    {
      code: "3.1.12",
      name: "Equilibrium constant Kp for homogeneous systems",
      note: `
<h2>3.1.12 Equilibrium constant Kp for homogeneous systems</h2>
<p>For a gaseous equilibrium, partial pressures can be used instead of concentrations. The equilibrium constant <em>K</em><sub>p</sub> is the ratio of the partial pressures of products to reactants, each raised to its stoichiometric coefficient.</p>

<h3>Partial pressure and Kp</h3>
<p>For aA(g) + bB(g) &hArr; cC(g) + dD(g), <strong>K<sub>p</sub> = p(C)<sup>c</sup>p(D)<sup>d</sup> / (p(A)<sup>a</sup>p(B)<sup>b</sup>)</strong>. The partial pressure of a gas is the pressure it would exert if it occupied the container alone. It is calculated from the mole fraction and total pressure: <strong>p<sub>gas</sub> = mole fraction &times; total pressure</strong>.</p>
<p>The units of <em>K</em><sub>p</sub> depend on the stoichiometry and must be derived by substituting the units of pressure. <em>K</em><sub>p</sub> is constant at a fixed temperature. A large value means the equilibrium lies towards the products.</p>

<h3>Worked example</h3>
<p>For H<sub>2</sub>(g) + I<sub>2</sub>(g) &hArr; 2HI(g), an equilibrium mixture has partial pressures p(H<sub>2</sub>) = 0.20 atm, p(I<sub>2</sub>) = 0.20 atm and p(HI) = 1.60 atm. Calculate <em>K</em><sub>p</sub>.</p>
<p><em>K</em><sub>p</sub> = (1.60)<sup>2</sup> / (0.20 &times; 0.20) = 2.56 / 0.040 = 64. The equilibrium favours HI.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse mole fraction with partial pressure; convert using the total pressure.</li>
<li>Include only gaseous species in the expression; pure solids and liquids are omitted.</li>
<li>Raise each partial pressure to the correct power from the balanced equation.</li>
<li>Derive the units from the expression and cancel; do not assume <em>K</em><sub>p</sub> is always dimensionless.</li>
<li><em>K</em><sub>p</sub> changes with temperature, but not with total pressure at constant temperature.</li>
</ul>
`,
      statements: [
        ["3.1.12.1", "Equilibrium constant Kp for homogeneous systems"],
      ],
    },
    {
      code: "3.2.4",
      name: "Properties of Period 3 elements and their oxides and chlorides",
      note: `
<h2>3.2.4 Properties of Period 3 elements and their oxides and chlorides</h2>
<p>The oxides and chlorides of Period 3 elements show a change from ionic to covalent bonding across the period. This change explains their structures, melting points and reactions with water.</p>

<h3>Oxides</h3>
<ul>
<li>Na<sub>2</sub>O and MgO are ionic basic oxides. They react with acids to form salts and water, and their solutions are alkaline.</li>
<li>Al<sub>2</sub>O<sub>3</sub> is amphoteric: it reacts with both acids and bases.</li>
<li>SiO<sub>2</sub> is a giant covalent acidic oxide. It is insoluble in water and unreactive under normal conditions, but it reacts with hot concentrated alkali.</li>
<li>P<sub>4</sub>O<sub>10</sub>, SO<sub>2</sub> and SO<sub>3</sub> are simple molecular acidic oxides. They react with water or alkali to form acidic solutions.</li>
<li>Cl<sub>2</sub>O<sub>7</sub> is an acidic oxide; chlorine also forms other oxides with different oxidation states.</li>
</ul>
<p>The melting points reflect structure: MgO has a high melting point because of its strong ionic lattice; SiO<sub>2</sub> has a very high melting point because it is a giant covalent network; the molecular oxides have low melting points because only weak intermolecular forces are overcome.</p>

<h3>Chlorides</h3>
<ul>
<li>NaCl and MgCl<sub>2</sub> are ionic chlorides. They dissolve in water to give neutral or slightly acidic solutions, and they conduct when molten or aqueous.</li>
<li>AlCl<sub>3</sub> is predominantly covalent and hydrolyses in water, giving an acidic solution and fumes of HCl.</li>
<li>SiCl<sub>4</sub>, PCl<sub>5</sub> and S<sub>2</sub>Cl<sub>2</sub> are covalent chlorides that hydrolyse readily, producing acidic solutions and HCl.</li>
<li>The chlorides of the non-metals are hydrolysed because the central atom has a high charge density and water attacks it.</li>
</ul>

<h3>Worked example: explaining pH</h3>
<p>Explain why a solution of MgCl<sub>2</sub> is approximately neutral, while a solution of SiCl<sub>4</sub> is strongly acidic.</p>
<p>MgCl<sub>2</sub> is ionic and dissociates into Mg<sup>2+</sup> and Cl<sup>&minus;</sup> ions. The Mg<sup>2+</sup> ion is weakly polarising, so it does not hydrolyse significantly. SiCl<sub>4</sub> is covalent; water attacks the electron-poor silicon atom, displacing chloride ions and forming silanol and HCl. The HCl makes the solution strongly acidic.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not describe all Period 3 oxides as ionic; the bonding changes from ionic to covalent across the period.</li>
<li>For amphoteric oxides, give both an acid reaction and a base reaction.</li>
<li>When explaining hydrolysis, refer to the polarising power of the central ion and the formation of HCl.</li>
<li>Relate melting point to the structure and the forces broken, not just to the formula.</li>
<li>Remember that SiO<sub>2</sub> is a giant covalent solid, not a simple molecular oxide.</li>
</ul>
`,
      statements: [
        ["3.2.4.1", "Properties of Period 3 elements and their oxides and chlorides"],
      ],
    },
    {
      code: "3.2.5",
      name: "Transition metals",
      note: `
<h2>3.2.5 Transition metals</h2>
<p>Transition metals are d-block elements that form one or more stable ions with an incomplete d sub-shell. Their characteristic properties include variable oxidation states, complex formation, coloured ions and catalytic activity.</p>

<h3>General properties and complexes</h3>
<p>A complex consists of a central metal ion surrounded by ligands. A ligand is a species with a lone pair that forms a dative covalent bond to the metal ion. Common ligands include H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>&minus;</sup>, CN<sup>&minus;</sup> and EDTA<sup>4&minus;</sup>.</p>
<ul>
<li><strong>Coordination number:</strong> the number of ligand donor atoms bonded to the metal ion. It is commonly 6 (octahedral) or 4 (tetrahedral or square planar).</li>
<li><strong>Ligand substitution:</strong> one ligand is replaced by another. For example, [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> reacts with excess ammonia to give [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>.</li>
<li><strong>Shapes:</strong> six-coordinate complexes are usually octahedral; four-coordinate complexes can be tetrahedral or square planar.</li>
<li><strong>Colour:</strong> transition-metal ions absorb visible light when electrons are excited between d orbitals split by ligands. The colour observed is complementary to the colour absorbed. Changing the ligand or oxidation state changes the splitting and therefore the colour.</li>
</ul>

<h3>Variable oxidation states and catalysis</h3>
<p>Transition metals can form ions with different oxidation states, for example Fe<sup>2+</sup> and Fe<sup>3+</sup>, and Mn in +2, +4, +6 and +7. This allows them to act as catalysts by accepting and donating electrons in different steps.</p>
<p>Heterogeneous catalysts are in a different phase from the reactants; reactants adsorb onto active sites, react, and products desorb. Homogeneous catalysts are in the same phase and often form an intermediate complex. Catalysts can be poisoned by impurities that block active sites.</p>

<h3>Worked example: ligand substitution</h3>
<p>Describe what is observed when excess ammonia is added to aqueous copper(II) sulfate.</p>
<p>A pale blue precipitate of copper(II) hydroxide forms at first. In excess ammonia, the precipitate dissolves to give a deep blue solution containing [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>. This is a ligand substitution reaction.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Not every d-block element is a transition metal; scandium and zinc do not form ions with an incomplete d sub-shell in their common chemistry.</li>
<li>When naming a complex, give the ligands alphabetically, the metal oxidation state in Roman numerals, and the overall charge.</li>
<li>Do not say that a colour change is simply "because the metal is a transition metal"; explain d-orbital splitting and the complementary colour.</li>
<li>For ligand substitution, state the formula and colour of both the original and the new complex.</li>
<li>Catalysts do not change the equilibrium position.</li>
</ul>
`,
      statements: [
        ["3.2.5.1", "General properties of transition metals"],
        ["3.2.5.2", "Substitution reactions"],
        ["3.2.5.3", "Shapes of complex ions"],
        ["3.2.5.4", "Formation of coloured ions"],
        ["3.2.5.5", "Variable oxidation states"],
        ["3.2.5.6", "Catalysts"],
      ],
    },
    {
      code: "3.2.6",
      name: "Reactions of ions in aqueous solution",
      note: `
<h2>3.2.6 Reactions of ions in aqueous solution</h2>
<p>The reactions of transition-metal ions with aqueous sodium hydroxide and ammonia are useful identification tests. The observations depend on the metal ion, the ligand and whether the hydroxide is amphoteric.</p>

<h3>Hydroxide precipitates</h3>
<ul>
<li><strong>Cu<sup>2+</sup>:</strong> with OH<sup>&minus;</sup>, a pale blue precipitate of Cu(OH)<sub>2</sub>. It is insoluble in excess NaOH. With excess NH<sub>3</sub>, it dissolves to give a deep blue solution of [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>.</li>
<li><strong>Fe<sup>2+</sup>:</strong> with OH<sup>&minus;</sup>, a green precipitate of Fe(OH)<sub>2</sub>, which slowly oxidises to brown Fe(OH)<sub>3</sub> in air.</li>
<li><strong>Fe<sup>3+</sup>:</strong> with OH<sup>&minus;</sup>, a red-brown precipitate of Fe(OH)<sub>3</sub>.</li>
<li><strong>Mn<sup>2+</sup>:</strong> with OH<sup>&minus;</sup>, a pale pink precipitate of Mn(OH)<sub>2</sub>, which darkens in air as it oxidises.</li>
<li><strong>Cr<sup>3+</sup>:</strong> with OH<sup>&minus;</sup>, a green precipitate of Cr(OH)<sub>3</sub> that dissolves in excess NaOH to give a green solution of [Cr(OH)<sub>6</sub>]<sup>3&minus;</sup>. This shows that chromium(III) hydroxide is amphoteric.</li>
<li><strong>Al<sup>3+</sup>:</strong> a white precipitate of Al(OH)<sub>3</sub> that dissolves in excess NaOH to give [Al(OH)<sub>4</sub>]<sup>&minus;</sup>.</li>
</ul>

<h3>Ammonia and ligand substitution</h3>
<p>Ammonia solution can act as a base, precipitating metal hydroxides, and as a ligand, forming ammine complexes. The balance depends on the metal and the concentration of ammonia. For example, copper(II) gives a pale blue hydroxide with a little ammonia, then a deep blue ammine complex with excess ammonia. Chromium(III) gives a green hydroxide that is insoluble in excess ammonia because the ammine complex is not formed under these conditions.</p>

<h3>Worked example: identifying Fe2+ and Fe3+</h3>
<p>Two solutions are pale green and yellow-brown. Adding NaOH gives a green precipitate in one and a red-brown precipitate in the other. The pale green solution contains Fe<sup>2+</sup>; the yellow-brown solution contains Fe<sup>3+</sup>. The precipitates are Fe(OH)<sub>2</sub> and Fe(OH)<sub>3</sub> respectively.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Describe the colour of the precipitate and whether it dissolves in excess reagent; both are part of the observation.</li>
<li>Do not confuse Fe<sup>2+</sup> (green) with Fe<sup>3+</sup> (yellow-brown); the precipitates are also different colours.</li>
<li>Chromium(III) hydroxide is amphoteric; aluminium hydroxide is also amphoteric, so use other tests or context to distinguish them.</li>
<li>Ammonia can act as a base or a ligand; state which behaviour explains the observation.</li>
<li>Write the formula of the complex formed, not just its colour.</li>
</ul>
`,
      statements: [
        ["3.2.6.1", "Reactions of ions in aqueous solution"],
      ],
    },
  ],
};
