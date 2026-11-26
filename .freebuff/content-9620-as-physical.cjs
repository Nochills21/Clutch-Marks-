// OxfordAQA International AS/A-level Chemistry (9620) — AS physical chemistry.
// Original revision notes, written against the section headings and sub-topic
// statements in the 9620 specification (version 5.3). One note per section.
module.exports = {
  level: "AS",
  topics: [
    {
      code: "3.1.1",
      name: "Atomic structure",
      note: `
<h2>3.1.1 Atomic structure</h2>
<p>Atomic structure explains why elements have the properties they do. The nucleus contains protons and neutrons, while electrons occupy energy levels around it. The arrangement of those electrons, especially the outer electrons, controls chemical behaviour, ionisation energy and position in the Periodic Table.</p>

<h3>Fundamental particles and atomic number</h3>
<ul>
<li>A proton has relative charge +1 and relative mass 1. A neutron has charge 0 and relative mass 1. An electron has charge &minus;1 and a relative mass of about 1/1836, so it is treated as negligible.</li>
<li>The atomic (proton) number <em>Z</em> is the number of protons. It identifies the element. In a neutral atom, the number of electrons equals <em>Z</em>.</li>
<li>The mass number <em>A</em> is the number of protons plus neutrons. The number of neutrons is <em>A</em> &minus; <em>Z</em>.</li>
<li>An ion has a different number of electrons from its neutral atom. A cation has lost electrons; an anion has gained electrons. The nucleus does not change in ordinary chemical reactions.</li>
</ul>
<p>The model of the atom developed over time: Thomson's plum-pudding model was replaced by Rutherford's nuclear model after the alpha-particle scattering experiment, and later evidence led to the Bohr model and the quantum mechanical model of orbitals. Scientific models change when new evidence cannot be explained by the old model.</p>

<h3>Isotopes and relative atomic mass</h3>
<p>Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have the same electron configuration and therefore essentially the same chemical properties, although their physical properties and stability can differ. Some isotopes are radioactive.</p>
<p>Relative atomic mass, <em>A</em><sub>r</sub>, is the weighted mean mass of the atoms of an element compared with 1/12 of the mass of a carbon-12 atom. For chlorine, the two main isotopes are <sup>35</sup>Cl and <sup>37</sup>Cl. If the abundances are 75% and 25%, then <em>A</em><sub>r</sub> = (0.75 &times; 35) + (0.25 &times; 37) = 35.5. The value is a weighted mean, not a simple average, because the isotopes are not equally abundant.</p>

<h3>Time-of-flight mass spectrometry</h3>
<p>A time-of-flight (TOF) mass spectrometer can determine the mass of atoms and molecules. The main stages are:</p>
<ul>
<li><strong>Ionisation:</strong> the sample is converted into positive ions, usually by electron impact or electrospray ionisation.</li>
<li><strong>Acceleration:</strong> an electric field accelerates the ions so that all ions of the same charge have the same kinetic energy.</li>
<li><strong>Drift:</strong> the ions travel through a field-free region. Lighter ions travel faster and reach the detector first.</li>
<li><strong>Detection:</strong> the detector records the ions and produces a mass spectrum. The x-axis is <em>m/z</em> and the y-axis is relative abundance.</li>
</ul>
<p>For a simple mass spectrum, the tallest peak is often set to 100% abundance. The relative atomic mass can be calculated from the <em>m/z</em> values and their abundances. In a molecular spectrum, the molecular ion peak gives the relative molecular mass; fragment peaks show pieces lost from the molecule.</p>

<h3>Electron configuration</h3>
<p>Electrons occupy shells and sub-shells: s, p and d. The order of filling for atoms up to <em>Z</em> = 36 is 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. The 4s sub-shell fills before 3d because it is slightly lower in energy for these atoms, but the 3d electrons are written before 4s in the conventional configuration.</p>
<ul>
<li>Na: 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup>.</li>
<li>Cl: 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>5</sup>.</li>
<li>Fe: 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 3d<sup>6</sup> 4s<sup>2</sup>.</li>
</ul>
<p>When transition-metal atoms form ions, the 4s electrons are lost before 3d electrons. For example, Fe<sup>2+</sup> is 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup> 3d<sup>6</sup>, not 3d<sup>4</sup> 4s<sup>2</sup>. Chromium and copper have anomalous configurations because a half-filled or fully filled 3d sub-shell is more stable: Cr is [Ar] 3d<sup>5</sup> 4s<sup>1</sup> and Cu is [Ar] 3d<sup>10</sup> 4s<sup>1</sup>.</p>

<h3>Ionisation energy</h3>
<p>The first ionisation energy is the energy needed to remove one mole of electrons from one mole of gaseous atoms to form one mole of gaseous 1+ ions:</p>
<p><strong>X(g) &rarr; X<sup>+</sup>(g) + e<sup>&minus;</sup></strong></p>
<p>The second ionisation energy removes an electron from a gaseous 1+ ion, and so on. Successive ionisation energies always increase because the ion becomes more positively charged and the remaining electrons are held more strongly.</p>
<p>First ionisation energy depends on three factors: the nuclear charge (more protons hold electrons more strongly), the distance of the outer electron from the nucleus (further away means weaker attraction), and shielding by inner electrons (more shielding means weaker attraction). Across a period, nuclear charge increases and shielding stays broadly similar, so ionisation energy generally increases. Down a group, the outer electron is further from the nucleus and more shielded, so ionisation energy decreases.</p>
<p>Small drops within a period are evidence for sub-shells. For example, the first ionisation energy of Al is lower than that of Mg because Al's outer electron is in 3p, which is higher in energy and more shielded than the 3s electron in Mg. The drop from N to O occurs because O has a paired electron in a 2p orbital; the electron-electron repulsion makes that electron easier to remove.</p>

<h3>Worked example</h3>
<p>Calculate the relative atomic mass of magnesium from a sample containing 79.0% <sup>24</sup>Mg, 10.0% <sup>25</sup>Mg and 11.0% <sup>26</sup>Mg.</p>
<p><em>A</em><sub>r</sub> = (0.790 &times; 24) + (0.100 &times; 25) + (0.110 &times; 26) = 18.96 + 2.50 + 2.86 = 24.32. The answer is quoted to three significant figures because the abundances are given to three significant figures: 24.3.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse mass number with relative atomic mass. Mass number is a count of protons and neutrons in one atom; <em>A</em><sub>r</sub> is a weighted mean for the element.</li>
<li>Always include state symbols in ionisation-energy equations. The gaseous state is essential.</li>
<li>When explaining trends, name all three factors: nuclear charge, shielding and distance. "More shells" alone is not a full explanation.</li>
<li>For TOF, remember that all ions are accelerated to the same kinetic energy, so lighter ions have a higher speed and a shorter flight time.</li>
<li>Do not write 4s before 3d in a transition-metal ion unless the configuration genuinely has 4s electrons remaining.</li>
</ul>
`,
      statements: [
        ["3.1.1.1", "Fundamental particles"],
        ["3.1.1.2", "Mass number and isotopes"],
        ["3.1.1.3", "Electron configuration"],
      ],
    },
    {
      code: "3.1.2",
      name: "Amount of substance",
      note: `
<h2>3.1.2 Amount of substance</h2>
<p>The mole connects the mass of a substance to the number of particles it contains. It allows chemists to count atoms and molecules indirectly, and it is the basis of every quantitative calculation in the course: reacting masses, gas volumes, solution concentrations, yields and titrations.</p>

<h3>Relative mass and the mole</h3>
<ul>
<li>Relative atomic mass, <em>A</em><sub>r</sub>, is the weighted mean mass of an atom compared with 1/12 of the mass of a carbon-12 atom.</li>
<li>Relative molecular mass, <em>M</em><sub>r</sub>, is the sum of the relative atomic masses in a molecule. For an ionic compound, use the term relative formula mass.</li>
<li>One mole contains the Avogadro constant, <em>N</em><sub>A</sub> &asymp; 6.02 &times; 10<sup>23</sup> particles per mole. The value is given in the exam if needed.</li>
<li>The amount in moles is <strong>n = m / M</strong>, where <em>m</em> is mass in grams and <em>M</em> is molar mass in g mol<sup>&minus;1</sup>.</li>
</ul>
<p>The molar mass of a substance is its relative molecular or formula mass in grams per mole. For example, the molar mass of CaCO<sub>3</sub> is 40.1 + 12.0 + (3 &times; 16.0) = 100.1 g mol<sup>&minus;1</sup>. Therefore 20.0 g of CaCO<sub>3</sub> is 20.0 / 100.1 = 0.200 mol to three significant figures.</p>

<h3>The ideal gas equation</h3>
<p>For an ideal gas, <strong>pV = nRT</strong>. Pressure <em>p</em> must be in pascals, volume <em>V</em> in cubic metres, amount <em>n</em> in moles and temperature <em>T</em> in kelvin. The gas constant <em>R</em> is 8.31 J K<sup>&minus;1</sup> mol<sup>&minus;1</sup>.</p>
<ul>
<li>Convert cm<sup>3</sup> to dm<sup>3</sup> by dividing by 1000; convert dm<sup>3</sup> to m<sup>3</sup> by dividing by 1000 again.</li>
<li>Convert degrees Celsius to kelvin by adding 273.</li>
<li>At the same temperature and pressure, equal volumes of gases contain equal numbers of moles (Avogadro's law). This is why gas-volume ratios in a balanced equation are also mole ratios.</li>
</ul>

<h3>Empirical and molecular formulae</h3>
<p>The empirical formula is the simplest whole-number ratio of atoms of each element in a compound. The molecular formula is the actual number of atoms in one molecule. To find an empirical formula:</p>
<ol>
<li>Divide the mass or percentage of each element by its relative atomic mass to get moles.</li>
<li>Divide every value by the smallest value.</li>
<li>If the ratios are not whole numbers, multiply until they are.</li>
</ol>
<p>To find the molecular formula, divide the relative molecular mass by the empirical formula mass. For example, an empirical formula CH<sub>2</sub>O has a mass of 30.0. If <em>M</em><sub>r</sub> = 180, the molecular formula is six times the empirical formula: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>.</p>

<h3>Reacting masses, yields and atom economy</h3>
<p>A balanced equation gives the mole ratio in which substances react. Use the steps: mass &rarr; moles &rarr; mole ratio &rarr; moles of target &rarr; mass of target. The limiting reagent is the reactant that is completely used up and therefore determines the maximum product. The reactant in excess is left over.</p>
<ul>
<li>Percentage yield = (actual yield / theoretical yield) &times; 100%.</li>
<li>Percentage atom economy = (total mass of desired product / total mass of all products) &times; 100%.</li>
<li>Atom economy measures how much of the reactant mass ends up in the desired product; it is not the same as yield. A reaction can have a high yield but a low atom economy if it produces a large unwanted by-product.</li>
</ul>
<p>For the reaction N<sub>2</sub> + 3H<sub>2</sub> &rarr; 2NH<sub>3</sub>, the atom economy for ammonia is (2 &times; 17.0) / (28.0 + 6.0) &times; 100% = 34.0 / 34.0 &times; 100% = 100%, because ammonia is the only product. If a reaction also produces a salt, the atom economy is lower.</p>

<h3>Solutions and titrations</h3>
<p>Concentration is the amount of solute per unit volume: <strong>c = n / V</strong>, where <em>c</em> is in mol dm<sup>&minus;3</sup> and <em>V</em> is in dm<sup>3</sup>. A concentration in g dm<sup>&minus;3</sup> can be converted to mol dm<sup>&minus;3</sup> by dividing by the molar mass.</p>
<p>In a titration, the balanced equation gives the mole ratio. At the end point, the amount of acid and base added are in the stoichiometric ratio. For example, 25.0 cm<sup>3</sup> of 0.100 mol dm<sup>&minus;3</sup> NaOH is neutralised by 20.0 cm<sup>3</sup> of HCl. Moles NaOH = 0.100 &times; 0.0250 = 2.50 &times; 10<sup>&minus;3</sup> mol. The equation NaOH + HCl &rarr; NaCl + H<sub>2</sub>O shows a 1:1 ratio, so moles HCl = 2.50 &times; 10<sup>&minus;3</sup> mol. Concentration HCl = 2.50 &times; 10<sup>&minus;3</sup> / 0.0200 = 0.125 mol dm<sup>&minus;3</sup>.</p>

<h3>Worked example: ideal gas</h3>
<p>Calculate the volume occupied by 0.500 mol of an ideal gas at 100 kPa and 298 K.</p>
<p>Convert pressure: 100 kPa = 100 000 Pa. Rearrange pV = nRT: V = nRT / p = (0.500 &times; 8.31 &times; 298) / 100 000 = 0.0124 m<sup>3</sup> = 12.4 dm<sup>3</sup>. The answer is reasonable: one mole occupies about 24.8 dm<sup>3</sup> under these conditions.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Keep units consistent. The ideal gas equation fails if pressure is in kPa and volume in cm<sup>3</sup>.</li>
<li>Do not round intermediate mole values too early; carry extra figures and round at the end.</li>
<li>When finding a limiting reagent, compare the actual mole ratio with the equation ratio, not the masses.</li>
<li>Remember that percentage yield uses the theoretical yield from the limiting reagent, not the amount of excess reactant.</li>
<li>In titration calculations, convert cm<sup>3</sup> to dm<sup>3</sup> before using <em>c = n/V</em>.</li>
</ul>
`,
      statements: [
        ["3.1.2.1", "Relative atomic mass and relative molecular mass"],
        ["3.1.2.2", "The mole and the Avogadro constant"],
        ["3.1.2.3", "The ideal gas equation"],
        ["3.1.2.4", "Empirical and molecular formula"],
        ["3.1.2.5", "Balanced equations and associated calculations"],
      ],
    },
    {
      code: "3.1.3",
      name: "Bonding",
      note: `
<h2>3.1.3 Bonding</h2>
<p>Bonding describes how particles are held together. The three main types are ionic, covalent and metallic. The type of bonding and the arrangement of particles determine melting point, solubility, conductivity and many other physical properties.</p>

<h3>Ionic, covalent and metallic bonding</h3>
<ul>
<li><strong>Ionic bonding</strong> is the electrostatic attraction between oppositely charged ions in a giant ionic lattice. It usually forms between a metal and a non-metal. The formula of an ionic compound is the simplest ratio of ions that gives no overall charge.</li>
<li><strong>Covalent bonding</strong> is the shared attraction of a pair of electrons between two atoms. A dative covalent (coordinate) bond forms when one atom supplies both electrons in the shared pair, for example in NH<sub>4</sub><sup>+</sup> or H<sub>3</sub>O<sup>+</sup>.</li>
<li><strong>Metallic bonding</strong> is the attraction between a lattice of positive metal ions and delocalised electrons. The delocalised electrons are free to move, which explains electrical and thermal conductivity.</li>
</ul>
<p>Ionic compounds have high melting points because strong electrostatic attractions must be overcome throughout the lattice. They conduct electricity when molten or dissolved, because the ions become mobile, but not when solid because the ions are fixed. Many ionic compounds dissolve in water, but not all: solubility depends on the balance between lattice enthalpy and hydration enthalpy.</p>

<h3>Structures and physical properties</h3>
<ul>
<li><strong>Giant ionic:</strong> NaCl, MgO. High melting point, brittle, conducts when molten or aqueous.</li>
<li><strong>Giant metallic:</strong> Mg, Fe. High melting point, malleable, conducts electricity.</li>
<li><strong>Giant covalent (macromolecular):</strong> diamond, silicon dioxide. Very high melting point, hard, usually does not conduct.</li>
<li><strong>Simple molecular:</strong> iodine, ice, most organic compounds. Low melting point because only weak intermolecular forces are broken; covalent bonds within molecules remain intact.</li>
</ul>
<p>Graphite is a special case: each carbon atom is covalently bonded to three others in layers, with delocalised electrons between the layers. The layers can slide, so graphite is soft and acts as a lubricant; the delocalised electrons make it conduct electricity. Diamond has each carbon bonded to four others in a rigid three-dimensional network, so it is very hard and does not conduct.</p>

<h3>Shapes of molecules and ions (VSEPR)</h3>
<p>Electron pairs repel each other and arrange themselves as far apart as possible. Lone pairs repel more strongly than bonding pairs, so they reduce bond angles by about 2.5&deg; per lone pair.</p>
<ul>
<li>2 electron pairs, 0 lone pairs: linear, 180&deg; (CO<sub>2</sub>, BeCl<sub>2</sub>).</li>
<li>3 pairs, 0 lone: trigonal planar, 120&deg; (BF<sub>3</sub>).</li>
<li>4 pairs, 0 lone: tetrahedral, 109.5&deg; (CH<sub>4</sub>).</li>
<li>4 pairs, 1 lone: trigonal pyramidal, about 107&deg; (NH<sub>3</sub>).</li>
<li>4 pairs, 2 lone: bent, about 104.5&deg; (H<sub>2</sub>O).</li>
<li>5 pairs, 0 lone: trigonal bipyramidal, 90&deg; and 120&deg; (PCl<sub>5</sub>).</li>
<li>6 pairs, 0 lone: octahedral, 90&deg; (SF<sub>6</sub>).</li>
</ul>
<p>To predict a shape, count the electron pairs around the central atom (bonding pairs plus lone pairs), then place the pairs in the arrangement that minimises repulsion. A double bond counts as one electron pair for shape purposes.</p>

<h3>Electronegativity and polarity</h3>
<p>Electronegativity is the power of an atom to attract the pair of electrons in a covalent bond. A bond between atoms of different electronegativity is polar: the more electronegative atom carries a partial negative charge (&delta;&minus;) and the less electronegative atom a partial positive charge (&delta;+).</p>
<p>A molecule with polar bonds may still be non-polar overall if the dipoles cancel by symmetry. CO<sub>2</sub> has two polar C=O bonds pointing in opposite directions, so the molecule has no permanent dipole. H<sub>2</sub>O is bent, so its dipoles do not cancel and the molecule is polar.</p>

<h3>Intermolecular forces</h3>
<ul>
<li><strong>London dispersion forces</strong> are temporary induced-dipole attractions. They increase with the number of electrons and with molecular size; they are the only intermolecular force in non-polar molecules such as alkanes and noble gases.</li>
<li><strong>Permanent dipole&ndash;dipole forces</strong> occur between polar molecules. They are stronger than London forces of similar size.</li>
<li><strong>Hydrogen bonding</strong> is a particularly strong dipole&ndash;dipole attraction between a hydrogen atom bonded to N, O or F and a lone pair on an N, O or F atom in another molecule. It explains the unusually high boiling point of water, the high boiling point of ammonia compared with PH<sub>3</sub>, and the structure of ice.</li>
</ul>
<p>Hydrogen bonds are much weaker than covalent bonds but much stronger than ordinary dipole&ndash;dipole forces. In ice, hydrogen bonds hold water molecules in an open lattice, so ice is less dense than liquid water. In liquid water, hydrogen bonds constantly break and reform, giving water a high boiling point, high surface tension and a high specific heat capacity.</p>

<h3>Worked example: explaining a boiling point</h3>
<p>Explain why H<sub>2</sub>O has a much higher boiling point than H<sub>2</sub>S.</p>
<p>Both molecules are bent and polar, so both have permanent dipole&ndash;dipole forces and London forces. Oxygen is more electronegative than sulfur, and O&ndash;H bonds are more polar than S&ndash;H bonds. Water molecules form hydrogen bonds, while H<sub>2</sub>S molecules cannot because sulfur is not sufficiently electronegative. The hydrogen bonds in water are stronger than the intermolecular forces in H<sub>2</sub>S, so more energy is needed to separate the water molecules and the boiling point is higher.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not say that covalent bonds break when a simple molecular substance melts or boils. The intermolecular forces break; the covalent bonds stay intact.</li>
<li>When explaining conductivity, distinguish mobile ions (ionic, molten or aqueous) from delocalised electrons (metals, graphite).</li>
<li>For shapes, always count lone pairs before naming the shape, and state the bond angle with the reason.</li>
<li>Use &delta;+ and &delta;&minus; for bond polarity, not full charges, unless the species is an ion.</li>
<li>Do not claim that all polar molecules have a permanent dipole; symmetry can cancel the bond dipoles.</li>
</ul>
`,
      statements: [
        ["3.1.3.1", "Ionic bonding"],
        ["3.1.3.2", "Nature of covalent and dative covalent bonds"],
        ["3.1.3.3", "Metallic bonding"],
        ["3.1.3.4", "Bonding and physical properties"],
        ["3.1.3.5", "Shapes of simple molecules and ions"],
        ["3.1.3.6", "Bond polarity"],
        ["3.1.3.7", "Forces between molecules"],
      ],
    },
    {
      code: "3.1.4",
      name: "Energetics",
      note: `
<h2>3.1.4 Energetics</h2>
<p>Energetics is the study of heat energy changes in chemical reactions. Reactions can release energy (exothermic) or absorb it (endothermic). The enthalpy change, &Delta;<em>H</em>, is the heat energy change measured at constant pressure.</p>

<h3>Enthalpy changes and standard conditions</h3>
<ul>
<li><strong>Exothermic:</strong> &Delta;<em>H</em> is negative because the system loses energy to the surroundings; the temperature of the surroundings rises.</li>
<li><strong>Endothermic:</strong> &Delta;<em>H</em> is positive because the system gains energy from the surroundings; the temperature of the surroundings falls.</li>
<li><strong>Standard enthalpy of formation, &Delta;<sub>f</sub>H&deg;:</strong> the enthalpy change when one mole of a compound is formed from its elements in their standard states under standard conditions (100 kPa and a stated temperature, usually 298 K).</li>
<li><strong>Standard enthalpy of combustion, &Delta;<sub>c</sub>H&deg;:</strong> the enthalpy change when one mole of a substance is completely burned in oxygen under standard conditions.</li>
</ul>
<p>Enthalpy change is measured in kJ mol<sup>&minus;1</sup>. The sign and magnitude matter. A reaction with &Delta;<em>H</em> = &minus;890 kJ mol<sup>&minus;1</sup> releases 890 kJ for every mole of reaction as written. If the equation is reversed, the sign of &Delta;<em>H</em> reverses. If the equation is multiplied, &Delta;<em>H</em> is multiplied by the same factor.</p>

<h3>Calorimetry</h3>
<p>In a simple calorimeter, the heat change is calculated from the temperature change of a known mass of water:</p>
<p><strong>q = m c &Delta;T</strong></p>
<p>Here <em>q</em> is heat energy in joules, <em>m</em> is the mass of water in grams, <em>c</em> is the specific heat capacity of water (4.18 J g<sup>&minus;1</sup> K<sup>&minus;1</sup>) and &Delta;<em>T</em> is the temperature change in K or &deg;C (the size of a degree is the same).</p>
<p>The enthalpy change per mole is &Delta;<em>H</em> = &minus;q / n, where <em>n</em> is the number of moles of the substance that caused the temperature change. The negative sign is needed because an exothermic reaction warms the water: <em>q</em> for the water is positive, but &Delta;<em>H</em> for the reaction is negative.</p>
<p>Calorimetry is subject to heat loss to the surroundings, incomplete combustion, evaporation and heat absorbed by the apparatus. These make the measured temperature change smaller than the true value, so the calculated enthalpy change is often less exothermic (less negative) than the data-book value. Using a bomb calorimeter and insulating the apparatus improves accuracy.</p>

<h3>Hess's law</h3>
<p>Hess's law states that the enthalpy change of a reaction is independent of the route taken, provided the initial and final conditions are the same. This allows an unknown enthalpy change to be calculated from known ones, often using a cycle.</p>
<p>For a reaction A &rarr; B, if the enthalpy of formation of A and B are known, then &Delta;<em>H</em><sub>reaction</sub> = &Sigma;&Delta;<sub>f</sub>H&deg;(products) &minus; &Sigma;&Delta;<sub>f</sub>H&deg;(reactants). For combustion data, the cycle is often easier to draw: reactants and products are both burned to the same combustion products, and the required enthalpy change is found by subtraction.</p>
<p>When drawing a Hess cycle, include the elements in their standard states for formation cycles and the combustion products (usually CO<sub>2</sub> and H<sub>2</sub>O) for combustion cycles. Arrows in the opposite direction reverse the sign of the enthalpy change.</p>

<h3>Bond enthalpies</h3>
<p>The mean bond enthalpy is the average energy needed to break one mole of a particular covalent bond in the gaseous state, averaged over a range of compounds. Bond breaking is endothermic (positive); bond making is exothermic (negative).</p>
<p>For a gas-phase reaction, &Delta;<em>H</em> &asymp; &Sigma;(bonds broken) &minus; &Sigma;(bonds formed). The result is approximate because mean bond enthalpies are averages: the actual bond enthalpy depends on the rest of the molecule. This is why a value calculated from mean bond enthalpies can differ from a Hess's-law value calculated from standard enthalpies of formation.</p>

<h3>Worked example: Hess's law</h3>
<p>Calculate &Delta;<em>H</em> for the reaction CH<sub>4</sub>(g) + 2O<sub>2</sub>(g) &rarr; CO<sub>2</sub>(g) + 2H<sub>2</sub>O(l), given &Delta;<sub>f</sub>H&deg;(CH<sub>4</sub>) = &minus;74.8 kJ mol<sup>&minus;1</sup>, &Delta;<sub>f</sub>H&deg;(CO<sub>2</sub>) = &minus;393.5 kJ mol<sup>&minus;1</sup> and &Delta;<sub>f</sub>H&deg;(H<sub>2</sub>O) = &minus;285.8 kJ mol<sup>&minus;1</sup>.</p>
<p>&Delta;<em>H</em> = [(&minus;393.5) + 2(&minus;285.8)] &minus; [(&minus;74.8) + 2(0)] = (&minus;965.1) &minus; (&minus;74.8) = &minus;890.3 kJ mol<sup>&minus;1</sup>. The reaction is exothermic, which is consistent with burning methane.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Write the sign of &Delta;<em>H</em> in your final answer. A number without a sign is ambiguous.</li>
<li>For q = mc&Delta;T, use the mass of the solution being heated, not the mass of the reactant, unless the question says otherwise.</li>
<li>Convert <em>q</em> from joules to kilojoules before dividing by moles if the answer is required in kJ mol<sup>&minus;1</sup>.</li>
<li>In Hess cycles, check the direction of every arrow; reversing an arrow reverses the sign.</li>
<li>Do not confuse bond enthalpy (always positive for breaking) with the enthalpy change of a reaction, which can be negative or positive.</li>
</ul>
`,
      statements: [
        ["3.1.4.1", "Enthalpy change"],
        ["3.1.4.2", "Calorimetry"],
        ["3.1.4.3", "Applications of Hess's law"],
        ["3.1.4.4", "Bond enthalpies"],
      ],
    },
    {
      code: "3.1.5",
      name: "Oxidation, reduction and redox equations",
      note: `
<h2>3.1.5 Oxidation, reduction and redox equations</h2>
<p>Redox reactions involve the transfer of electrons. Oxidation is loss of electrons and reduction is gain of electrons. An oxidising agent accepts electrons and is itself reduced; a reducing agent donates electrons and is itself oxidised.</p>

<h3>Oxidation numbers</h3>
<p>Oxidation numbers (oxidation states) track electron distribution in compounds and ions. The main rules are:</p>
<ul>
<li>The oxidation number of an element in its standard state is 0.</li>
<li>For a monatomic ion, the oxidation number equals the charge (for example, Na<sup>+</sup> is +1 and Cl<sup>&minus;</sup> is &minus;1).</li>
<li>Oxygen is usually &minus;2, except in peroxides such as H<sub>2</sub>O<sub>2</sub>, where it is &minus;1, and in OF<sub>2</sub>, where it is +2.</li>
<li>Hydrogen is usually +1 in compounds with non-metals and &minus;1 in metal hydrides such as NaH.</li>
<li>The sum of oxidation numbers in a neutral compound is 0; in a polyatomic ion it equals the ion charge.</li>
</ul>
<p>In the reaction Zn + Cu<sup>2+</sup> &rarr; Zn<sup>2+</sup> + Cu, zinc is oxidised from 0 to +2 and copper is reduced from +2 to 0. Zinc is the reducing agent and copper(II) ions are the oxidising agent.</p>

<h3>Half-equations and balancing</h3>
<p>A half-equation shows electrons explicitly. For example, Fe<sup>2+</sup> &rarr; Fe<sup>3+</sup> + e<sup>&minus;</sup> is an oxidation half-equation; Cl<sub>2</sub> + 2e<sup>&minus;</sup> &rarr; 2Cl<sup>&minus;</sup> is a reduction half-equation. To combine them, multiply each half-equation so that the electrons cancel, then add the equations and cancel species that appear on both sides.</p>
<p>Balancing a half-equation in acidic solution usually follows these steps:</p>
<ol>
<li>Balance the atoms other than O and H.</li>
<li>Balance O by adding H<sub>2</sub>O.</li>
<li>Balance H by adding H<sup>+</sup>.</li>
<li>Balance charge by adding electrons.</li>
</ol>
<p>In alkaline solution, balance as if acidic and then add OH<sup>&minus;</sup> to both sides to neutralise the H<sup>+</sup>; combine H<sup>+</sup> and OH<sup>&minus;</sup> into water.</p>

<h3>Worked example: acidic redox</h3>
<p>Balance the oxidation of Fe<sup>2+</sup> by MnO<sub>4</sub><sup>&minus;</sup> in acid:</p>
<p>Oxidation: Fe<sup>2+</sup> &rarr; Fe<sup>3+</sup> + e<sup>&minus;</sup>.</p>
<p>Reduction: MnO<sub>4</sub><sup>&minus;</sup> + 8H<sup>+</sup> + 5e<sup>&minus;</sup> &rarr; Mn<sup>2+</sup> + 4H<sub>2</sub>O.</p>
<p>Multiply the oxidation half-equation by 5 and add: MnO<sub>4</sub><sup>&minus;</sup> + 8H<sup>+</sup> + 5Fe<sup>2+</sup> &rarr; Mn<sup>2+</sup> + 4H<sub>2</sub>O + 5Fe<sup>3+</sup>.</p>
<p>Check the charge: left = &minus;1 + 8 + 10 = +17; right = +2 + 15 = +17. Charge balances, so the equation is correct.</p>

<h3>Common redox patterns</h3>
<ul>
<li>Manganate(VII) in acid is reduced from +7 to +2 and is a strong oxidising agent; its purple colour fades, so it can act as its own indicator in titrations.</li>
<li>Dichromate(VI) in acid is reduced from +6 to +3 and turns from orange to green.</li>
<li>Iodide is oxidised to iodine; starch solution turns blue-black in the presence of iodine.</li>
<li>Hydrogen peroxide can act as an oxidising agent or a reducing agent depending on the other reagent.</li>
</ul>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse oxidation number with ionic charge. They are often equal for monatomic ions but not for atoms in covalent compounds.</li>
<li>Balance atoms first, then oxygen with water, hydrogen with H<sup>+</sup>, and charge with electrons.</li>
<li>In alkaline conditions, do not leave H<sup>+</sup> in the final equation; convert it to water using OH<sup>&minus;</sup>.</li>
<li>Check that the electrons cancel when adding half-equations; if they do not, multiply one or both equations.</li>
<li>Remember that the oxidising agent is reduced and the reducing agent is oxidised.</li>
</ul>
`,
      statements: [
        ["3.1.5.1", "Oxidation, reduction and redox equations"],
      ],
    },
    {
      code: "3.1.6",
      name: "Kinetics",
      note: `
<h2>3.1.6 Kinetics</h2>
<p>Kinetics is the study of reaction rates and the factors that affect them. A reaction can only occur when particles collide with enough energy and with the correct orientation. The minimum energy required for a successful collision is the activation energy, <em>E</em><sub>a</sub>.</p>

<h3>Collision theory and activation energy</h3>
<ul>
<li>Particles must collide for a reaction to occur.</li>
<li>Only collisions with energy at least equal to the activation energy are successful.</li>
<li>The particles must also collide in the correct orientation so that the relevant bonds can break and new bonds can form.</li>
<li>Increasing the frequency of successful collisions increases the rate.</li>
</ul>
<p>The activation energy is the energy barrier between reactants and products. A reaction with a high activation energy is slow at room temperature because very few collisions have enough energy to overcome the barrier. Catalysts lower the activation energy by providing an alternative reaction pathway.</p>

<h3>Maxwell&ndash;Boltzmann distribution</h3>
<p>The Maxwell&ndash;Boltzmann distribution shows the range of kinetic energies of particles in a gas at a given temperature. The curve starts at the origin, rises to a peak and has a long tail at high energy. The area under the curve represents the total number of particles.</p>
<ul>
<li>At a higher temperature, the peak is lower and shifted to the right, and the curve has a longer tail. The total area stays the same.</li>
<li>The number of particles with energy greater than or equal to <em>E</em><sub>a</sub> increases greatly when the temperature rises, even if the average energy increases only modestly. This is why a small temperature increase can produce a large increase in rate.</li>
<li>Raising the temperature also increases the frequency of collisions, but the increase in the proportion of successful collisions is usually the more important effect.</li>
</ul>

<h3>Concentration, pressure and surface area</h3>
<p>Increasing the concentration of a reactant in solution increases the number of particles per unit volume, so collisions become more frequent and the rate increases. For gases, increasing pressure has the same effect because the particles are compressed into a smaller volume. Increasing the surface area of a solid exposes more particles to collisions, so the rate increases; a powder reacts faster than a single lump because it has a larger surface area to volume ratio.</p>

<h3>Catalysts</h3>
<p>A catalyst increases the rate of a reaction without being used up or permanently changed in chemical composition or amount. It provides an alternative pathway with a lower activation energy, so a larger fraction of collisions is successful.</p>
<ul>
<li><strong>Homogeneous catalysts</strong> are in the same phase as the reactants, for example aqueous acid catalysis of ester hydrolysis.</li>
<li><strong>Heterogeneous catalysts</strong> are in a different phase, usually a solid catalyst with gaseous or liquid reactants. Reactants adsorb onto active sites, react, and products desorb.</li>
<li>Catalysts can be poisoned by impurities that bind strongly to active sites. They may also be specific to a particular reaction.</li>
<li>Catalysts do not change the position of equilibrium or the enthalpy change of the reaction; they only help the system reach equilibrium faster.</li>
</ul>

<h3>Measuring rate</h3>
<p>The rate of reaction can be measured by following the loss of a reactant or the formation of a product over time. Common methods include measuring gas volume, mass loss, colour change with a colorimeter, pH change, or the time for a precipitate to obscure a cross.</p>
<p>Plotting concentration or amount against time gives a rate curve. The gradient at a particular time is the instantaneous rate; the gradient of a tangent at <em>t</em> = 0 is the initial rate. A steeper gradient means a faster reaction. As reactants are used up, the rate usually decreases because collisions become less frequent.</p>

<h3>Worked example: explaining a rate change</h3>
<p>Explain why increasing the temperature increases the rate of reaction between magnesium and dilute hydrochloric acid.</p>
<p>The particles have a higher average kinetic energy, so they collide more frequently. More importantly, a much larger fraction of the collisions has energy at least equal to the activation energy. Therefore a larger proportion of collisions is successful and the rate increases. The magnesium also reacts faster because the higher temperature increases the rate of every elementary step.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not say that increasing temperature increases the number of collisions with enough energy "because the particles move faster" alone; explain the Maxwell&ndash;Boltzmann distribution and the fraction with <em>E</em> &ge; <em>E</em><sub>a</sub>.</li>
<li>A catalyst does not increase the yield at equilibrium; it only increases the rate at which equilibrium is reached.</li>
<li>When drawing a Maxwell&ndash;Boltzmann curve, start at the origin and label the area and <em>E</em><sub>a</sub>.</li>
<li>Surface area affects the rate of a heterogeneous reaction but not the equilibrium position.</li>
<li>Measure initial rate from the tangent at <em>t</em> = 0, not from the average rate over the whole reaction.</li>
</ul>
`,
      statements: [
        ["3.1.6.1", "Collision theory"],
        ["3.1.6.2", "Maxwell-Boltzmann distribution"],
        ["3.1.6.3", "Effect of temperature on reaction rate"],
        ["3.1.6.4", "Effect of concentration and pressure"],
        ["3.1.6.5", "Catalysts"],
      ],
    },
    {
      code: "3.1.7",
      name: "Chemical equilibria, Le Chatelier's principle and Kc",
      note: `
<h2>3.1.7 Chemical equilibria, Le Chatelier's principle and Kc</h2>
<p>Many reactions are reversible. In a closed system, a reversible reaction can reach dynamic equilibrium, where the forward and reverse reactions occur at equal rates and the concentrations of reactants and products remain constant. The equilibrium is dynamic because both reactions continue; it is not a state in which nothing is happening.</p>

<h3>Le Chatelier's principle</h3>
<p>Le Chatelier's principle states that when a system at equilibrium is subjected to a change, the equilibrium position shifts in the direction that opposes the change, if possible.</p>
<ul>
<li><strong>Concentration:</strong> adding a reactant shifts the equilibrium to the right to use it up; removing a product shifts it to the right to replace it.</li>
<li><strong>Pressure:</strong> increasing pressure shifts the equilibrium towards the side with fewer moles of gas. If both sides have the same number of moles of gas, pressure has no effect on the position.</li>
<li><strong>Temperature:</strong> increasing temperature shifts the equilibrium in the endothermic direction, because the system absorbs the added heat. Decreasing temperature shifts it in the exothermic direction.</li>
<li><strong>Catalyst:</strong> a catalyst speeds up both forward and reverse reactions equally, so equilibrium is reached faster but the position and equilibrium constant do not change.</li>
</ul>
<p>Changing concentration or pressure changes the position of equilibrium but not the value of <em>K</em><sub>c</sub> at a fixed temperature. Changing temperature changes the value of <em>K</em><sub>c</sub> because the equilibrium constant depends on temperature.</p>

<h3>The equilibrium constant Kc</h3>
<p>For a homogeneous equilibrium in solution, <em>K</em><sub>c</sub> is the ratio of the product concentrations to the reactant concentrations, each raised to the power of its stoichiometric coefficient in the balanced equation.</p>
<p>For aA + bB &hArr; cC + dD, <strong>K<sub>c</sub> = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)</strong>.</p>
<p>Pure solids and pure liquids are omitted from the expression because their concentrations are effectively constant. <em>K</em><sub>c</sub> is constant at a given temperature. A large <em>K</em><sub>c</sub> means the equilibrium lies to the right (products favoured); a small <em>K</em><sub>c</sub> means it lies to the left.</p>
<p>To calculate <em>K</em><sub>c</sub>, set up an ICE table (initial, change, equilibrium) using the stoichiometry. If the units are required, substitute the units of concentration into the expression and cancel. Many exam questions omit units or use them as a check.</p>

<h3>Worked example: Kc</h3>
<p>For H<sub>2</sub>(g) + I<sub>2</sub>(g) &hArr; 2HI(g), an equilibrium mixture at a fixed temperature contains 0.200 mol H<sub>2</sub>, 0.200 mol I<sub>2</sub> and 1.60 mol HI in a 2.00 dm<sup>3</sup> vessel. Calculate <em>K</em><sub>c</sub>.</p>
<p>Concentrations: [H<sub>2</sub>] = 0.100 mol dm<sup>&minus;3</sup>, [I<sub>2</sub>] = 0.100 mol dm<sup>&minus;3</sup>, [HI] = 0.800 mol dm<sup>&minus;3</sup>.</p>
<p><em>K</em><sub>c</sub> = (0.800)<sup>2</sup> / (0.100 &times; 0.100) = 0.640 / 0.0100 = 64.0. The equilibrium lies to the right because <em>K</em><sub>c</sub> is greater than 1.</p>

<h3>Industrial compromises</h3>
<p>In the Haber process, N<sub>2</sub>(g) + 3H<sub>2</sub>(g) &hArr; 2NH<sub>3</sub>(g), the forward reaction is exothermic and there are fewer moles of gas on the product side. Low temperature and high pressure favour ammonia, but low temperature makes the reaction slow and high pressure is expensive and dangerous. A compromise of about 400&ndash;500&deg;C and 200 atm is used with an iron catalyst, and ammonia is removed to shift the equilibrium further to the right.</p>
<p>In the Contact process, 2SO<sub>2</sub>(g) + O<sub>2</sub>(g) &hArr; 2SO<sub>3</sub>(g), the forward reaction is exothermic and has fewer moles of gas. A compromise temperature of about 400&ndash;450&deg;C and a vanadium(V) oxide catalyst are used; the pressure is only moderately increased because the conversion is already high.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not say that a catalyst shifts the equilibrium. It does not; it only reduces the time taken to reach it.</li>
<li>When predicting a pressure effect, count moles of gas on each side; ignore solids and liquids.</li>
<li>For temperature changes, identify whether the forward reaction is exothermic or endothermic before predicting the shift.</li>
<li>Do not include pure solids or liquids in <em>K</em><sub>c</sub>; their concentrations are constant.</li>
<li>Remember that <em>K</em><sub>c</sub> changes with temperature, not with concentration or pressure.</li>
</ul>
`,
      statements: [
        ["3.1.7.1", "Chemical equilibria and Le Chatelier's principle"],
        ["3.1.7.2", "Equilibrium constant Kc for homogeneous systems"],
      ],
    },
  ],
};
