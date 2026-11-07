#!/usr/bin/env node
/**
 * The five OxfordAQA IGCSE subject-levels had zero lessons (measured 2026-11-01), so those
 * 36 topics opened a lesson page with nothing in it. This seeds one introductory lesson per
 * topic, in the same HTML shape the rest of the estate uses (h2 title, h3 sections, short
 * paragraphs and lists), and is idempotent: a topic that already has a lesson is skipped
 * unless --force is passed.
 *
 *   node .freebuff/seed-lessons-oxfordaqa-igcse.cjs            dry run
 *   node .freebuff/seed-lessons-oxfordaqa-igcse.cjs --apply    write
 *   node .freebuff/seed-lessons-oxfordaqa-igcse.cjs --apply --force   replace all in one topic
 *
 * Content is written to be true of the OxfordAQA IGCSE specification for each subject. It is
 * deliberately exam-shaped (definitions, the rules a mark scheme looks for, common traps)
 * rather than a textbook chapter.
 */
const { sql } = require("./lib/supabase.cjs");

const APPLY = process.argv.includes("--apply");
const FORCE = process.argv.includes("--force");

const L = (title, body) => ({ title, body });

const LESSONS = [
  // ── Biology (OxfordAQA) IGCSE ─────────────────────────────────────────────
  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "organisation", lesson: L("Organisation: cells to organ systems", `
<h2>Organisation: cells to organ systems</h2>
<p>Living things are organised at increasing levels of size. Each level is built from the one below it, and the exam asks you to say <em>which</em> level a structure belongs to.</p>
<h3>The hierarchy</h3>
<ul>
<li><strong>Cell</strong> — the smallest unit that can carry out all the processes of life: cytoplasm, cell membrane, nucleus, mitochondria, ribosomes.</li>
<li><strong>Tissue</strong> — a group of similar cells doing one job (muscle tissue, xylem).</li>
<li><strong>Organ</strong> — several tissues working together (heart, leaf, stomach).</li>
<li><strong>Organ system</strong> — organs cooperating on one function (circulatory, digestive, gas exchange).</li>
<li><strong>Organism</strong> — all the systems together.</li>
</ul>
<h3>Plant and animal differences</h3>
<p>Plant cells additionally have a cell wall of cellulose, a permanent vacuole and chloroplasts. Animal cells have none of these, but both have a nucleus and mitochondria.</p>
<h3>Surface area to volume</h3>
<p>As an organism gets larger its volume grows faster than its surface area. A single cell can exchange gases across its surface; a large animal cannot, which is why it needs lungs, gills and a circulatory system. Any question asking "why does this organism need a transport system?" is asking for this ratio.</p>
<h3>Exam trap</h3>
<p>"A group of similar cells" is a tissue, not an organ. Read the wording: <em>similar cells</em> means one type, so it cannot be an organ (which needs several tissues).</p>`) },

  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "bioenergetics", lesson: L("Bioenergetics: photosynthesis and respiration", `
<h2>Bioenergetics: photosynthesis and respiration</h2>
<p>Two reactions move energy through life: photosynthesis stores it in glucose, respiration releases it.</p>
<h3>Photosynthesis</h3>
<p><strong>carbon dioxide + water → glucose + oxygen</strong>, using light energy trapped by chlorophyll in chloroplasts. It is endothermic: energy is taken in.</p>
<ul>
<li>Limiting factors: light intensity, carbon dioxide concentration, temperature. At any moment the <em>slowest</em> factor limits the rate.</li>
<li>On a graph, the rate plateaus when another factor becomes limiting — say which one.</li>
<li>Uses of glucose: respiration, starch storage, cellulose for cell walls, amino acids when combined with nitrate.</li>
</ul>
<h3>Respiration</h3>
<p><strong>Aerobic:</strong> glucose + oxygen → carbon dioxide + water, releasing a large amount of energy. Happens continuously in mitochondria.</p>
<p><strong>Anaerobic in muscles:</strong> glucose → lactic acid, releasing much less energy. Lactic acid builds up and must be broken down in the liver using oxygen — the "oxygen debt" that keeps you breathing hard after exercise.</p>
<p><strong>Anaerobic in yeast:</strong> glucose → ethanol + carbon dioxide (fermentation), used in bread and brewing.</p>
<h3>Exam trap</h3>
<p>Respiration is not "breathing". Breathing moves air; respiration is the chemical release of energy inside cells. Writing "respiration is inhaling and exhaling" loses the mark.</p>`) },

  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "ecology", lesson: L("Ecology: ecosystems and cycles", `
<h2>Ecology: ecosystems and cycles</h2>
<p>An <strong>ecosystem</strong> is all the organisms in an area together with the non-living conditions they live in. The <strong>community</strong> is just the living part; a <strong>population</strong> is one species.</p>
<h3>Feeding relationships</h3>
<ul>
<li>Producers make their own food by photosynthesis and start every food chain.</li>
<li>Primary, secondary and tertiary consumers eat them in turn; decomposers break down dead material.</li>
<li>Energy is lost at each level through respiration, movement, and material not eaten or not digested — typically around 90% per level.</li>
<li>A pyramid of biomass can look inverted in a short snapshot (a tree supporting many insects), while a pyramid of energy never is.</li>
</ul>
<h3>Carbon cycle</h3>
<p>Photosynthesis removes carbon dioxide; respiration, combustion and decomposition return it. Exam answers must name the process at each arrow, not just "carbon moves".</p>
<h3>Water and decay</h3>
<p>Decomposers need warmth, moisture and oxygen. That is why compost heaps are turned (oxygen) and kept damp and warm.</p>
<h3>Exam trap</h3>
<p>Arrows in a food chain show the direction of <em>energy flow</em>, not "who eats whom" in the sense of a preference. Always draw them from the eaten to the eater.</p>`) },

  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "organisms-interaction-with-the-environment", lesson: L("Organisms and their environment", `
<h2>Organisms and their environment</h2>
<p>Every organism is adapted to the conditions it lives in, and those conditions are either living (biotic) or non-living (abiotic).</p>
<h3>Biotic and abiotic factors</h3>
<ul>
<li><strong>Biotic:</strong> competition for food and mates, predation, disease, availability of prey.</li>
<li><strong>Abiotic:</strong> light intensity, temperature, moisture, soil pH, oxygen concentration, wind.</li>
</ul>
<h3>Adaptations</h3>
<p>Adaptations are structural (shape, insulation, colour), behavioural (migration, nocturnal feeding) or functional (water conservation, concentrated urine). A good answer names the adaptation, then explains the advantage — "thick fur, so it loses less heat".</p>
<h3>Extremophiles and indicator species</h3>
<p>Some organisms tolerate conditions others cannot: lichens indicate clean air, and freshwater invertebrates indicate oxygen levels. Their presence is evidence about the environment.</p>
<h3>Practical work</h3>
<p>Quadrats sample plants; random placement avoids bias. Capture-recapture estimates populations: estimate = (first sample x second sample) ÷ number marked in the second sample.</p>
<h3>Exam trap</h3>
<p>Competition happens within a species (for the same food) and between species (for overlapping resources). Questions often want you to distinguish these two.</p>`) },

  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "inheritance", lesson: L("Inheritance: genes and crosses", `
<h2>Inheritance: genes and crosses</h2>
<p>Characteristics pass from parents to offspring through genes, which are lengths of DNA carried on chromosomes.</p>
<h3>Definitions you must get exactly right</h3>
<ul>
<li><strong>Gene</strong> — a section of DNA that codes for a protein, and so for a characteristic.</li>
<li><strong>Allele</strong> — a version of a gene.</li>
<li><strong>Genotype</strong> — the alleles present (e.g. Bb). <strong>Phenotype</strong> — the visible characteristic.</li>
<li><strong>Dominant</strong> — expressed even when only one copy is present. <strong>Recessive</strong> — expressed only when two copies are present.</li>
<li><strong>Homozygous</strong> — two identical alleles. <strong>Heterozygous</strong> — two different alleles.</li>
</ul>
<h3>Punnett squares</h3>
<p>Cross two heterozygotes Bb x Bb: the offspring are BB, Bb, Bb, bb — a 3:1 ratio of dominant to recessive phenotype. Always write the gametes along the top and side, then fill the four boxes.</p>
<h3>Sex determination</h3>
<p>Human females are XX and males XY. The father's gamete determines sex, because the mother can only give X.</p>
<h3>Exam trap</h3>
<p>"Carrier" means heterozygous with a recessive allele and no visible condition. Do not call a carrier affected.</p>`) },

  { subject: "Biology (OxfordAQA)", level: "IGCSE", slug: "variation-and-evolution", lesson: L("Variation and evolution", `
<h2>Variation and evolution</h2>
<p>Individuals differ; those differences are either inherited, environmental, or a mixture of both.</p>
<h3>Types of variation</h3>
<ul>
<li><strong>Continuous</strong> — any value in a range (height, mass). Shown as a line graph or histogram.</li>
<li><strong>Discontinuous</strong> — distinct categories (blood group, eye colour). Shown as a bar chart.</li>
</ul>
<h3>Natural selection</h3>
<ol>
<li>Within a population there is variation, some of it inherited.</li>
<li>More offspring are produced than can survive, so there is competition.</li>
<li>Individuals with a characteristic that suits the environment survive and reproduce.</li>
<li>They pass the alleles on, so the characteristic becomes more common over generations.</li>
</ol>
<h3>Evidence and consequences</h3>
<p>Antibiotic resistance is natural selection you can watch: a random mutation gives some bacteria resistance, antibiotics kill the rest, and the resistant ones multiply. That is why a full course must be completed.</p>
<p>Selective breeding is the human-directed version: choosing parents with desired traits over many generations, which reduces genetic diversity.</p>
<h3>Exam trap</h3>
<p>Say "alleles are passed on", not "the organism adapts and passes on its adaptation". Acquired changes are not inherited.</p>`) },

  // ── Chemistry (OxfordAQA) IGCSE ───────────────────────────────────────────
  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "atomic-structure-and-the-periodic-table", lesson: L("Atomic structure and the periodic table", `
<h2>Atomic structure and the periodic table</h2>
<p>An atom is a nucleus of protons and neutrons surrounded by electrons.</p>
<h3>The three particles</h3>
<ul>
<li><strong>Proton</strong> — relative mass 1, charge +1, in the nucleus.</li>
<li><strong>Neutron</strong> — relative mass 1, charge 0, in the nucleus.</li>
<li><strong>Electron</strong> — negligible mass, charge -1, in shells around the nucleus.</li>
</ul>
<p><strong>Atomic number</strong> = number of protons. <strong>Mass number</strong> = protons + neutrons. Atoms of the same element always have the same atomic number.</p>
<h3>Isotopes</h3>
<p>Isotopes have the same protons but different neutrons, so they have the same chemical properties and different masses. Relative atomic mass is a weighted mean of the isotopes, which is why chlorine is 35.5.</p>
<h3>The periodic table</h3>
<p>Elements are ordered by atomic number. A <strong>group</strong> is a vertical column (same number of outer electrons, so similar reactions); a <strong>period</strong> is a horizontal row (outer shell fills across it).</p>
<h3>Exam trap</h3>
<p>Electrons fill shells 2, 8, 8. Group 1 has one outer electron, group 7 has seven, group 0 has a full outer shell. Answer "why is potassium more reactive than sodium?" with "the outer electron is further from the nucleus and lost more easily".</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "structure-bonding-and-the-properties-of-matter", lesson: L("Structure, bonding and properties", `
<h2>Structure, bonding and properties of matter</h2>
<p>The properties of a substance follow from how its particles are held together. Three bonding types cover almost every question.</p>
<h3>Ionic bonding</h3>
<p>A metal transfers electrons to a non-metal, producing oppositely charged ions. The structure is a <strong>giant ionic lattice</strong>. Consequences: high melting point, conducts when molten or dissolved (ions free to move), does not conduct when solid.</p>
<h3>Covalent bonding</h3>
<p>Non-metals share electron pairs. Simple molecular substances (water, carbon dioxide) have <strong>weak forces between molecules</strong>, so low melting points; they do not conduct because there are no free ions or electrons. Giant covalent substances (diamond, graphite, silicon dioxide) have high melting points.</p>
<ul>
<li><strong>Diamond:</strong> each carbon bonded to four others, very hard.</li>
<li><strong>Graphite:</strong> layers of hexagons, each carbon bonded to three, one delocalised electron per atom — conducts and is slippery.</li>
<li><strong>Graphene and fullerenes:</strong> one layer, and cage structures.</li>
</ul>
<h3>Metallic bonding</h3>
<p>A lattice of positive ions in a sea of delocalised electrons: conducts, is malleable, and has a melting point that rises with stronger attraction.</p>
<h3>Exam trap</h3>
<p>Simple molecular substances are held together by weak <em>intermolecular</em> forces, but the covalent bonds inside each molecule are strong. Melting breaks the weak forces, not the bonds.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "chemical-changes", lesson: L("Chemical changes", `
<h2>Chemical changes</h2>
<p>Chemical change means new substances form, which is visible as a new colour, a gas, a precipitate, or energy given out.</p>
<h3>Reactivity series</h3>
<p>Potassium, sodium, calcium, magnesium, aluminium, (carbon), zinc, iron, (hydrogen), copper, silver, gold.</p>
<ul>
<li>A metal above another displaces it from a salt solution: iron + copper sulfate → iron sulfate + copper.</li>
<li>Metals above carbon are extracted by electrolysis; metals below by reduction with carbon.</li>
</ul>
<h3>Acids and metals</h3>
<p>Metal + acid → salt + hydrogen. Test for hydrogen: a lit splint squeaks. Metal oxide + acid → salt + water.</p>
<h3>Electrolysis</h3>
<p>An ionic compound is broken down by electricity. At the cathode positive ions gain electrons (reduction); at the anode negative ions lose electrons (oxidation). Aqueous solutions need the reactivity series to decide which ion is discharged.</p>
<h3>Redox</h3>
<p>Oxidation is loss of electrons, reduction is gain (OIL RIG). In terms of oxygen, oxidation gains oxygen.</p>
<h3>Exam trap</h3>
<p>"Corrosion" of iron needs both water and oxygen; rusting is prevented by excluding one — painting, oiling, galvanising, or sacrificial protection with zinc.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "chemical-analysis", lesson: L("Chemical analysis", `
<h2>Chemical analysis</h2>
<p>Analysis answers two questions: is a substance pure, and what is in a mixture?</p>
<h3>Purity</h3>
<p>A pure substance melts and boils at one exact temperature. An impurity lowers the melting point and widens the range, and raises the boiling point.</p>
<h3>Tests for gases</h3>
<ul>
<li><strong>Hydrogen</strong> — lit splint pops.</li>
<li><strong>Oxygen</strong> — glowing splint relights.</li>
<li><strong>Carbon dioxide</strong> — turns limewater milky.</li>
<li><strong>Chlorine</strong> — bleaches damp litmus.</li>
</ul>
<h3>Flame tests (cations)</h3>
<p>Lithium crimson, sodium yellow, potassium lilac, calcium orange-red, copper green.</p>
<h3>Chromatography</h3>
<p>Separates dissolved colourings by how far each travels up the paper. The <strong>R<sub>f</sub></strong> value = distance moved by the spot ÷ distance moved by the solvent. R<sub>f</sub> is constant for a substance under the same conditions — that is how you identify it.</p>
<h3>Exam trap</h3>
<p>A mixture is not impure in the chemistry sense. A formulation (a paint, a medicine) is a deliberate mixture and often needs no separation at all.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "acids-bases-and-salts", lesson: L("Acids, bases and salts", `
<h2>Acids, bases and salts</h2>
<p>An acid releases hydrogen ions (H<sup>+</sup>) in water. A base neutralises an acid to form water. An alkali is a soluble base that releases hydroxide ions (OH<sup>-</sup>).</p>
<h3>pH and strength</h3>
<p>pH 0–3 strong acid, 4–6 weak acid, 7 neutral, 8–11 weak alkali, 12–14 strong alkali. <strong>Strength</strong> is how fully the acid ionises (strong acids ionise almost fully); <strong>concentration</strong> is how much acid is dissolved. A dilute strong acid can have a higher pH than a concentrated weak one — the two words are not synonyms.</p>
<h3>Making salts</h3>
<ul>
<li>Metal or metal oxide + acid, then filter and evaporate to crystallise.</li>
<li>Titration is used when the base is soluble (e.g. sodium chloride).</li>
<li>Salt name: hydrochloric → chloride, sulfuric → sulfate, nitric → nitrate.</li>
</ul>
<h3>Neutralisation</h3>
<p>Acid + base → salt + water. The ionic form is H<sup>+</sup> + OH<sup>-</sup> → H<sub>2</sub>O. Applications: antacids, treating acidic soil, adjusting industrial waste.</p>
<h3>Exam trap</h3>
<p>All alkalis are bases, not all bases are alkalis — insoluble metal oxides and carbonates are bases too.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "quantitative-chemistry", lesson: L("Quantitative chemistry", `
<h2>Quantitative chemistry</h2>
<p>Three relationships carry almost every calculation on the paper.</p>
<h3>Amount of substance</h3>
<p><strong>moles = mass ÷ Mr</strong>. The Mr (relative formula mass) is the sum of the relative atomic masses in the formula. One mole of any substance contains 6.02 × 10<sup>23</sup> particles, and has a mass in grams equal to its Mr.</p>
<h3>Concentration</h3>
<p><strong>concentration = moles ÷ volume</strong> (volume in dm<sup>3</sup>). Because 1 dm<sup>3</sup> = 1000 cm<sup>3</sup>, divide cm<sup>3</sup> by 1000 first. In g/dm<sup>3</sup>, use mass instead of moles.</p>
<h3>Reacting masses</h3>
<ol>
<li>Write the balanced equation.</li>
<li>Convert the known mass to moles.</li>
<li>Use the ratio from the equation.</li>
<li>Convert back to mass or volume.</li>
</ol>
<h3>Yield and economy</h3>
<ul>
<li><strong>Percentage yield</strong> = actual ÷ theoretical × 100. It is below 100 because reactions are reversible or incomplete, some product is lost in handling, or side reactions occur.</li>
<li><strong>Atom economy</strong> = Mr of desired product ÷ total Mr of reactants × 100. It measures useful atoms, not the amount made.</li>
</ul>
<h3>Exam trap</h3>
<p>Atom economy and yield are different questions. Yield asks "how much did I get"; atom economy asks "how much of what reacted became what I wanted".</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "trends-within-the-periodic-table", lesson: L("Trends within the periodic table", `
<h2>Trends within the periodic table</h2>
<h3>Group 1 — alkali metals</h3>
<p>Soft, low density, relatively low melting points, one outer electron, reactivity <strong>increases down the group</strong> because the outer electron is further from the nucleus and lost more easily.</p>
<ul>
<li>React with water producing hydrogen: 2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub>.</li>
<li>Form white salts and dissolve in water.</li>
</ul>
<h3>Group 7 — halogens</h3>
<p>Diatomic, reactivity <strong>decreases down the group</strong>; colour darkens; melting point rises. A halogen higher in the group displaces one lower from its salt solution — that is the test for relative reactivity.</p>
<h3>Group 0 — noble gases</h3>
<p>Full outer electron shell, so very unreactive. Used where a non-reacting atmosphere is needed (argon in welding, helium in balloons, neon in signs).</p>
<h3>Transition metals</h3>
<p>In the central block: less reactive, high density and melting point, useful as catalysts, and they form coloured compounds with variable valency.</p>
<h3>Exam trap</h3>
<p>Vigour of reaction with water is not the same as "the element is strong". Explaining reactivity always means explaining how easily the outer electron is lost (group 1) or gained (group 7).</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "the-rate-and-extent-of-chemical-change", lesson: L("Rate and extent of chemical change", `
<h2>Rate and extent of chemical change</h2>
<h3>Collision theory</h3>
<p>Reaction happens when particles collide with at least the activation energy. Anything that increases the frequency of successful collisions increases the rate.</p>
<ul>
<li><strong>Concentration:</strong> more particles per volume, more collisions.</li>
<li><strong>Pressure:</strong> gases pushed into a smaller volume, particles closer together.</li>
<li><strong>Temperature:</strong> particles move faster, and more collisions exceed the activation energy.</li>
<li><strong>Surface area:</strong> more exposed particles, so more contact (powder reacts faster than a lump).</li>
<li><strong>Catalyst:</strong> lowers activation energy by providing an alternative pathway; it is not used up.</li>
</ul>
<h3>Measuring rate</h3>
<p>Collect the volume of gas over time (with a gas syringe) or watch the loss of mass. The steeper the gradient of the graph, the faster the rate; the line flattening means the reactants are used up.</p>
<h3>Reversible reactions and equilibrium</h3>
<p>In a closed system a reversible reaction reaches dynamic equilibrium: forward and reverse rates are equal and concentrations stay constant. Le Chatelier's principle predicts the shift:</p>
<ul>
<li>Increase temperature → moves in the endothermic direction.</li>
<li>Increase pressure → moves to the side with fewer gas molecules.</li>
<li>Remove product → moves forwards.</li>
</ul>
<h3>Exam trap</h3>
<p>Equilibrium is dynamic, not stopped. Saying "the reaction has finished" is wrong.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "energy-changes", lesson: L("Energy changes", `
<h2>Energy changes</h2>
<h3>Exothermic and endothermic</h3>
<ul>
<li><strong>Exothermic</strong> — releases energy to the surroundings, temperature rises (combustion, neutralisation, oxidation).</li>
<li><strong>Endothermic</strong> — takes energy in, temperature falls (thermal decomposition, photosynthesis, dissolving ammonium nitrate).</li>
</ul>
<h3>Reaction profiles</h3>
<p>Reactants rise to a <strong>peak</strong> — the activation energy — then fall to the products. If the products sit lower than the reactants, the reaction is exothermic and the difference is the energy released. A catalyst lowers the peak; it does not change the products or the energy difference.</p>
<h3>Bond energies</h3>
<p>Breaking bonds takes energy in; forming bonds releases it.</p>
<p>Energy change ≈ (energy to break the bonds in the reactants) − (energy released forming the bonds in the products). A net negative value means exothermic.</p>
<h3>Practical</h3>
<p>Measure temperature change of a known mass of water, then use q = mcΔT (4.2 J per gram per °C). Simple calorimetry loses heat, so the measured value is lower than the calculated one — say so if asked.</p>
<h3>Exam trap</h3>
<p>"Energy released" is not the same as "activation energy". Placement on the diagram matters: activation energy is left-to-right up to the peak.</p>`) },

  { subject: "Chemistry (OxfordAQA)", level: "IGCSE", slug: "organic-chemistry", lesson: L("Organic chemistry", `
<h2>Organic chemistry</h2>
<p>Organic compounds contain carbon; hydrocarbons contain only hydrogen and carbon.</p>
<h3>Families</h3>
<ul>
<li><strong>Alkanes</strong> (methane, ethane, propane, butane) — single bonds, saturated, general formula C<sub>n</sub>H<sub>2n+2</sub>. React by burning and with halogens in substitution.</li>
<li><strong>Alkenes</strong> (ethene, propene) — one double bond, unsaturated, C<sub>n</sub>H<sub>2n</sub>. Decolourise bromine water (orange to colourless) — the test for unsaturation.</li>
<li><strong>Alcohols</strong> — the -OH group; ethane → ethanol; burn, dissolve in water, can be oxidised.</li>
<li><strong>Carboxylic acids</strong> — the -COOH group; react like weak acids to form salts.</li>
</ul>
<h3>Combustion</h3>
<p>Complete combustion gives carbon dioxide and water. Incomplete combustion gives carbon monoxide (toxic) and carbon — which is why a blocked flue can kill.</p>
<h3>Cracking and polymers</h3>
<p>Cracking breaks long-chain alkanes into shorter, more useful alkanes plus an alkene. Addition polymerisation joins alkene monomers; the polymer's repeat unit has the double bond opened.</p>
<h3>Exam trap</h3>
<p>The monomers of a nylon or protein are joined by condensation (losing water), while poly(ethene) is an addition polymer with nothing lost. Read which one the question is describing.</p>`) },

  // ── Computer Science (OxfordAQA) IGCSE ────────────────────────────────────
  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "algorithms", lesson: L("Algorithms", `
<h2>Algorithms</h2>
<p>An algorithm is a sequence of steps that solves a problem. Computational thinking is how you get there:</p>
<ul>
<li><strong>Decomposition</strong> — break the problem into smaller problems you know how to solve.</li>
<li><strong>Abstraction</strong> — remove detail that does not matter to the solution.</li>
<li><strong>Pattern recognition</strong> — spot the part that repeats.</li>
</ul>
<h3>Representing an algorithm</h3>
<p>Pseudocode or a flowchart. Both must be unambiguous, finite, and have definable inputs and outputs.</p>
<h3>Searching</h3>
<ul>
<li><strong>Linear search</strong> — check each item in turn. Works on unsorted data; slow on large lists.</li>
<li><strong>Binary search</strong> — repeatedly halve a <em>sorted</em> list. Much faster, but the data must be sorted first.</li>
</ul>
<h3>Sorting</h3>
<ul>
<li><strong>Bubble sort</strong> — compare neighbours and swap; repeat until no swaps.</li>
<li><strong>Merge sort</strong> — split until single items, then merge in order.</li>
</ul>
<h3>Exam trap</h3>
<p>Binary search on unsorted data is not "wrong results" — it is undefined, and the mark is lost. State the precondition.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "programming", lesson: L("Programming", `
<h2>Programming</h2>
<h3>The three constructs</h3>
<ul>
<li><strong>Sequence</strong> — statements run in order.</li>
<li><strong>Selection</strong> — IF … THEN … ELSE / CASE decides which statement runs.</li>
<li><strong>Iteration</strong> — FOR (count-controlled) and WHILE / REPEAT (condition-controlled).</li>
</ul>
<h3>Data types and variables</h3>
<p>INTEGER, REAL, STRING, CHAR, BOOLEAN. A variable holds a value that can change; a constant does not. Choose the type that fits and cannot hold impossible values (a mark cannot be a STRING if you need to total it).</p>
<h3>Subprograms</h3>
<p>A procedure does something; a function returns a value. Parameters pass data in. Use a local variable when it only matters inside the subprogram, a global one only when it genuinely must be shared.</p>
<h3>Validation versus verification</h3>
<ul>
<li><strong>Validation</strong> — is the data sensible? Range check, type check, length check, presence check, format check.</li>
<li><strong>Verification</strong> — is the data what was intended? Double entry, visual check.</li>
</ul>
<h3>Testing</h3>
<p>Test with normal, boundary and erroneous data, and say what you expect. A trace table proves the logic step by step — the exam often asks for one.</p>
<h3>Exam trap</h3>
<p>Validation cannot stop deliberate wrong data. It reduces mistakes, it does not guarantee truth.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "data-representation", lesson: L("Data representation", `
<h2>Data representation</h2>
<h3>Number bases</h3>
<p>Binary is base 2, denary base 10, hexadecimal base 16. One hex digit represents exactly four bits, which is why hex is used to write binary compactly (2A = 0010 1010).</p>
<h3>Units</h3>
<p>1 byte = 8 bits; 1 kibibyte = 1024 bytes, 1 mebibyte = 1024 KiB. Storage sizes are usually powers of 1024; network speeds are usually powers of 1000.</p>
<h3>Characters</h3>
<p>ASCII uses 7 bits for 128 codes. Unicode has far more capacity so it can represent every language and emoji, which is why a web page can mix scripts.</p>
<h3>Images and sound</h3>
<ul>
<li>Image size in bits = width × height × colour depth. Fewer colours or smaller pixels give a smaller file.</li>
<li>Sound: sample rate × bit depth × duration. A higher sample rate records a more faithful (and larger) file.</li>
</ul>
<h3>Compression</h3>
<ul>
<li><strong>Lossless</strong> — the original can be recovered exactly (RLE, Huffman, ZIP, PNG).</li>
<li><strong>Lossy</strong> — data is discarded permanently for a much smaller file (JPEG, MP3).</li>
</ul>
<h3>Exam trap</h3>
<p>Lossy is not "worse quality for no reason" — the answer is "smaller file, acceptable loss for a photo or music, unacceptable for a program or text".</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "computer-systems", lesson: L("Computer systems", `
<h2>Computer systems</h2>
<h3>The CPU</h3>
<p>The processor runs the <strong>fetch–decode–execute</strong> cycle:</p>
<ol>
<li>Fetch the next instruction from memory, addressed by the program counter.</li>
<li>Decode it into operations the control unit understands.</li>
<li>Execute it in the ALU (arithmetic/logic) or move data.</li>
</ol>
<p>Performance improves with clock speed, more cores, and more cache. Cores let work run in parallel only when the task can be split.</p>
<h3>Memory and storage</h3>
<ul>
<li><strong>RAM</strong> — volatile working memory holding the running program and data.</li>
<li><strong>ROM</strong> — non-volatile, holds the start-up instructions.</li>
<li><strong>Cache</strong> — small, very fast memory close to the CPU.</li>
<li><strong>Secondary storage</strong> — magnetic (large, cheap), solid state (fast, no moving parts), optical (cheap, slow).</li>
</ul>
<h3>Embedded systems</h3>
<p>A computer built into a device to do one job (washing machine, car engine). Cheap, dedicated, usually no general interface.</p>
<h3>Exam trap</h3>
<p>More RAM does not make a CPU faster; it lets more programs be held open. Speed comes from clock speed, cores and cache.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "computer-networks", lesson: L("Computer networks", `
<h2>Computer networks</h2>
<h3>LAN, WAN and the hardware</h3>
<ul>
<li><strong>LAN</strong> — one site, owned by the organisation. <strong>WAN</strong> — spans sites, usually over infrastructure the organisation does not own.</li>
<li>Router connects networks and chooses routes; switch connects devices inside a LAN; NIC connects a device to the medium; WAP provides wireless access.</li>
</ul>
<h3>Topologies</h3>
<p>Star: each device to a central switch — easy to fault-find, but the switch is a single point of failure. Mesh: every node connects to others — resilient, more cabling.</p>
<h3>Addressing and packets</h3>
<p>Data is split into packets with a header (source, destination, sequence) and a payload. Packets can take different routes and are reassembled at the destination. IP identifies a device on a network; MAC identifies the hardware.</p>
<h3>Protocols</h3>
<p>TCP/IP moves and reassembles data; HTTP/HTTPS fetch web pages; FTP transfers files; SMTP sends and IMAP/POP3 receives mail.</p>
<h3>Wired and wireless</h3>
<p>Ethernet is fast and stable but needs cable; Wi-Fi is convenient but affected by walls and interference. Encryption (WPA2/WPA3) protects wireless traffic.</p>
<h3>Exam trap</h3>
<p>"The internet is the web" is wrong: the internet is the network, the web is one service running on it.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "cyber-security", lesson: L("Cyber security", `
<h2>Cyber security</h2>
<h3>Threats</h3>
<ul>
<li><strong>Social engineering</strong> — phishing emails, pharming, blagging (inventing a reason to be given information), shoulder surfing.</li>
<li><strong>Malware</strong> — virus (attaches to a file), worm (self-spreading), trojan (hidden in something wanted), spyware, ransomware, adware.</li>
<li><strong>Brute force</strong> — trying every combination; slow but certain without a lockout.</li>
<li><strong>Denial of service</strong> — flooding a service so real users cannot use it.</li>
<li><strong>Data interception</strong> — reading traffic on a network, especially unencrypted wireless.</li>
</ul>
<h3>Prevention</h3>
<ul>
<li>Strong passwords plus two-factor authentication; lockouts after repeated failures.</li>
<li>Encryption of traffic and stored data, so interception yields nothing readable.</li>
<li>Firewall rules, anti-malware, and patching — most attacks use a known hole.</li>
<li>Access levels: give each user the least permission the job needs.</li>
<li>Backups, kept offline, so ransomware cannot encrypt them too.</li>
<li>Staff training, because phishing targets people, not software.</li>
</ul>
<h3>Exam trap</h3>
<p>A firewall cannot stop a user handing over their password. Match the defence to the threat, and say which threat it addresses.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "relational-databases-and-structured-query-language-sql", lesson: L("Relational databases and SQL", `
<h2>Relational databases and SQL</h2>
<h3>Tables, records and fields</h3>
<p>A table holds records (rows); each record has fields (columns) of a defined type. A <strong>primary key</strong> uniquely identifies a record. A <strong>foreign key</strong> in one table refers to a primary key in another, and that link is what makes the database relational.</p>
<h3>Why split tables</h3>
<p>Repeating a customer's address on every order risks inconsistency and wastes space. Splitting it into a customers table and an orders table (each order holding a customer id) removes the duplication — that is normalisation in one sentence.</p>
<h3>SQL you must be able to write</h3>
<pre><code>SELECT Title, Year FROM Papers
WHERE Subject = 'Physics' AND Year &gt;= 2020
ORDER BY Year DESC;</code></pre>
<ul>
<li><code>SELECT</code> chooses fields; <code>*</code> means all.</li>
<li><code>WHERE</code> filters records; combine with <code>AND</code>, <code>OR</code>, <code>LIKE</code>, <code>BETWEEN</code>.</li>
<li><code>ORDER BY</code> sorts, <code>ASC</code> or <code>DESC</code>.</li>
<li><code>COUNT</code>, <code>SUM</code>, <code>AVG</code> aggregate; <code>GROUP BY</code> aggregates per value.</li>
</ul>
<h3>Exam trap</h3>
<p>Text values need single quotes; numbers do not. Writing <code>WHERE Year = 2020</code> is fine, <code>WHERE Subject = Physics</code> is not.</p>`) },

  { subject: "Computer Science (OxfordAQA)", level: "IGCSE", slug: "web-page-design", lesson: L("Web page design", `
<h2>Web page design</h2>
<h3>Structure versus presentation</h3>
<p>HTML describes what things are (a heading, a list, a paragraph); CSS describes how they look. Keeping them apart means the same page can be restyled and read by screen readers.</p>
<h3>The skeleton</h3>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
  &lt;head&gt;&lt;title&gt;Page title&lt;/title&gt;&lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;One main heading&lt;/h1&gt;
    &lt;p&gt;A paragraph.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<h3>Semantic elements</h3>
<p><code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>footer</code> say what a region is for. They help search engines and assistive technology far more than a <code>div</code> can.</p>
<h3>Accessibility and responsiveness</h3>
<ul>
<li>Every image needs meaningful <code>alt</code> text.</li>
<li>Contrast must be readable; text cannot rely on colour alone.</li>
<li>Use relative units and a viewport meta tag so the layout adapts to phones.</li>
<li>Labels must be tied to inputs, and every control reachable by keyboard.</li>
</ul>
<h3>Exam trap</h3>
<p>One <code>h1</code> per page, then <code>h2</code> for sections. Jumping from <code>h1</code> to <code>h4</code> because it looks better is a heading-order error — change the CSS, not the level.</p>`) },

  // ── Mathematics (OxfordAQA) IGCSE ─────────────────────────────────────────
  { subject: "Mathematics (OxfordAQA)", level: "IGCSE", slug: "number", lesson: L("Number", `
<h2>Number</h2>
<h3>Fractions, decimals and percentages</h3>
<p>They are three ways to write the same quantity. Convert by dividing (fraction to decimal), multiplying by 100 (decimal to percentage), and reversing.</p>
<ul>
<li>Percentage change = change ÷ original × 100.</li>
<li>Repeated change: multiply by the multiplier each time — a 20% rise is × 1.2, a 15% fall is × 0.85.</li>
<li>Reverse percentages: if a price after 20% off is £64, the original is 64 ÷ 0.8, not 64 × 1.2.</li>
</ul>
<h3>Standard form</h3>
<p>A × 10<sup>n</sup> with 1 ≤ A &lt; 10. Multiply by adding indices, divide by subtracting, and adjust if A leaves the range.</p>
<h3>Surds and indices</h3>
<p>√2 is exact; 1.414 is not. Rationalise a denominator by multiplying by the conjugate: 1/√2 = √2/2.</p>
<h3>Ratio, proportion and bounds</h3>
<p>Share in a ratio by adding the parts to find one part. For bounds, halve the degree of accuracy: a length of 8 cm to the nearest cm lies in 7.5 ≤ x &lt; 8.5.</p>
<h3>Exam trap</h3>
<p>"Increase £240 by 15%" is 240 × 1.15. Adding 15% of 240 and then 15% again later is a different total — compound change is multiplicative.</p>`) },

  { subject: "Mathematics (OxfordAQA)", level: "IGCSE", slug: "algebra", lesson: L("Algebra", `
<h2>Algebra</h2>
<h3>Manipulation</h3>
<p>Expand brackets, then collect like terms. Factorise by taking out the highest common factor first, then look for a difference of two squares (a<sup>2</sup> − b<sup>2</sup> = (a+b)(a−b)) or a quadratic.</p>
<h3>Solving</h3>
<ul>
<li>Linear: do the same thing to both sides until the unknown is alone.</li>
<li>Quadratic: factorise, complete the square, or use the formula x = (−b ± √(b<sup>2</sup> − 4ac)) / 2a.</li>
<li>Simultaneous: elimination (match coefficients, subtract) or substitution.</li>
</ul>
<h3>Sequences</h3>
<p>For an arithmetic sequence the nth term is a + (n−1)d. For a quadratic sequence the second difference is constant and the nth term starts with (second difference ÷ 2)n<sup>2</sup>.</p>
<h3>Graphs</h3>
<p>y = mx + c: m is the gradient, c the intercept. Parallel lines share m; perpendicular gradients multiply to −1. A curve's turning point comes from completing the square.</p>
<h3>Inequalities</h3>
<p>Solve like an equation, but reverse the sign when multiplying or dividing by a negative. Show the solution on a number line, with open or closed circles for &lt; and ≤.</p>
<h3>Exam trap</h3>
<p>x<sup>2</sup> = 9 has two solutions, x = 3 and x = −3. Losing the negative root is the most common lost mark here.</p>`) },

  { subject: "Mathematics (OxfordAQA)", level: "IGCSE", slug: "geometry-and-measures", lesson: L("Geometry and measures", `
<h2>Geometry and measures</h2>
<h3>Angle facts</h3>
<p>Angles on a straight line sum to 180°, around a point to 360°, in a triangle to 180°, in a quadrilateral to 360°. Alternate angles are equal, corresponding angles are equal, co-interior angles sum to 180°.</p>
<h3>Circles</h3>
<ul>
<li>Circumference = πd; area = πr<sup>2</sup>.</li>
<li>Arc length = (angle ÷ 360) × πd; sector area = (angle ÷ 360) × πr<sup>2</sup>.</li>
<li>The tangent meets the radius at 90°; the angle in a semicircle is 90°.</li>
</ul>
<h3>Right-angled triangles</h3>
<p>Pythagoras: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup> for the hypotenuse. Trigonometry: sin = opp/hyp, cos = adj/hyp, tan = opp/adj (SOHCAHTOA). Use the inverse functions to find an angle.</p>
<h3>Volume and surface area</h3>
<p>Prism: area of cross-section × length. Cone: ⅓πr<sup>2</sup>h. Sphere: 4/3πr<sup>3</sup>. Curved surface of a cone: πrl.</p>
<h3>Transformations</h3>
<p>Translation (vector), reflection (mirror line), rotation (centre, angle, direction), enlargement (scale factor from a centre; area scales by k<sup>2</sup>, volume by k<sup>3</sup>).</p>
<h3>Exam trap</h3>
<p>Units must match before you calculate: convert cm to m first, and give area in square units.</p>`) },

  { subject: "Mathematics (OxfordAQA)", level: "IGCSE", slug: "statistics-and-probability", lesson: L("Statistics and probability", `
<h2>Statistics and probability</h2>
<h3>Averages</h3>
<ul>
<li><strong>Mean</strong> — total ÷ count; affected by outliers.</li>
<li><strong>Median</strong> — the middle value once ordered; robust to outliers.</li>
<li><strong>Mode</strong> — the most common value; the only one usable for categories.</li>
<li><strong>Range</strong> — a measure of spread, not an average.</li>
</ul>
<p>For grouped data, use the midpoint of each class to estimate the mean. Cumulative frequency gives the median and quartiles from a curve; the interquartile range is a spread that ignores the extremes.</p>
<h3>Charts</h3>
<p>Bar charts for categories, histograms for continuous data (frequency density = frequency ÷ class width), scatter graphs for two variables with a line of best fit and a description of correlation.</p>
<h3>Probability</h3>
<p>Probability = favourable outcomes ÷ all equally likely outcomes, always between 0 and 1. The probabilities of all outcomes sum to 1.</p>
<ul>
<li>Independent events: multiply (P(A and B) = P(A) × P(B)).</li>
<li>Mutually exclusive events: add (P(A or B) = P(A) + P(B)).</li>
<li>Tree diagrams multiply along a branch and add between branches.</li>
</ul>
<h3>Exam trap</h3>
<p>"At least one" is usually easiest as 1 − P(none). Do not add probabilities of events that can happen together without subtracting the overlap.</p>`) },

  // ── Physics (OxfordAQA) IGCSE ─────────────────────────────────────────────
  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "forces-and-their-effects", lesson: L("Forces and their effects", `
<h2>Forces and their effects</h2>
<h3>Forces as vectors</h3>
<p>A force has size and direction. Add forces along a line by subtracting opposing ones; at an angle, resolve into components or draw a scale diagram. A resultant of zero means constant velocity — which includes being still.</p>
<h3>Newton's laws</h3>
<ol>
<li>An object stays still or moves at constant velocity unless a resultant force acts.</li>
<li>Resultant force = mass × acceleration (F = ma).</li>
<li>Every action has an equal and opposite reaction, on a different object.</li>
</ol>
<h3>Weight, friction and stopping</h3>
<p>Weight = mass × gravitational field strength (W = mg), about 10 N/kg on Earth. Friction opposes motion and converts kinetic energy to heat. Stopping distance = thinking distance (speed × reaction time) + braking distance (which grows with the square of speed).</p>
<h3>Moments and pressure</h3>
<ul>
<li>Moment = force × perpendicular distance from the pivot. A balanced beam has clockwise moments equal to anticlockwise moments.</li>
<li>Pressure = force ÷ area (p = F/A), in pascals. A sharp knife has a small area, so high pressure.</li>
<li>Pressure in a liquid increases with depth: p = ρgh.</li>
</ul>
<h3>Hooke's law</h3>
<p>Extension is proportional to force up to the limit of proportionality: F = kx. Beyond that the graph curves and the spring is permanently deformed.</p>
<h3>Exam trap</h3>
<p>Mass is in kilograms and does not change with gravity; weight is a force in newtons and does.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "energy", lesson: L("Energy", `
<h2>Energy</h2>
<h3>Stores and transfers</h3>
<p>Energy is stored in a system and transferred by heating, by work done by forces, or by electricity. Common stores: kinetic, gravitational potential, elastic potential, chemical, thermal, nuclear.</p>
<h3>Equations</h3>
<ul>
<li>Kinetic: E<sub>k</sub> = ½mv<sup>2</sup></li>
<li>Gravitational potential: E<sub>p</sub> = mgh</li>
<li>Work: W = Fd (force × distance moved in the direction of the force)</li>
<li>Power: P = E ÷ t, in watts</li>
<li>Efficiency = useful output ÷ total input × 100%</li>
</ul>
<h3>Conservation and dissipation</h3>
<p>Energy is never created or destroyed, only transferred. A falling ball converts gravitational potential to kinetic; after bouncing, some has been transferred to thermal energy and sound, so it rises less high. That is dissipation, not loss.</p>
<h3>Specific heat capacity</h3>
<p>Energy to warm a mass: E = mcΔT, where c is the specific heat capacity (4.2 J/g°C for water).</p>
<h3>Exam trap</h3>
<p>Efficiency can never exceed 100%. If a calculation gives more, you have mixed up the input and output.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "waves", lesson: L("Waves", `
<h2>Waves</h2>
<h3>Describing a wave</h3>
<p>Amplitude (height from rest), wavelength (crest to crest), frequency (waves per second, Hz), period (seconds per wave; period = 1 ÷ frequency).</p>
<p><strong>Wave speed = frequency × wavelength</strong> (v = fλ).</p>
<h3>Transverse and longitudinal</h3>
<p>Transverse: the vibration is perpendicular to travel (light, water ripples, seismic S-waves). Longitudinal: the vibration is parallel, as compressions and rarefactions (sound, P-waves).</p>
<h3>Reflection and refraction</h3>
<p>Reflection: angle of incidence equals angle of reflection, measured from the normal. Refraction: the wave changes speed at a boundary, so it bends — towards the normal when slowing (into glass), away when speeding up. The frequency stays the same.</p>
<h3>The electromagnetic spectrum</h3>
<p>Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma — in order of increasing frequency and decreasing wavelength. All travel at the speed of light in a vacuum. Uses and dangers follow from the energy: gamma is ionising, infrared is heat.</p>
<h3>Sound and hearing</h3>
<p>Sound needs a medium. Higher frequency means higher pitch; larger amplitude means louder. The range of human hearing is roughly 20 Hz to 20 kHz.</p>
<h3>Exam trap</h3>
<p>Amplitude is not loudness in general — it is the measure that loudness (and brightness, for light) depends on. Use the physical quantity in the answer.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "particle-model-of-matter", lesson: L("Particle model of matter", `
<h2>Particle model of matter</h2>
<h3>States</h3>
<ul>
<li><strong>Solid</strong> — particles closely packed in a fixed pattern, vibrating in place. Fixed shape and volume.</li>
<li><strong>Liquid</strong> — particles close but able to slide. Fixed volume, takes the shape of the container.</li>
<li><strong>Gas</strong> — particles far apart moving quickly. Fills the container.</li>
</ul>
<p>Melting and boiling break the forces between particles; the particles themselves do not change size.</p>
<h3>Density</h3>
<p>Density = mass ÷ volume (ρ = m/V). A solid usually has the highest density because its particles are closest.</p>
<h3>Internal energy and temperature</h3>
<p>Internal energy is the total kinetic and potential energy of the particles. Heating increases it. During a change of state the temperature stays constant while energy goes into breaking bonds — that is why a graph has flat sections.</p>
<h3>Specific heat and latent heat</h3>
<ul>
<li>E = mcΔT warms a substance.</li>
<li>E = mL changes its state, where L is the specific latent heat (fusion for melting, vaporisation for boiling).</li>
</ul>
<h3>Gas pressure</h3>
<p>Pressure comes from particles colliding with the container walls. Heating a fixed volume raises pressure (faster collisions); compressing a gas raises pressure (more frequent collisions).</p>
<h3>Exam trap</h3>
<p>"Heat" and "temperature" are different: a bath of warm water contains more internal energy than a spark, at a much lower temperature.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "electricity-and-magnetism", lesson: L("Electricity and magnetism", `
<h2>Electricity and magnetism</h2>
<h3>Circuits</h3>
<p>Current is the rate of flow of charge (I = Q/t). In series, current is the same everywhere and voltage divides; in parallel, voltage is the same across each branch and current divides.</p>
<p><strong>V = IR</strong> (Ohm's law) holds for a resistor at constant temperature. A filament lamp's resistance rises as it heats, so its I–V graph curves.</p>
<h3>Power and energy</h3>
<p>P = VI, and P = I<sup>2</sup>R. Energy transferred = power × time.</p>
<h3>Magnetism</h3>
<p>A current-carrying wire has a magnetic field around it; a coil concentrates it into an electromagnet, which can be switched off — the reason it is used in relays, cranes and bells.</p>
<h3>Motor effect</h3>
<p>A current-carrying conductor in a magnetic field feels a force (Fleming's left hand rule). A motor uses this with a commutator to keep turning.</p>
<h3>Induction</h3>
<p>Moving a magnet near a coil, or changing the current in a nearby coil, induces a voltage. The induced current opposes the change (Lenz's law). A generator is the same principle driven mechanically.</p>
<h3>Exam trap</h3>
<p>Ammeters go in series, voltmeters in parallel. Connecting a voltmeter in series gives a nearly-zero current and wrong readings everywhere.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "generating-and-distributing-electricity-and-household-use", lesson: L("Generating, distributing and using electricity", `
<h2>Generating, distributing and using electricity</h2>
<h3>AC and DC</h3>
<p>Direct current flows one way (batteries). Alternating current reverses direction (mains, 50 Hz in the UK) — the reason mains can be transformed.</p>
<h3>Generators</h3>
<p>Coil rotating in a magnetic field induces a voltage; slip rings give AC, a split-ring commutator gives DC. The output depends on the number of turns, the strength of the field and the speed of rotation.</p>
<h3>Transformers</h3>
<p>Change voltage by electromagnetic induction between two coils. For an ideal transformer V<sub>p</sub>/V<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub>, and V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub> — a step-up in voltage is a step-down in current, so the power is unchanged.</p>
<h3>The National Grid</h3>
<p>Transmits at very high voltage because for a given power, higher voltage means lower current, and the heat lost in cables is I<sup>2</sup>R. Step-up transformers at the power station, step-down near homes.</p>
<h3>Household electricity</h3>
<ul>
<li>Live (brown), neutral (blue), earth (green/yellow). The earth is a safety connection to the case.</li>
<li>Fuse or circuit breaker melts/trips when current is too high, disconnecting the live wire.</li>
<li>Metal cases must be earthed; double-insulated appliances need no earth.</li>
</ul>
<h3>Exam trap</h3>
<p>A fuse protects by breaking the <em>live</em> wire. Fitting it in the neutral leaves the appliance live even when the fuse has blown.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "nuclear-physics", lesson: L("Nuclear physics", `
<h2>Nuclear physics</h2>
<h3>The atom</h3>
<p>A nucleus of protons and neutrons, with electrons orbiting. Atomic number = protons; mass number = protons + neutrons. Isotopes have the same protons and different neutrons, so the same chemistry but different nuclear stability.</p>
<h3>Radioactive decay</h3>
<p>An unstable nucleus emits radiation to become more stable. It is random: you cannot predict which nucleus decays or when.</p>
<ul>
<li><strong>Alpha</strong> — a helium nucleus (2 protons, 2 neutrons). Highly ionising, stopped by paper, range a few cm in air.</li>
<li><strong>Beta</strong> — an electron from the nucleus, with an antineutrino; a neutron becomes a proton. Moderately ionising, stopped by a few mm of aluminium.</li>
<li><strong>Gamma</strong> — electromagnetic radiation. Weakly ionising, only reduced by thick lead.</li>
</ul>
<h3>Half-life</h3>
<p>The time for half the nuclei to decay. After one half-life half remains, after two a quarter. Half-life never reaches zero, and activity is measured in becquerels (decays per second).</p>
<h3>Fission and fusion</h3>
<p>Fission splits a large nucleus (uranium-235) releasing energy and neutrons, which can sustain a chain reaction. Fusion joins light nuclei (hydrogen to helium) and releases more energy per kilogram, but needs extreme temperature — the reason it is not yet a power source.</p>
<h3>Exam trap</h3>
<p>Alpha is the least penetrating because it deposits its energy quickly — that also makes it the most dangerous if inhaled.</p>`) },

  { subject: "Physics (OxfordAQA)", level: "IGCSE", slug: "space-physics", lesson: L("Space physics", `
<h2>Space physics</h2>
<h3>The solar system</h3>
<p>The Sun, eight planets, dwarf planets, moons, asteroids and comets, held by gravity. A planet orbits faster when it is closer to the Sun; a moon orbits its planet for the same reason.</p>
<h3>Orbits</h3>
<p>An object in orbit is in free fall: gravity provides the centripetal force. A satellite further out travels more slowly and takes longer. Changing speed changes the orbit radius — the reason a spacecraft fires thrusters to move to another orbit rather than simply steering.</p>
<h3>Life cycle of a star</h3>
<ol>
<li>A cloud of gas and dust collapses under gravity, forming a protostar.</li>
<li>The core heats until hydrogen fuses into helium — a main-sequence star.</li>
<li>A star the size of the Sun becomes a red giant, then a white dwarf.</li>
<li>A much more massive star becomes a red supergiant, then a supernova, leaving a neutron star or a black hole.</li>
</ol>
<h3>Redshift and the Big Bang</h3>
<p>Light from distant galaxies is shifted towards the red end of the spectrum, which means they are moving away. The further away a galaxy is, the faster it recedes (Hubble's law), which is evidence that the universe is expanding — and therefore was once hot and dense.</p>
<h3>Exam trap</h3>
<p>Redshift is not "the galaxy is red". It is the stretching of wavelengths because of relative motion; the same effect makes an ambulance siren drop in pitch as it passes.</p>`) },
];

/** Insert one lesson for a topic, addressed by subject name + level + topic slug. */
function insertSql(item) {
  // $lesson$ quoting: the body is HTML full of quotes, and dollar-quoting removes the need to
  // escape any of it. The tag cannot appear in the content, which is checked below.
  if (item.lesson.body.includes("$lesson$")) throw new Error(`body of ${item.slug} contains the dollar-quote tag`);
  return `
insert into public.lessons (topic_id, title, content, sort_order)
select t.id, ${quote(item.lesson.title)}, $lesson$${item.lesson.body}$lesson$, 1
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
 where s.name = ${quote(item.subject)}
   and sl.level = ${quote(item.level)}
   and t.slug = ${quote(item.slug)}
   and not exists (select 1 from public.lessons l where l.topic_id = t.id)
returning id, title`;
}

const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;

(async () => {
  let inserted = 0;
  let skipped = 0;
  let missing = 0;
  for (const item of LESSONS) {
    // Resolve first so a wrong subject/level/slug is reported, not silently inserted zero rows.
    const rows = await sql(
      `select t.id from public.topics t
         join public.subject_levels sl on sl.id = t.subject_level_id
         join public.subjects s on s.id = sl.subject_id
        where s.name = ${quote(item.subject)} and sl.level = ${quote(item.level)} and t.slug = ${quote(item.slug)}`
    );
    if (!rows.length) {
      console.log(`MISSING topic   ${item.subject} / ${item.level} / ${item.slug}`);
      missing += 1;
      continue;
    }
    const existing = await sql(`select id from public.lessons where topic_id = '${rows[0].id}'`);
    if (existing.length && !FORCE) {
      skipped += 1;
      continue;
    }
    if (!APPLY) {
      console.log(`would insert    ${item.slug.padEnd(40)} ${item.lesson.title}`);
      inserted += 1;
      continue;
    }
    if (existing.length && FORCE) {
      await sql(`delete from public.lessons where topic_id = '${rows[0].id}'`);
    }
    const made = await sql(insertSql(item));
    if (!Array.isArray(made) || !made.length) {
      console.log(`NO ROWS         ${item.slug} — the insert matched nothing`);
      missing += 1;
      continue;
    }
    console.log(`inserted        ${item.slug.padEnd(40)} ${item.lesson.title}`);
    inserted += 1;
  }
  console.log(`\n${APPLY ? "applied" : "dry run"}: ${inserted} inserted/would insert, ${skipped} already had a lesson, ${missing} missing`);
  if (missing) process.exit(1);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
