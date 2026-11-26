/**
 * Edexcel International A Level Physics (YPH01) — AS notes.
 * Units: WPH11 (Mechanics and Materials), WPH12 (Waves and Electricity),
 * WPH13 (Practical Skills in Physics I).
 */
module.exports = [
  {
    topicSlug: "mechanics-and-materials",
    title: "AS Physics (Edexcel): Mechanics and Materials",
    html: `
<h2>AS Level Physics (Edexcel): Mechanics and Materials</h2>
<p>Edexcel International A Level Physics (YPH01) Mechanics and Materials, unit WPH11, is worth 80 marks and 20% of the International A Level. It covers motion, forces, momentum, energy, and the mechanical properties of materials. The unit is assessed through structured questions that expect a clear physical argument: choose the equation, state the direction, substitute consistent units, and interpret the answer. This note develops each idea from its definition, shows the standard derivations and graphs, works a full calculation, and ends with exam-style practice.</p>

<h3>What WPH11 asks of you</h3>
<p>The specification expects you to describe motion in words and graphs, select the appropriate equation of motion, resolve forces, apply conservation laws, and relate force to extension for a material. Practical skills are assessed within the unit, so a question may ask how to reduce uncertainty in a measurement rather than simply to calculate a value.</p>
<ul>
<li>Interpret displacement-time and velocity-time graphs, including gradients and areas.</li>
<li>Use the equations of uniformly accelerated motion and solve projectile problems.</li>
<li>Resolve forces, apply Newton's laws, and take moments about a point.</li>
<li>Apply conservation of momentum to collisions and explosions.</li>
<li>Calculate work, kinetic energy, gravitational potential energy, power and efficiency.</li>
<li>Define stress, strain and the Young modulus, and interpret force-extension and stress-strain graphs.</li>
<li>Describe elastic and plastic behaviour, the elastic limit, yield, and the energy stored in a stretched material.</li>
<li>Evaluate an experiment, including the effect of random and systematic errors on the result.</li>
</ul>

<h3>Motion graphs and the equations of motion</h3>
<p>On a displacement-time graph, the gradient is velocity; on a velocity-time graph, the gradient is acceleration and the area under the line is displacement. A negative gradient means motion in the negative direction, not necessarily slowing down. Curved sections mean changing acceleration, and the gradient of the tangent gives the instantaneous value. Always check the axes and units before reading a graph, because a graph of displacement against time cannot give acceleration directly.</p>
<p>For constant acceleration, the five quantities s, u, v, a and t are linked by v = u + at, s = ut + &frac12;at&sup2;, v&sup2; = u&sup2; + 2as, and s = (u + v)t/2. Choose the equation that omits the quantity you neither know nor want. For a car accelerating from rest at 2.0 m s<sup>&minus;2</sup> for 5.0 s, v = 10 m s<sup>&minus;1</sup> and s = &frac12; &times; 2.0 &times; 25 = 25 m. The equations apply only while the acceleration is constant; split a journey into stages when it is not.</p>
<p>Freely falling objects have a = g = 9.81 m s<sup>&minus;2</sup> downwards, if air resistance is negligible. A ball dropped from 20 m takes t = &radic;(2s/g) = 2.02 s and reaches 19.8 m s<sup>&minus;1</sup>. If air resistance is significant, the acceleration is not constant: the ball approaches terminal velocity, where the drag force equals its weight and the resultant force is zero. A velocity-time graph then curves towards a horizontal asymptote.</p>
<p>Sign conventions must be fixed before substituting. Take upwards as positive and g as negative, or the reverse, but never mix the two within one calculation. A ball thrown upwards at 15 m s<sup>&minus;1</sup> has v = 0 at the top after t = 15/9.81 = 1.53 s, and returns to the thrower at &minus;15 m s<sup>&minus;1</sup> after 3.06 s. The displacement at the top is positive; the velocity on the way down is negative.</p>

<h3>Projectiles</h3>
<p>A projectile has constant horizontal velocity and constant vertical acceleration g, because the only force after launch is gravity (neglecting air resistance). Resolve the initial velocity into components: u<sub>x</sub> = u cos &theta; and u<sub>y</sub> = u sin &theta;. The horizontal displacement is x = u<sub>x</sub>t, and the vertical displacement is y = u<sub>y</sub>t &minus; &frac12;gt&sup2;. The time of flight is found from the vertical motion, then used in the horizontal equation.</p>
<p>For a projectile launched at 15 m s<sup>&minus;1</sup> at 30&deg; above the horizontal, u<sub>x</sub> = 12.99 m s<sup>&minus;1</sup> and u<sub>y</sub> = 7.50 m s<sup>&minus;1</sup>. The time to the top is 7.50/9.81 = 0.765 s, so the total time is 1.53 s, the range is 12.99 &times; 1.53 = 19.9 m, and the maximum height is 7.50&sup2;/(2 &times; 9.81) = 2.87 m. The path is a parabola because y is a quadratic function of t and x is proportional to t.</p>
<p>Launching from a height changes the time of flight but not the horizontal component. If the projectile is fired horizontally, u<sub>y</sub> = 0 and the vertical motion is free fall; the time to land depends only on the height. Independence of the horizontal and vertical motions is a key idea: a bullet fired horizontally and one dropped from the same height hit the ground at the same time, neglecting air resistance and the curvature of the Earth.</p>

<h3>Forces, Newton's laws and moments</h3>
<p>Newton's first law says a body remains at rest or in uniform motion unless a resultant force acts. The second law is F = ma for a constant resultant force, where F is the vector sum of all forces. The third law says that if A exerts a force on B, B exerts an equal and opposite force on A; the pair acts on different bodies and never cancels on the same body. Weight is mg, and it always acts vertically downwards from the centre of mass.</p>
<p>Resolve forces into perpendicular components, usually horizontal and vertical or parallel and perpendicular to an incline. On a smooth incline at angle &theta;, the component of weight along the slope is mg sin &theta; and the normal reaction is mg cos &theta;. For equilibrium, the resultant force is zero and the resultant moment is zero. Friction opposes relative motion and is limited by &mu;N on a rough surface; static friction adjusts up to that limit, while kinetic friction is approximately constant.</p>
<p>A moment is force &times; perpendicular distance from the pivot. The principle of moments says that for a body in equilibrium, the sum of clockwise moments equals the sum of anticlockwise moments about any point. A couple is a pair of equal and opposite forces whose lines of action are separated by a distance d; its moment is Fd. Choose the pivot to eliminate an unknown force, then solve for the remaining unknown.</p>
<p>For a uniform beam of weight 200 N and length 4.0 m supported at both ends, with a 300 N load 1.0 m from the left end, taking moments about the left support gives the right reaction as (300 &times; 1.0 + 200 &times; 2.0)/4.0 = 175 N; the left reaction is 500 &minus; 175 = 325 N. Check the vertical forces balance as well as the moments, because an arithmetic slip often shows up there.</p>

<h3>Momentum and collisions</h3>
<p>Momentum is p = mv, a vector. The impulse is F&Delta;t = &Delta;p, so a longer contact time for the same change in momentum means a smaller force; this is why crumple zones and airbags reduce injury. In a closed system with no external resultant force, total momentum is conserved. Momentum is conserved in both elastic and inelastic collisions; kinetic energy is conserved only in an elastic collision.</p>
<p>For two trolleys of masses 2.0 kg and 3.0 kg moving towards each other at 3.0 m s<sup>&minus;1</sup> and 2.0 m s<sup>&minus;1</sup>, taking the first direction as positive, the total momentum is 6.0 &minus; 6.0 = 0. If they stick together, the combined velocity is zero. If instead the 2.0 kg trolley stops, the 3.0 kg trolley moves at 0 m s<sup>&minus;1</sup> only if momentum is zero; check the numbers before assuming a result.</p>
<p>In an explosion, the total momentum before is zero, so the fragments move in opposite directions with equal and opposite momenta. A rocket works by expelling gas backwards; the momentum of the gas is balanced by the momentum of the rocket. The kinetic energy after an explosion is greater than before, because chemical energy is converted into kinetic energy, so kinetic energy is not conserved even though momentum is.</p>

<h3>Work, energy and power</h3>
<p>Work is done when a force moves its point of application: W = Fs cos &theta;, where &theta; is the angle between the force and the displacement. The work done by a resultant force equals the change in kinetic energy. Gravitational potential energy changes by mgh near the Earth's surface, and elastic potential energy stored in a spring is &frac12;Fx for a Hookean spring, where x is the extension. Energy is conserved overall, but it may be transferred to thermal energy by friction.</p>
<p>Power is the rate of doing work: P = W/t = Fv for a force moving at constant velocity. A crane lifting 500 kg at 0.40 m s<sup>&minus;1</sup> does work at 500 &times; 9.81 &times; 0.40 = 1962 W, or about 2.0 kW. Efficiency is useful output energy divided by total input energy, expressed as a percentage; no real machine is 100% efficient because some energy is always dissipated.</p>
<p>For a car of mass 1200 kg travelling at 20 m s<sup>&minus;1</sup>, the kinetic energy is &frac12; &times; 1200 &times; 400 = 240 kJ. Braking to rest transfers this energy to the brakes and surroundings; the average braking force over 50 m is 240000/50 = 4800 N. This is the work-energy principle in action: the loss of kinetic energy equals the work done against the braking force.</p>

<h3>Materials: stress, strain and the Young modulus</h3>
<p>Density is mass per unit volume, &rho; = m/V. Hooke's law states that the extension of a spring or wire is proportional to the applied force, F = kx, provided the limit of proportionality is not exceeded. The spring constant k has units N m<sup>&minus;1</sup>. A force-extension graph is a straight line through the origin in the Hookean region; the area under the line is the energy stored, &frac12;Fx.</p>
<p>Stress is force per unit cross-sectional area, &sigma; = F/A, in pascals. Strain is the fractional change in length, &epsilon; = &Delta;L/L, and has no units. The Young modulus is E = &sigma;/&epsilon; = (F/A)/(&Delta;L/L) = FL/(A&Delta;L), in pascals. It is a property of the material, not of the particular wire, so two wires of the same material but different dimensions have the same Young modulus.</p>
<p>A stress-strain graph shows the material's behaviour. The straight section gives the Young modulus as its gradient; the limit of proportionality is where the line stops being straight, and the elastic limit is where the material no longer returns to its original length. Beyond the yield point, plastic deformation occurs and the material extends permanently. A brittle material fractures without much plastic deformation; a ductile material stretches considerably before breaking. The area under the stress-strain graph up to fracture is a measure of toughness.</p>
<p>For a steel wire of length 2.5 m and diameter 0.50 mm carrying a load of 40 N, the cross-sectional area is &pi;(0.25 &times; 10<sup>&minus;3</sup>)&sup2; = 1.96 &times; 10<sup>&minus;7</sup> m&sup2;. The stress is 40/1.96 &times; 10<sup>&minus;7</sup> = 2.04 &times; 10<sup>8</sup> Pa. Taking E = 2.0 &times; 10<sup>11</sup> Pa, the strain is 1.02 &times; 10<sup>&minus;3</sup> and the extension is 1.02 &times; 10<sup>&minus;3</sup> &times; 2.5 = 2.55 mm. The wire is well within its elastic limit.</p>

<h3>Worked example: projectile, collision and a stretched wire</h3>
<p><strong>Question:</strong> (a) A ball is launched at 15 m s<sup>&minus;1</sup> at 30&deg; above the horizontal from ground level. Find its time of flight, range and maximum height. (b) A 2.0 kg trolley moving at 3.0 m s<sup>&minus;1</sup> collides with a stationary 1.0 kg trolley and they stick together. Find their common velocity. (c) A 2.5 m steel wire of diameter 0.50 mm carries 40 N. Find the stress and the extension, taking E = 2.0 &times; 10<sup>11</sup> Pa.</p>
<p><strong>Part (a):</strong> u<sub>x</sub> = 15 cos 30&deg; = 12.99 m s<sup>&minus;1</sup> and u<sub>y</sub> = 15 sin 30&deg; = 7.50 m s<sup>&minus;1</sup>. The time to the top is 7.50/9.81 = 0.765 s, so the time of flight is 1.53 s. The range is 12.99 &times; 1.53 = 19.9 m, and the maximum height is 7.50&sup2;/(2 &times; 9.81) = 2.87 m.</p>
<p><strong>Part (b):</strong> Total momentum before = 2.0 &times; 3.0 + 1.0 &times; 0 = 6.0 kg m s<sup>&minus;1</sup>. After the collision the combined mass is 3.0 kg, so v = 6.0/3.0 = 2.0 m s<sup>&minus;1</sup> in the original direction. Kinetic energy before is 9.0 J; after it is &frac12; &times; 3.0 &times; 4.0 = 6.0 J, so the collision is inelastic.</p>
<p><strong>Part (c):</strong> A = &pi;(0.25 &times; 10<sup>&minus;3</sup>)&sup2; = 1.96 &times; 10<sup>&minus;7</sup> m&sup2;, so &sigma; = 40/1.96 &times; 10<sup>&minus;7</sup> = 2.04 &times; 10<sup>8</sup> Pa. The strain is &sigma;/E = 1.02 &times; 10<sup>&minus;3</sup>, and the extension is 1.02 &times; 10<sup>&minus;3</sup> &times; 2.5 = 2.55 mm. The energy stored is &frac12;Fx = &frac12; &times; 40 &times; 2.55 &times; 10<sup>&minus;3</sup> = 0.051 J.</p>

<h3>Common mistakes</h3>
<ul>
<li>Mixing sign conventions within one calculation, especially for g.</li>
<li>Using s = ut + &frac12;at&sup2; when the acceleration is not constant.</li>
<li>Forgetting that the horizontal velocity of a projectile stays constant while the vertical velocity changes.</li>
<li>Taking moments about a point that is not the pivot, or using a distance that is not perpendicular to the force.</li>
<li>Adding the two forces of a Newton's third-law pair as if they acted on the same body.</li>
<li>Assuming kinetic energy is conserved in every collision; only momentum is always conserved.</li>
<li>Confusing stress with force, or strain with extension.</li>
<li>Using the diameter instead of the radius when calculating the cross-sectional area.</li>
<li>Reading the Young modulus from the whole stress-strain graph rather than the straight section.</li>
<li>Forgetting to convert millimetres to metres before calculating stress or extension.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A car accelerates uniformly from 5.0 m s<sup>&minus;1</sup> to 25 m s<sup>&minus;1</sup> in 8.0 s. Find its acceleration and the distance travelled.</p>
<p><strong>Answer:</strong> a = (25 &minus; 5.0)/8.0 = 2.5 m s<sup>&minus;2</sup>. The distance is s = (u + v)t/2 = (5.0 + 25) &times; 8.0/2 = 120 m.</p>
<p><strong>Question 2:</strong> A 0.20 kg ball hits a wall at 8.0 m s<sup>&minus;1</sup> and rebounds at 6.0 m s<sup>&minus;1</sup>. The contact time is 0.050 s. Find the average force.</p>
<p><strong>Answer:</strong> Taking the initial direction as positive, &Delta;p = 0.20(&minus;6.0) &minus; 0.20(8.0) = &minus;2.8 kg m s<sup>&minus;1</sup>. The force is &minus;2.8/0.050 = &minus;56 N, so 56 N away from the wall.</p>
<p><strong>Question 3:</strong> A uniform metre rule of weight 1.2 N is pivoted at the 50 cm mark. A 2.0 N weight hangs at the 20 cm mark. Where must a 1.5 N weight hang to balance the rule?</p>
<p><strong>Answer:</strong> Taking moments about the pivot, the 2.0 N weight has moment 2.0 &times; 0.30 = 0.60 N m anticlockwise. The 1.5 N weight must have moment 0.60 N m clockwise, so its distance is 0.60/1.5 = 0.40 m from the pivot, at the 90 cm mark. The rule's own weight acts at the pivot, so it has no moment about that point.</p>
<p><strong>Question 4:</strong> A wire of length 1.5 m and cross-sectional area 2.0 &times; 10<sup>&minus;7</sup> m&sup2; extends by 0.60 mm under a load of 30 N. Find the Young modulus.</p>
<p><strong>Answer:</strong> &sigma; = 30/2.0 &times; 10<sup>&minus;7</sup> = 1.5 &times; 10<sup>8</sup> Pa. &epsilon; = 0.60 &times; 10<sup>&minus;3</sup>/1.5 = 4.0 &times; 10<sup>&minus;4</sup>. E = 1.5 &times; 10<sup>8</sup>/4.0 &times; 10<sup>&minus;4</sup> = 3.75 &times; 10<sup>11</sup> Pa.</p>
<p><strong>Question 5:</strong> A spring of spring constant 200 N m<sup>&minus;1</sup> is stretched by 0.15 m. Find the force and the energy stored.</p>
<p><strong>Answer:</strong> F = kx = 200 &times; 0.15 = 30 N. The energy stored is &frac12;Fx = &frac12; &times; 30 &times; 0.15 = 2.25 J.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw the motion graph for every kinematics question before choosing an equation. Write the sign convention at the top of your working and keep it. For forces, draw a free-body diagram with every force labelled; for moments, mark the pivot and the perpendicular distances. For materials, convert every length to metres at the start and check the order of magnitude of the Young modulus. Finish with a timed past paper and mark the units and significant figures as carefully as the numbers.</p>
`,
  },
  {
    topicSlug: "waves-and-electricity",
    title: "AS Physics (Edexcel): Waves and Electricity",
    html: `
<h2>AS Level Physics (Edexcel): Waves and Electricity</h2>
<p>Edexcel International A Level Physics (YPH01) Waves and Electricity, unit WPH12, is worth 80 marks and 20% of the International A Level. It covers wave properties and superposition, refraction and optical fibres, interference and diffraction, electric current and charge, resistance and resistivity, and electrical circuits including EMF and internal resistance. The two halves of the unit share a style: a physical model, a formula, a graph, and an interpretation. This note explains each relationship, works numerical examples with units, and ends with exam-style practice.</p>

<h3>What WPH12 asks of you</h3>
<p>The specification expects you to describe waves using displacement, amplitude, wavelength, frequency and phase, to apply the wave equation, and to explain superposition and interference. In electricity, you must define current, potential difference and resistance, use the circuit laws, and interpret characteristic graphs. Practical work is embedded, so questions often ask how a measurement would be made or improved.</p>
<ul>
<li>Describe transverse and longitudinal waves, and use v = f&lambda; and the period-frequency relation.</li>
<li>Explain superposition, stationary waves, nodes and antinodes.</li>
<li>Apply Snell's law, the refractive index, and the critical angle for total internal reflection.</li>
<li>Explain interference and diffraction, and use the double-slit and diffraction-grating equations.</li>
<li>Define current, charge, potential difference, resistance and resistivity.</li>
<li>Use the series and parallel rules, potential dividers, and the equations for electrical power.</li>
<li>Explain EMF, internal resistance and terminal potential difference, and interpret I-V graphs.</li>
<li>Describe how to measure resistance, resistivity and the EMF of a cell.</li>
</ul>

<h3>Wave properties and superposition</h3>
<p>A wave transfers energy without transferring matter. In a transverse wave the displacement is perpendicular to the direction of energy transfer; in a longitudinal wave it is parallel. The amplitude is the maximum displacement from equilibrium, the wavelength is the distance between successive crests, and the frequency is the number of oscillations per second. The period is T = 1/f, and the wave equation is v = f&lambda;. For a wave of frequency 120 Hz and wavelength 0.25 m, the speed is 30 m s<sup>&minus;1</sup>.</p>
<p>Phase difference describes how far one oscillation is ahead of another, measured in radians or degrees; a path difference of one wavelength corresponds to a phase difference of 2&pi;. When two waves meet, their displacements add: this is superposition. Constructive interference occurs when the path difference is a whole number of wavelengths, and destructive interference when it is an odd number of half-wavelengths. Energy is redistributed, not destroyed.</p>
<p>A stationary wave forms when two waves of the same frequency and amplitude travel in opposite directions and superpose. Nodes are points of zero displacement and antinodes are points of maximum displacement; the distance between adjacent nodes is &lambda;/2. A string fixed at both ends supports stationary waves with a whole number of half-wavelengths, so the fundamental has &lambda; = 2L and f = v/(2L). The boundary conditions determine which frequencies are possible.</p>
<p>Polarisation is the restriction of a transverse wave's oscillations to one plane. Light can be polarised by a filter, and the intensity transmitted through a second filter varies with the angle between them. Longitudinal waves cannot be polarised because their oscillations are along the direction of travel. Polarisation is evidence that light is transverse, and it is used in sunglasses and in stress analysis.</p>

<h3>Refraction, total internal reflection and lenses</h3>
<p>Refraction is the change in direction of a wave when it crosses a boundary where its speed changes. The refractive index of a medium is n = c/v, where c is the speed of light in a vacuum. Snell's law is n<sub>1</sub> sin &theta;<sub>1</sub> = n<sub>2</sub> sin &theta;<sub>2</sub>, with angles measured from the normal. Light going from air into glass bends towards the normal because it slows down; going from glass into air it bends away.</p>
<p>When light travels from a denser to a less dense medium, the angle of refraction is larger than the angle of incidence. At the critical angle C, the refracted ray travels along the boundary, and beyond it total internal reflection occurs. The critical angle satisfies sin C = n<sub>2</sub>/n<sub>1</sub>; for glass of refractive index 1.5 in air, C = arcsin(1/1.5) = 41.8&deg;. Optical fibres use total internal reflection to guide light along the core, with a cladding of lower refractive index.</p>
<p>A converging lens brings parallel rays to a focus at the focal length f. The lens equation is 1/f = 1/u + 1/v, with the sign convention that real object and image distances are positive; magnification is m = v/u. A diverging lens has a negative focal length. Ray diagrams use three standard rays: parallel to the axis then through the focus, through the optical centre undeviated, and through the focus then parallel to the axis.</p>

<h3>Interference and diffraction</h3>
<p>Two sources are coherent if they have a constant phase difference and the same frequency; laser light is coherent, while two separate lamps are not. In a double-slit experiment, light from the two slits interferes on a screen. Bright fringes occur where the path difference is a whole number of wavelengths, and dark fringes where it is an odd number of half-wavelengths. The fringe spacing is w = &lambda;D/s, where D is the slit-to-screen distance and s is the slit separation.</p>
<p>A diffraction grating has many equally spaced slits. The principal maxima occur at angles given by d sin &theta; = n&lambda;, where d is the slit spacing, n is the order, and &theta; is measured from the straight-through direction. For a grating with 500 lines per millimetre, d = 1/(500 &times; 10<sup>3</sup>) = 2.0 &times; 10<sup>&minus;6</sup> m. With light of 600 nm, the first-order angle is arcsin(600 &times; 10<sup>&minus;9</sup>/2.0 &times; 10<sup>&minus;6</sup>) = 17.5&deg;.</p>
<p>Diffraction is the spreading of a wave when it passes an obstacle or aperture. The amount of spreading increases when the aperture is comparable to the wavelength. A single slit produces a central maximum with subsidiary maxima on either side; the width of the central maximum is proportional to &lambda;/a, where a is the slit width. Diffraction limits the resolution of optical instruments, which is why a larger aperture gives a sharper image.</p>

<h3>Current, charge, resistance and resistivity</h3>
<p>Electric current is the rate of flow of charge, I = &Delta;Q/&Delta;t, measured in amperes. One coulomb is the charge transferred by a current of one ampere in one second. Potential difference is the energy transferred per unit charge, V = W/Q, measured in volts. Resistance is the ratio of potential difference to current, R = V/I, measured in ohms. These definitions are the foundation of every circuit calculation.</p>
<p>Resistivity is a property of the material: R = &rho;L/A, where &rho; is resistivity, L is length and A is cross-sectional area. A longer wire has more resistance, a thicker wire has less. For a wire of length 0.50 m, diameter 0.38 mm and resistance 2.4 &Omega;, A = &pi;(0.19 &times; 10<sup>&minus;3</sup>)&sup2; = 1.13 &times; 10<sup>&minus;7</sup> m&sup2;, so &rho; = RA/L = 2.4 &times; 1.13 &times; 10<sup>&minus;7</sup>/0.50 = 5.4 &times; 10<sup>&minus;7</sup> &Omega; m.</p>
<p>An ohmic conductor has a constant resistance at constant temperature, so its I-V graph is a straight line through the origin. A filament lamp's resistance increases as it heats up, so its graph curves and the resistance at a point is V/I, not the gradient. A diode conducts in one direction only, with a threshold voltage, and has a very high resistance in reverse. A thermistor's resistance falls as temperature rises; an LDR's resistance falls as light intensity rises.</p>

<h3>Circuits, EMF and power</h3>
<p>In a series circuit the current is the same everywhere and the potential differences add. In a parallel circuit the potential difference is the same across each branch and the currents add. The equivalent resistance of series resistors is R<sub>1</sub> + R<sub>2</sub> + ..., and for parallel resistors 1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub> + .... A potential divider splits the supply voltage in the ratio of the resistances: V<sub>out</sub> = V<sub>in</sub>R<sub>2</sub>/(R<sub>1</sub> + R<sub>2</sub>).</p>
<p>The electromotive force of a source is the energy transferred per unit charge from other forms to electrical energy. A real cell has internal resistance r, so the terminal potential difference is V = &epsilon; &minus; Ir, where &epsilon; is the EMF. The current is I = &epsilon;/(R + r) for an external resistance R. For a 12 V cell with r = 0.50 &Omega; and R = 5.5 &Omega;, I = 2.0 A, the terminal pd is 11 V, and 2.0 W is dissipated inside the cell.</p>
<p>Electrical power is P = VI = I&sup2;R = V&sup2;/R. The energy transferred in time t is E = Pt. In a series circuit the component with the larger resistance dissipates more power for the same current; in a parallel circuit the component with the smaller resistance dissipates more power for the same voltage. Fuses and circuit breakers protect against excessive current, and a fuse rating must exceed the normal operating current but be below the current that would damage the wiring.</p>

<h3>Worked example: refraction, a grating and a cell</h3>
<p><strong>Question:</strong> (a) Light travels from air into glass of refractive index 1.50 at an angle of incidence of 30&deg;. Find the angle of refraction and the critical angle. (b) A grating has 500 lines per millimetre and is illuminated by light of 600 nm. Find the first-order diffraction angle. (c) A cell of EMF 12 V and internal resistance 0.50 &Omega; is connected to a 5.5 &Omega; resistor. Find the current, terminal pd and power in the resistor.</p>
<p><strong>Part (a):</strong> Snell's law gives 1.00 sin 30&deg; = 1.50 sin r, so sin r = 0.333 and r = 19.5&deg;. The ray bends towards the normal. The critical angle satisfies sin C = 1/1.50, so C = 41.8&deg;; at angles greater than this, total internal reflection occurs.</p>
<p><strong>Part (b):</strong> d = 1/(500 &times; 10<sup>3</sup>) = 2.0 &times; 10<sup>&minus;6</sup> m. For n = 1, sin &theta; = 600 &times; 10<sup>&minus;9</sup>/2.0 &times; 10<sup>&minus;6</sup> = 0.300, so &theta; = 17.5&deg;. The second order would be at 36.9&deg;, and higher orders may not exist if sin &theta; would exceed 1.</p>
<p><strong>Part (c):</strong> I = &epsilon;/(R + r) = 12/6.0 = 2.0 A. The terminal pd is V = &epsilon; &minus; Ir = 12 &minus; 2.0 &times; 0.50 = 11 V. The power in the resistor is I&sup2;R = 4.0 &times; 5.5 = 22 W; the power wasted inside the cell is I&sup2;r = 2.0 W, so the total power is 24 W.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using degrees and radians interchangeably in the wave equation or in phase calculations.</li>
<li>Measuring angles from the boundary instead of the normal in refraction.</li>
<li>Using the critical angle formula with the refractive indices the wrong way round.</li>
<li>Confusing path difference with phase difference, or forgetting the factor of 2&pi;.</li>
<li>Using the grating equation with d in millimetres rather than metres.</li>
<li>Treating the gradient of a curved I-V graph as the resistance; resistance is V/I at the point.</li>
<li>Forgetting to convert the diameter of a wire to a radius before calculating area.</li>
<li>Adding resistances in parallel as if they were in series.</li>
<li>Using the EMF as the terminal potential difference when the cell has internal resistance.</li>
<li>Assuming a filament lamp obeys Ohm's law at all currents.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A wave has frequency 250 Hz and wavelength 1.2 m. Find its speed and period.</p>
<p><strong>Answer:</strong> v = f&lambda; = 250 &times; 1.2 = 300 m s<sup>&minus;1</sup>. T = 1/f = 0.0040 s.</p>
<p><strong>Question 2:</strong> Light of wavelength 500 nm passes through a double slit with separation 0.20 mm onto a screen 2.0 m away. Find the fringe spacing.</p>
<p><strong>Answer:</strong> w = &lambda;D/s = 500 &times; 10<sup>&minus;9</sup> &times; 2.0/0.20 &times; 10<sup>&minus;3</sup> = 5.0 &times; 10<sup>&minus;3</sup> m, or 5.0 mm.</p>
<p><strong>Question 3:</strong> A wire of length 1.0 m and cross-sectional area 4.0 &times; 10<sup>&minus;7</sup> m&sup2; has resistance 5.0 &Omega;. Find its resistivity.</p>
<p><strong>Answer:</strong> &rho; = RA/L = 5.0 &times; 4.0 &times; 10<sup>&minus;7</sup>/1.0 = 2.0 &times; 10<sup>&minus;6</sup> &Omega; m.</p>
<p><strong>Question 4:</strong> Two resistors of 6.0 &Omega; and 3.0 &Omega; are connected in parallel across a 9.0 V supply. Find the total resistance and the current from the supply.</p>
<p><strong>Answer:</strong> 1/R = 1/6.0 + 1/3.0 = 0.50, so R = 2.0 &Omega;. The current is I = V/R = 9.0/2.0 = 4.5 A.</p>
<p><strong>Question 5:</strong> A cell of EMF 6.0 V and internal resistance 1.0 &Omega; delivers a current of 2.0 A. Find the terminal pd and the external resistance.</p>
<p><strong>Answer:</strong> V = &epsilon; &minus; Ir = 6.0 &minus; 2.0 &times; 1.0 = 4.0 V. The external resistance is R = V/I = 4.0/2.0 = 2.0 &Omega;.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw every wave and circuit before calculating. For optics, mark the normal and measure angles from it; for gratings, convert lines per millimetre to a slit spacing in metres. In electricity, redraw the circuit with the internal resistance as a separate resistor in series with the cell, which makes the terminal pd obvious. Learn the definitions word for word, because they are worth marks on their own. Finish with a timed paper and check every unit and power of ten.</p>
`,
  },
  {
    topicSlug: "practical-skills-1",
    title: "AS Physics (Edexcel): Practical Skills I",
    html: `
<h2>AS Level Physics (Edexcel): Practical Skills in Physics I</h2>
<p>Edexcel International A Level Physics (YPH01) Practical Skills in Physics I, unit WPH13, is worth 50 marks and 12.5% of the International A Level. It is not a practical examination: it is a written paper about experiments, measurements, uncertainties, graphs and the evaluation of evidence. The questions describe an experiment and ask you to choose instruments, identify variables, process data, estimate uncertainty and suggest improvements. This note teaches the routines that earn those marks and works through the standard core practicals.</p>

<h3>What WPH13 asks of you</h3>
<p>The specification expects you to plan a measurement, record it with an appropriate precision, combine uncertainties, plot a graph with error bars, and judge whether the evidence supports a conclusion. You do not need to have performed every experiment, but you do need to know why each step is taken. The paper rewards precise language: "the uncertainty in the diameter is 0.02 mm" is better than "the diameter is a bit uncertain".</p>
<ul>
<li>Choose an instrument whose resolution suits the quantity being measured.</li>
<li>Distinguish accuracy, precision, repeatability and reproducibility.</li>
<li>Calculate absolute, fractional and percentage uncertainty, and combine them.</li>
<li>Identify independent, dependent and control variables, and describe a fair test.</li>
<li>Plot data with error bars, draw a line of best fit, and find a gradient with units.</li>
<li>Use a log graph to test an exponential or power-law relationship.</li>
<li>Describe and evaluate the AS core practicals.</li>
<li>Suggest realistic improvements rather than vague ones.</li>
</ul>

<h3>Instruments and reading uncertainty</h3>
<p>A metre rule typically reads to 1 mm, a vernier caliper to 0.1 mm, and a micrometer to 0.01 mm. A digital stopwatch may read to 0.01 s, but human reaction time adds about 0.2 s to a single timing, so the uncertainty is dominated by the reaction time, not the display. A top-pan balance might read to 0.01 g, and a thermometer to 0.5 &deg;C. Choose the instrument whose resolution is a small fraction of the quantity; measuring a 0.5 mm wire with a metre rule gives a percentage uncertainty of 20%, which is useless.</p>
<p>For an analogue scale, the reading uncertainty is usually half the smallest division; for a digital display, it is the last digit. If a length is measured between two marks, the uncertainty is twice the reading uncertainty because both ends are read. A diameter measured with a micrometer at several orientations also checks for a non-circular cross-section; the spread of readings is evidence of the uncertainty, not a reason to pick the middle value silently.</p>
<p>Record the value with the same number of decimal places as the resolution, and do not add spurious precision by averaging in a calculator. A result of 2.4 &Omega; from a meter reading to 0.1 &Omega; should not be quoted as 2.437 &Omega;. Significant figures in the final answer should match the least precise input, and the uncertainty should be given to one significant figure unless it begins with 1.</p>

<h3>Uncertainty, accuracy and precision</h3>
<p>Absolute uncertainty has the same unit as the quantity. Fractional uncertainty is the absolute uncertainty divided by the value, and percentage uncertainty is that fraction times 100. For a length of 25.0 &plusmn; 0.5 mm, the percentage uncertainty is 2%. When quantities are added or subtracted, add their absolute uncertainties; when they are multiplied or divided, add their percentage uncertainties. When a quantity is raised to a power, multiply its percentage uncertainty by the power.</p>
<p>For a cylinder, the volume depends on the diameter squared, so a 1% uncertainty in the diameter becomes a 2% uncertainty in the volume. This is why the diameter is measured with a micrometer while the length may be measured with a rule. The uncertainty in a gradient is estimated from the steepest and shallowest lines that still fit the error bars, not from the scatter of the points alone.</p>
<p>Accuracy is how close a measurement is to the true value; precision is how close repeated measurements are to each other. A systematic error shifts every reading in the same direction, for example a zero error on a micrometer or a consistently late stopwatch; it affects accuracy but not precision. A random error scatters readings in both directions and is reduced by repeating and averaging. A zero error can be checked by closing the micrometer and reading the offset, then subtracting it from every measurement.</p>

<h3>Experimental design and core practicals</h3>
<p>A fair test changes one independent variable, measures one dependent variable, and keeps every other relevant variable constant. For the resistivity practical, the independent variable is the length of the wire, the dependent variable is the resistance, and the control variables include the material, diameter and temperature. Repeats at each length reduce random error; measuring the diameter at several points checks uniformity. A pilot run identifies a sensible range before the full experiment.</p>
<p>To determine g by free fall, a steel ball is released from an electromagnet and timed through two light gates separated by a measured distance. The acceleration follows from s = ut + &frac12;at&sup2; with the initial velocity measured or arranged to be zero. Timing over a longer fall reduces the percentage uncertainty in t, but air resistance becomes more significant; the ball should be dense and the distance chosen to balance the two. Repeating and plotting s against t&sup2; gives g from the gradient.</p>
<p>To determine the Young modulus, a wire is clamped and loaded, and the extension is measured with a vernier scale or a travelling microscope. The diameter is measured with a micrometer at several points, and the original length with a metre rule. Plot load against extension; the gradient is k, and E = kL/A. The wire must be straight and free of kinks, and the load must stay within the elastic limit, which is checked by unloading and confirming the wire returns to its original length.</p>
<p>To determine resistivity, connect the wire in a circuit with an ammeter in series and a voltmeter in parallel, measure the current and potential difference for several lengths, and calculate R = V/I. Plot R against L; the gradient is &rho;/A, so &rho; = gradient &times; A. Use a low current to avoid heating, and switch off between readings. The contacts must be clean and firm, and the wire must not be stretched.</p>
<p>For waves, a signal generator drives a loudspeaker or a vibration generator, and the frequency is read from the generator. The wavelength can be found from the distance between nodes on a string or from a resonance tube. The speed follows from v = f&lambda;. For electrical characteristics, record current and potential difference for a filament lamp, a resistor and a diode, and plot the graphs; the shape is the evidence for non-ohmic behaviour. For EMF and internal resistance, vary the external resistance, plot V against I, and use V = &epsilon; &minus; Ir, so the intercept is &epsilon; and the gradient is &minus;r.</p>

<h3>Graphs and data analysis</h3>
<p>Label both axes with the quantity and unit, choose a scale that uses most of the graph, and plot the points with error bars. A line of best fit should pass through the general trend, not necessarily through every point or the origin. The gradient is found from two points far apart on the line, not from data points, and its units are the units of the y-axis divided by the units of the x-axis. The intercept is read where the line crosses the axis, and its uncertainty comes from the spread of plausible lines.</p>
<p>To test a relationship of the form y = ax<sup>n</sup>, plot log y against log x; a straight line confirms the power law, the gradient is n, and the intercept is log a. To test y = ae<sup>kx</sup>, plot ln y against x; the gradient is k and the intercept is ln a. Take logs of the raw values, not of the rounded averages, and keep enough significant figures in the intermediate values. A curved graph on linear axes is evidence against a simple proportional relationship, but it does not by itself identify the correct model.</p>
<p>The uncertainty in a gradient can be estimated by drawing the steepest and shallowest lines consistent with the error bars and taking half the difference between their gradients. The percentage uncertainty in the final result combines the gradient uncertainty with the uncertainties in the constants used. If the result is compared with a accepted value, calculate the percentage difference and judge whether it lies within the experimental uncertainty; a difference larger than the uncertainty suggests a systematic error.</p>

<h3>Worked example: resistivity with uncertainty</h3>
<p><strong>Question:</strong> A wire of length 0.500 &plusmn; 0.001 m and diameter 0.38 &plusmn; 0.01 mm has a resistance of 2.4 &plusmn; 0.1 &Omega;. (a) Calculate the resistivity. (b) Calculate the percentage uncertainty in the resistivity. (c) Suggest one improvement to reduce the uncertainty.</p>
<p><strong>Part (a):</strong> The radius is 0.19 &times; 10<sup>&minus;3</sup> m, so A = &pi;(0.19 &times; 10<sup>&minus;3</sup>)&sup2; = 1.134 &times; 10<sup>&minus;7</sup> m&sup2;. Then &rho; = RA/L = 2.4 &times; 1.134 &times; 10<sup>&minus;7</sup>/0.500 = 5.44 &times; 10<sup>&minus;7</sup> &Omega; m, which is 5.4 &times; 10<sup>&minus;7</sup> &Omega; m to two significant figures.</p>
<p><strong>Part (b):</strong> The percentage uncertainty in R is 0.1/2.4 &times; 100 = 4.2%. The diameter has 0.01/0.38 &times; 100 = 2.6%, which becomes 5.3% in the area because the diameter is squared. The length has 0.001/0.500 &times; 100 = 0.2%. Adding the percentages gives about 9.7%, so the resistivity is (5.4 &plusmn; 0.5) &times; 10<sup>&minus;7</sup> &Omega; m. Rounding the uncertainty to one significant figure gives 0.5.</p>
<p><strong>Part (c):</strong> The diameter dominates the uncertainty, so measure it with a micrometer at several points along the wire and use the mean; this reduces the random component. A longer length would reduce the percentage uncertainty in L but would add resistance; a four-terminal measurement would remove contact resistance. Any one realistic improvement, with the reason it helps, earns the mark.</p>

<h3>Common mistakes</h3>
<ul>
<li>Quoting a result with more significant figures than the instrument can support.</li>
<li>Using the resolution as the uncertainty for an analogue scale instead of half the smallest division.</li>
<li>Adding percentage uncertainties when quantities are multiplied instead of adding them for sums and differences.</li>
<li>Forgetting to double the percentage uncertainty when a quantity is squared.</li>
<li>Plotting raw data when a log graph is needed to test a power law.</li>
<li>Drawing a line of best fit through the origin when the data does not support it.</li>
<li>Finding the gradient from two data points rather than from the fitted line.</li>
<li>Confusing a systematic error with a random error, or claiming repeats remove a zero error.</li>
<li>Suggesting "be more careful" instead of a specific instrumental or procedural improvement.</li>
<li>Ignoring the units of a gradient or writing them upside down.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A length is measured as 12.4 &plusmn; 0.1 cm. Find the percentage uncertainty.</p>
<p><strong>Answer:</strong> 0.1/12.4 &times; 100 = 0.81%. The absolute uncertainty has one decimal place, and the percentage is quoted to two significant figures.</p>
<p><strong>Question 2:</strong> A student measures the diameter of a wire five times and gets 0.38, 0.39, 0.38, 0.40 and 0.38 mm. Find the mean and suggest a suitable uncertainty.</p>
<p><strong>Answer:</strong> The mean is 0.386 mm. The spread is 0.02 mm, so an uncertainty of about 0.01 mm is reasonable; the micrometer resolution and the spread both support that estimate. Quote the mean as 0.386 &plusmn; 0.010 mm.</p>
<p><strong>Question 3:</strong> A graph of V against I for a cell has intercept 6.0 V and gradient &minus;1.2 &Omega;. State the EMF and internal resistance.</p>
<p><strong>Answer:</strong> The equation V = &epsilon; &minus; Ir gives &epsilon; = 6.0 V and r = 1.2 &Omega;. The gradient is negative, so the internal resistance is the magnitude of the gradient.</p>
<p><strong>Question 4:</strong> A student plots ln y against x and obtains a straight line with gradient 0.50 and intercept 1.2. Find the relationship between y and x.</p>
<p><strong>Answer:</strong> ln y = 0.50x + 1.2, so y = e<sup>1.2</sup>e<sup>0.50x</sup> = 3.3e<sup>0.50x</sup>. The gradient gives the exponent and the intercept gives the multiplier.</p>
<p><strong>Question 5:</strong> Why is a micrometer used rather than a metre rule to measure the diameter of a wire?</p>
<p><strong>Answer:</strong> The diameter is small, so a metre rule's 1 mm resolution would give a large percentage uncertainty. A micrometer reads to 0.01 mm, reducing the percentage uncertainty and allowing the cross-sectional area to be calculated reliably.</p>

<h3>Revision routine that moves the grade</h3>
<p>Learn the uncertainty rules by applying them to real numbers until they are automatic. For each core practical, write a one-page card with the apparatus, the variables, the measurement routine, the graph and the main error. Practise describing improvements in terms of the instrument or the procedure, not effort. When you meet a graph, read the axes and units before touching the gradient. Finish with a timed paper and mark your uncertainty statements as strictly as your calculations.</p>
`,
  },
];
