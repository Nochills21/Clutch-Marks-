#!/usr/bin/env node
/**
 * The exemplar paper note: Edexcel IAL Chemistry AS, Unit 1, Topic 5 (Alkenes).
 *
 * It is the proof that a note can carry its paper's specification as structure:
 * every teaching section opens with `data-statement` naming the numbered point
 * it answers, and `gate-paper-notes.cjs` reads that set instead of guessing from
 * word overlap.
 *
 *   node .freebuff/seed-paper-note-alkenes.cjs --check   # gate the body, write nothing
 *   node .freebuff/seed-paper-note-alkenes.cjs --apply
 */
const { sql } = require("./lib/supabase.cjs");
const { check } = require("./gate-paper-notes.cjs");

const TITLE = "AS Level Chemistry (Edexcel) Unit 1: Alkenes";
const CODES = ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8"];

const BODY = `<h2>AS Level Chemistry (Edexcel) Unit 1: Alkenes</h2>
<p>This note covers Topic 5 of the Pearson Edexcel International Advanced Level Chemistry specification (YCH01), examined in Unit 1, WCH11. Alkenes carry the highest mark density of the organic chemistry in that unit because one molecule is asked about in five different ways: its shape, its isomerism, its addition reactions, the mechanism those reactions follow, and what happens to the polymer made from it. Each section below is anchored to the numbered specification point it answers, so you can check your own revision against the board's wording rather than against a summary of it.</p>
<p>The single idea that organises the whole topic is the carbon-carbon double bond. It is shorter and stronger than a single bond, it cannot rotate, and its electrons sit above and below the molecular plane where other molecules can reach them. Shape, isomerism and reactivity all follow from those three facts.</p>

<h3 data-statement="5.1">The general formula, and what "unsaturated" costs and buys</h3>
<p>Alkenes are hydrocarbons with the general formula C<sub>n</sub>H<sub>2n</sub>, where n is 2 or more. Cycloalkenes have the same general formula and the same double bond, so a molecular formula alone does not tell you which you have: C<sub>4</sub>H<sub>8</sub> could be but-1-ene, but-2-ene, 2-methylpropene or cyclobutane. The word unsaturated means the molecule could still add hydrogen; it is a statement about capacity, not about reactivity.</p>
<p>The double bond is not two identical bonds. It is one sigma bond formed by end-to-end overlap of sp<sup>2</sup> hybrid orbitals, plus one pi bond formed by sideways overlap of unhybridised p orbitals. The pi bond has electron density above and below the plane of the six atoms, which is why it is exposed and why an alkene is attacked by electrophiles rather than nucleophiles.</p>
<table>
<tr><th>Property</th><th>C-C single bond</th><th>C=C double bond</th></tr>
<tr><td>Bond enthalpy</td><td>348 kJ mol<sup>-1</sup></td><td>612 kJ mol<sup>-1</sup></td></tr>
<tr><td>Bond length</td><td>0.154 nm</td><td>0.134 nm</td></tr>
<tr><td>Rotation about the bond</td><td>free</td><td>blocked (barrier about 270 kJ mol<sup>-1</sup>)</td></tr>
<tr><td>Shape about each carbon</td><td>tetrahedral, 109.5 degrees</td><td>trigonal planar, 120 degrees</td></tr>
</table>
<p><em>Key:</em> doubling the single bond gives 696 kJ mol<sup>-1</sup>, but the double bond is only 612, so the pi component is worth about 264 kJ mol<sup>-1</sup>. That is the number to quote when a question asks why alkenes are more reactive than alkanes: the pi bond is the weaker half, and it is the half that breaks in every addition reaction in this topic.</p>

<h3 data-statement="5.2">Geometric isomerism: why the double bond freezes the shape</h3>
<p>Rotation about a single bond is free at room temperature, so the conformations of an alkane interconvert thousands of times a second and cannot be separated. Rotation about a double bond would require breaking the pi overlap, which costs about 270 kJ mol<sup>-1</sup>. The two ends of the double bond are therefore locked, and if each carbon of the double bond carries two different groups, two different arrangements exist as separate compounds with different boiling points and different reactivities.</p>
<p>Edexcel asks for the explanation in terms of restricted rotation and the nature of the substituents, and both halves earn marks. Restricted rotation alone is not enough: but-1-ene has restricted rotation about its double bond and no geometric isomers, because the terminal carbon carries two hydrogen atoms, so swapping them changes nothing.</p>
<ul>
<li>But-2-ene: each double-bond carbon carries one hydrogen and one methyl group, so cis and trans isomers exist.</li>
<li>But-1-ene: the terminal carbon carries two hydrogens, so no geometric isomer exists.</li>
<li>2-methylpropene: one carbon carries two methyl groups, so again no geometric isomer.</li>
<li>Cyclooctene: the ring is large enough for both arrangements to be isolated, which shows the rule is about the substituents, not about the ring.</li>
</ul>
<p>A quick test that works in an exam: draw the double bond, then ask of each carbon whether its two groups are different. Two yeses give geometric isomers. Anything else does not.</p>

<h3 data-statement="5.3">E-Z naming, and when cis and trans stop working</h3>
<p>Cis and trans describe the two arrangements only when each carbon carries a hydrogen and one other group, because then the two arrangements are "like groups together" and "like groups apart". Replace one hydrogen with a bromine and the sentence stops making sense: in 1-bromo-1-chloropropene one carbon carries Br and Cl and the other carries H and CH<sub>3</sub>, so there is no pair of like groups to be together or apart.</p>
<p>The E-Z system replaces "like groups" with a priority rule that always decides. On each carbon, compare the two groups by atomic number of the atom directly attached. Higher atomic number wins. If the two priority groups are on the same side of the double bond the isomer is Z (from zusammen, together); if they are on opposite sides it is E (entgegen, opposite).</p>
<p>Worked comparison, 1-bromo-1-chloropropene, CHBr=CHCH<sub>3</sub>:</p>
<table>
<tr><th>Carbon</th><th>Groups</th><th>Higher priority</th></tr>
<tr><td>C1</td><td>Br, Cl</td><td>Br, atomic number 35 beats Cl at 17</td></tr>
<tr><td>C2</td><td>CH<sub>3</sub>, H</td><td>CH<sub>3</sub>, carbon beats hydrogen</td></tr>
</table>
<p>If Br and CH<sub>3</sub> sit on the same side, the isomer is Z. If they sit on opposite sides, it is E. Note that priority is decided one atom at a time: if both atoms directly attached were carbon, you would move outwards along the chain until a difference appeared, which is how an ethyl group outranks a methyl group.</p>

<h3 data-statement="5.4">The five addition reactions you must be able to describe</h3>
<p>Every reaction below converts a pi bond into two sigma bonds. The pattern to memorise is reagent, condition, product, and the observation where there is one.</p>
<table>
<tr><th>Reaction</th><th>Reagent and condition</th><th>Product from propene</th></tr>
<tr><td>Hydrogenation</td><td>H<sub>2</sub>, nickel catalyst, about 150 degrees C</td><td>propane</td></tr>
<tr><td>Halogenation</td><td>Br<sub>2</sub> in an organic solvent, room temperature</td><td>1,2-dibromopropane</td></tr>
<tr><td>Hydrohalogenation</td><td>HBr gas, room temperature</td><td>2-bromopropane (major) and 1-bromopropane (minor)</td></tr>
<tr><td>Hydration</td><td>steam, phosphoric acid catalyst on silica, 300 degrees C and about 65 atm</td><td>propan-2-ol (major)</td></tr>
<tr><td>Oxidation</td><td>cold, dilute, acidified potassium manganate(VII)</td><td>propane-1,2-diol</td></tr>
</table>
<p>Two details separate a full-mark answer from a half-mark one. The hydration conditions are industrial, not laboratory: writing "steam and acid" without the temperature and pressure loses the condition mark. The manganate(VII) oxidation must be cold, dilute and acidified; hot concentrated acidified manganate(VII) cleaves the double bond instead, giving two carbonyl compounds, which is a different reaction and a different answer.</p>
<p>The visible change in the manganate(VII) reaction is purple to colourless, and in the bromine reaction it is orange to colourless. Both are oxidation state changes at the reagent, not at the alkene, so neither is a test for a specific alkene.</p>

<h3 data-statement="5.5">The bromine water test, and what it does not prove</h3>
<p>Add bromine water, which is a dilute aqueous solution of bromine, to the unknown and shake. An alkene decolourises it, turning the orange-brown solution colourless, because the bromine adds across the double bond to give a colourless dibromo compound. An alkane produces no change in the dark, because it has no pi bond for the bromine to attack.</p>
<p>The test is qualitative and it is not specific. It answers "is there a carbon-carbon double bond", not "which alkene". It also gives a false positive with anything else that reduces bromine, including aldehydes and phenols, so an exam answer should say what the test shows and what it cannot distinguish. In sunlight an alkane will also decolourise bromine, by free-radical substitution, which is why the test is described as being done in the dark or at room temperature away from bright light.</p>

<h3 data-statement="5.6">Electrophilic addition, curly arrows, and why the major product is major</h3>
<p>The mechanism has two steps and both must be drawn, with curly arrows starting from a bond or a lone pair and ending at an atom or between two atoms.</p>
<p>Step 1. The pi electrons, drawn as an arrow from the middle of the double bond, attack the partially positive hydrogen of HBr. The H-Br bond breaks heterolytically and both electrons go to bromine, giving a bromide ion and a carbocation. Step 2. A lone pair on the bromide ion, drawn as an arrow from the bromine, attacks the positively charged carbon. The product is the bromoalkane and the catalyst is not needed because HBr is the electrophile itself.</p>
<p>With propene there are two possible carbocations: primary at C1 or secondary at C2. The secondary carbocation is more stable, because the two alkyl groups release electron density towards the positive centre and spread the charge. It therefore forms faster and is attacked more often, so 2-bromopropane is the major product. The order of stability is tertiary, then secondary, then primary, then methyl.</p>
<p>Evidence for the mechanism, which Edexcel asks you to give where possible: the reaction of propene with HBr gives two products, not one, which a single-step addition cannot explain; the major product is the one predicted by the more stable carbocation; and the reaction is faster in a more polar solvent, which is what an ionic intermediate requires. If a peroxide is present the addition follows a free-radical route and gives the opposite product, which is further evidence that the ionic route is a choice the conditions make, not a property of the molecule.</p>
<ul>
<li>Draw the dipole on HBr, with the partial plus on hydrogen.</li>
<li>Arrow from the C=C bond to the hydrogen atom, not to the bromine.</li>
<li>Show the bromide ion with its lone pair and its negative charge.</li>
<li>Arrow from the lone pair to the positive carbon, and show the final product with no charges.</li>
<li>Never draw an arrow from a positive charge, and never start one at an atom that has no lone pair or bond to give.</li>
</ul>

<h3 data-statement="5.7">Addition polymerisation and the repeat unit</h3>
<p>In addition polymerisation the pi bond of each monomer opens and the molecules join into a chain with no other product, so the atom economy is 100 percent by definition. The polymer is named poly(monomer): poly(ethene) from ethene, poly(propene) from propene, poly(chloroethene) from chloroethene, poly(phenylethene) from phenylethene.</p>
<p>To draw a repeat unit from a monomer, take the double bond, open it into two single bonds, and put the two backbone carbons inside square brackets with an n outside and extension bonds through the brackets. Every substituent stays attached to the carbon it started on. To go backwards, find the two-carbon backbone in the chain, restore the double bond between them, and remove the brackets.</p>
<p>The commonest error is drawing three backbone carbons, which happens when the substituent is mistaken for part of the chain. In poly(propene) the methyl group hangs off the backbone; in poly(phenylethene) the benzene ring hangs off it. A repeat unit always has exactly two backbone carbons, however large the substituent.</p>

<h3 data-statement="5.8">Polymer disposal: the two solutions the specification names</h3>
<p>Addition polymers are chemically inert, which is why they last, and that same inertness is why they persist in landfill. Edexcel names two ways chemists limit the problem.</p>
<p>Biodegradable polymers. Polylactic acid is made from lactic acid, which is made by fermenting starch or sugar. Its ester links can be hydrolysed by water and enzymes, so it breaks down over months rather than centuries. Starch blends work differently: the starch is digested away, leaving a porous polymer that fragments faster. The trade-off is that a biodegradable polymer must not start degrading while it is in use, and PLA softens well below the temperature a poly(propene) container tolerates.</p>
<p>Removing toxic waste gases from incineration. Burning poly(chloroethene) releases hydrogen chloride, which forms hydrochloric acid in the atmosphere and in lungs. Flue gas is passed through a scrubber where calcium oxide or an alkali solution neutralises the acid before the gas is released, and the calcium chloride produced is disposed of separately. Burning any polymer also produces carbon dioxide, and incomplete combustion produces carbon monoxide and soot, so scrubbing solves one problem and not the others.</p>

<h3>Worked example: hydrogenation, with the arithmetic shown</h3>
<p>A plant hydrogenates 5.00 tonnes of propene over a nickel catalyst. The yield is 88.0 percent. Calculate the mass of propane obtained.</p>
<p>M(C<sub>3</sub>H<sub>6</sub>) = 3(12.0) + 6(1.0) = 42.0 g mol<sup>-1</sup>. M(C<sub>3</sub>H<sub>8</sub>) = 44.0 g mol<sup>-1</sup>. The equation is C<sub>3</sub>H<sub>6</sub> + H<sub>2</sub> gives C<sub>3</sub>H<sub>8</sub>, so one mole of propene gives one mole of propane.</p>
<p>Amount of propene = 5.00 tonnes divided by 42.0 g mol<sup>-1</sup>. Working in kilograms: 5000 kg divided by 42.0 kg kmol<sup>-1</sup> = 119.05 kmol.</p>
<p>Mass of propane at full conversion = 119.05 kmol times 44.0 kg kmol<sup>-1</sup> = 5238 kg.</p>
<p>At 88.0 percent yield = 5238 times 0.880 = 4610 kg, which is 4.61 tonnes to three significant figures.</p>
<p>Check the direction: the product is heavier per mole than the propene because hydrogen has been added, so a result lower than 5.00 tonnes but higher than 5.00 times 0.88 is the only sensible answer. A candidate who reports 4.40 tonnes has multiplied the starting mass by the yield and ignored the molar mass change.</p>

<h3>Common mistakes that cost marks here</h3>
<table>
<tr><th>Mistake</th><th>Correction</th></tr>
<tr><td>Saying but-1-ene has cis and trans isomers</td><td>Its terminal carbon carries two hydrogens, so it has none</td></tr>
<tr><td>Assigning E and Z by looking at the drawing</td><td>Assign priority by atomic number on each carbon, then compare sides</td></tr>
<tr><td>Curly arrow from the hydrogen atom to the double bond</td><td>Arrows show electron movement, so they start at a bond or a lone pair</td></tr>
<tr><td>Quoting hydration conditions as "steam and acid"</td><td>300 degrees C, about 65 atm, phosphoric acid on silica</td></tr>
<tr><td>Using hot concentrated manganate(VII) for the diol</td><td>Cold, dilute and acidified gives the diol; hot concentrated cleaves the bond</td></tr>
<tr><td>Drawing a repeat unit with three backbone carbons</td><td>Two backbone carbons only; substituents hang off them</td></tr>
<tr><td>Saying all polymers burn cleanly</td><td>PVC releases HCl, and incomplete combustion gives CO and soot</td></tr>
</table>

<h3>Exam-style questions</h3>
<p><strong>1.</strong> Explain why but-2-ene has geometric isomers but but-1-ene does not. (2 marks) <em>Answer:</em> but-2-ene has restricted rotation about the C=C bond and each carbon carries two different groups, a hydrogen and a methyl, so two arrangements exist. But-1-ene has a terminal carbon carrying two hydrogens, so swapping groups there produces the same molecule.</p>
<p><strong>2.</strong> 1-bromo-1-chloropropene has two isomers. Assign E and Z to them. (2 marks) <em>Answer:</em> on C1 bromine outranks chlorine by atomic number, and on C2 the methyl outranks hydrogen. The isomer with bromine and methyl on the same side is Z; the one with them on opposite sides is E.</p>
<p><strong>3.</strong> Give the reagent and conditions for converting ethene into ethanol, and state the product of ethene with bromine water. (4 marks) <em>Answer:</em> steam with a phosphoric acid catalyst at 300 degrees C and about 65 atm gives ethanol. Bromine water, added at room temperature, is decolourised from orange to colourless and gives 1,2-dibromoethane.</p>
<p><strong>4.</strong> Propene reacts with HBr. Draw the mechanism for the formation of the major product, name it, and explain why it is major. (5 marks) <em>Answer:</em> the pi bond attacks the hydrogen of HBr, giving a secondary carbocation at C2 and a bromide ion; the bromide lone pair attacks C2 to give 2-bromopropane. It is major because the secondary carbocation is more stable than the primary one, since two alkyl groups release electron density and spread the positive charge.</p>
<p><strong>5.</strong> Draw the repeat unit of the polymer formed from chloroethene, and state its atom economy. (3 marks) <em>Answer:</em> two backbone carbons inside brackets with n, one chlorine on the first carbon and the extension bonds through the brackets. The atom economy is 100 percent because the only product is the polymer.</p>
<p><strong>6.</strong> State two ways chemists limit the problems caused by polymer disposal and give one limitation of each. (4 marks) <em>Answer:</em> develop biodegradable polymers such as polylactic acid, which hydrolyse in the environment, though they can soften in use; and scrub hydrogen chloride from incineration flue gases with calcium oxide, though scrubbing does not stop carbon dioxide or soot from incomplete combustion.</p>

<h3>Command words, and what they earn in WCH11</h3>
<ul>
<li><em>State</em> needs one fact, no explanation. "Nickel catalyst" earns the mark; a paragraph does not earn more.</li>
<li><em>Describe</em> needs the observation or the steps, in order, with no reason required.</li>
<li><em>Explain</em> needs the reason, and the reason must be chemical: "more stable carbocation" is an explanation, "it is the major product" is a restatement.</li>
<li><em>Suggest</em> is used when the specification does not name the answer, and a sensible answer built from the same principles is accepted.</li>
<li><em>Calculate</em> needs the working, the unit and the significant figures. A correct number with no working can score zero where the method mark is separate.</li>
</ul>
<p>Timing: Unit 1 is 1 hour 30 minutes for 80 marks, so a mark is about a minute. Organic questions with a mechanism are usually worth five or six marks and deserve six minutes, which leaves the shorter definition parts to be answered at speed.</p>

<h3>Where this topic goes next</h3>
<p>The mechanism in point 5.6 is the template for the whole of organic chemistry: find the electron-rich part of the molecule, find the electron-poor part of the reagent, and draw the arrows from rich to poor. Topic 6 reuses it for halogenoalkanes and alcohols, so if the two steps here are automatic the rest of Unit 1 follows.</p>`;

async function main() {
  const expected = CODES;
  const result = check(BODY, expected, { board: "edexcel", title: TITLE });
  console.log(JSON.stringify({ pass: result.pass, reasons: result.reasons, metrics: result.metrics }, null, 1));

  if (!result.pass) {
    console.error("note does not pass the paper gate; nothing written");
    process.exit(1);
  }
  if (!process.argv.includes("--apply")) return;

  const rows = await sql(`
    select t.id as topic_id, sp.id as paper_id
    from public.topics t
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    join public.spec_papers sp on sp.subject_level_id = sl.id
    where s.slug = 'chemistry' and sl.board = 'edexcel' and sl.level::text = 'AS'
      and t.slug = 'alkenes' and sp.code = 'Unit 1'
  `);
  if (rows.length !== 1) {
    console.error(`expected one topic and one paper, found ${rows.length}`);
    process.exit(2);
  }
  const { topic_id: topicId, paper_id: paperId } = rows[0];
  const body = BODY.replace(/'/g, "''");
  const title = TITLE.replace(/'/g, "''");

  const existing = await sql(`
    select id from public.study_materials
    where material_type = 'notes' and paper_id = '${paperId}' and topic_id = '${topicId}'
  `);

  if (existing.length) {
    await sql(`
      update public.study_materials
      set title = '${title}', content = '${body}', updated_at = now()
      where id = '${existing[0].id}' and material_type = 'notes'
    `);
    console.log(`updated paper note ${existing[0].id}`);
  } else {
    const inserted = await sql(`
      insert into public.study_materials (topic_id, paper_id, title, content, material_type)
      values ('${topicId}', '${paperId}', '${title}', '${body}', 'notes')
      returning id
    `);
    console.log(`inserted paper note ${inserted[0].id}`);
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message.slice(0, 400));
    process.exit(1);
  });
}

module.exports = { BODY, TITLE, CODES };
