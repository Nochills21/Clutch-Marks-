// OxfordAQA International GCSE Physics 9203 — topic 3.4 Particle model of matter.
// Statements covered: 3.4.1 Kinetic theory, 3.4.2 Energy transfers and particle
// motion.
//
// Only two statements, so the note carries the whole explanation of why matter
// behaves as it does — density, the three states, internal energy, latent heat
// and gas pressure — and returns to the particle picture at every step.
module.exports = {
  topicSlug: "particle-model-of-matter",
  title: "IGCSE Physics (OxfordAQA): Particle Model of Matter",
  html: `<h2>Particle Model of Matter</h2>
<p>Almost everything in this topic is one idea used repeatedly: matter is made of particles that are in constant random motion, and the energy of that motion explains the state, the temperature, the pressure and the density of a substance. A solid holds its particles in fixed positions, a liquid lets them slide past one another, and a gas lets them fly apart until they collide with a wall. Once you can picture the particles, the equations stop being things to memorise and become descriptions of that picture. This note builds the model, then uses it to explain density, changes of state, internal energy, specific and latent heat, and gas pressure.</p>

<h3>3.4.1 Kinetic theory</h3>
<p>The kinetic theory of matter states that all matter consists of tiny particles in continuous random motion, and that the energy of this motion increases with temperature. The three states differ in how strongly the particles are held and how much energy they have:</p>
<div><table border="1">
  <tr><th>Property</th><th>Solid</th><th>Liquid</th><th>Gas</th></tr>
  <tr><td>Arrangement</td><td>Regular lattice, particles close together</td><td>Irregular, particles still close but free to slide</td><td>Far apart, random</td></tr>
  <tr><td>Motion</td><td>Vibrate about fixed positions</td><td>Move past one another</td><td>Move fast in straight lines until they collide</td></tr>
  <tr><td>Shape and volume</td><td>Fixed shape and volume</td><td>Fixed volume, takes the shape of the container</td><td>Fills the container; no fixed shape or volume</td></tr>
  <tr><td>Compressibility</td><td>Almost incompressible</td><td>Almost incompressible</td><td>Easily compressed, because of the empty space between particles</td></tr>
  <tr><td>Density</td><td>Highest</td><td>High</td><td>Lowest</td></tr>
  <tr><td>Diffusion</td><td>Very slow</td><td>Slow</td><td>Rapid</td></tr>
</table></div>
<p>Density is mass per unit volume, and it explains why a heavy-for-its-size object sinks while a large light one floats.</p>
<p>ρ = m ÷ V</p>
<p><em>Key:</em> ρ = density (kg/m³); m = mass (kg); V = volume (m³); 1 g/cm³ is 1000 kg/m³, so a conversion is usually needed.</p>
<p>Pressure in a gas comes from the collisions of its particles with the walls of the container. Each collision exerts a tiny force, and the total force spread over the wall's area is the pressure. Anything that increases the rate or the violence of those collisions increases the pressure: raising the temperature makes the particles move faster, and squeezing the gas into a smaller volume makes them hit the walls more often.</p>
<p>For a fixed mass of gas at constant temperature, pressure and volume are inversely proportional, so their product is constant.</p>
<p>p₁ V₁ = p₂ V₂</p>
<p><em>Key:</em> p₁ and p₂ = pressure before and after (Pa); V₁ and V₂ = volume before and after (m³); the equation holds only while the temperature and the amount of gas stay constant.</p>
<p>Brownian motion is the evidence for the model. Smoke particles seen through a microscope move in a zigzag, random way because they are being struck unevenly by much smaller air molecules that are themselves in random motion. The smoke particles are far too large to move like that on their own, so something invisible must be hitting them.</p>

<h3>3.4.2 Energy transfers and particle motion</h3>
<p>Internal energy is the total energy in the kinetic and potential stores of all the particles in a substance. Heating a substance transfers energy to its particles and increases its internal energy, and this can happen in two different ways with very different effects.</p>
<ul>
  <li>If the energy increases the kinetic energy of the particles, their average speed rises and the temperature rises with it.</li>
  <li>If the energy is used to overcome the forces holding the particles together, the arrangement changes and the substance changes state, but the temperature stays constant while the change is happening.</li>
</ul>
<p>That second case is why a mixture of ice and water sits at 0 °C until all the ice has melted. The energy supplied is going into breaking the bonds between particles rather than into making them move faster, so the thermometer does not move even though energy is arriving.</p>
<p>E = m L</p>
<p><em>Key:</em> E = energy transferred during the change of state (J); m = mass (kg); L = specific latent heat (J/kg), the energy needed to change the state of 1 kg without changing its temperature; the value is called the latent heat of fusion for melting and of vaporisation for boiling.</p>
<p>ΔE = m c Δθ</p>
<p><em>Key:</em> ΔE = energy transferred to raise the temperature (J); m = mass (kg); c = specific heat capacity (J/kg °C); Δθ = temperature change (°C).</p>
<p>The two equations apply to different parts of the same heating curve. On the sloping sections of a temperature-time graph, ΔE = m c Δθ describes the rise. On the flat sections, where the temperature is constant while the state changes, E = m L describes the energy going in. Reading a graph is therefore a matter of deciding which of the two is happening.</p>
<p>Absolute zero is −273 °C, the temperature at which particles have the least possible kinetic energy. It cannot be reached, and at that temperature a gas would theoretically have zero volume. Converting between kelvin and degrees Celsius needs only one step: T = θ + 273, where T is the temperature in kelvin and θ the temperature in degrees Celsius.</p>

<h3>Worked example: density of an irregular object</h3>
<p>A stone has a mass of 84 g. When it is lowered into a measuring cylinder the water level rises from 50 cm³ to 82 cm³. Calculate the density of the stone in g/cm³ and in kg/m³.</p>
<p>Volume of the stone = 82 − 50 = 32 cm³. ρ = m ÷ V = 84 ÷ 32 = 2.6 g/cm³, which is 2.6 × 1000 = 2600 kg/m³.</p>
<p><em>Key:</em> m = mass (g); V = volume displaced (cm³); 84 ÷ 32 = density (g/cm³); 1000 = the number of kilogrammes per cubic metre in one gramme per cubic centimetre.</p>
<p>The displacement method works because the stone takes the place of its own volume of water. It only fails for an object that floats, which needs a sinker, or one that absorbs water, which needs a waterproof coating.</p>

<h3>Worked example: heating ice to steam</h3>
<p>Calculate the energy needed to turn 0.40 kg of ice at 0 °C into water at 0 °C, taking the specific latent heat of fusion of water as 3.3 × 10⁵ J/kg.</p>
<p>E = m L = 0.40 × 3.3 × 10⁵ = 1.32 × 10⁵ J, or 132 kJ.</p>
<p><em>Key:</em> m = mass (kg); L = specific latent heat of fusion (J/kg); E = energy (J); 10⁵ means one hundred thousand.</p>
<p>Heating that same water from 0 °C to 100 °C would need ΔE = m c Δθ = 0.40 × 4200 × 100 = 1.68 × 10⁵ J. Boiling it away would need 0.40 × 2.3 × 10⁶ = 9.2 × 10⁵ J, which is several times more again: breaking the forces completely, as in boiling, costs much more than loosening them, as in melting.</p>

<h3>Worked example: compressing a gas</h3>
<p>A gas occupies 300 cm³ at a pressure of 100 kPa. It is compressed to 120 cm³ at constant temperature. Calculate the new pressure.</p>
<p>p₂ = p₁ V₁ ÷ V₂ = 100 × 300 ÷ 120 = 250 kPa.</p>
<p><em>Key:</em> p₁ = initial pressure (kPa); V₁ = initial volume (cm³); V₂ = final volume (cm³); p₂ = final pressure, in the same unit as p₁ because the volume units cancel.</p>
<p>The volume fell by a factor of 2.5, so the pressure rose by the same factor. Any consistent volume unit works in this equation, which is why cm³ is acceptable here while the density equation needs m³.</p>

<h3>Worked example: a heating curve</h3>
<p>A 0.50 kg block of a solid is heated at a steady rate of 200 W. Its temperature rises from 20 °C to 80 °C in 300 s and then stays constant for a further 600 s while it melts. Calculate the specific heat capacity of the solid and its specific latent heat of fusion.</p>
<p>Energy supplied while heating = P t = 200 × 300 = 60,000 J, so c = ΔE ÷ (m Δθ) = 60,000 ÷ (0.50 × 60) = 2000 J/kg °C. Energy supplied while melting = 200 × 600 = 120,000 J, so L = E ÷ m = 120,000 ÷ 0.50 = 2.4 × 10⁵ J/kg.</p>
<p><em>Key:</em> P = power (W); t = time (s); ΔE = energy supplied (J); m = mass (kg); Δθ = temperature rise (°C); c = specific heat capacity (J/kg °C); L = specific latent heat (J/kg).</p>
<p>The longer flat section than sloping section is the signature of latent heat being the larger quantity, and the ratio of the two energies is the ratio of the two constants for that mass. Reading the graph correctly is worth as many marks as the arithmetic.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying particles in a solid do not move. They vibrate about fixed positions.</li>
  <li>Describing a gas as having particles that "expand" when heated. The particles themselves do not change size; they move faster and spread further apart.</li>
  <li>Using E = m c Δθ during a change of state, where the temperature does not change and the latent heat equation applies instead.</li>
  <li>Mixing grammes and kilogrammes, which puts the density or the energy out by a factor of a thousand.</li>
  <li>Giving the density in g/cm³ when the question asks for kg/m³, or forgetting to convert.</li>
  <li>Thinking the temperature must rise whenever energy is supplied. During melting and boiling it does not.</li>
  <li>Using p₁ V₁ = p₂ V₂ when the temperature is changing; the equation only holds at constant temperature.</li>
  <li>Describing Brownian motion as the air molecules themselves being seen, when it is the much larger smoke particles that are observed.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>Explain, in terms of particles, why a gas can be compressed but a liquid cannot. <em>Answer:</em> A gas has large spaces between its particles, so they can be pushed closer together. In a liquid the particles are already touching, so there is almost no empty space to remove.</li>
  <li>A metal block has a mass of 2.0 kg and a volume of 2.5 × 10⁻⁴ m³. Calculate its density. <em>Answer:</em> ρ = m ÷ V = 2.0 ÷ 2.5 × 10⁻⁴ = 8000 kg/m³.</li>
  <li>Explain why the temperature of melting ice stays at 0 °C even though energy is being supplied. <em>Answer:</em> The energy is used to overcome the forces between the particles and change the state, not to increase their average kinetic energy, so the temperature does not rise until all the ice has melted.</li>
  <li>State what is meant by the specific latent heat of vaporisation. <em>Answer:</em> It is the energy needed per kilogramme, L = E ÷ m, to change a substance from liquid to gas at its boiling point without changing its temperature, so for a mass m the energy needed is E = m L.</li>
  <li>A gas at 120 kPa occupies 0.50 m³. It is allowed to expand to 1.5 m³ at constant temperature. Calculate the new pressure. <em>Answer:</em> p₂ = p₁ V₁ ÷ V₂ = 120 × 0.50 ÷ 1.5 = 40 kPa.</li>
  <li>Describe the motion of smoke particles seen in a microscope and explain it. <em>Answer:</em> They move randomly in a zigzag path because air molecules, which are too small to see, collide with them unevenly from all sides. This is evidence that air particles are in continuous random motion.</li>
  <li>Calculate the energy needed to raise the temperature of 0.25 kg of water by 40 °C, taking c as 4200 J/kg °C. <em>Answer:</em> ΔE = m c Δθ = 0.25 × 4200 × 40 = 42,000 J.</li>
  <li>Explain why a pressurised gas cylinder becomes warm when it is filled quickly. <em>Answer:</em> The gas is compressed quickly, so work is done on it and its particles gain kinetic energy, raising the temperature. In a slow fill the energy is transferred to the surroundings as it happens.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can describe the arrangement, motion and properties of particles in solids, liquids and gases.</li>
  <li>I can calculate density and convert between g/cm³ and kg/m³.</li>
  <li>I can explain gas pressure in terms of collisions with the container walls.</li>
  <li>I can use p₁ V₁ = p₂ V₂ at constant temperature.</li>
  <li>I can define internal energy and explain the difference between heating that raises temperature and heating that changes state.</li>
  <li>I can use E = m L and ΔE = m c Δθ, and decide which one a section of a heating curve needs.</li>
  <li>I can explain Brownian motion as evidence for random particle motion.</li>
  <li>I can convert between degrees Celsius and kelvin and explain absolute zero.</li>
</ul>`,
};
