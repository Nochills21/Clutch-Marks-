/**
 * Edexcel International A Level Physics (YPH01) — A2 notes.
 * Units: WPH14 (Further Mechanics, Fields and Particles),
 * WPH15 (Thermodynamics, Radiation, Oscillations and Cosmology),
 * WPH16 (Practical Skills in Physics II).
 */
module.exports = [
  {
    topicSlug: "further-mechanics-and-fields",
    title: "A2 Physics (Edexcel): Further Mechanics and Fields",
    html: `
<h2>A2 Level Physics (Edexcel): Further Mechanics, Fields and Particles</h2>
<p>Edexcel International A Level Physics (YPH01) Further Mechanics, Fields and Particles, unit WPH14, is worth 80 marks and 20% of the International A Level. It covers circular motion, electric and magnetic fields, electromagnetic induction, and the physics of nuclei and particles. The unit is unified by the idea of a field: a region where a force acts, described by a strength and a potential. This note derives each relationship, shows the vector directions, works numerical examples, and ends with exam-style questions.</p>

<h3>What WPH14 asks of you</h3>
<p>The specification expects you to describe motion in a circle, calculate centripetal force and acceleration, and apply field concepts to charges, currents and nuclei. The particle-physics content is mostly bookwork plus conservation laws, so precise definitions and balanced equations earn marks quickly. The paper also expects you to combine topics, for example a charged particle accelerated by an electric field and then deflected by a magnetic field.</p>
<ul>
<li>Use angular velocity, centripetal acceleration and centripetal force, including vertical circles and banked tracks.</li>
<li>Apply Coulomb's law, electric field strength and electric potential to point charges and uniform fields.</li>
<li>Calculate the force on a current-carrying conductor and on a moving charge in a magnetic field.</li>
<li>Describe the motion of a charged particle in a uniform magnetic field and its applications.</li>
<li>Apply Faraday's and Lenz's laws to changing flux, including motional EMF and transformers.</li>
<li>Describe nuclear structure, the strong force, and the evidence from alpha-particle scattering.</li>
<li>Use the quark model and conservation laws to explain particle interactions and beta decay.</li>
<li>Calculate mass defect, binding energy and photon energy, and use the de Broglie wavelength.</li>
</ul>

<h3>Circular motion</h3>
<p>An object moving in a circle at constant speed has a changing velocity because its direction changes, so it is accelerating. The angular velocity is &omega; = 2&pi;/T = 2&pi;f, measured in rad s<sup>&minus;1</sup>. The linear speed is v = &omega;r, and the centripetal acceleration is a = v&sup2;/r = &omega;&sup2;r, directed towards the centre of the circle. The centripetal force is F = mv&sup2;/r = m&omega;&sup2;r; it is the resultant of the real forces, not an extra force to add to them.</p>
<p>For a car of mass 1200 kg rounding a bend of radius 50 m at 15 m s<sup>&minus;1</sup>, the centripetal force is 1200 &times; 225/50 = 5400 N. On a flat road this force is provided by friction; on a banked track, the horizontal component of the normal reaction helps. If the required force exceeds the maximum friction, the car skids. The same calculation applies to a satellite, where gravity provides the centripetal force, and to a conical pendulum, where the horizontal component of tension does.</p>
<p>In a vertical circle, the tension and weight both act along the radius, so the resultant depends on the position. At the top, T + mg = mv&sup2;/r; at the bottom, T &minus; mg = mv&sup2;/r. The minimum speed at the top for a string to stay taut is &radic;(gr), because the tension cannot be negative. For a roller coaster, the normal reaction replaces the tension, and the same condition determines whether the car leaves the track.</p>
<p>Angular velocity is useful when the period is known. A centrifuge spinning at 6000 revolutions per minute has f = 100 Hz and &omega; = 628 rad s<sup>&minus;1</sup>. A point 0.10 m from the axis has speed 62.8 m s<sup>&minus;1</sup> and acceleration 3.95 &times; 10<sup>4</sup> m s<sup>&minus;2</sup>, about 4000g. The acceleration grows with the radius, which is why the outer part of a centrifuge separates more strongly.</p>

<h3>Electric fields</h3>
<p>Coulomb's law gives the force between two point charges: F = Qq/(4&pi;&epsilon;<sub>0</sub>r&sup2;), where 1/(4&pi;&epsilon;<sub>0</sub>) = 8.99 &times; 10<sup>9</sup> N m&sup2; C<sup>&minus;2</sup>. The force is attractive for opposite charges and repulsive for like charges, and it acts along the line joining them. The electric field strength is force per unit positive charge, E = F/q, with units N C<sup>&minus;1</sup> or V m<sup>&minus;1</sup>. For a point charge, E = Q/(4&pi;&epsilon;<sub>0</sub>r&sup2;).</p>
<p>In a uniform field between parallel plates, E = V/d, where V is the potential difference and d the separation. The field lines are parallel and equally spaced. A charged particle in a uniform field experiences a constant force qE, so its acceleration is qE/m. A particle entering perpendicular to the field follows a parabolic path, like a projectile: the component of velocity along the field changes, while the perpendicular component stays constant.</p>
<p>The electric potential at a point is the work done per unit positive charge in bringing a test charge from infinity to that point. For a point charge, V = Q/(4&pi;&epsilon;<sub>0</sub>r), and the potential is zero at infinity. Potential is a scalar, so potentials add algebraically; field strength is the negative gradient of potential, E = &minus;dV/dr. The work done moving a charge through a potential difference is W = qV, and an electron accelerated through 200 V gains 200 eV = 3.2 &times; 10<sup>&minus;17</sup> J.</p>
<p>Field lines point in the direction of the force on a positive charge, from positive to negative. Equipotential surfaces are perpendicular to the field lines, and no work is done moving along an equipotential. The potential difference between two points is the work done per unit charge moving between them. These ideas explain the electron gun, the parallel-plate capacitor, and the deflection plates in an oscilloscope.</p>

<h3>Magnetic fields</h3>
<p>A current-carrying conductor in a magnetic field experiences a force F = BIL sin &theta;, where &theta; is the angle between the current and the field. The force is greatest when the current is perpendicular to the field and zero when it is parallel. The direction is given by Fleming's left-hand rule: first finger field, second finger current, thumb force. For a moving charge, the force is F = qvB sin &theta;; for a positive charge, the current direction is the direction of motion.</p>
<p>A charged particle moving perpendicular to a uniform magnetic field follows a circular path because the force is always perpendicular to the velocity. The magnetic force provides the centripetal force: qvB = mv&sup2;/r, so r = mv/(qB). The period is T = 2&pi;m/(qB), independent of speed for non-relativistic particles. This is the principle of the cyclotron and the mass spectrometer, where particles of different mass-to-charge ratio follow different radii.</p>
<p>For a proton of mass 1.67 &times; 10<sup>&minus;27</sup> kg moving at 2.0 &times; 10<sup>6</sup> m s<sup>&minus;1</sup> in a 0.50 T field, the radius is (1.67 &times; 10<sup>&minus;27</sup> &times; 2.0 &times; 10<sup>6</sup>)/(1.60 &times; 10<sup>&minus;19</sup> &times; 0.50) = 4.18 &times; 10<sup>&minus;2</sup> m. An electron with the same speed would have a much smaller radius because its mass is smaller. The direction of curvature reverses for a negative charge.</p>
<p>A magnetic field does no work on a charged particle because the force is always perpendicular to the velocity. The speed and kinetic energy therefore stay constant; only the direction changes. This is why a magnetic field is used to bend beams without changing their energy, while an electric field can accelerate or decelerate them. In a velocity selector, crossed electric and magnetic fields allow only particles with v = E/B to pass undeflected.</p>

<h3>Electromagnetic induction</h3>
<p>Magnetic flux is &Phi; = BA cos &theta;, where &theta; is the angle between the field and the normal to the area. The unit is the weber. Faraday's law says the induced EMF is proportional to the rate of change of flux linkage: &epsilon; = &minus;N d&Phi;/dt, where N is the number of turns. Lenz's law gives the minus sign: the induced current opposes the change that produced it, which is a statement of conservation of energy.</p>
<p>A conductor of length L moving at speed v perpendicular to a magnetic field has a motional EMF &epsilon; = BLv. The free charges experience a magnetic force, which separates them until the electric field balances the magnetic force. If the conductor is part of a complete circuit, a current flows and the induced current experiences a force opposing the motion. This is the basis of the generator and the eddy-current brake.</p>
<p>A transformer changes an alternating voltage using mutual induction. For an ideal transformer, V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub>, and the power is conserved, so V<sub>p</sub>I<sub>p</sub> = V<sub>s</sub>I<sub>s</sub>. A step-up transformer increases voltage and decreases current; a step-down transformer does the reverse. Real transformers lose energy through resistance, eddy currents and flux leakage, so their efficiency is less than 100%.</p>
<p>The direction of the induced current is found from Lenz's law, not from a separate rule. If a magnet approaches a coil, the induced current creates a field that repels the magnet; if the magnet moves away, the induced current attracts it. The induced EMF is largest when the flux changes fastest, which is why a quickly moved magnet produces a larger deflection than a slowly moved one.</p>

<h3>Nuclear structure and the strong force</h3>
<p>A nucleus contains protons and neutrons, collectively nucleons. The proton number Z determines the element; the nucleon number A determines the isotope. Isotopes have the same Z but different A. The nuclear radius is approximately R = R<sub>0</sub>A<sup>1/3</sup>, with R<sub>0</sub> about 1.2 fm, so the volume is proportional to A and the density is roughly constant at about 2.3 &times; 10<sup>17</sup> kg m<sup>&minus;3</sup>.</p>
<p>The strong nuclear force binds nucleons together. It is attractive between about 0.5 fm and 3 fm, strongly repulsive below about 0.5 fm, and negligible beyond a few fm. It acts equally between protons and neutrons and is much stronger than the electrostatic repulsion between protons. The balance between the strong attraction and the Coulomb repulsion explains why heavy nuclei need more neutrons and why very heavy nuclei can fission.</p>
<p>Alpha-particle scattering provided evidence for the nuclear model. Most alpha particles passed straight through a thin gold foil, but a small fraction were deflected through large angles. This showed that the positive charge and most of the mass are concentrated in a tiny nucleus, with the electrons occupying the much larger space around it. The experiment cannot be explained by a uniform distribution of charge.</p>
<p>Nuclear equations conserve charge and nucleon number. In alpha decay, the nucleus loses two protons and two neutrons, so Z falls by 2 and A falls by 4. In beta-minus decay, a neutron becomes a proton, so Z rises by 1 and A is unchanged. Gamma emission changes neither Z nor A; it releases excess energy. The emitted particles carry away momentum and energy, which is why the parent and daughter recoil.</p>

<h3>Particles, quarks and energy</h3>
<p>Hadrons are particles that feel the strong force; they are made of quarks. Baryons, such as protons and neutrons, contain three quarks, and mesons contain a quark and an antiquark. Leptons do not feel the strong force; the electron, the muon and their neutrinos are leptons. The proton is uud, with charge +2/3 + 2/3 &minus; 1/3 = +1; the neutron is udd, with charge +2/3 &minus; 1/3 &minus; 1/3 = 0.</p>
<p>In beta-minus decay, a down quark changes into an up quark, emitting an electron and an antineutrino: d &rarr; u + e<sup>&minus;</sup> + &nu;&#772;<sub>e</sub>. In beta-plus decay, an up quark changes into a down quark, emitting a positron and a neutrino: u &rarr; d + e<sup>+</sup> + &nu;<sub>e</sub>. Charge, baryon number and lepton number are conserved in every interaction. The neutrino was postulated to explain the missing energy and momentum in beta decay.</p>
<p>The mass defect of a nucleus is the difference between the mass of its separate nucleons and the mass of the nucleus. The binding energy is &Delta;E = &Delta;m c&sup2;, and the binding energy per nucleon is a measure of stability. The curve of binding energy per nucleon peaks near iron, so fusion of light nuclei and fission of heavy nuclei both release energy. The energy released in a reaction is the difference between the total mass before and after, multiplied by c&sup2;.</p>
<p>The photon model describes electromagnetic radiation as packets of energy E = hf = hc/&lambda;. The photoelectric effect shows that light delivers energy in quanta: no electrons are emitted below a threshold frequency, and the maximum kinetic energy depends on frequency, not intensity. The de Broglie wavelength is &lambda; = h/p, which gives matter wave behaviour and explains electron diffraction. These two ideas link the particle and wave descriptions of light and matter.</p>

<h3>Worked example: a bend, a field and a particle</h3>
<p><strong>Question:</strong> (a) A car of mass 1200 kg rounds a bend of radius 50 m at 15 m s<sup>&minus;1</sup>. Find the centripetal force. (b) Two point charges of +2.0 &mu;C and +3.0 &mu;C are 0.10 m apart. Find the force between them. (c) An electron is accelerated from rest through 200 V. Find its kinetic energy and speed. (d) A proton moves at 2.0 &times; 10<sup>6</sup> m s<sup>&minus;1</sup> perpendicular to a 0.50 T field. Find the radius of its path.</p>
<p><strong>Part (a):</strong> F = mv&sup2;/r = 1200 &times; 15&sup2;/50 = 1200 &times; 225/50 = 5400 N. The force is directed towards the centre of the bend and is provided by friction between the tyres and the road.</p>
<p><strong>Part (b):</strong> F = (8.99 &times; 10<sup>9</sup>)(2.0 &times; 10<sup>&minus;6</sup>)(3.0 &times; 10<sup>&minus;6</sup>)/(0.10)&sup2; = 5.39 N. The force is repulsive because both charges are positive. Doubling the separation would reduce the force to one quarter.</p>
<p><strong>Part (c):</strong> The energy gained is qV = 1.60 &times; 10<sup>&minus;19</sup> &times; 200 = 3.20 &times; 10<sup>&minus;17</sup> J, which is 200 eV. Then &frac12;mv&sup2; = 3.20 &times; 10<sup>&minus;17</sup>, so v = &radic;(2 &times; 3.20 &times; 10<sup>&minus;17</sup>/9.11 &times; 10<sup>&minus;31</sup>) = 8.38 &times; 10<sup>6</sup> m s<sup>&minus;1</sup>. This is about 3% of the speed of light, so a non-relativistic calculation is acceptable.</p>
<p><strong>Part (d):</strong> r = mv/(qB) = (1.67 &times; 10<sup>&minus;27</sup> &times; 2.0 &times; 10<sup>6</sup>)/(1.60 &times; 10<sup>&minus;19</sup> &times; 0.50) = 4.18 &times; 10<sup>&minus;2</sup> m, or 4.2 cm. The magnetic force is perpendicular to the velocity, so the speed remains constant.</p>

<h3>Common mistakes</h3>
<ul>
<li>Treating centripetal force as an extra force rather than the resultant of the real forces.</li>
<li>Using the speed instead of the velocity, or forgetting that the acceleration points towards the centre.</li>
<li>Using the diameter instead of the radius in Coulomb's law or circular motion.</li>
<li>Forgetting that electric potential is a scalar and adding it as a vector.</li>
<li>Using the wrong sign for the charge when finding the direction of a magnetic force.</li>
<li>Assuming a magnetic field changes the speed of a charged particle; it only changes direction.</li>
<li>Omitting the minus sign in Faraday's law or misapplying Lenz's law.</li>
<li>Using the mass number as the proton number, or failing to balance a nuclear equation.</li>
<li>Adding masses instead of subtracting them when finding a mass defect.</li>
<li>Confusing the photon energy hf with the kinetic energy of the emitted electron in the photoelectric effect.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A satellite orbits at radius 7.0 &times; 10<sup>6</sup> m from the centre of the Earth. Find its speed, taking GM = 3.99 &times; 10<sup>14</sup> m&sup3; s<sup>&minus;2</sup>.</p>
<p><strong>Answer:</strong> Gravity provides the centripetal force: GMm/r&sup2; = mv&sup2;/r, so v = &radic;(GM/r) = &radic;(3.99 &times; 10<sup>14</sup>/7.0 &times; 10<sup>6</sup>) = 7.55 &times; 10<sup>3</sup> m s<sup>&minus;1</sup>.</p>
<p><strong>Question 2:</strong> A wire of length 0.20 m carries a current of 3.0 A perpendicular to a 0.40 T field. Find the force.</p>
<p><strong>Answer:</strong> F = BIL = 0.40 &times; 3.0 &times; 0.20 = 0.24 N. The force is perpendicular to both the current and the field.</p>
<p><strong>Question 3:</strong> A coil of 50 turns and area 0.020 m&sup2; is in a field of 0.30 T. The field is reduced to zero in 0.10 s. Find the average induced EMF.</p>
<p><strong>Answer:</strong> &Delta;&Phi; = 0.30 &times; 0.020 = 6.0 &times; 10<sup>&minus;3</sup> Wb. &epsilon; = N&Delta;&Phi;/&Delta;t = 50 &times; 6.0 &times; 10<sup>&minus;3</sup>/0.10 = 3.0 V. The direction opposes the change.</p>
<p><strong>Question 4:</strong> A nucleus of mass 4.0026 u is formed from two protons and two neutrons. Taking the mass of a proton as 1.0073 u and a neutron as 1.0087 u, find the mass defect and binding energy. Use 1 u = 931.5 MeV.</p>
<p><strong>Answer:</strong> The separate nucleon mass is 2(1.0073) + 2(1.0087) = 4.0320 u. The mass defect is 4.0320 &minus; 4.0026 = 0.0294 u, so the binding energy is 0.0294 &times; 931.5 = 27.4 MeV.</p>
<p><strong>Question 5:</strong> Light of wavelength 500 nm strikes a surface with work function 2.0 eV. Find the maximum kinetic energy of the emitted electrons.</p>
<p><strong>Answer:</strong> Photon energy E = hc/&lambda; = (6.63 &times; 10<sup>&minus;34</sup>)(3.00 &times; 10<sup>8</sup>)/(500 &times; 10<sup>&minus;9</sup>) = 3.98 &times; 10<sup>&minus;19</sup> J = 2.49 eV. The maximum kinetic energy is 2.49 &minus; 2.0 = 0.49 eV.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw the field lines and the force directions for every problem before calculating. For circular motion, label the centre and write the resultant force equation; for fields, decide whether the quantity is a vector or a scalar. Learn the particle-physics conservation laws by writing balanced equations rather than memorising lists. For induction, always state the change, the induced effect and the opposing direction. Finish with a timed paper and check the powers of ten, which carry most of the avoidable errors.</p>
`,
  },
  {
    topicSlug: "thermodynamics-and-cosmology",
    title: "A2 Physics (Edexcel): Thermodynamics and Cosmology",
    html: `
<h2>A2 Level Physics (Edexcel): Thermodynamics, Radiation, Oscillations and Cosmology</h2>
<p>Edexcel International A Level Physics (YPH01) Thermodynamics, Radiation, Oscillations and Cosmology, unit WPH15, is worth 80 marks and 20% of the International A Level. It covers thermal energy and ideal gases, radioactive decay, simple harmonic motion, gravitational fields, and the expanding universe. The unit moves between the very small and the very large, but the methods repeat: define the model, write the conservation equation, and interpret the graph. This note builds each topic from its assumptions and works numerical examples with units.</p>

<h3>What WPH15 asks of you</h3>
<p>The specification expects you to use specific heat and latent heat, the ideal gas equation, exponential decay, the equations of simple harmonic motion, Newton's law of gravitation and Hubble's law. You should be able to derive the period of a mass-spring system, explain damping and resonance, and describe the evidence for the Big Bang. Questions often ask for an explanation of a graph or a judgement about a model, not just a number.</p>
<ul>
<li>Calculate thermal energy changes using specific heat capacity and specific latent heat.</li>
<li>Use the ideal gas equation and the kinetic theory of gases.</li>
<li>Describe radioactive decay, use the decay constant and half-life, and balance nuclear equations.</li>
<li>Apply the equations of simple harmonic motion to springs and pendulums.</li>
<li>Explain energy interchange, damping and resonance in oscillating systems.</li>
<li>Use Newton's law of gravitation, gravitational field strength and potential.</li>
<li>Calculate orbital speed, period and escape velocity.</li>
<li>Use Hubble's law and redshift to describe the expansion of the universe and its evidence.</li>
</ul>

<h3>Thermal energy and ideal gases</h3>
<p>The specific heat capacity c is the energy needed to raise the temperature of 1 kg of a substance by 1 K: Q = mc&Delta;T. The specific latent heat L is the energy needed to change the state of 1 kg of a substance without changing its temperature: Q = mL. For water, c is about 4200 J kg<sup>&minus;1</sup> K<sup>&minus;1</sup> and the latent heat of vaporisation is about 2.26 &times; 10<sup>6</sup> J kg<sup>&minus;1</sup>. Heating 0.50 kg of water from 20 &deg;C to 80 &deg;C takes 0.50 &times; 4200 &times; 60 = 126 kJ.</p>
<p>During a change of state, the energy supplied breaks intermolecular bonds rather than increasing the kinetic energy, so the temperature stays constant. The internal energy of a system is the sum of the random kinetic and potential energies of its particles. For an ideal gas, the potential energy is zero, so the internal energy depends only on the kinetic energy and therefore only on temperature.</p>
<p>The ideal gas equation is pV = nRT, where n is the number of moles and R = 8.31 J mol<sup>&minus;1</sup> K<sup>&minus;1</sup>. It can also be written pV = NkT, where N is the number of molecules and k = 1.38 &times; 10<sup>&minus;23</sup> J K<sup>&minus;1</sup>. Temperature must be in kelvin, and pressure in pascals. For a fixed mass of gas, p<sub>1</sub>V<sub>1</sub>/T<sub>1</sub> = p<sub>2</sub>V<sub>2</sub>/T<sub>2</sub>, which combines Boyle's, Charles's and pressure laws.</p>
<p>Kinetic theory gives pV = (1/3)Nm&lt;c&sup2;&gt;, where &lt;c&sup2;&gt; is the mean square speed of the molecules. Comparing with pV = NkT gives the average kinetic energy of a molecule as (3/2)kT. The root-mean-square speed is &radic;&lt;c&sup2;&gt;, and it increases with temperature. Lighter molecules move faster at the same temperature, which is why hydrogen escapes from the atmosphere more readily than oxygen.</p>

<h3>Radioactive decay</h3>
<p>Radioactive decay is random and spontaneous: you cannot predict which nucleus will decay next, or when, but the decay rate of a large sample is predictable. The activity A is the number of decays per second, measured in becquerels. The decay constant &lambda; is the probability of decay per nucleus per unit time, and A = &lambda;N, where N is the number of undecayed nuclei.</p>
<p>The number of nuclei falls exponentially: N = N<sub>0</sub>e<sup>&minus;&lambda;t</sup>, and the activity follows the same law, A = A<sub>0</sub>e<sup>&minus;&lambda;t</sup>. The half-life is the time for half the nuclei to decay, and it is related to the decay constant by t<sub>&frac12;</sub> = ln 2/&lambda;. A short half-life means a large decay constant and a high activity for a given number of nuclei.</p>
<p>Carbon-14 dating uses the known half-life of carbon-14 (5730 years) and the fact that living organisms exchange carbon with the atmosphere until they die. After death, the carbon-14 decays without replacement, so the ratio of carbon-14 to carbon-12 falls. The age follows from the activity ratio: t = (1/&lambda;)ln(A<sub>0</sub>/A). The method is reliable only for a few half-lives, because the remaining activity becomes too small to measure accurately.</p>
<p>Nuclear equations conserve charge and nucleon number. Alpha decay reduces Z by 2 and A by 4; beta-minus decay raises Z by 1 and leaves A unchanged; gamma emission changes neither. The decay series continues until a stable nucleus is reached. The energy released appears as the kinetic energy of the emitted particle and the recoiling daughter nucleus, and can be found from the mass difference using E = mc&sup2;.</p>

<h3>Simple harmonic motion</h3>
<p>Simple harmonic motion is oscillation in which the acceleration is proportional to the displacement from equilibrium and directed towards it: a = &minus;&omega;&sup2;x. The angular frequency is &omega; = 2&pi;/T = 2&pi;f. The displacement is x = A cos(&omega;t) if the oscillation starts at maximum displacement, or x = A sin(&omega;t) if it starts at equilibrium. The velocity is v = &plusmn;&omega;&radic;(A&sup2; &minus; x&sup2;), and the maximum speed is &omega;A at the equilibrium position.</p>
<p>The acceleration is maximum at the extremes and zero at equilibrium, while the speed is maximum at equilibrium and zero at the extremes. The graphs of displacement, velocity and acceleration against time are sinusoidal, with velocity leading displacement by &pi;/2 and acceleration leading velocity by &pi;/2. The kinetic energy is &frac12;m&omega;&sup2;(A&sup2; &minus; x&sup2;), and the potential energy is &frac12;m&omega;&sup2;x&sup2;; their sum is constant at &frac12;m&omega;&sup2;A&sup2;.</p>
<p>A mass on a spring obeys F = &minus;kx, so a = &minus;(k/m)x and &omega; = &radic;(k/m), giving T = 2&pi;&radic;(m/k). A simple pendulum has T = 2&pi;&radic;(l/g) for small oscillations, because the restoring force is approximately &minus;(mg/l)x. The period of a pendulum is independent of mass and amplitude for small angles; the approximation fails as the amplitude grows.</p>
<p>Damping removes energy from an oscillating system, so the amplitude decreases over time. Light damping reduces the amplitude gradually; critical damping returns the system to equilibrium in the shortest time without overshooting; heavy damping returns it slowly without oscillation. Resonance occurs when the driving frequency equals the natural frequency, producing a maximum amplitude. The sharpness of the resonance increases as damping decreases, which is why a lightly damped bridge can oscillate dangerously.</p>

<h3>Gravitational fields</h3>
<p>Newton's law of gravitation gives the force between two point masses: F = GMm/r&sup2;, where G = 6.67 &times; 10<sup>&minus;11</sup> N m&sup2; kg<sup>&minus;2</sup>. The gravitational field strength is force per unit mass, g = F/m = GM/r&sup2;. Near the Earth's surface, g is approximately constant at 9.81 N kg<sup>&minus;1</sup>; far from the Earth, it falls as 1/r&sup2;.</p>
<p>The gravitational potential at a point is the work done per unit mass in bringing a test mass from infinity to that point: V = &minus;GM/r. The potential is negative because gravity is attractive, and it is zero at infinity. The potential energy of a mass m is U = mV = &minus;GMm/r. The field strength is the negative gradient of the potential, g = &minus;dV/dr.</p>
<p>A satellite in a circular orbit has gravity as its centripetal force: GMm/r&sup2; = mv&sup2;/r, so v = &radic;(GM/r). The orbital period follows from T = 2&pi;r/v, giving T&sup2; = (4&pi;&sup2;/GM)r&sup3;, which is Kepler's third law. A geostationary satellite has a period of 24 hours and orbits above the equator in the same direction as the Earth's rotation, so it stays above the same point.</p>
<p>The escape velocity is the minimum speed needed to escape from a gravitational field to infinity, found by setting the kinetic energy equal to the magnitude of the potential energy: &frac12;mv&sup2; = GMm/r, so v = &radic;(2GM/r). For the Earth, this is about 11.2 km s<sup>&minus;1</sup>. The escape velocity does not depend on the mass of the escaping object, only on the mass and radius of the body.</p>

<h3>Cosmology</h3>
<p>The universe is expanding. Hubble observed that the redshift of distant galaxies is proportional to their distance: v = H<sub>0</sub>d, where H<sub>0</sub> is the Hubble constant, about 70 km s<sup>&minus;1</sup> Mpc<sup>&minus;1</sup>. The redshift is a Doppler-like stretching of wavelengths, z = &Delta;&lambda;/&lambda;, and for speeds much less than c, v &asymp; cz. The expansion is not galaxies moving through space but space itself stretching between them.</p>
<p>The reciprocal of the Hubble constant gives an estimate of the age of the universe, about 1/H<sub>0</sub>. Converting 70 km s<sup>&minus;1</sup> Mpc<sup>&minus;1</sup> to SI and inverting gives approximately 4.4 &times; 10<sup>17</sup> s, or 14 billion years. This estimate assumes a constant expansion rate; the actual age depends on how the rate has changed, which is one reason the measurement of H<sub>0</sub> matters.</p>
<p>The cosmic microwave background is radiation left over from the early, hot universe. It has a nearly perfect black-body spectrum at about 2.7 K, with small temperature fluctuations that seeded the formation of galaxies. Its existence and uniformity support the Big Bang model, and the fluctuations match the predictions of structure formation. The abundance of light elements, such as hydrogen, helium and lithium, is another piece of evidence.</p>
<p>The universe appears to contain more mass than the visible matter, inferred from galactic rotation curves and gravitational lensing. This dark matter does not emit light but affects motion. The expansion is also accelerating, inferred from distant supernovae, which requires a dark energy component. Together, dark matter and dark energy make up most of the energy content of the universe, and their nature is still unknown.</p>

<h3>Worked example: heat, decay, oscillation and orbit</h3>
<p><strong>Question:</strong> (a) How much energy is needed to heat 0.50 kg of water from 20 &deg;C to 80 &deg;C? (b) A sample has a half-life of 10 days and an initial activity of 800 Bq. Find the activity after 30 days and the decay constant. (c) A mass of 0.20 kg on a spring of constant 5.0 N m<sup>&minus;1</sup> oscillates with amplitude 0.10 m. Find the period, maximum speed and total energy. (d) Find the orbital speed of a satellite at 7.0 &times; 10<sup>6</sup> m from the Earth's centre, with GM = 3.99 &times; 10<sup>14</sup> m&sup3; s<sup>&minus;2</sup>.</p>
<p><strong>Part (a):</strong> Q = mc&Delta;T = 0.50 &times; 4200 &times; 60 = 1.26 &times; 10<sup>5</sup> J, or 126 kJ. This assumes no energy is lost to the surroundings and the specific heat capacity is constant over the range.</p>
<p><strong>Part (b):</strong> After 30 days, three half-lives have passed, so the activity is 800/2&sup3; = 100 Bq. The decay constant is &lambda; = ln 2/t<sub>&frac12;</sub> = 0.693/(10 &times; 24 &times; 3600) = 8.02 &times; 10<sup>&minus;7</sup> s<sup>&minus;1</sup>. The exponential law gives the same result: A = 800e<sup>&minus;&lambda;t</sup>.</p>
<p><strong>Part (c):</strong> &omega; = &radic;(k/m) = &radic;(5.0/0.20) = 5.0 rad s<sup>&minus;1</sup>, so T = 2&pi;/&omega; = 1.26 s. The maximum speed is &omega;A = 0.50 m s<sup>&minus;1</sup>, and the total energy is &frac12;m&omega;&sup2;A&sup2; = &frac12; &times; 0.20 &times; 25 &times; 0.010 = 0.025 J.</p>
<p><strong>Part (d):</strong> v = &radic;(GM/r) = &radic;(3.99 &times; 10<sup>14</sup>/7.0 &times; 10<sup>6</sup>) = &radic;(5.70 &times; 10<sup>7</sup>) = 7.55 &times; 10<sup>3</sup> m s<sup>&minus;1</sup>. The period is 2&pi;r/v = 5.82 &times; 10<sup>3</sup> s, about 97 minutes.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using degrees Celsius instead of kelvin in the ideal gas equation.</li>
<li>Forgetting that temperature stays constant during a change of state.</li>
<li>Confusing specific heat capacity with specific latent heat, or using the wrong units.</li>
<li>Using the half-life as the decay constant, or forgetting to convert years to seconds.</li>
<li>Treating radioactive decay as predictable for a single nucleus.</li>
<li>Using the amplitude instead of the displacement in the SHM acceleration equation.</li>
<li>Assuming the period of a pendulum depends on mass or, for large angles, on the small-angle formula.</li>
<li>Forgetting the negative sign in gravitational potential, or adding potentials as vectors.</li>
<li>Using the Earth's radius instead of the orbital radius from the centre.</li>
<li>Quoting the age of the universe from 1/H<sub>0</sub> without converting the units of H<sub>0</sub>.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A gas occupies 2.0 &times; 10<sup>&minus;3</sup> m&sup3; at 300 K and 1.0 &times; 10<sup>5</sup> Pa. Find the number of moles.</p>
<p><strong>Answer:</strong> n = pV/(RT) = (1.0 &times; 10<sup>5</sup> &times; 2.0 &times; 10<sup>&minus;3</sup>)/(8.31 &times; 300) = 0.080 mol.</p>
<p><strong>Question 2:</strong> A radioactive sample has a decay constant of 0.050 s<sup>&minus;1</sup>. Find its half-life.</p>
<p><strong>Answer:</strong> t<sub>&frac12;</sub> = ln 2/&lambda; = 0.693/0.050 = 13.9 s. The activity falls to half every 13.9 s.</p>
<p><strong>Question 3:</strong> A simple pendulum has a length of 1.0 m. Find its period and frequency, taking g = 9.81 m s<sup>&minus;2</sup>.</p>
<p><strong>Answer:</strong> T = 2&pi;&radic;(l/g) = 2&pi;&radic;(1.0/9.81) = 2.01 s. The frequency is 1/T = 0.498 Hz.</p>
<p><strong>Question 4:</strong> Find the gravitational field strength at a height of 3.6 &times; 10<sup>7</sup> m above the Earth's surface. Take GM = 3.99 &times; 10<sup>14</sup> m&sup3; s<sup>&minus;2</sup> and the Earth's radius as 6.4 &times; 10<sup>6</sup> m.</p>
<p><strong>Answer:</strong> r = 3.6 &times; 10<sup>7</sup> + 6.4 &times; 10<sup>6</sup> = 4.24 &times; 10<sup>7</sup> m. g = GM/r&sup2; = 3.99 &times; 10<sup>14</sup>/(4.24 &times; 10<sup>7</sup>)&sup2; = 0.222 N kg<sup>&minus;1</sup>.</p>
<p><strong>Question 5:</strong> A galaxy is at a distance of 100 Mpc. Taking H<sub>0</sub> = 70 km s<sup>&minus;1</sup> Mpc<sup>&minus;1</sup>, find its recession speed.</p>
<p><strong>Answer:</strong> v = H<sub>0</sub>d = 70 &times; 100 = 7000 km s<sup>&minus;1</sup>, or 7.0 &times; 10<sup>6</sup> m s<sup>&minus;1</sup>. This is about 2.3% of the speed of light.</p>

<h3>Revision routine that moves the grade</h3>
<p>Make a formula sheet that states the conditions for each equation, then use it to annotate past-paper questions. For thermal questions, check the units and whether a change of state is involved. For decay, convert half-lives to seconds before using &lambda;. For SHM, sketch the displacement, velocity and acceleration graphs together; for gravitation, always measure r from the centre. Finish with a timed paper and explain every graph in words, because the explanation is where the marks are lost.</p>
`,
  },
  {
    topicSlug: "practical-skills-2",
    title: "A2 Physics (Edexcel): Practical Skills II",
    html: `
<h2>A2 Level Physics (Edexcel): Practical Skills in Physics II</h2>
<p>Edexcel International A Level Physics (YPH01) Practical Skills in Physics II, unit WPH16, is worth 50 marks and 12.5% of the International A Level. It is a written paper about planning, measuring, analysing and evaluating experiments at A2 standard. The questions are longer than at AS: you may be asked to design a procedure, justify an instrument, derive a graph, propagate an uncertainty through a multi-step calculation, and judge whether a conclusion is supported. This note sets out the routines and applies them to the A2 core practicals.</p>

<h3>What WPH16 asks of you</h3>
<p>The specification expects independent thinking rather than recall of a fixed method. You should be able to turn a physical relationship into a straight-line graph, identify the variables that must be controlled, and explain how each source of error affects the final result. The evaluation marks reward specific, realistic improvements; "repeat the experiment" without a reason earns little.</p>
<ul>
<li>Plan an experiment with independent, dependent and control variables.</li>
<li>Choose instruments and justify their resolution and range.</li>
<li>Derive a linear form of an equation and identify the gradient and intercept.</li>
<li>Combine uncertainties through sums, products, powers and logarithms.</li>
<li>Analyse graphs with error bars and estimate the uncertainty in a gradient.</li>
<li>Evaluate systematic and random errors, accuracy, precision and validity.</li>
<li>Describe the A2 core practicals and the main difficulty in each.</li>
<li>Write a conclusion that is supported by the evidence and states its limitations.</li>
</ul>

<h3>Planning and instrument choice</h3>
<p>Start from the equation that connects the quantities. Identify the independent variable you will change, the dependent variable you will measure, and every other variable that could affect the result. For an experiment on the period of a mass-spring system, the independent variable is the mass, the dependent variable is the period, and the spring constant and amplitude must be controlled. A pilot experiment establishes a sensible range and reveals practical difficulties before the main run.</p>
<p>Choose an instrument whose resolution gives a small percentage uncertainty and whose range covers the largest value. A micrometer is appropriate for a wire diameter, a vernier caliper for a small extension, and a metre rule for a length of about a metre. A stopwatch is appropriate for a period of a second or more, but for a short period it is better to time many oscillations and divide, which reduces the reaction-time error. A data logger can record fast changes that a stopwatch cannot.</p>
<p>Repeat each measurement and average, unless the measurement is already a single reading of a steady quantity. Repeats reduce random error but not systematic error. Vary the order of measurements, or randomise the conditions, to avoid a drift being mistaken for a trend. Record the raw readings in a table with the correct units and decimal places before calculating anything, so the original evidence is preserved.</p>
<p>Calibrate where possible: check a micrometer reads zero when closed, a balance reads zero when empty, and a thermometer reads the known temperature of melting ice. A zero error is a systematic error and must be subtracted from every reading or corrected before plotting. A calibration graph can also correct a non-linear response, but the correction must be applied consistently.</p>

<h3>Linearising relationships</h3>
<p>Many relationships are not linear in their raw variables, so a curved graph cannot give a reliable gradient. Rearrange the equation into the form y = mx + c, where y and x are quantities you can plot. For T = 2&pi;&radic;(m/k), square both sides to get T&sup2; = (4&pi;&sup2;/k)m; a graph of T&sup2; against m has gradient 4&pi;&sup2;/k, so k = 4&pi;&sup2;/gradient. For a pendulum, T&sup2; against l has gradient 4&pi;&sup2;/g.</p>
<p>For an exponential relationship y = ae<sup>kx</sup>, take natural logs: ln y = ln a + kx. A graph of ln y against x is a straight line with gradient k and intercept ln a. For a power law y = ax<sup>n</sup>, plot log y against log x; the gradient is n and the intercept is log a. The base of the logarithm does not matter as long as it is used consistently, but natural logs are the usual choice.</p>
<p>For an inverse-square relationship such as g = GM/r&sup2;, plot g against 1/r&sup2; to get a straight line through the origin with gradient GM. For a relationship with an intercept, such as V = &epsilon; &minus; Ir, plot V against I; the intercept is &epsilon; and the gradient is &minus;r. Always state what the gradient and intercept represent, with units, because that is often a separate mark.</p>

<h3>Uncertainty analysis</h3>
<p>The absolute uncertainty in a single reading is usually half the smallest division for an analogue instrument and the last digit for a digital one. When a quantity is measured between two marks, the absolute uncertainties add. The percentage uncertainty is the absolute uncertainty divided by the value, times 100. A small value has a large percentage uncertainty even if the absolute uncertainty is small, which is why measuring a thin wire with a rule is poor practice.</p>
<p>For sums and differences, add the absolute uncertainties. For products and quotients, add the percentage uncertainties. For a power, multiply the percentage uncertainty by the power. For a logarithm, the absolute uncertainty in ln y is the fractional uncertainty in y. These rules assume the uncertainties are independent and random; a systematic error does not average out and must be treated separately.</p>
<p>The uncertainty in a gradient is estimated from the steepest and shallowest lines that fit the error bars. Draw both lines, read their gradients, and take half the difference as the absolute uncertainty. The uncertainty in an intercept is estimated similarly from the spread of the intercepts of the plausible lines. If the graph is forced through the origin, the uncertainty in the gradient may be larger because the fit is constrained.</p>
<p>Propagate the uncertainty through the final calculation, not just the raw measurements. If k = 4&pi;&sup2;/gradient, the percentage uncertainty in k equals the percentage uncertainty in the gradient, because 4&pi;&sup2; is exact. If a quantity is squared, its percentage uncertainty doubles; if it is square-rooted, it halves. State the final result as value &plusmn; uncertainty, with the uncertainty to one significant figure and the value rounded to the same decimal place.</p>

<h3>Graphs, evidence and evaluation</h3>
<p>A good graph has labelled axes with units, a sensible scale, plotted points with error bars, and a line of best fit that follows the trend rather than joining the points. The gradient is calculated from two widely separated points on the line, and the intercept is read where the line crosses the axis. An outlier should be identified and, if there is a reason, excluded; otherwise it should be kept and its effect discussed.</p>
<p>Accuracy is closeness to the true value; precision is closeness of repeated readings; validity is whether the experiment measures what it claims to measure. A valid experiment controls the relevant variables and uses an appropriate model. A reliable experiment gives consistent results on repetition. A precise set of readings can still be inaccurate if there is a systematic error, so the two judgements are independent.</p>
<p>A conclusion should state whether the data supports the relationship, quote the gradient or constant with its uncertainty, and compare it with the accepted value where one is known. If the difference is larger than the uncertainty, suggest a source of systematic error. If the difference is within the uncertainty, say so, but do not claim exact agreement from a single run. Mention the limitations of the model, such as air resistance, friction or heat loss.</p>
<p>Improvements should target the dominant uncertainty. If the diameter is the largest source, measure it with a micrometer at several points; if timing is the largest, time many oscillations or use a light gate; if heat loss is the largest, insulate the container or use a larger temperature change. A longer wire, a larger amplitude or a higher frequency may reduce one uncertainty while increasing another, so justify the trade-off rather than listing changes.</p>

<h3>A2 core practicals</h3>
<p>For simple harmonic motion, use a mass on a vertical spring and time 20 oscillations for each mass. Plot T&sup2; against m and find k from the gradient. The main difficulties are measuring the period accurately, keeping the amplitude small enough for SHM but large enough to time, and ensuring the spring does not swing sideways. A motion sensor or light gate reduces the timing error.</p>
<p>For damping, attach a card or a vane to the oscillator and record the amplitude over time. The ratio of successive amplitudes gives the damping, and a graph of ln(amplitude) against time is a straight line whose gradient is the damping constant. The main difficulty is measuring the amplitude consistently, because the oscillator moves quickly; a video recording or a motion sensor helps.</p>
<p>For specific heat capacity, use an electrical heater of known power in a known mass of water, measure the temperature rise and the time, and calculate c = Pt/(m&Delta;T). The main errors are heat loss to the surroundings, the heat capacity of the container, and the lag in the thermometer. Insulation, a lid and a correction for the container improve the result.</p>
<p>For latent heat, melt ice in a funnel and collect the meltwater, supplying energy electrically or using a known mass of warm water. The main difficulty is preventing heat gain from the room; use a lagged container and a steady state. For radioactive decay, measure the count rate over time with a Geiger-M&uuml;ller tube, subtract the background, and plot ln(activity) against time to find &lambda;. The main errors are the random nature of decay and the dead time of the counter.</p>
<p>For the gas laws, trap a column of air with a syringe or a sealed tube and vary the pressure or temperature, reading the volume. The main difficulty is keeping the amount of gas and the temperature constant, and allowing the gas to reach thermal equilibrium before reading. For resonance, drive an oscillator over a range of frequencies and record the amplitude; the peak gives the resonant frequency, and the width of the peak gives the damping.</p>

<h3>Worked example: SHM, uncertainty and a conclusion</h3>
<p><strong>Question:</strong> A student measures the period of a mass-spring system for five masses. The graph of T&sup2; against m has gradient 8.0 &plusmn; 0.4 s&sup2; kg<sup>&minus;1</sup>. (a) Find the spring constant. (b) Find the percentage uncertainty in k. (c) The accepted value is 5.0 N m<sup>&minus;1</sup>. Comment on the agreement. (d) Suggest one improvement.</p>
<p><strong>Part (a):</strong> T&sup2; = (4&pi;&sup2;/k)m, so the gradient is 4&pi;&sup2;/k and k = 4&pi;&sup2;/8.0 = 4.93 N m<sup>&minus;1</sup>. The units follow from the gradient: s&sup2; kg<sup>&minus;1</sup> gives kg s<sup>&minus;2</sup>, which is N m<sup>&minus;1</sup>.</p>
<p><strong>Part (b):</strong> The percentage uncertainty in the gradient is 0.4/8.0 &times; 100 = 5.0%. Since 4&pi;&sup2; is exact, the percentage uncertainty in k is also 5.0%, so k = (4.9 &plusmn; 0.2) N m<sup>&minus;1</sup>.</p>
<p><strong>Part (c):</strong> The accepted value 5.0 N m<sup>&minus;1</sup> lies within the range 4.7 to 5.1, so the result is consistent with the accepted value within the experimental uncertainty. This does not prove the theory, but it is evidence in its favour. If the accepted value lay outside the range, a systematic error would be the first thing to investigate.</p>
<p><strong>Part (d):</strong> The timing error dominates, so time 20 oscillations rather than one and use a light gate if available; this reduces the reaction-time component. Measuring the mass with a balance of higher resolution would help only slightly, because the gradient uncertainty is already the main limit.</p>

<h3>Common mistakes</h3>
<ul>
<li>Plotting raw data when a linearised graph is needed, then reading a gradient from a curve.</li>
<li>Forgetting to square or take logs of the values before plotting.</li>
<li>Adding absolute uncertainties for a product instead of adding percentage uncertainties.</li>
<li>Forgetting to multiply the percentage uncertainty by the power when a quantity is squared.</li>
<li>Quoting an uncertainty with more than one significant figure without reason.</li>
<li>Drawing a line of best fit through every point, including outliers.</li>
<li>Treating a precise set of readings as evidence of accuracy.</li>
<li>Suggesting a vague improvement without saying which error it reduces.</li>
<li>Ignoring heat loss or friction when evaluating a mechanics or thermal experiment.</li>
<li>Claiming that a result proves a theory when it is only consistent with it.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A student plots T&sup2; against l for a pendulum and obtains a gradient of 4.1 s&sup2; m<sup>&minus;1</sup>. Find g.</p>
<p><strong>Answer:</strong> T&sup2; = (4&pi;&sup2;/g)l, so g = 4&pi;&sup2;/gradient = 4&pi;&sup2;/4.1 = 9.63 m s<sup>&minus;2</sup>. The accepted value is 9.81 m s<sup>&minus;2</sup>, so the difference is about 1.8%.</p>
<p><strong>Question 2:</strong> A resistance is calculated from R = V/I, with V = 6.0 &plusmn; 0.1 V and I = 2.0 &plusmn; 0.1 A. Find R and its percentage uncertainty.</p>
<p><strong>Answer:</strong> R = 3.0 &Omega;. The percentage uncertainties are 1.7% and 5.0%, so the total is 6.7% and R = (3.0 &plusmn; 0.2) &Omega;.</p>
<p><strong>Question 3:</strong> Why is a graph of ln(activity) against time a straight line for radioactive decay?</p>
<p><strong>Answer:</strong> A = A<sub>0</sub>e<sup>&minus;&lambda;t</sup>, so ln A = ln A<sub>0</sub> &minus; &lambda;t. The graph has gradient &minus;&lambda; and intercept ln A<sub>0</sub>, which is why the decay constant can be found from it.</p>
<p><strong>Question 4:</strong> A student measures the diameter of a wire as 0.40 &plusmn; 0.01 mm. Find the percentage uncertainty in the cross-sectional area.</p>
<p><strong>Answer:</strong> The diameter has 2.5% uncertainty, and the area depends on the diameter squared, so the percentage uncertainty in the area is 5.0%.</p>
<p><strong>Question 5:</strong> An experiment gives a value of 9.2 &plusmn; 0.3 m s<sup>&minus;2</sup> for g. The accepted value is 9.81 m s<sup>&minus;2</sup>. Is the result consistent with the accepted value?</p>
<p><strong>Answer:</strong> The range is 8.9 to 9.5 m s<sup>&minus;2</sup>, which does not include 9.81. The result is not consistent within the stated uncertainty, so there is likely a systematic error; the next step is to check the calibration and the method.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise turning each A2 equation into a straight-line form and naming the gradient and intercept. Work through uncertainty calculations with real numbers until the rules are automatic, and always carry the units. For each core practical, write the apparatus, the variables, the graph and the dominant error on one card. When you evaluate, name the error, explain its effect and propose a specific fix. Finish with a timed paper and mark your conclusions as strictly as your calculations.</p>
`,
  },
];
