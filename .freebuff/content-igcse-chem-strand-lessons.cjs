#!/usr/bin/env node
/**
 * Hand-written lesson bodies for two IGCSE Chemistry topics whose note covers a different
 * strand from the topic's specification points.
 *
 * Measured 2026-11-26 against the live project: the note filed under "Inorganic Chemistry"
 * is titled "…reactions and energy section asks of you" and teaches rates, equilibrium and
 * acids; the specification points on that topic are Group 1, Group 7 and the gases in air.
 * "Physical Chemistry" holds the quantitative-chemistry note (the mole), while its points
 * are energy changes and rates. Recomposing from those notes would keep the mismatch, so
 * these two lessons are written from the specification instead. The notes themselves are
 * untouched: moving them is a note/topic re-homing job, not a lesson repair.
 *
 * Allowed tags follow .freebuff/check-lesson-html.cjs: h2, h3, p, ul, li, strong, em,
 * sub, sup, code.
 */
const INORGANIC = `
<h2>Inorganic Chemistry</h2>
<p>Inorganic chemistry in Edexcel International GCSE Chemistry (4CH1) is mostly pattern-spotting: how the alkali metals and the halogens change down their groups, and what the atmosphere is made of. Once you can explain a trend from where the outer electrons sit, the reactions stop being a list to memorise.</p>
<h3>Group 1: the alkali metals</h3>
<p>Lithium, sodium and potassium are soft enough to cut with a knife, have low densities and low melting points compared with other metals, and are stored under oil because they react with air and water. They react with water to give a metal hydroxide and hydrogen: <strong>2Na + 2H<sub>2</sub>O → 2NaOH + H<sub>2</sub></strong>. Reactivity increases down the group because the outer electron is further from the nucleus and shielded by more inner shells, so it is lost more easily.</p>
<h3>Group 7: the halogens</h3>
<p>Fluorine, chlorine, bromine and iodine exist as diatomic molecules. Going down the group the colour darkens (pale yellow-green, green, red-brown, grey-black) and the melting and boiling points rise, because the molecules are larger and the forces between them are stronger. Reactivity decreases down the group: a smaller atom holds its outer shell closer to the nucleus, so it attracts an incoming electron more strongly.</p>
<h3>Displacement reactions</h3>
<p>A more reactive halogen displaces a less reactive halide from its salt. Chlorine added to potassium bromide solution turns it orange as bromine forms: <strong>Cl<sub>2</sub> + 2KBr → 2KCl + Br<sub>2</sub></strong>. Iodine cannot displace bromide or chloride, and that failure is the evidence for the order of reactivity, not an exception to learn separately.</p>
<h3>The gases in air</h3>
<p>Dry air is about 78% nitrogen, 21% oxygen, 0.9% argon and 0.04% carbon dioxide by volume. The proportion of oxygen can be measured by letting iron filings rust, or phosphorus burn, inside a sealed tube of air: the water level rises to replace the oxygen used and the volume falls by about one fifth.</p>
<h3>Exam technique</h3>
<p>Describe a trend and then explain it; a statement such as "potassium is more reactive" earns one mark, and the mark that follows needs the outer electron, the distance from the nucleus and the shielding. In displacement questions, name the halogen that is displaced and give the colour change, and remember that a solution turning brown means iodine, not bromine.</p>
<h3>Check yourself</h3>
<p>Open this topic's questions to test the ideas above, then come back to any you miss — the explanation under each question is the same idea seen from a different angle.</p>
`;

const PHYSICAL = `
<h2>Physical Chemistry</h2>
<p>Physical chemistry in Edexcel International GCSE Chemistry (4CH1) asks two questions about every reaction: how much energy goes in or comes out, and how fast it happens. Both are answered by the same model of particles colliding and bonds breaking and forming.</p>
<h3>Exothermic and endothermic reactions</h3>
<p>An exothermic reaction releases heat to the surroundings, so the temperature rises; combustion, neutralisation and most displacement reactions are exothermic. An endothermic reaction takes in heat, so the temperature falls; thermal decomposition and photosynthesis are endothermic. On an energy level diagram the reactants sit higher than the products for an exothermic reaction, and the difference is the energy released. The molar enthalpy change, ΔH, is negative for exothermic and positive for endothermic.</p>
<h3>Calorimetry: Q = mcΔT</h3>
<p>The heat energy change is <strong>Q = mcΔT</strong>, where m is the mass of the substance heated (usually the water), c is its specific heat capacity and ΔT is the temperature change. For 100 g of water rising by 8 °C, Q = 100 × 4.2 × 8 = 3,360 J. Divide by the number of moles that reacted to get the molar enthalpy change, and give it the correct sign: the water warming means the reaction released that energy.</p>
<h3>Bond energies</h3>
<p>Breaking a bond takes in energy and making a bond releases it, so <strong>ΔH = energy needed to break the bonds − energy released forming the bonds</strong>. If more energy is released than taken in, the reaction is exothermic. Bond energies are average values, which is why a calculated ΔH is close to, but not exactly, the measured one.</p>
<h3>Rates and collision theory</h3>
<p>A reaction happens when particles collide with at least the activation energy. Anything that increases the frequency of collisions, or the proportion of collisions with enough energy, increases the rate: a higher concentration or pressure packs particles closer, a higher temperature makes them move faster, a larger surface area exposes more particles, and a catalyst provides an alternative route with a lower activation energy. The rate can be followed by the loss in mass, the volume of gas produced, or the time for a colour change.</p>
<h3>Exam technique</h3>
<p>Watch the units in Q = mcΔT: c is 4.2 J/(g °C) if m is in grams and 4,200 J/(kg °C) if m is in kilograms, and mixing them is the most common arithmetic error. When a question asks why a rate increases, name the collision change ("more frequent collisions") rather than saying "it reacts faster", and for a catalyst say that it lowers the activation energy — it does not give the particles more energy.</p>
<h3>Check yourself</h3>
<p>Open this topic's questions to test the ideas above, then come back to any you miss — the explanation under each question is the same idea seen from a different angle.</p>
`;

module.exports = { "Inorganic Chemistry": INORGANIC, "Physical Chemistry": PHYSICAL };
