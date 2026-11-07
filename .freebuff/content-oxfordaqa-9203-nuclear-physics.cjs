// OxfordAQA International GCSE Physics 9203 — topic 3.7 Nuclear physics.
// Statements covered: 3.7.1 Atomic structure, 3.7.2 Ionizing radiation from the
// nucleus, 3.7.3 Nuclear fission, 3.7.4 Nuclear fusion.
//
// The topic is one story in four parts: what the nucleus is made of, what it
// emits when it is unstable, what happens when a heavy nucleus splits, and what
// happens when light nuclei join. Each part is the previous one's energy bookkeeping.
module.exports = {
  topicSlug: "nuclear-physics",
  title: "IGCSE Physics (OxfordAQA): Nuclear Physics",
  html: `<h2>Nuclear Physics</h2>
<p>Almost all of the mass of an atom sits in a nucleus a hundred thousand times smaller than the atom itself, and almost all of the energy released in a power station or a star comes from rearranging that nucleus. This topic follows the story in four steps: what the nucleus contains, what it emits when it is unstable, what happens when a heavy nucleus splits, and what happens when light nuclei join. Every equation in it is a conservation statement — the mass numbers and the atomic numbers on both sides of a decay must balance — so the arithmetic and the physics are the same thing.</p>

<h3>3.7.1 Atomic structure</h3>
<p>An atom consists of a nucleus of protons and neutrons, surrounded by electrons arranged in shells. A proton has a relative mass of 1 and a charge of +1, a neutron has a relative mass of 1 and no charge, and an electron has negligible mass and a charge of −1. Nearly all the mass is in the nucleus, while nearly all the volume is the electron cloud.</p>
<div><table border="1">
  <tr><th>Quantity</th><th>Symbol</th><th>What it counts</th></tr>
  <tr><td>Atomic (proton) number</td><td>Z</td><td>The number of protons; it identifies the element</td></tr>
  <tr><td>Mass (nucleon) number</td><td>A</td><td>Protons plus neutrons</td></tr>
  <tr><td>Neutron number</td><td>N</td><td>A minus Z</td></tr>
  <tr><td>Charge on the nucleus</td><td>+Z</td><td>One positive unit per proton</td></tr>
</table></div>
<p>An atom is neutral because the number of electrons equals the number of protons. An ion is formed when electrons are gained or lost, which changes the charge but never the element: a chloride ion still has seventeen protons, whatever its charge.</p>
<p>A = Z + N</p>
<p><em>Key:</em> A = mass number, the number of nucleons; Z = atomic number, the number of protons; N = the number of neutrons; the equation is used rearranged as N = A - Z.</p>
<p>Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. Carbon-12 and carbon-14 both have six protons, so both are carbon, but carbon-14 has eight neutrons rather than six. Isotopes have almost identical chemical properties because chemistry depends on electrons, and different nuclear properties: carbon-14 is radioactive while carbon-12 is not.</p>

<h3>3.7.2 Ionizing radiation from the nucleus</h3>
<p>An unstable nucleus emits radiation to become more stable. The three types are alpha, beta and gamma, and they differ in what they are, how far they travel and how strongly they ionise.</p>
<div><table border="1">
  <tr><th>Radiation</th><th>What it is</th><th>Range in air</th><th>Stopped by</th><th>Ionising power</th></tr>
  <tr><td>Alpha</td><td>Two protons and two neutrons (a helium nucleus)</td><td>A few centimetres</td><td>A sheet of paper or the dead layer of skin</td><td>Strongest, because it is large and charged</td></tr>
  <tr><td>Beta</td><td>A fast electron emitted when a neutron turns into a proton</td><td>A few metres</td><td>A few millimetres of aluminium</td><td>Moderate</td></tr>
  <tr><td>Gamma</td><td>An electromagnetic wave of very short wavelength</td><td>Effectively unlimited; intensity falls with distance</td><td>Thick lead or concrete, and only partly</td><td>Weakest</td></tr>
</table></div>
<p>Alpha and beta are deflected in electric and magnetic fields in opposite directions, because one is positive and the other negative, while gamma is undeflected because it has no charge. The deflection of alpha is smaller than that of beta because an alpha particle is far more massive.</p>
<p>Every decay changes the nucleus in a way that can be written down and checked. In alpha decay the mass number falls by four and the atomic number by two. In beta decay the mass number is unchanged and the atomic number rises by one, because a neutron has become a proton. Gamma emission changes neither number; it simply carries away energy.</p>
<ul>
  <li>Alpha decay of radon-222: the nucleus loses two protons and two neutrons, so mass number 222 - 4 = 218 and atomic number 86 - 2 = 84, giving polonium-218.</li>
  <li>Beta decay of carbon-14: mass number stays 14, atomic number rises from 6 to 7, giving nitrogen-14.</li>
  <li>Gamma emission leaves the element unchanged and is written with the same mass and atomic numbers on both sides.</li>
</ul>
<p>Half-life is the time taken for half of the unstable nuclei in a sample to decay, or for the count rate from it to halve. Nothing about an individual nucleus can be predicted; the half-life is a statement about a very large number of them. Activity is measured in becquerels, one decay per second, and background radiation from rocks, cosmic rays, food and medical sources must be subtracted from a measured count rate before a half-life is calculated.</p>

<h3>3.7.3 Nuclear fission</h3>
<p>Fission is the splitting of a large nucleus into two smaller ones, releasing energy. It happens when a nucleus such as uranium-235 absorbs a neutron and becomes unstable. The products are two smaller nuclei, two or three further neutrons, and a large amount of energy, which appears as kinetic energy of the fragments.</p>
<ul>
  <li>The neutrons released can be absorbed by other uranium nuclei, so the process can sustain a chain reaction.</li>
  <li>In a nuclear reactor the chain reaction is controlled: control rods made of boron or cadmium absorb surplus neutrons, and a moderator such as graphite or water slows the neutrons so they are more likely to be captured.</li>
  <li>The energy released heats a coolant, which turns water into steam and drives a turbine, exactly as in a fossil-fuel station.</li>
  <li>The waste is radioactive for thousands of years, which is why it must be stored and shielded for a very long time.</li>
</ul>
<p>The mass of the products is slightly less than the mass of the original nucleus plus the neutron, and the difference appears as energy. That is the most important sentence in the topic: the energy released by fission is not created from nothing but converted from mass, in a proportion set by the speed of light squared.</p>

<h3>3.7.4 Nuclear fusion</h3>
<p>Fusion is the joining together of two light nuclei to form a heavier one, releasing energy. It is the reaction that powers every star, including the Sun, where hydrogen nuclei fuse to form helium at extremely high temperature and pressure.</p>
<ul>
  <li>Fusion needs very high temperatures because the nuclei are positively charged and repel each other, so they must be moving fast enough to get close enough for the strong nuclear force to act.</li>
  <li>It needs very high pressure and density to keep the nuclei close together for long enough to react.</li>
  <li>The energy released per kilogramme of fuel is much larger than for fission, and the fuel is abundant in seawater.</li>
  <li>It produces far less long-lived radioactive waste than fission, which is why it is the long-term goal.</li>
  <li>The difficulty is containment: no material can touch a gas at those temperatures, so magnetic or inertial confinement is required, and no reactor yet produces more energy than it consumes.</li>
</ul>
<p>Fusion in the Sun and fission in a reactor are opposite ends of the same binding-energy curve: light nuclei release energy when they join, and heavy ones release energy when they split. In both cases the energy comes from the small change in mass.</p>

<h3>Worked example: particles in an atom and an ion</h3>
<p>Write down the number of protons, neutrons and electrons in a neutral atom of uranium-235, and in the ion U-235 with a charge of 3+.</p>
<p>Neutral atom: protons = 92 (the atomic number of uranium), neutrons = 235 - 92 = 143, electrons = 92. For the 3+ ion, electrons = 92 - 3 = 89, with protons and neutrons unchanged.</p>
<p><em>Key:</em> 92 = atomic number Z (protons); 235 = mass number A (nucleons); 143 = neutrons, found from N = A - Z; 3 = the charge, which removes three electrons because each electron is -1.</p>
<p>An ion is never a different element: the proton count is what defines the element, and it has not changed. That is why a 3+ uranium ion is still uranium.</p>

<h3>Worked example: completing a decay equation</h3>
<p>Polonium-210 decays by alpha emission. Write the balanced equation and identify the new element. Its atomic number is 84.</p>
<p>The alpha particle is a helium nucleus, with mass number 4 and atomic number 2. So the daughter has mass number 210 - 4 = 206 and atomic number 84 - 2 = 82. Atomic number 82 is lead, so the equation is Po-210 → Pb-206 + alpha, with 210 = 206 + 4 and 84 = 82 + 2 on the two sides.</p>
<p><em>Key:</em> 210 and 84 = mass and atomic numbers of the parent; 4 and 2 = mass and atomic numbers of the alpha particle; 206 and 82 = the mass and atomic numbers of the daughter; both totals must match on each side.</p>
<p>Both conservation rules must be checked. An answer that balances the mass numbers but not the atomic numbers has either forgotten that the alpha carries two protons or miscounted the element.</p>

<h3>Worked example: half-life</h3>
<p>A source has a count rate of 640 counts per minute. After 24 days the count rate is 80 per minute. Calculate the half-life and state the count rate after a further 12 days.</p>
<p>640 halves to 320, then 160, then 80: that is three half-lives, so each is 24 ÷ 3 = 8 days. After a further 12 days, one and a half more half-lives pass, so the rate goes 80 → 40 → 20 in the last half-life, giving 20 counts per minute.</p>
<p><em>Key:</em> 640 and 80 = count rates (counts per minute); 3 = the number of halvings; 24 days = total time (days); 8 days = one half-life.</p>
<p>Halving is multiplicative, not linear, so the count rate never reaches zero in a finite time. A rate of 0 would be a wrong answer for that reason alone.</p>

<h3>Worked example: choosing shielding</h3>
<p>A source emits alpha, beta and gamma radiation. Describe the count rate recorded by a detector placed behind paper, then behind aluminium, then behind thick lead.</p>
<p>Behind paper the detector records beta and gamma, because the alpha is stopped: the count falls to about two thirds of the unshielded value if the three are equally intense. Behind aluminium the beta is also stopped, so only gamma is recorded. Behind thick lead the gamma is greatly reduced but not eliminated, so the count falls further but rarely to zero.</p>
<p><em>Key:</em> paper = the shielding for alpha; aluminium = the shielding for beta; lead = the shielding for gamma; the residual count with lead in place shows that gamma is only attenuated, not absorbed completely.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying an ion is a different element. The proton number is unchanged, so the element is unchanged.</li>
  <li>Writing the mass number of an alpha particle as 2. It is 4, because it contains two protons and two neutrons.</li>
  <li>Forgetting that beta decay raises the atomic number by one, because a neutron becomes a proton.</li>
  <li>Changing the mass number during gamma emission, which changes neither number.</li>
  <li>Treating half-life as a linear decrease, or predicting that the activity will reach zero.</li>
  <li>Confusing fission with fusion: heavy nuclei split in fission, light nuclei join in fusion.</li>
  <li>Claiming fusion needs no energy to start. It needs extremely high temperature because the nuclei repel.</li>
  <li>Forgetting to subtract background radiation before calculating a half-life from measured counts.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the number of protons, neutrons and electrons in a neutral atom of carbon-14. <em>Answer:</em> Carbon has atomic number Z = 6, so a neutral atom has 6 protons and 6 electrons. The neutrons are N = A - Z = 14 - 6 = 8.</li>
  <li>Explain why alpha particles are more ionising than gamma rays but travel a shorter distance. <em>Answer:</em> An alpha particle is large, doubly charged and slow, so it interacts strongly with atoms along its path and ionises many of them, losing its energy quickly. Gamma is uncharged and interacts weakly, so it penetrates much further before being absorbed.</li>
  <li>Write the equation for the beta decay of carbon-14 and name the daughter element. <em>Answer:</em> The mass number is unchanged at A = 14, and a neutron turning into a proton raises the atomic number by one: Z = 6 + 1 = 7, which is nitrogen, so carbon-14 → nitrogen-14 + beta.</li>
  <li>A sample's activity falls from 800 Bq to 100 Bq in 45 hours. Calculate the half-life. <em>Answer:</em> Halve three times: 800 ÷ 2 = 400, then 400 ÷ 2 = 200, then 200 ÷ 2 = 100. Three half-lives fit into 45 hours, so T = 45 ÷ 3 = 15 hours.</li>
  <li>Describe what happens in a controlled chain reaction in a nuclear reactor. <em>Answer:</em> A neutron splits a uranium-235 nucleus and releases more neutrons than one, on average n = 2.4 neutrons per fission, and each can split another nucleus. Control rods absorb the surplus so that exactly one neutron per fission causes the next, giving a multiplication factor k = 1 and a steady rate.</li>
  <li>Explain why nuclear fusion requires very high temperatures. <em>Answer:</em> The nuclei are positively charged and repel each other. At very high temperatures they move fast enough to overcome that repulsion and get close enough for the strong nuclear force to bind them.</li>
  <li>State one similarity and one difference between fission and fusion. <em>Answer:</em> Both release energy from a change in nuclear mass. Fission splits a heavy nucleus and is used in reactors; fusion joins light nuclei, powers stars and is not yet a practical power source.</li>
  <li>A detector near a source records 300 counts per minute; the background is 20. After 6 days the reading is 90 counts per minute. Calculate the corrected count rate and the half-life. <em>Answer:</em> Subtract the background first: 300 - 20 = 280 and 90 - 20 = 70. Then 280 ÷ 2 = 140 and 140 ÷ 2 = 70, so two half-lives fit into 6 days and T = 6 ÷ 2 = 3 days.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can give the mass and charge of each subatomic particle and calculate proton, neutron and electron numbers.</li>
  <li>I can define isotope and explain why isotopes differ in nuclear but not chemical behaviour.</li>
  <li>I can compare alpha, beta and gamma in nature, range, penetration and ionising power.</li>
  <li>I can complete alpha and beta decay equations and check both conservation rules.</li>
  <li>I can define half-life and calculate it from count-rate data, subtracting background.</li>
  <li>I can describe fission, a chain reaction and the roles of control rods and moderator.</li>
  <li>I can describe fusion, the conditions it needs and why it is hard to sustain.</li>
  <li>I can explain that both fission and fusion release energy from a change in mass.</li>
</ul>`,
};
