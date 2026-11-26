// OxfordAQA International AS/A-level Chemistry (9620) — A2 organic chemistry.
module.exports = {
  level: "A2",
  topics: [
    {
      code: "3.3.7",
      name: "Optical isomerism",
      note: `
<h2>3.3.7 Optical isomerism</h2>
<p>Optical isomers are stereoisomers that differ in their effect on plane-polarised light. They arise when a carbon atom has four different groups attached, making the molecule chiral.</p>

<h3>Chirality and enantiomers</h3>
<p>A chiral centre (asymmetric carbon) is a carbon atom bonded to four different groups. The two non-superimposable mirror-image forms are called enantiomers. They have the same physical properties except for the direction in which they rotate plane-polarised light: one rotates it clockwise, the other anticlockwise.</p>
<p>A 50:50 mixture of the two enantiomers is a racemic mixture (racemate). It has no net optical activity because the rotations cancel. A racemic mixture can form when a reaction produces a chiral centre through a planar intermediate that can be attacked from either side with equal probability.</p>

<h3>Drawing and recognising optical isomers</h3>
<p>To test for chirality, look for a carbon with four different groups. A common example is 2-hydroxypropanoic acid, CH<sub>3</sub>CH(OH)COOH, where the central carbon is bonded to H, OH, CH<sub>3</sub> and COOH. The two mirror images are not superimposable.</p>
<p>Displayed formulae should show the three-dimensional arrangement, often with wedges and dashes. A carbon with two identical groups, such as the CH<sub>2</sub> carbon in propan-1-ol, is not chiral.</p>

<h3>Worked example</h3>
<p>Does 2-bromobutane have optical isomers?</p>
<p>Yes. Carbon-2 is bonded to H, Br, CH<sub>3</sub> and C<sub>2</sub>H<sub>5</sub>, four different groups. It is therefore chiral and has two enantiomers. 1-bromobutane is not chiral because carbon-1 has two hydrogen atoms.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse optical isomerism with E&ndash;Z isomerism. E&ndash;Z depends on restricted rotation about a double bond; optical isomerism depends on a chiral centre.</li>
<li>Check that all four groups are different; a carbon with two identical groups is not chiral.</li>
<li>When drawing enantiomers, make the mirror image obvious; a flat structure can hide the difference.</li>
<li>Racemic mixtures are optically inactive overall, not "optically active in both directions".</li>
<li>Only a single enantiomer is optically active; a racemate has zero net rotation.</li>
</ul>
`,
      statements: [
        ["3.3.7.1", "Optical isomerism"],
      ],
    },
    {
      code: "3.3.8",
      name: "Aldehydes and ketones",
      note: `
<h2>3.3.8 Aldehydes and ketones</h2>
<p>Aldehydes and ketones contain the carbonyl group, C=O. In an aldehyde, the carbonyl carbon is bonded to at least one hydrogen; in a ketone, it is bonded to two carbon atoms. The polar C=O bond makes the carbonyl carbon electron-poor and open to nucleophilic attack.</p>

<h3>Oxidation and tests</h3>
<p>Aldehydes are readily oxidised to carboxylic acids. Ketones are not easily oxidised under the same conditions. This difference is the basis of two tests:</p>
<ul>
<li><strong>Fehling's solution:</strong> aldehydes give a brick-red precipitate of Cu<sub>2</sub>O on warming; ketones do not.</li>
<li><strong>Tollens' reagent:</strong> aldehydes give a silver mirror; ketones do not.</li>
</ul>
<p>Acidified potassium dichromate(VI) also oxidises aldehydes to carboxylic acids, changing from orange to green.</p>

<h3>Nucleophilic addition</h3>
<p>The carbonyl carbon is attacked by nucleophiles. With HCN, an aldehyde or ketone forms a hydroxynitrile. The reaction is important because it adds a carbon&ndash;carbon bond and can create a chiral centre. The cyanide ion is a nucleophile; the mechanism involves attack on the carbonyl carbon, formation of an alkoxide intermediate, and protonation.</p>
<p>With sodium tetrahydridoborate (NaBH<sub>4</sub>), aldehydes and ketones are reduced to primary and secondary alcohols respectively. The hydride ion, H<sup>&minus;</sup>, acts as the nucleophile.</p>

<h3>Worked example: identifying an unknown</h3>
<p>A compound C<sub>3</sub>H<sub>6</sub>O gives a silver mirror with Tollens' reagent. Identify it.</p>
<p>The formula has one degree of unsaturation, consistent with a carbonyl. The silver mirror means an aldehyde. The only three-carbon aldehyde is propanal, CH<sub>3</sub>CH<sub>2</sub>CHO. Propanone is a ketone and would not react.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Spell "aldehyde" correctly; a common error is "aldheyde".</li>
<li>Do not say that Fehling's solution and Tollens' reagent give the same observation; one gives a red precipitate, the other a silver mirror.</li>
<li>When drawing the nucleophilic addition mechanism, start the curly arrow at the nucleophile and point it to the carbonyl carbon; then show the pi bond breaking to oxygen.</li>
<li>NaBH<sub>4</sub> reduces aldehydes to primary alcohols and ketones to secondary alcohols; it does not reduce carboxylic acids under these conditions.</li>
<li>KCN is toxic; the hazard is part of the practical context, not a reason to omit the chemistry.</li>
</ul>
`,
      statements: [
        ["3.3.8.1", "Aldehydes and ketones"],
      ],
    },
    {
      code: "3.3.9",
      name: "Carboxylic acids and derivatives",
      note: `
<h2>3.3.9 Carboxylic acids and derivatives</h2>
<p>Carboxylic acids contain the &ndash;COOH group. They are weak acids but react with carbonates and hydrogencarbonates to release carbon dioxide. Their derivatives include esters, acyl chlorides and acid anhydrides.</p>

<h3>Carboxylic acids and esters</h3>
<p>Carboxylic acids are weak acids because the carboxylate ion is stabilised by resonance, but they are stronger than alcohols. They react with alcohols in the presence of an acid catalyst to form esters and water. This is esterification, a reversible condensation reaction.</p>
<p>Esters have the general formula RCOOR'. They are responsible for many fruity smells and are used as flavourings, solvents and plasticisers. Esters can be hydrolysed by acid to give a carboxylic acid and an alcohol, or by alkali to give a carboxylate salt and an alcohol. Alkaline hydrolysis is irreversible because the carboxylate salt is formed.</p>
<p>Vegetable oils and animal fats are triglycerides. Alkaline hydrolysis of these esters produces soap (salts of long-chain carboxylic acids) and glycerol. Biodiesel is a mixture of methyl esters made by transesterification of triglycerides with methanol.</p>

<h3>Acylation</h3>
<p>Acyl chlorides and acid anhydrides are reactive derivatives of carboxylic acids. They react with water, alcohols, ammonia and primary amines in nucleophilic addition&ndash;elimination reactions.</p>
<ul>
<li>With water, an acyl chloride gives a carboxylic acid and HCl.</li>
<li>With an alcohol, it gives an ester and HCl.</li>
<li>With ammonia, it gives an amide and HCl.</li>
<li>With a primary amine, it gives an N-substituted amide and HCl.</li>
</ul>
<p>Acyl chlorides are more reactive than carboxylic acids because the chloride is a better leaving group and the carbonyl carbon is more electrophilic. The reaction is often vigorous and produces fumes of HCl. Acid anhydrides are less reactive but easier to handle and produce a carboxylic acid by-product instead of HCl.</p>

<h3>Worked example: ester formation</h3>
<p>Write the equation for ethanoic acid with ethanol in the presence of concentrated sulfuric acid.</p>
<p>CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH &hArr; CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O. The ester is ethyl ethanoate. The reaction is reversible, so removing water or using an excess of one reactant improves the yield.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not call carboxylic acids strong acids; they are weak acids, even though they react with carbonates.</li>
<li>When naming an ester, the alcohol part comes first and the acid part second, with the ending -oate.</li>
<li>Alkaline hydrolysis gives a carboxylate salt, not the free carboxylic acid, unless the mixture is acidified afterwards.</li>
<li>Acyl chlorides react violently with water; write HCl as a product and include the correct state if asked.</li>
<li>Do not confuse an amide with an amine; an amide has a carbonyl group adjacent to nitrogen.</li>
</ul>
`,
      statements: [
        ["3.3.9.1", "Carboxylic acids and esters"],
        ["3.3.9.2", "Acylation"],
      ],
    },
    {
      code: "3.3.10",
      name: "Aromatic chemistry",
      note: `
<h2>3.3.10 Aromatic chemistry</h2>
<p>Benzene, C<sub>6</sub>H<sub>6</sub>, is the parent of aromatic compounds. Its six carbon atoms form a planar hexagonal ring, and its six pi electrons are delocalised around the ring. This delocalisation makes benzene more stable than the hypothetical alternating single/double-bond structure.</p>

<h3>Bonding in benzene</h3>
<ul>
<li>Each carbon is bonded to two other carbons and one hydrogen, with one unhybridised p orbital perpendicular to the ring.</li>
<li>The p orbitals overlap to form a continuous pi system above and below the ring.</li>
<li>All six carbon&ndash;carbon bonds are equal in length, intermediate between single and double bonds.</li>
<li>The delocalised pi electrons make benzene resistant to addition reactions; substitution preserves the aromatic ring and is favoured.</li>
</ul>
<p>The enthalpy of hydrogenation of benzene is less exothermic than expected for a molecule with three isolated double bonds. The difference is the delocalisation energy, which is evidence for the stability of the delocalised ring.</p>

<h3>Electrophilic substitution</h3>
<p>Benzene undergoes electrophilic substitution rather than addition. The electrophile attacks the ring, forming a carbocation intermediate, and a proton is lost to restore aromaticity.</p>
<ul>
<li><strong>Nitration:</strong> with concentrated nitric and sulfuric acids, nitrobenzene is formed. The electrophile is NO<sub>2</sub><sup>+</sup>.</li>
<li><strong>Halogenation:</strong> with Cl<sub>2</sub> or Br<sub>2</sub> and a Lewis acid catalyst such as FeCl<sub>3</sub> or AlCl<sub>3</sub>, a halogenobenzene is formed.</li>
<li><strong>Friedel&ndash;Crafts alkylation or acylation:</strong> with an alkyl halide or acyl chloride and AlCl<sub>3</sub>, an alkyl or acyl group is introduced.</li>
</ul>
<p>Side-chain reactions can also occur. Chlorine with UV light attacks the methyl group of methylbenzene by a free-radical mechanism, giving benzyl chloride. The ring is more stable under these conditions.</p>

<h3>Worked example: nitration</h3>
<p>Write the equation for the formation of nitrobenzene from benzene.</p>
<p>C<sub>6</sub>H<sub>6</sub> + HNO<sub>3</sub> &rarr; C<sub>6</sub>H<sub>5</sub>NO<sub>2</sub> + H<sub>2</sub>O. The reaction uses concentrated nitric and sulfuric acids and gentle heating. The sulfuric acid regenerates the nitronium ion and is a catalyst.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not draw benzene with three fixed double bonds when explaining its stability; use a circle or delocalised ring notation.</li>
<li>Do not say benzene undergoes addition readily; its aromatic stabilisation favours substitution.</li>
<li>For nitration, identify NO<sub>2</sub><sup>+</sup> as the electrophile and show the curly arrows onto the ring.</li>
<li>In Friedel&ndash;Crafts reactions, the catalyst is a Lewis acid such as AlCl<sub>3</sub>, not just "acid".</li>
<li>Distinguish ring substitution from side-chain substitution; UV light favours side-chain radical chemistry.</li>
</ul>
`,
      statements: [
        ["3.3.10.1", "Bonding"],
        ["3.3.10.2", "Electrophilic substitution"],
      ],
    },
    {
      code: "3.3.11",
      name: "Amines",
      note: `
<h2>3.3.11 Amines</h2>
<p>Amines are organic derivatives of ammonia in which one or more hydrogen atoms are replaced by alkyl or aryl groups. They are basic because the nitrogen atom has a lone pair that can accept a proton, and they are nucleophilic for the same reason.</p>

<h3>Preparation</h3>
<ul>
<li>Primary aliphatic amines can be prepared by heating a halogenoalkane with excess ammonia, or by reducing a nitrile with hydrogen and a nickel catalyst.</li>
<li>Aromatic amines such as phenylamine can be prepared by reducing nitrobenzene with tin and concentrated hydrochloric acid, followed by neutralisation.</li>
<li>Reduction of a nitrile adds two hydrogen atoms per molecule and produces a primary amine.</li>
</ul>

<h3>Base properties</h3>
<p>Amines react with acids to form salts. For example, methylamine reacts with HCl to give methylammonium chloride. The strength of an amine as a base depends on the availability of the nitrogen lone pair.</p>
<ul>
<li>Alkyl groups release electron density and stabilise the protonated ammonium ion, so primary aliphatic amines are generally stronger bases than ammonia.</li>
<li>Phenylamine is a weaker base than ammonia because the nitrogen lone pair is delocalised into the benzene ring, making it less available for protonation.</li>
<li>In aqueous solution, the base strength also depends on the stability of the conjugate acid and on solvation.</li>
</ul>

<h3>Nucleophilic properties</h3>
<p>Amines attack electron-poor carbon atoms. With halogenoalkanes, they undergo nucleophilic substitution to form secondary and tertiary amines. With acyl chlorides or acid anhydrides, they form amides. This makes amines useful in synthesis, including the preparation of dyes and pharmaceuticals.</p>

<h3>Worked example: base strength</h3>
<p>Explain why phenylamine is a weaker base than ethylamine.</p>
<p>In phenylamine, the nitrogen lone pair is delocalised into the aromatic ring, so it is less available to accept a proton. In ethylamine, the ethyl group is electron-releasing and stabilises the conjugate acid. Therefore ethylamine is the stronger base.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse an amine with an amide; an amide has a carbonyl group attached to nitrogen.</li>
<li>When writing the reaction with an acid, show the salt formed, not just "neutralisation".</li>
<li>For aromatic amines, mention delocalisation of the lone pair; this is the key reason for lower basicity.</li>
<li>Excess ammonia is used in the preparation of primary amines to reduce further substitution.</li>
<li>Amines are nucleophiles as well as bases; choose the behaviour the question asks about.</li>
</ul>
`,
      statements: [
        ["3.3.11.1", "Preparation"],
        ["3.3.11.2", "Base properties"],
        ["3.3.11.3", "Nucleophilic properties"],
      ],
    },
    {
      code: "3.3.12",
      name: "Polymers",
      note: `
<h2>3.3.12 Polymers</h2>
<p>Polymers are large molecules built from repeating monomer units. Addition polymers form by opening double bonds, while condensation polymers form by reactions that eliminate a small molecule, usually water or HCl.</p>

<h3>Condensation polymers</h3>
<p>Condensation polymers form when monomers with two functional groups react and join, losing a small molecule at each link.</p>
<ul>
<li>Dicarboxylic acids with diols form polyesters. The linkage is an ester bond.</li>
<li>Dicarboxylic acids with diamines form polyamides. The linkage is an amide bond.</li>
<li>Amino acids can polymerise to form proteins, which are polyamides.</li>
</ul>
<p>For example, benzene-1,4-dicarboxylic acid with ethane-1,2-diol forms PET, a polyester used in drinks bottles and clothing. Nylon is a polyamide made from a dicarboxylic acid and a diamine. Condensation polymers can often be hydrolysed because their ester or amide bonds are susceptible to water or alkali.</p>

<h3>Biodegradability and disposal</h3>
<p>Addition polymers such as poly(ethene) and poly(propene) have inert carbon&ndash;carbon backbones, so they are generally non-biodegradable. They persist in the environment and can cause litter and microplastic pollution. Recycling, incineration with energy recovery and reduction in use are possible responses.</p>
<p>Condensation polymers are often more biodegradable because their ester and amide bonds can be hydrolysed by water, acids, bases or enzymes. However, not all condensation polymers degrade quickly, and their properties must still be balanced against disposal.</p>

<h3>Worked example: drawing a polyester repeat unit</h3>
<p>A polyester is made from HOOC&ndash;C<sub>6</sub>H<sub>4</sub>&ndash;COOH and HO&ndash;CH<sub>2</sub>CH<sub>2</sub>&ndash;OH. Draw the repeat unit.</p>
<p>The repeat unit contains the aromatic ring with two ester linkages, one on each side: &ndash;OC(=O)&ndash;C<sub>6</sub>H<sub>4</sub>&ndash;C(=O)O&ndash;CH<sub>2</sub>CH<sub>2</sub>&ndash;. The linkages are formed by loss of water between the acid and alcohol groups.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not confuse addition and condensation polymerisation. Addition loses no atoms; condensation loses a small molecule.</li>
<li>When drawing a repeat unit, include the bonds that extend beyond the unit and omit the small molecule by-product.</li>
<li>Identify the linkage: ester for a polyester, amide for a polyamide.</li>
<li>Do not claim that all condensation polymers are biodegradable; hydrolysis depends on the structure and conditions.</li>
<li>Remember that polyalkenes are chemically inert because their C&ndash;C backbone is non-polar and saturated.</li>
</ul>
`,
      statements: [
        ["3.3.12.1", "Condensation polymers"],
        ["3.3.12.2", "Biodegradability and disposal of polymers"],
      ],
    },
    {
      code: "3.3.13",
      name: "Amino acids and proteins",
      note: `
<h2>3.3.13 Amino acids and proteins</h2>
<p>Amino acids contain both an amino group and a carboxylic acid group. Proteins are polymers of amino acids linked by peptide bonds. Their shape and function depend on hydrogen bonding, disulfide bonds and other interactions.</p>

<h3>Amino acids</h3>
<p>In aqueous solution, amino acids exist mainly as zwitterions: the amino group is protonated (&ndash;NH<sub>3</sub><sup>+</sup>) and the carboxylic acid group is deprotonated (&ndash;COO<sup>&minus;</sup>). The molecule has both positive and negative charges but no overall charge at its isoelectric point.</p>
<p>In acidic solution, the carboxylate group is protonated, giving a positive ion. In alkaline solution, the ammonium group is deprotonated, giving a negative ion. Amino acids can act as buffers because they can donate or accept protons.</p>

<h3>Proteins and cisplatin</h3>
<p>Proteins are formed by condensation polymerisation of amino acids. The link is an amide bond, called a peptide bond. The primary structure is the sequence of amino acids; secondary structure includes alpha-helices and beta-pleated sheets held by hydrogen bonds; tertiary structure is the overall three-dimensional shape, stabilised by hydrogen bonds, ionic interactions, hydrophobic interactions and disulfide bonds.</p>
<p>Cisplatin, cis-[Pt(NH<sub>3</sub>)<sub>2</sub>Cl<sub>2</sub>], is an anticancer drug. It binds to DNA by ligand substitution, forming cross-links that prevent DNA replication and cause cell death. The trans isomer is not effective, which shows that the three-dimensional arrangement of ligands matters.</p>

<h3>Worked example: zwitterion formation</h3>
<p>Draw the zwitterion of glycine, H<sub>2</sub>NCH<sub>2</sub>COOH.</p>
<p>The amino group accepts a proton from the carboxylic acid group, giving <sup>+</sup>H<sub>3</sub>NCH<sub>2</sub>COO<sup>&minus;</sup>. The molecule is neutral overall but has separate positive and negative charges.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not draw an amino acid in its uncharged molecular form when the question asks for the form in aqueous solution; use the zwitterion.</li>
<li>Distinguish primary, secondary and tertiary protein structure; disulfide bonds are covalent and contribute to tertiary structure.</li>
<li>Cisplatin binds DNA by ligand substitution; do not describe it as a simple electrostatic interaction.</li>
<li>Peptide bonds are amide bonds; do not call them ester bonds.</li>
<li>Hydrogen bonding in proteins is between N&ndash;H and C=O groups, not between carbon atoms.</li>
</ul>
`,
      statements: [
        ["3.3.13.1", "Amino acids"],
        ["3.3.13.2", "Proteins"],
        ["3.3.13.3", "Action of anticancer drugs"],
      ],
    },
    {
      code: "3.3.14",
      name: "Organic synthesis",
      note: `
<h2>3.3.14 Organic synthesis</h2>
<p>Organic synthesis uses a sequence of reactions to convert a starting material into a target molecule. Good synthesis is not just a list of reactions: it requires choosing routes that give the right functional group, the right carbon skeleton and a practical yield, while controlling selectivity and hazards.</p>

<h3>Planning a route</h3>
<ul>
<li>Identify the functional groups in the starting material and the target.</li>
<li>Work backwards (retrosynthesis): ask which reaction could make the target, then which precursor that reaction needs.</li>
<li>Check the carbon skeleton. Reactions that form C&ndash;C bonds include nucleophilic addition of HCN, Friedel&ndash;Crafts reactions and the reaction of halogenoalkanes with cyanide.</li>
<li>Choose reagents and conditions that are selective for the desired functional group.</li>
<li>Consider protecting groups if a reagent would attack another part of the molecule.</li>
</ul>
<p>Common interconversions include: alkene to alcohol by hydration; alcohol to aldehyde or ketone by oxidation; aldehyde to carboxylic acid by oxidation; carboxylic acid to ester by esterification; halogenoalkane to amine by reaction with ammonia; nitrile to amine by reduction; and nitrobenzene to phenylamine by reduction.</p>

<h3>Worked example: two-step synthesis</h3>
<p>Convert ethene into ethylamine.</p>
<p>Step 1: react ethene with HBr to form bromoethane. Step 2: heat bromoethane with excess ammonia to form ethylamine. The first step adds HBr across the double bond; the second replaces the bromide by an amino group. Using excess ammonia reduces further substitution.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not write a reaction that changes the carbon skeleton when the target requires the same number of carbon atoms.</li>
<li>Specify reagents and conditions, not just the product. "Oxidation" alone is not a method.</li>
<li>Watch for functional-group compatibility: a strong oxidising agent may oxidise more than one group.</li>
<li>In multi-step routes, carry the structure forward carefully; a small error at step 1 changes the final product.</li>
<li>Consider safety and sustainability: some reagents are toxic or produce hazardous by-products.</li>
</ul>
`,
      statements: [],
    },
    {
      code: "3.3.15",
      name: "Nuclear magnetic resonance spectroscopy",
      note: `
<h2>3.3.15 Nuclear magnetic resonance spectroscopy</h2>
<p>Nuclear magnetic resonance (NMR) spectroscopy identifies the environments of hydrogen atoms in a molecule. It is one of the most powerful tools for determining organic structures, especially when combined with mass spectrometry and infrared spectroscopy.</p>

<h3>Principles and chemical shift</h3>
<p>NMR depends on the magnetic properties of certain nuclei, especially <sup>1</sup>H. In a strong magnetic field, the nucleus can absorb radio-frequency radiation and flip between spin states. The exact frequency depends on the electron density around the nucleus: different chemical environments give different chemical shifts.</p>
<p>Tetramethylsilane (TMS) is used as the standard because it gives a single sharp peak at 0 ppm, is unreactive, volatile and soluble in organic solvents. Chemical shifts are measured relative to TMS.</p>

<h3>Interpreting a spectrum</h3>
<ul>
<li><strong>Number of peaks:</strong> the number of different hydrogen environments. Equivalent protons give one peak.</li>
<li><strong>Chemical shift:</strong> indicates the electronic environment. For example, CH<sub>3</sub> protons are usually around 0.9&ndash;1.5 ppm, while aldehydic protons are around 9&ndash;10 ppm.</li>
<li><strong>Integration:</strong> the area under a peak is proportional to the number of equivalent hydrogens, so the ratio gives the relative numbers of each type.</li>
<li><strong>Splitting:</strong> neighbouring non-equivalent protons split a peak according to the n+1 rule. A proton with n equivalent neighbours gives n+1 peaks: a doublet, triplet, quartet and so on.</li>
</ul>
<p>For example, ethanol, CH<sub>3</sub>CH<sub>2</sub>OH, has three proton environments: CH<sub>3</sub>, CH<sub>2</sub> and OH. The CH<sub>3</sub> peak is a triplet because it is next to the two CH<sub>2</sub> protons; the CH<sub>2</sub> peak is a quartet because it is next to the three CH<sub>3</sub> protons.</p>

<h3>Worked example: identifying a compound</h3>
<p>A compound has a triplet at 1.2 ppm (3H), a quartet at 3.6 ppm (2H) and a singlet at 11.0 ppm (1H). Suggest its structure.</p>
<p>The triplet and quartet pattern suggests an ethyl group next to a CH<sub>2</sub>. The 11.0 ppm singlet is characteristic of an aldehydic proton. The structure is propanal, CH<sub>3</sub>CH<sub>2</sub>CHO: the CH<sub>3</sub> is a triplet, the CH<sub>2</sub> is a quartet, and the CHO proton is a singlet.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Do not count chemically equivalent protons as different peaks. Use symmetry to identify equivalence.</li>
<li>The n+1 rule applies to neighbouring non-equivalent protons, not to protons on the same carbon.</li>
<li>Integration gives ratios, not absolute numbers; combine with the molecular formula.</li>
<li>Do not confuse the number of peaks with the number of splitting lines within a peak.</li>
<li>TMS is the reference at 0 ppm; do not use it as a solvent.</li>
</ul>
`,
      statements: [
        ["3.3.15.1", "Nuclear magnetic resonance spectroscopy"],
      ],
    },
    {
      code: "3.3.16",
      name: "Chromatography",
      note: `
<h2>3.3.16 Chromatography</h2>
<p>Chromatography separates the components of a mixture between a stationary phase and a mobile phase. Components with different affinities for the phases move at different rates, allowing separation and identification.</p>

<h3>Types of chromatography</h3>
<ul>
<li><strong>Thin-layer chromatography (TLC):</strong> a plate coated with a solid adsorbent, usually silica gel, is used as the stationary phase. A solvent moves up the plate by capillary action. The components separate as spots.</li>
<li><strong>Column chromatography:</strong> a column is packed with a solid stationary phase and a solvent moves down through it. Components are collected as they elute.</li>
<li><strong>Gas chromatography (GC):</strong> a gas is the mobile phase and moves through a column packed with a solid or a solid coated with a liquid. It is used for volatile compounds; components are detected as they leave the column.</li>
</ul>
<p>Separation depends on the balance between solubility in the mobile phase and retention by the stationary phase. A component that is more soluble in the mobile phase moves faster; one that is more strongly adsorbed or partitioned into the stationary phase moves more slowly.</p>

<h3>Rf values and retention times</h3>
<p>In TLC, the retardation factor is <strong>R<sub>f</sub> = distance travelled by the spot / distance travelled by the solvent front</strong>. The R<sub>f</sub> value is between 0 and 1 and is constant for a given compound under the same conditions. It can be compared with values for known standards.</p>
<p>In gas chromatography, each component has a characteristic retention time, the time from injection to detection. Comparing retention times with standards identifies components. GC is often coupled to mass spectrometry (GC&ndash;MS): the chromatograph separates the mixture and the mass spectrometer identifies each separated component.</p>

<h3>Worked example: calculating Rf</h3>
<p>A spot travels 3.2 cm and the solvent front travels 8.0 cm. Calculate R<sub>f</sub>.</p>
<p>R<sub>f</sub> = 3.2 / 8.0 = 0.40. The value has no units and should be quoted to two significant figures.</p>

<h3>Exam technique and common mistakes</h3>
<ul>
<li>Measure R<sub>f</sub> from the origin to the centre of the spot, not to the top of the spot.</li>
<li>R<sub>f</sub> depends on the solvent and stationary phase; compare only under the same conditions.</li>
<li>Do not confuse R<sub>f</sub> with retention time; R<sub>f</sub> is used in TLC, retention time in GC.</li>
<li>In column chromatography, the stationary phase is in the column and the mobile phase is the solvent; do not reverse them.</li>
<li>A component with a high R<sub>f</sub> is less strongly retained by the stationary phase, not necessarily "more pure".</li>
</ul>
`,
      statements: [
        ["3.3.16.1", "Chromatography"],
      ],
    },
  ],
};
