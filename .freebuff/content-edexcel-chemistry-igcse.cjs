// Edexcel International GCSE Chemistry (4CH1) — four strand notes.
//
// House shape from docs/notes-depth.md. Every opening names Edexcel and 4CH1;
// no note is copied from the Cambridge 0620 cell. Formulae are written with
// subscripts, and every calculation shows the moles line before the answer.
module.exports = [
  {
    topicSlug: "atomic-structure-and-bonding",
    title: "IGCSE Chemistry (Edexcel): Atomic Structure and Bonding",
    html: `
<h2>IGCSE Chemistry (Edexcel): Atomic Structure and Bonding</h2>
<p>Edexcel International GCSE Chemistry (4CH1) builds the whole subject on the atom: the periodic table is a map of electron arrangements, and every property of a substance follows from how its particles are held together. This note covers subatomic particles and isotopes, electron configuration, the periodic table, and the three main types of bonding — ionic, covalent and metallic — with the structure and properties each one produces. Worked examples show the arithmetic for relative atomic mass and the electron arrangements of ions, because those are the parts candidates most often get half right.</p>

<h3>What the 4CH1 atomic structure and bonding section asks of you</h3>
<p>The specification expects you to describe the atom with numbers, explain isotopes, write electron configurations, and use the periodic table to predict properties. For bonding, you need to explain why a substance has a particular melting point, conductivity or solubility, not just name the bond type. "Explain" questions are marked on the link between structure and property: a giant ionic lattice has high melting points because many strong electrostatic attractions must be overcome, not simply because it is ionic.</p>
<ul>
<li>Describing protons, neutrons and electrons, and using atomic number and mass number.</li>
<li>Explaining isotopes and calculating relative atomic mass from isotopic abundances.</li>
<li>Writing electronic configurations and relating them to group and period.</li>
<li>Explaining the trends in Groups 1, 7 and 0.</li>
<li>Describing ionic bonding and the properties of ionic compounds.</li>
<li>Describing covalent bonding in simple molecules and giant covalent structures.</li>
<li>Describing metallic bonding and the properties of metals and alloys.</li>
</ul>

<h3>Subatomic particles, atomic number and mass number</h3>
<p>An atom has a nucleus of protons and neutrons surrounded by electrons. A proton has charge +1 and relative mass 1; a neutron has no charge and relative mass 1; an electron has charge &minus;1 and relative mass about 1/1,840, which is negligible for most calculations. The atomic number (proton number) is the number of protons and defines the element. The mass number is the total number of protons and neutrons. In a neutral atom, the number of electrons equals the number of protons.</p>
<table border="1" cellpadding="6">
<tr><th>Particle</th><th>Relative mass</th><th>Relative charge</th><th>Location</th></tr>
<tr><td>Proton</td><td>1</td><td>+1</td><td>Nucleus</td></tr>
<tr><td>Neutron</td><td>1</td><td>0</td><td>Nucleus</td></tr>
<tr><td>Electron</td><td>1/1,840</td><td>&minus;1</td><td>Shells around the nucleus</td></tr>
</table>
<p>For sodium-23, the atomic number is 11, so there are 11 protons and 11 electrons, and the number of neutrons is 23 &minus; 11 = 12. An ion has a different number of electrons from protons: Na&#8314; has 11 protons and 10 electrons; Cl&#8315; has 17 protons and 18 electrons. The mass number does not change when an atom forms an ion, because only electrons are lost or gained.</p>
<p>Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Carbon-12 and carbon-14 both have 6 protons but 6 and 8 neutrons respectively. Isotopes have the same chemical properties because chemical reactions involve electrons, but they can have different physical properties and different stability; carbon-14 is radioactive and is used for radiocarbon dating.</p>
<p>Relative atomic mass (Ar) is the weighted average mass of the isotopes, compared with 1/12 of a carbon-12 atom. Chlorine is 75% chlorine-35 and 25% chlorine-37, so Ar = (75 &times; 35 + 25 &times; 37)/100 = (2,625 + 925)/100 = 35.5. The weighted average lies between the isotope masses and closer to the more abundant isotope. If the percentages are not given, use the abundances from the mass spectrum or the question.</p>

<h3>Electronic configuration and the periodic table</h3>
<p>Electrons occupy shells around the nucleus. The first shell holds up to 2 electrons, the second up to 8, and the third up to 8 for the first 20 elements. Sodium (11 electrons) is 2,8,1; chlorine (17) is 2,8,7; calcium (20) is 2,8,8,2. The number of electrons in the outer shell is the group number for Groups 1 to 7, and the number of occupied shells is the period.</p>
<p>Elements in the same group have the same number of outer electrons, so they have similar chemical properties. Group 1 metals have one outer electron, which they lose easily to form 1+ ions; reactivity increases down the group because the outer electron is further from the nucleus and lost more easily. Group 7 halogens have seven outer electrons and gain one to form 1&minus; ions; reactivity decreases down the group because the outer shell is further from the nucleus and the attraction for an incoming electron is weaker. Group 0 noble gases have full outer shells, so they are unreactive.</p>
<p>Metals are on the left and centre of the periodic table; non-metals are on the right. The metalloids between them have properties of both. Mendeleev arranged the table in order of atomic weight but left gaps for undiscovered elements and put elements with similar properties in the same group; the modern table is arranged by atomic number, which resolved the anomalies.</p>

<h3>Ionic bonding</h3>
<p>Ionic bonding occurs between a metal and a non-metal. The metal atom loses electrons to form a positive ion, and the non-metal gains those electrons to form a negative ion. Sodium loses one electron to become Na&#8314;, and chlorine gains one to become Cl&#8315;; the oppositely charged ions attract and form a giant ionic lattice. The formula of sodium chloride is NaCl because the ions are in a 1:1 ratio; magnesium chloride is MgCl&#8322; because magnesium forms Mg&sup2;&#8314; and two chloride ions are needed.</p>
<p>Ionic compounds have high melting and boiling points because the electrostatic attractions between the ions are strong and extend throughout the lattice. They are usually soluble in water because water molecules can surround and separate the ions. They do not conduct electricity when solid because the ions are fixed in the lattice, but they do conduct when molten or dissolved because the ions are free to move and carry charge.</p>
<p>When an ionic compound forms, the charges must balance. Aluminium oxide contains Al&sup3;&#8314; and O&sup2;&#8315;, so the formula is Al&#8322;O&#8323;: two Al&sup3;&#8314; give +6 and three O&sup2;&#8315; give &minus;6. Calcium nitrate contains Ca&sup2;&#8314; and NO&#8323;&#8315;, so the formula is Ca(NO&#8323;)&#8322;. The brackets are needed when more than one polyatomic ion is present.</p>

<h3>Covalent bonding</h3>
<p>Covalent bonding occurs between non-metal atoms that share electrons to complete their outer shells. A hydrogen molecule, H&#8322;, has a single shared pair; oxygen, O&#8322;, has a double bond; nitrogen, N&#8322;, has a triple bond. Each shared pair counts towards the outer shell of both atoms. A covalent bond is a strong attraction between the shared electrons and the two nuclei.</p>
<p>Simple molecular substances, such as water, carbon dioxide and methane, have weak intermolecular forces between their molecules. The covalent bonds inside the molecules are strong, but the forces between molecules are weak, so the melting and boiling points are low: only the intermolecular forces need to be overcome, not the covalent bonds. They do not conduct electricity because there are no free ions or electrons.</p>
<p>Giant covalent structures have a continuous network of covalent bonds. Diamond has each carbon atom bonded to four others in a tetrahedral lattice, making it extremely hard and giving it a very high melting point. Graphite has each carbon bonded to three others in layers of hexagons; the fourth electron is delocalised between the layers, so graphite conducts electricity and the layers slide over one another, making it a lubricant. Silicon dioxide (sand) has a similar giant covalent structure to diamond and is also very hard and high-melting.</p>

<h3>Metallic bonding and alloys</h3>
<p>Metals have a lattice of positive ions surrounded by a sea of delocalised electrons. The attraction between the ions and the electrons holds the structure together. The delocalised electrons can move through the lattice, so metals conduct electricity and heat. The layers of ions can slide over one another without breaking the metallic bond, so metals are malleable and ductile.</p>
<p>An alloy is a mixture of a metal with other elements. The atoms of the added element are a different size, so they disrupt the layers and make it harder for them to slide. Steel, an alloy of iron and carbon, is harder than pure iron; bronze is an alloy of copper and tin; brass is copper and zinc. Alloys are used where pure metals would be too soft or too reactive.</p>
<p>The reactivity series ranks metals by their tendency to lose electrons. Potassium and sodium are at the top and react vigorously with water; gold and platinum are at the bottom and are unreactive. A more reactive metal displaces a less reactive metal from its compound: iron displaces copper from copper sulfate solution, forming iron sulfate and copper. The reactivity series also predicts which metals can be extracted by heating with carbon: metals above carbon in the series must be extracted by electrolysis.</p>

<h3>Worked example: relative atomic mass, ions and a formula</h3>
<p><strong>Question:</strong> A sample of magnesium contains 79% magnesium-24, 10% magnesium-25 and 11% magnesium-26. (a) Calculate the relative atomic mass. (b) Write the electron configuration of Mg and Mg&sup2;&#8314;. (c) Explain why magnesium oxide has a high melting point. (d) Deduce the formula of aluminium sulfate, given Al&sup3;&#8314; and SO&#8324;&sup2;&#8315;.</p>
<p><strong>Part (a):</strong> Ar = (79 &times; 24 + 10 &times; 25 + 11 &times; 26)/100 = (1,896 + 250 + 286)/100 = 2,432/100 = 24.32. The answer is close to 24 because magnesium-24 is the most abundant isotope.</p>
<p><strong>Part (b):</strong> Magnesium has 12 electrons, so Mg is 2,8,2. Mg&sup2;&#8314; has lost two outer electrons, so it is 2,8, the same configuration as neon. Losing electrons does not change the number of protons, so the nucleus is unchanged.</p>
<p><strong>Part (c):</strong> Magnesium oxide is a giant ionic lattice of Mg&sup2;&#8314; and O&sup2;&#8315; ions. The electrostatic attractions between the ions are strong and act in all directions, so a large amount of energy is needed to overcome them and melt the solid. The 2+ and 2&minus; charges make the attractions stronger than in a 1+ and 1&minus; compound such as sodium chloride.</p>
<p><strong>Part (d):</strong> Al&sup3;&#8314; and SO&#8324;&sup2;&#8315; must combine in a ratio that gives zero total charge. The lowest common multiple of 3 and 2 is 6, so two Al&sup3;&#8314; (+6) combine with three SO&#8324;&sup2;&#8315; (&minus;6). The formula is Al&#8322;(SO&#8324;)&#8323;.</p>

<h3>Common mistakes</h3>
<ul>
<li>Confusing atomic number with mass number; the atomic number is the proton count.</li>
<li>Giving the number of neutrons as the mass number instead of mass number minus atomic number.</li>
<li>Writing electron configurations that fill the third shell beyond 8 for the first 20 elements.</li>
<li>Saying ionic compounds conduct when solid; the ions are not free to move.</li>
<li>Thinking covalent bonds break when a simple molecular substance melts; the intermolecular forces break first.</li>
<li>Writing MgCl instead of MgCl&#8322;, or forgetting brackets around a polyatomic ion.</li>
<li>Claiming graphite is soft because its covalent bonds are weak; the bonds are strong, but the layers slide.</li>
<li>Describing metallic bonding as positive ions sharing electrons in fixed pairs; the electrons are delocalised.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> An atom has 17 protons, 18 neutrons and 17 electrons. Identify the element and write its electron configuration.</p>
<p><strong>Answer:</strong> Atomic number 17 is chlorine. Its 17 electrons are arranged 2,8,7. The mass number is 17 + 18 = 35, so this is chlorine-35.</p>
<p><strong>Question 2:</strong> Explain why sodium chloride conducts electricity when molten but not when solid.</p>
<p><strong>Answer:</strong> In the solid, the ions are held in fixed positions in the lattice and cannot move, so there are no charge carriers. When molten, the lattice breaks down and the ions are free to move, carrying charge through the liquid.</p>
<p><strong>Question 3:</strong> Diamond and graphite are both made of carbon. Explain why diamond is hard and graphite is soft.</p>
<p><strong>Answer:</strong> In diamond, each carbon atom is covalently bonded to four others in a rigid three-dimensional network, so the structure cannot deform. In graphite, each carbon is bonded to three others in layers; the layers are held by weak forces and can slide over one another, so graphite is soft and flaky.</p>
<p><strong>Question 4:</strong> Deduce the formula of calcium phosphate, given Ca&sup2;&#8314; and PO&#8324;&sup3;&#8315;.</p>
<p><strong>Answer:</strong> The charges are +2 and &minus;3; the lowest common multiple is 6, so three Ca&sup2;&#8314; balance two PO&#8324;&sup3;&#8315;. The formula is Ca&#8323;(PO&#8324;)&#8322;.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw a blank periodic table and fill in the first 20 elements with their electron configurations. Then write the ion each element forms and the formula of its oxide and chloride. For bonding, make a three-column table: structure, particles, properties, and explain each property in one sentence. For isotopes, practise the weighted average with three isotopes, including one with a decimal abundance. Finally, learn the solubility and conductivity rules for ionic and simple molecular substances as pairs; the exam often asks for the comparison directly.</p>
`,
  },
  {
    topicSlug: "quantitative-chemistry",
    title: "IGCSE Chemistry (Edexcel): Quantitative Chemistry",
    html: `
<h2>IGCSE Chemistry (Edexcel): Quantitative Chemistry</h2>
<p>Edexcel International GCSE Chemistry (4CH1) uses the mole to connect masses, volumes and concentrations. Almost every calculation question follows the same route: write the balanced equation, convert the given quantity to moles, use the ratio, then convert back to the quantity asked for. This note teaches that route for solids, gases and solutions, then applies it to reacting masses, limiting reagents, percentage yield, atom economy and titrations. The worked examples show the units at every line, because a correct mole ratio with a volume in cm&sup3; instead of dm&sup3; is still wrong.</p>

<h3>What the 4CH1 quantitative chemistry section asks of you</h3>
<p>The specification expects you to calculate relative formula mass, use the mole concept, and carry out calculations from equations. You need to handle solutions in mol/dm&sup3; and gases at room temperature and pressure, and to evaluate a process using percentage yield and atom economy. The exam gives the periodic table and often the molar gas volume; it does not give the method, so the balanced equation is your responsibility.</p>
<ul>
<li>Calculating relative formula mass from relative atomic masses.</li>
<li>Using n = m/Mr to convert between mass and moles.</li>
<li>Using the molar gas volume of 24 dm&sup3; at room temperature and pressure.</li>
<li>Using concentration = moles/volume for solutions.</li>
<li>Calculating reacting masses from a balanced equation.</li>
<li>Identifying the limiting reagent and calculating the maximum product.</li>
<li>Calculating percentage yield and atom economy.</li>
<li>Carrying out titration calculations from a balanced equation.</li>
</ul>

<h3>Relative formula mass and the mole</h3>
<p>The relative formula mass (Mr) is the sum of the relative atomic masses in the formula. For water, H&#8322;O, Mr = 2 &times; 1 + 16 = 18. For calcium carbonate, CaCO&#8323;, Mr = 40 + 12 + 3 &times; 16 = 100. For aluminium sulfate, Al&#8322;(SO&#8324;)&#8323;, Mr = 2 &times; 27 + 3 &times; (32 + 4 &times; 16) = 54 + 3 &times; 96 = 342.</p>
<p>A mole is the amount of substance that contains 6.02 &times; 10&sup2;&sup3; particles (Avogadro's constant). The mass of one mole in grams is numerically equal to the relative formula mass. So 18 g of water is 1 mol, 100 g of calcium carbonate is 1 mol, and 342 g of aluminium sulfate is 1 mol. The equation is n = m/Mr, where n is in moles, m in grams and Mr in g/mol.</p>
<p>To convert moles to mass, multiply: m = nMr. To convert a mass to moles, divide. A 20 g sample of calcium carbonate is 20/100 = 0.2 mol. A 0.15 mol sample of sodium chloride has a mass of 0.15 &times; 58.5 = 8.775 g. Keep the full calculator value until the final answer, then round to the required significant figures.</p>

<h3>Gases and solutions</h3>
<p>At room temperature and pressure, one mole of any gas occupies 24 dm&sup3; (24,000 cm&sup3;). The equation is n = V/24 for V in dm&sup3;, or n = V/24,000 for V in cm&sup3;. A 6 dm&sup3; sample of carbon dioxide contains 6/24 = 0.25 mol, which has a mass of 0.25 &times; 44 = 11 g. The molar volume is the same for all gases because equal volumes contain equal numbers of molecules at the same temperature and pressure.</p>
<p>Concentration is the amount of solute per unit volume of solution: c = n/V, measured in mol/dm&sup3;. A solution containing 0.5 mol in 2 dm&sup3; has a concentration of 0.25 mol/dm&sup3;. To convert cm&sup3; to dm&sup3;, divide by 1,000; 250 cm&sup3; is 0.25 dm&sup3;. The mass concentration in g/dm&sup3; is the molar concentration multiplied by the Mr.</p>
<p>A titration calculation uses the same relationship in both directions. If 25.0 cm&sup3; of 0.100 mol/dm&sup3; sodium hydroxide reacts with 20.0 cm&sup3; of hydrochloric acid, the moles of NaOH are 0.100 &times; 0.0250 = 0.00250 mol. The equation NaOH + HCl &rarr; NaCl + H&#8322;O is 1:1, so the moles of HCl are also 0.00250. The concentration of the acid is 0.00250/0.0200 = 0.125 mol/dm&sup3;.</p>

<h3>Reacting masses</h3>
<p>A balanced equation gives the mole ratio of the reactants and products. The steps are always the same: balance the equation, convert the given mass to moles, multiply by the ratio, then convert the moles of the required substance to mass. For the decomposition of calcium carbonate, CaCO&#8323; &rarr; CaO + CO&#8322;, 10 g of CaCO&#8323; is 0.1 mol, so it produces 0.1 mol of CaO and 0.1 mol of CO&#8322;. The mass of CaO is 0.1 &times; 56 = 5.6 g, and the mass of CO&#8322; is 0.1 &times; 44 = 4.4 g; the masses add to 10 g, which checks conservation of mass.</p>
<p>When the equation is not 1:1, the ratio matters. For 2H&#8322; + O&#8322; &rarr; 2H&#8322;O, 4 g of hydrogen is 2 mol, which needs 1 mol of oxygen (32 g) and produces 2 mol of water (36 g). Using the ratio 1:1 by mistake would give 2 mol of oxygen and double the water. Always write the coefficients above the equation before calculating.</p>
<p>If the quantities of both reactants are given, one may be limiting. Calculate the moles of each, divide by the coefficient in the balanced equation, and the smaller result is the limiting reagent. For 2H&#8322; + O&#8322; &rarr; 2H&#8322;O with 3 mol of H&#8322; and 2 mol of O&#8322;: hydrogen gives 3/2 = 1.5 and oxygen gives 2/1 = 2, so hydrogen is limiting. The maximum water is 3 mol; 0.5 mol of oxygen remains unreacted.</p>

<h3>Percentage yield and atom economy</h3>
<p>Percentage yield compares the actual mass of product with the theoretical maximum from the equation: percentage yield = (actual yield/theoretical yield) &times; 100. If a reaction should produce 20 g but produces 15 g, the yield is 75%. Yields are below 100% because reactions may be reversible, some product is lost in handling, or side reactions occur. A high yield is economically important because it reduces waste and the cost of raw materials.</p>
<p>Atom economy compares the mass of the desired product with the total mass of all products: atom economy = (Mr of desired product/sum of Mr of all products) &times; 100. For a reaction that produces only the desired product, the atom economy is 100%. For the production of ethanol by fermentation, C&#8326;H&#8321;&#8322;O&#8326; &rarr; 2C&#8322;H&#8325;OH + 2CO&#8322;, the desired product is 2 &times; 46 = 92 and the total products are 92 + 2 &times; 44 = 180, so the atom economy is 51.1%. The CO&#8322; is a waste product, which is why atom economy is a measure of how efficiently atoms are used.</p>
<p>Percentage yield and atom economy are different. Yield measures how much of the theoretical product was actually obtained; atom economy measures how much of the product mass is the desired substance, even at 100% yield. A reaction can have a high yield and a low atom economy if most of the product mass is unwanted.</p>

<h3>Worked example: a decomposition and a titration</h3>
<p><strong>Question:</strong> 12.5 g of calcium carbonate is heated strongly. (a) Calculate the moles of calcium carbonate. (b) Calculate the maximum mass of calcium oxide produced. (c) The actual mass of calcium oxide is 6.2 g; calculate the percentage yield. (d) 25.0 cm&sup3; of 0.200 mol/dm&sup3; sodium hydroxide is neutralised by 20.0 cm&sup3; of sulfuric acid. Calculate the concentration of the acid.</p>
<p><strong>Part (a):</strong> Mr(CaCO&#8323;) = 40 + 12 + 48 = 100. n = m/Mr = 12.5/100 = 0.125 mol.</p>
<p><strong>Part (b):</strong> CaCO&#8323; &rarr; CaO + CO&#8322; is 1:1, so 0.125 mol of CaO forms. Mr(CaO) = 40 + 16 = 56, so the mass is 0.125 &times; 56 = 7.0 g. The CO&#8322; mass is 0.125 &times; 44 = 5.5 g, and 7.0 + 5.5 = 12.5 g, which checks.</p>
<p><strong>Part (c):</strong> Percentage yield = 6.2/7.0 &times; 100 = 88.6% to 3 significant figures. The loss could be due to incomplete decomposition or product lost from the crucible.</p>
<p><strong>Part (d):</strong> The equation is H&#8322;SO&#8324; + 2NaOH &rarr; Na&#8322;SO&#8324; + 2H&#8322;O, a 1:2 ratio. Moles of NaOH = 0.200 &times; 0.0250 = 0.00500 mol. Moles of H&#8322;SO&#8324; = 0.00500/2 = 0.00250 mol. The volume is 0.0200 dm&sup3;, so the concentration is 0.00250/0.0200 = 0.125 mol/dm&sup3;.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using the mass in grams as if it were moles, without dividing by Mr.</li>
<li>Forgetting to balance the equation before using the mole ratio.</li>
<li>Using 24,000 instead of 24 for a volume in dm&sup3;, or forgetting to convert cm&sup3; to dm&sup3;.</li>
<li>Using the total volume instead of the volume of the solution in a concentration calculation.</li>
<li>Assuming the limiting reagent is the one with the smaller mass rather than the smaller moles/coefficient.</li>
<li>Calculating percentage yield with the theoretical mass on the bottom and the actual on top.</li>
<li>Confusing percentage yield with atom economy.</li>
<li>Rounding the moles to one significant figure before multiplying by Mr.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Calculate the relative formula mass of copper(II) sulfate pentahydrate, CuSO&#8324;&middot;5H&#8322;O.</p>
<p><strong>Answer:</strong> Cu = 63.5, S = 32, O = 16, H = 1. CuSO&#8324; = 63.5 + 32 + 64 = 159.5. Five water molecules = 5 &times; 18 = 90. The total is 249.5.</p>
<p><strong>Question 2:</strong> What mass of oxygen is needed to burn 6 g of carbon completely? C + O&#8322; &rarr; CO&#8322;.</p>
<p><strong>Answer:</strong> Moles of carbon = 6/12 = 0.5 mol. The ratio is 1:1, so 0.5 mol of oxygen is needed. The mass is 0.5 &times; 32 = 16 g.</p>
<p><strong>Question 3:</strong> 50 cm&sup3; of 0.50 mol/dm&sup3; hydrochloric acid is mixed with excess magnesium. Calculate the volume of hydrogen produced at room temperature and pressure. Mg + 2HCl &rarr; MgCl&#8322; + H&#8322;.</p>
<p><strong>Answer:</strong> Moles of HCl = 0.50 &times; 0.050 = 0.025 mol. The ratio of HCl to H&#8322; is 2:1, so 0.0125 mol of hydrogen forms. The volume is 0.0125 &times; 24 = 0.30 dm&sup3;, or 300 cm&sup3;.</p>
<p><strong>Question 4:</strong> A reaction has a theoretical yield of 50 g and an actual yield of 42 g. Calculate the percentage yield and explain one reason it is below 100%.</p>
<p><strong>Answer:</strong> Yield = 42/50 &times; 100 = 84%. The reaction may be reversible, so not all the reactant is converted; some product may be lost during filtration or transfer; or a side reaction may produce a different product.</p>

<h3>Revision routine that moves the grade</h3>
<p>Write the three mole equations — n = m/Mr, n = V/24, n = cV — on one card and label the units. Do one calculation of each type every day, always writing the balanced equation first. For reacting masses, use the four-step grid: mass, moles, ratio, mass. For titrations, write the equation and the ratio before calculating the moles. Check every answer by asking whether the mass or volume is the right order of magnitude; a yield over 100% or a gas volume of 240 dm&sup3; from 0.1 mol is a sign that a conversion went wrong.</p>
`,
  },
  {
    topicSlug: "chemical-reactions-and-energy",
    title: "IGCSE Chemistry (Edexcel): Chemical Reactions and Energy",
    html: `
<h2>IGCSE Chemistry (Edexcel): Chemical Reactions and Energy</h2>
<p>Edexcel International GCSE Chemistry (4CH1) examines reactions from three angles: how fast they go, how far they go, and what happens to the energy. Those questions are connected by collision theory, which explains rates, equilibrium and catalysis with the same model. This note covers rates and collision theory, reversible reactions and equilibrium, acids, bases and salts, electrolysis, and energy changes including bond energies. Each explanation is written in the cause-and-effect form the mark scheme rewards, and the worked example combines a rate calculation with an equilibrium prediction and an electrolysis product.</p>

<h3>What the 4CH1 reactions and energy section asks of you</h3>
<p>The specification expects you to explain rates using collisions, predict the effect of changing conditions on equilibrium, describe acid-base reactions and salt preparation, predict electrolysis products, and calculate energy changes. The exam often asks you to explain a practical result rather than recall a definition: why a powder reacts faster than a lump, why increasing pressure shifts an equilibrium, or why a reaction is exothermic. Use the particle model in every explanation.</p>
<ul>
<li>Explaining rates using collision theory and changing concentration, temperature, surface area and catalysts.</li>
<li>Describing reversible reactions and predicting the effect of temperature, pressure and concentration on equilibrium.</li>
<li>Describing acids, bases, alkalis, pH and neutralisation.</li>
<li>Preparing a soluble salt from an acid and an insoluble base or carbonate.</li>
<li>Predicting the products of electrolysis of molten and aqueous compounds.</li>
<li>Distinguishing exothermic and endothermic reactions and calculating energy changes from bond energies.</li>
</ul>

<h3>Rates and collision theory</h3>
<p>A chemical reaction happens when particles collide with enough energy to break the bonds in the reactants. The minimum energy needed is the activation energy. Anything that increases the frequency of collisions or the proportion of collisions with enough energy increases the rate. The rate can be measured by the loss of mass, the volume of gas produced, or the time for a colour to change.</p>
<table border="1" cellpadding="6">
<tr><th>Change</th><th>Effect on collisions</th><th>Effect on rate</th></tr>
<tr><td>Increase concentration</td><td>More particles in the same volume, so more frequent collisions</td><td>Faster</td></tr>
<tr><td>Increase temperature</td><td>Particles move faster, so more frequent and more energetic collisions</td><td>Much faster</td></tr>
<tr><td>Increase surface area</td><td>More particles exposed to collisions</td><td>Faster</td></tr>
<tr><td>Add a catalyst</td><td>Provides an alternative route with lower activation energy</td><td>Faster</td></tr>
</table>
<p>Increasing the temperature has a larger effect than increasing the concentration because it increases both the frequency of collisions and the proportion of collisions that have enough energy. A catalyst is not used up and does not change the position of equilibrium; it lowers the activation energy so that both the forward and reverse reactions speed up equally.</p>
<p>The rate of a reaction usually decreases over time because the reactants are being used up, so their concentration falls. A graph of gas volume against time rises quickly at first and then levels off when the reaction is complete. The initial gradient is the rate at the start; a steeper initial gradient means a faster reaction, even if the final volume is the same.</p>

<h3>Reversible reactions and equilibrium</h3>
<p>A reversible reaction can go in both directions. In a closed system, the forward and reverse reactions eventually reach a dynamic equilibrium: the rates are equal, so the concentrations stay constant, but both reactions continue. The equilibrium position can be shifted by changing temperature, pressure or concentration, but the equilibrium constant itself changes only with temperature.</p>
<p>Le Chatelier's principle says that if a change is made to a system at equilibrium, the system shifts to oppose the change. Increasing the temperature shifts the equilibrium in the endothermic direction, because that absorbs the added heat. Increasing the pressure shifts the equilibrium towards the side with fewer gas molecules, because that reduces the pressure. Removing a product shifts the equilibrium to the right to replace it; adding a reactant also shifts it to the right.</p>
<p>For the Haber process, N&#8322; + 3H&#8322; &#8652; 2NH&#8323;, four molecules of gas react to form two, so increasing the pressure shifts the equilibrium to the right and increases the yield of ammonia. The forward reaction is exothermic, so increasing the temperature shifts the equilibrium to the left and lowers the yield; a compromise temperature of about 450&deg;C is used because a lower temperature would make the reaction too slow. An iron catalyst speeds up the attainment of equilibrium without changing the yield.</p>

<h3>Acids, bases and salts</h3>
<p>An acid is a proton donor; a base is a proton acceptor. An alkali is a soluble base. In aqueous solution, acids produce hydrogen ions, H&#8314;, and alkalis produce hydroxide ions, OH&#8315;. The pH scale runs from 0 (strongly acidic) to 14 (strongly alkaline), with 7 neutral. Universal indicator or a pH meter can measure pH; litmus paper only distinguishes acid from alkali.</p>
<p>Neutralisation is the reaction of an acid with a base to form a salt and water: acid + base &rarr; salt + water. Acid + metal &rarr; salt + hydrogen; acid + carbonate &rarr; salt + water + carbon dioxide. The salt name comes from the acid: hydrochloric acid gives chlorides, sulfuric acid gives sulfates, nitric acid gives nitrates, and ethanoic acid gives ethanoates.</p>
<p>To prepare a soluble salt from an insoluble base, add the base in excess to the warm acid, stir until no more dissolves, filter off the excess solid, then crystallise the filtrate. Adding excess ensures all the acid has reacted. For a soluble base such as sodium hydroxide, use a titration to find the exact volume needed, then repeat with an indicator to know when to stop, and evaporate the solution to crystallise the salt.</p>

<h3>Electrolysis</h3>
<p>Electrolysis is the decomposition of an ionic compound by passing an electric current through it, either molten or in aqueous solution. The positive ions (cations) move to the cathode (negative electrode) and gain electrons; the negative ions (anions) move to the anode (positive electrode) and lose electrons. Reduction occurs at the cathode (gain of electrons) and oxidation at the anode (loss of electrons).</p>
<p>For molten lead(II) bromide, PbBr&#8322;, the cathode produces lead and the anode produces bromine: Pb&sup2;&#8314; + 2e&#8315; &rarr; Pb and 2Br&#8315; &rarr; Br&#8322; + 2e&#8315;. For molten sodium chloride, the products are sodium and chlorine. The ions must be free to move, which is why the compound is melted or dissolved; a solid ionic compound does not conduct.</p>
<p>For aqueous solutions, the products depend on the ions present and their reactivity. At the cathode, a metal is produced if it is less reactive than hydrogen; otherwise hydrogen is produced. At the anode, a halogen is produced if the solution contains a halide; otherwise oxygen is produced from water. Electrolysis of concentrated sodium chloride solution (brine) gives hydrogen at the cathode, chlorine at the anode, and sodium hydroxide left in solution. Electrolysis of copper(II) sulfate solution with inert electrodes gives copper at the cathode and oxygen at the anode.</p>

<h3>Energy changes</h3>
<p>An exothermic reaction transfers energy to the surroundings, so the temperature rises; the products have less energy than the reactants. Combustion, neutralisation and oxidation are usually exothermic. An endothermic reaction takes in energy from the surroundings, so the temperature falls; the products have more energy than the reactants. Thermal decomposition and photosynthesis are endothermic.</p>
<p>Bond breaking requires energy (endothermic) and bond forming releases energy (exothermic). The overall energy change is the energy needed to break the bonds in the reactants minus the energy released when the bonds in the products form: &Delta;H = energy in &minus; energy out. If more energy is released than absorbed, the reaction is exothermic and &Delta;H is negative.</p>
<p>For the reaction H&#8322; + Cl&#8322; &rarr; 2HCl, the bonds broken are H&ndash;H (436 kJ/mol) and Cl&ndash;Cl (243 kJ/mol), a total of 679 kJ/mol. The bonds formed are two H&ndash;Cl bonds (2 &times; 432 = 864 kJ/mol). The energy change is 679 &minus; 864 = &minus;185 kJ/mol, so the reaction is exothermic. A reaction profile shows the reactants' energy, the activation energy hump, and the products' energy; for an exothermic reaction the products are lower than the reactants.</p>

<h3>Worked example: rate, equilibrium and electrolysis</h3>
<p><strong>Question:</strong> Magnesium ribbon reacts with 1.0 mol/dm&sup3; hydrochloric acid. (a) Explain why powdering the magnesium increases the rate. (b) Explain why increasing the acid concentration increases the rate. (c) The reaction is exothermic; sketch the energy profile. (d) For the equilibrium 2SO&#8322; + O&#8322; &#8652; 2SO&#8323;, predict the effect of increasing the pressure and of increasing the temperature. (e) Predict the products at each electrode when concentrated sodium chloride solution is electrolysed.</p>
<p><strong>Part (a):</strong> Powdering increases the surface area of the magnesium, so more magnesium particles are exposed to the acid. The acid particles collide with the magnesium more frequently, so the rate increases. The total amount of magnesium is unchanged, so the final volume of hydrogen is unchanged.</p>
<p><strong>Part (b):</strong> Increasing the concentration puts more acid particles in the same volume, so collisions between acid particles and magnesium are more frequent. More frequent collisions mean a faster rate. The temperature is unchanged, so the proportion of collisions with enough energy is unchanged, but the frequency is higher.</p>
<p><strong>Part (c):</strong> The products are lower in energy than the reactants. The curve rises from the reactants to a peak (the activation energy) and then falls to the products below the starting level. The difference between the reactants and products is the energy released; the peak height above the reactants is the activation energy.</p>
<p><strong>Part (d):</strong> There are three gas molecules on the left and two on the right, so increasing the pressure shifts the equilibrium to the right, increasing the yield of SO&#8323;. The forward reaction is exothermic, so increasing the temperature shifts the equilibrium to the left, decreasing the yield of SO&#8323;. A catalyst would speed up the attainment of equilibrium but not change the position.</p>
<p><strong>Part (e):</strong> The solution contains Na&#8314;, H&#8314;, Cl&#8315; and OH&#8315;. At the cathode, hydrogen is produced because sodium is more reactive than hydrogen: 2H&#8314; + 2e&#8315; &rarr; H&#8322;. At the anode, chlorine is produced because chloride is present and concentrated: 2Cl&#8315; &rarr; Cl&#8322; + 2e&#8315;. Sodium hydroxide remains in solution.</p>

<h3>Common mistakes</h3>
<ul>
<li>Explaining a rate increase only as "more collisions" without saying why there are more collisions.</li>
<li>Saying a catalyst increases the yield of an equilibrium reaction; it only makes equilibrium arrive sooner.</li>
<li>Confusing the effect of temperature on rate with its effect on equilibrium position.</li>
<li>Writing the salt name from the metal rather than from the acid.</li>
<li>Forgetting to add the base in excess when preparing a soluble salt from an insoluble base.</li>
<li>Reversing the electrodes: reduction at the cathode, oxidation at the anode.</li>
<li>Predicting sodium at the cathode in aqueous sodium chloride; hydrogen is produced instead.</li>
<li>Getting the sign of &Delta;H wrong: exothermic is negative, endothermic is positive.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Explain why increasing the temperature increases the rate of a reaction.</p>
<p><strong>Answer:</strong> The particles gain kinetic energy and move faster, so they collide more frequently. More importantly, a larger proportion of collisions have energy greater than the activation energy, so more collisions are successful. Both effects increase the rate.</p>
<p><strong>Question 2:</strong> For the equilibrium N&#8322;O&#8324; &#8652; 2NO&#8322;, predict the effect of increasing the pressure.</p>
<p><strong>Answer:</strong> The left side has one gas molecule and the right side has two. Increasing the pressure shifts the equilibrium to the left, towards the side with fewer gas molecules, so the amount of N&#8322;O&#8324; increases and the amount of NO&#8322; decreases.</p>
<p><strong>Question 3:</strong> Describe how to prepare pure copper(II) sulfate crystals from copper(II) oxide and sulfuric acid.</p>
<p><strong>Answer:</strong> Warm dilute sulfuric acid and add copper(II) oxide in excess, stirring until no more dissolves. Filter to remove the excess solid. Evaporate the filtrate slowly to concentrate it, then leave it to cool and crystallise. Filter the crystals and dry them between filter papers.</p>
<p><strong>Question 4:</strong> Calculate the energy change for the reaction N&#8322; + 3H&#8322; &rarr; 2NH&#8323;, given N&equiv;N = 945 kJ/mol, H&ndash;H = 436 kJ/mol and N&ndash;H = 391 kJ/mol.</p>
<p><strong>Answer:</strong> Bonds broken: 945 + 3 &times; 436 = 945 + 1,308 = 2,253 kJ/mol. Bonds formed: 6 &times; 391 = 2,346 kJ/mol. The energy change is 2,253 &minus; 2,346 = &minus;93 kJ/mol, so the reaction is exothermic.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise the rate explanations with the same three-part sentence: what changes, why collisions change, what happens to the rate. For equilibrium, write the number of gas molecules on each side before predicting a pressure change, and identify the endothermic direction before predicting a temperature change. For electrolysis, list the ions present, then apply the cathode and anode rules in order. For energy, draw the reaction profile first and label reactants, products, activation energy and &Delta;H; the diagram makes the sign obvious.</p>
`,
  },
  {
    topicSlug: "organic-chemistry-and-polymers",
    title: "IGCSE Chemistry (Edexcel): Organic Chemistry and Polymers",
    html: `
<h2>IGCSE Chemistry (Edexcel): Organic Chemistry and Polymers</h2>
<p>Edexcel International GCSE Chemistry (4CH1) treats organic chemistry as a family of homologous series, each with its own general formula and reactions. Once you can recognise an alkane from an alkene, and an alcohol from a carboxylic acid, the reactions become predictable. This note covers crude oil and fractional distillation, alkanes and alkenes, alcohols and carboxylic acids, addition and condensation polymers, cracking, and the environmental chemistry of fuels and plastics. Worked examples include a polymer repeat unit and an esterification, and the common mistakes section collects the errors that lose marks in structural formulae.</p>

<h3>What the 4CH1 organic chemistry section asks of you</h3>
<p>The specification expects you to name and draw the first few members of each homologous series, describe their reactions, and explain the formation and disposal of polymers. You need to use displayed formulae correctly and to distinguish addition from condensation polymerisation. Environmental questions ask for a balanced judgement: the benefits of a fuel or plastic against its costs, not a list of disadvantages.</p>
<ul>
<li>Describing crude oil as a mixture and explaining fractional distillation.</li>
<li>Writing the general formulae and names of alkanes and alkenes.</li>
<li>Describing combustion, cracking and addition reactions of alkenes.</li>
<li>Describing alcohols and carboxylic acids and their reactions.</li>
<li>Drawing repeat units for addition polymers and recognising condensation polymers.</li>
<li>Explaining the environmental effects of fuels, plastics and atmospheric pollutants.</li>
</ul>

<h3>Crude oil and fractional distillation</h3>
<p>Crude oil is a mixture of hydrocarbons, compounds containing only carbon and hydrogen. The mixture is separated by fractional distillation because the fractions have different boiling points. The column is hot at the bottom and cooler at the top. Long-chain hydrocarbons have high boiling points and condense near the bottom; short-chain hydrocarbons have low boiling points and rise further before condensing.</p>
<table border="1" cellpadding="6">
<tr><th>Fraction</th><th>Chain length</th><th>Use</th></tr>
<tr><td>Refinery gas</td><td>Very short</td><td>Heating and cooking</td></tr>
<tr><td>Gasoline (petrol)</td><td>Short</td><td>Fuel for cars</td></tr>
<tr><td>Kerosene</td><td>Medium</td><td>Jet fuel and heating</td></tr>
<tr><td>Diesel</td><td>Longer</td><td>Fuel for lorries and cars</td></tr>
<tr><td>Fuel oil</td><td>Long</td><td>Ships and power stations</td></tr>
<tr><td>Bitumen</td><td>Very long</td><td>Road surfacing</td></tr>
</table>
<p>As chain length increases, boiling point, viscosity and flammability change: longer chains have higher boiling points, are more viscous and burn less easily. The fractions are not pure substances; each is a mixture of hydrocarbons with a range of chain lengths. Crude oil is a finite resource, which is why alternative fuels and recycling are important.</p>

<h3>Alkanes and alkenes</h3>
<p>Alkanes are saturated hydrocarbons with the general formula C&#8345;H&#8322;&#8345;&#8330;&#8322;. They contain only single bonds and are relatively unreactive. Methane (CH&#8324;), ethane (C&#8322;H&#8326;), propane (C&#8323;H&#8328;) and butane (C&#8324;H&#8321;&#8320;) are the first four. Alkanes burn in excess oxygen to form carbon dioxide and water; incomplete combustion produces carbon monoxide and soot. They also react with halogens in the presence of ultraviolet light by substitution.</p>
<p>Alkenes are unsaturated hydrocarbons with the general formula C&#8345;H&#8322;&#8345;. They contain a carbon-carbon double bond, which makes them more reactive. Ethene (C&#8322;H&#8324;), propene (C&#8323;H&#8326;) and butene (C&#8324;H&#8328;) are the first three. The double bond can open to add atoms across it: hydrogen gives an alkane, bromine gives a dibromoalkane, water (steam) gives an alcohol, and hydrogen chloride gives a chloroalkane.</p>
<p>Bromine water is the test for an alkene. It is orange-brown; when shaken with an alkene, it is decolourised because bromine adds across the double bond. Alkanes do not decolourise bromine water without ultraviolet light. This is a quick way to distinguish the two series, and the test is often worth a mark on its own.</p>

<h3>Cracking, alcohols and carboxylic acids</h3>
<p>Cracking breaks long-chain hydrocarbons into shorter, more useful alkanes and alkenes. It is done by heating the hydrocarbon to a high temperature, often with a catalyst. For example, C&#8321;&#8320;H&#8322;&#8322; can crack to C&#8328;H&#8321;&#8328; and C&#8322;H&#8324;. The shorter alkanes are used as fuels, and the alkenes are used to make polymers and other chemicals. Cracking increases the supply of the more valuable short-chain fractions.</p>
<p>Alcohols have the general formula C&#8345;H&#8322;&#8345;&#8330;&#8321;OH. Ethanol (C&#8322;H&#8325;OH) can be made by fermentation of glucose with yeast at about 30&deg;C in the absence of oxygen, or by the addition of steam to ethene with a phosphoric acid catalyst. Fermentation is renewable but slow and produces a dilute solution; the ethene route is fast and produces pure ethanol but uses a non-renewable feedstock. Ethanol burns to produce carbon dioxide and water and is used as a fuel and a solvent.</p>
<p>Carboxylic acids contain the &ndash;COOH group. Ethanoic acid (CH&#8323;COOH) is the acid in vinegar. Carboxylic acids are weak acids; they react with metals to produce a salt and hydrogen, with carbonates to produce a salt, water and carbon dioxide, and with alcohols to produce an ester. The esterification reaction is carboxylic acid + alcohol &#8652; ester + water, with a sulfuric acid catalyst. Ethanoic acid and ethanol give ethyl ethanoate, which has a sweet smell and is used as a solvent and flavourings.</p>

<h3>Addition polymerisation</h3>
<p>Addition polymerisation joins many alkene monomers into a long chain without producing any other product. The double bond opens, and each carbon forms a new single bond to the next monomer. The repeat unit has the same atoms as the monomer but with the double bond replaced by single bonds, and it is written inside brackets with an n outside.</p>
<p>Poly(ethene) is made from ethene, poly(propene) from propene, and poly(chloroethene) (PVC) from chloroethene. The properties depend on the chain length and the side groups: poly(ethene) is flexible and used for bags and bottles; PVC is rigid and used for pipes and window frames. Addition polymers are not biodegradable, which is why recycling and alternatives are important.</p>
<p>To draw a repeat unit, take the monomer and show the double bond as a single bond, with the chain extending through the two carbons of the double bond. For propene, the repeat unit is &ndash;CH&#8322;&ndash;CH(CH&#8323;)&ndash;. The brackets and the n are part of the formula; omitting them turns the polymer back into a monomer.</p>

<h3>Condensation polymerisation and plastics</h3>
<p>Condensation polymerisation joins monomers and produces a small molecule, usually water, as well as the polymer. Polyesters form from a dicarboxylic acid and a diol; polyamides form from a dicarboxylic acid and a diamine. The monomers each have two functional groups, so the chain can grow in both directions. Nylon is a polyamide; Terylene is a polyester.</p>
<p>Condensation polymers can be recycled more easily than addition polymers because the ester or amide bonds can be broken by hydrolysis. However, both types persist in the environment for a long time. Burning plastics can release toxic gases, and discarded plastics can harm wildlife. Reducing, reusing and recycling are preferred to disposal, and biodegradable plastics are being developed.</p>
<p>The choice of plastic depends on its properties. Poly(ethene) is tough and flexible, so it is used for carrier bags; PVC is rigid and weather-resistant, so it is used for pipes; polystyrene is a good insulator, so it is used for packaging and cups. The properties come from the intermolecular forces between the chains and the side groups, not from the strength of the covalent bonds within the chain.</p>

<h3>Fuels, air pollution and the atmosphere</h3>
<p>Burning fossil fuels releases carbon dioxide, a greenhouse gas that contributes to climate change. Incomplete combustion releases carbon monoxide, a toxic gas that binds to haemoglobin and reduces the blood's ability to carry oxygen. It also releases soot, which can cause respiratory problems. Sulfur impurities in fuels produce sulfur dioxide, which dissolves in rainwater to form acid rain; nitrogen oxides form at high temperatures in engines and also contribute to acid rain and smog.</p>
<p>Catalytic converters reduce pollution from vehicle exhausts. They convert carbon monoxide and nitrogen oxides into carbon dioxide and nitrogen, and oxidise unburned hydrocarbons. They do not reduce carbon dioxide emissions, so they do not solve the climate problem; they reduce the local air pollutants. Low-sulfur fuels and renewable energy sources reduce sulfur dioxide and carbon dioxide respectively.</p>
<p>The greenhouse effect is natural: gases in the atmosphere absorb infrared radiation and keep the Earth warm. Human activities increase the concentration of greenhouse gases, especially carbon dioxide from burning fossil fuels and methane from agriculture and landfill. The enhanced greenhouse effect raises the average global temperature, which can change weather patterns, raise sea levels and affect ecosystems. Reducing emissions, improving energy efficiency and using renewable sources are the main responses.</p>

<h3>Worked example: a repeat unit and an ester</h3>
<p><strong>Question:</strong> (a) Ethene, C&#8322;H&#8324;, polymerises to form poly(ethene). Draw the repeat unit and calculate the mass of polymer formed from 56 g of ethene, assuming 100% conversion. (b) Propene, C&#8323;H&#8326;, is used to make poly(propene). Draw the repeat unit. (c) Ethanoic acid reacts with ethanol to form ethyl ethanoate. Write the equation, name the type of reaction and state the catalyst.</p>
<p><strong>Part (a):</strong> The repeat unit is &ndash;CH&#8322;&ndash;CH&#8322;&ndash; inside brackets with an n. The Mr of ethene is 28, so 56 g is 2 mol. Addition polymerisation has no by-product, so the mass of polymer is 56 g. The number of repeat units is 2 mol, and the molar mass of the polymer is 28n.</p>
<p><strong>Part (b):</strong> The repeat unit is &ndash;CH&#8322;&ndash;CH(CH&#8323;)&ndash;. The side methyl group stays on the chain; the double bond between the two chain carbons becomes a single bond, and the chain continues through those carbons.</p>
<p><strong>Part (c):</strong> CH&#8323;COOH + C&#8322;H&#8325;OH &#8652; CH&#8323;COOC&#8322;H&#8325; + H&#8322;O. The reaction is esterification, a condensation reaction, and the catalyst is concentrated sulfuric acid. The ester is ethyl ethanoate; the name is alcohol first, then acid, with the ending -oate.</p>

<h3>Common mistakes</h3>
<ul>
<li>Giving the general formula of an alkane as C&#8345;H&#8322;&#8345; and of an alkene as C&#8345;H&#8322;&#8345;&#8330;&#8322;, the wrong way round.</li>
<li>Saying alkenes decolourise bromine water because they are unsaturated, without saying the bromine adds across the double bond.</li>
<li>Drawing a repeat unit with the double bond still present.</li>
<li>Forgetting the n and the brackets around a repeat unit.</li>
<li>Writing the ester name in the wrong order, or using the acid ending instead of -oate.</li>
<li>Saying fermentation requires oxygen; it requires the absence of oxygen.</li>
<li>Confusing addition and condensation polymerisation; condensation produces a small molecule as well.</li>
<li>Claiming catalytic converters remove carbon dioxide; they do not.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> Name the first three alkenes and give their molecular formulae.</p>
<p><strong>Answer:</strong> Ethene, C&#8322;H&#8324;; propene, C&#8323;H&#8326;; butene, C&#8324;H&#8328;. The general formula is C&#8345;H&#8322;&#8345;.</p>
<p><strong>Question 2:</strong> Describe the test for an alkene and the result you would see.</p>
<p><strong>Answer:</strong> Add bromine water and shake. An alkene decolourises the orange-brown bromine water because bromine adds across the carbon-carbon double bond. An alkane does not decolourise it in the dark.</p>
<p><strong>Question 3:</strong> Explain why ethanol can be made by fermentation and by the addition of steam to ethene, and give one advantage of each route.</p>
<p><strong>Answer:</strong> Fermentation uses glucose and yeast at about 30&deg;C without oxygen; it is renewable but slow and gives a dilute solution. The steam route uses ethene from crude oil with a phosphoric acid catalyst at high temperature and pressure; it is fast and gives pure ethanol but uses a finite feedstock.</p>
<p><strong>Question 4:</strong> Describe two environmental problems caused by plastics and one way to reduce each.</p>
<p><strong>Answer:</strong> Plastics are not biodegradable, so they persist in landfill and the ocean and can harm wildlife; reducing, reusing and recycling them reduces the problem. Burning some plastics releases toxic gases; controlled incineration with filters or using biodegradable alternatives reduces this. These are trade-offs, not complete solutions.</p>

<h3>Revision routine that moves the grade</h3>
<p>Learn the first four members of alkanes, alkenes, alcohols and carboxylic acids with their formulae, then cover the names and write them from memory. Practise drawing repeat units from monomers until the double bond rule is automatic. For reactions, make a flow diagram: alkene to alkane, alkene to alcohol, alcohol to carboxylic acid, acid plus alcohol to ester. For environmental questions, write one benefit and one cost for each fuel or plastic, then a judgement; balanced answers score better than one-sided lists.</p>
`,
  },
];
