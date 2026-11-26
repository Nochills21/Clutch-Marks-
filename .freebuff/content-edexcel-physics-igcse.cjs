// Edexcel International GCSE Physics (4PH1) — four strand notes.
//
// House shape from docs/notes-depth.md. Every opening names Edexcel and 4PH1;
// no note is copied from the Cambridge 0625 cell. Numerical answers use g = 9.8
// N/kg unless a question states otherwise, and show the substitution line.
module.exports = [
  {
    topicSlug: "forces-and-motion",
    title: "IGCSE Physics (Edexcel): Forces and Motion",
    html: `
<h2>IGCSE Physics (Edexcel): Forces and Motion</h2>
<p>Edexcel International GCSE Physics (4PH1) examines motion through graphs, equations and forces, and the questions reward a consistent sign convention more than memorised formulae. A velocity-time graph can give you acceleration and distance without any equation; a free-body diagram can tell you whether to add or subtract forces before you reach for F = ma. This note covers scalars and vectors, motion graphs, the equations of motion, Newton's laws, momentum, stopping distances, moments and pressure, with worked examples that show the substitution line an examiner expects.</p>

<h3>What the 4PH1 forces and motion section asks of you</h3>
<p>The specification expects you to describe motion in words and with numbers, to interpret graphs, and to explain why an object accelerates, stops or stays at a constant speed. The exam often gives a real context — a cyclist, a lift, a falling raindrop, a car crash — and asks you to apply more than one idea in sequence. Write down the quantities you know with their units before choosing an equation; most errors come from mixing metres with kilometres or grams with kilograms.</p>
<ul>
<li>Distinguishing scalar and vector quantities and combining vectors.</li>
<li>Interpreting distance-time and velocity-time graphs, including gradient and area.</li>
<li>Using v = u + at, s = (u + v)t/2 and v&sup2; = u&sup2; + 2as.</li>
<li>Applying Newton's three laws and the equations W = mg and F = ma.</li>
<li>Explaining terminal velocity and the forces on a falling object.</li>
<li>Calculating momentum and applying conservation in collisions and explosions.</li>
<li>Explaining stopping distances and the safety features that reduce injury.</li>
<li>Calculating moments, pressure and the extension of a spring.</li>
</ul>

<h3>Scalars, vectors and motion graphs</h3>
<p>A scalar has size only; a vector has size and direction. Distance, speed, mass, time and energy are scalars. Displacement, velocity, acceleration, force, momentum and weight are vectors. A car that travels 100 m north then 100 m south has travelled a distance of 200 m but has a displacement of zero. Speed is distance per unit time; velocity is displacement per unit time, so a change of direction is a change of velocity even at constant speed.</p>
<p>On a distance-time graph, the gradient is speed. A horizontal line means stationary, a straight line means constant speed, and a curve means changing speed. On a velocity-time graph, the gradient is acceleration and the area under the line is displacement. A horizontal line means constant velocity, a line sloping up means acceleration, and a line sloping down means deceleration. Negative velocity means motion in the opposite direction, not necessarily a slower object.</p>
<table border="1" cellpadding="6">
<tr><th>Graph</th><th>Gradient gives</th><th>Area under the line gives</th></tr>
<tr><td>Distance-time</td><td>Speed</td><td>No physical meaning</td></tr>
<tr><td>Velocity-time</td><td>Acceleration</td><td>Distance travelled</td></tr>
</table>
<p>To find the area under a velocity-time graph, split the shape into rectangles and triangles. A car accelerates uniformly from rest to 20 m/s in 8 s, travels at 20 m/s for 12 s, then stops in 5 s. The distance is the area of the first triangle (1/2 &times; 8 &times; 20 = 80 m), the rectangle (12 &times; 20 = 240 m) and the final triangle (1/2 &times; 5 &times; 20 = 50 m), a total of 370 m. The deceleration in the final stage is (0 &minus; 20)/5 = &minus;4 m/s&sup2;.</p>

<h3>Acceleration and the equations of motion</h3>
<p>Acceleration is the rate of change of velocity: a = (v &minus; u)/t. A negative acceleration is a deceleration when the object is moving in the positive direction. The three equations of motion apply only when acceleration is constant:</p>
<ul>
<li>v = u + at</li>
<li>s = (u + v)t/2</li>
<li>v&sup2; = u&sup2; + 2as</li>
</ul>
<p>Choose the equation that contains the three quantities you know and the one you want. A cyclist accelerates from 4 m/s to 10 m/s in 6 s. The acceleration is (10 &minus; 4)/6 = 1 m/s&sup2;. The distance is (4 + 10)/2 &times; 6 = 42 m. The same distance from s = ut + at&sup2;/2 is 4 &times; 6 + 0.5 &times; 1 &times; 36 = 42 m, which checks the result.</p>
<p>For a car braking from 25 m/s to rest in 50 m, the equation without time is v&sup2; = u&sup2; + 2as: 0 = 625 + 2a(50), so a = &minus;6.25 m/s&sup2;. The deceleration is 6.25 m/s&sup2;. The force needed is F = ma; for a 1,200 kg car that is 1,200 &times; 6.25 = 7,500 N, acting opposite to the motion. Keeping the sign negative in the equation and then stating the magnitude with the word "deceleration" is the clearest way to present the answer.</p>

<h3>Newton's laws, weight and terminal velocity</h3>
<p>Newton's first law says an object stays at rest or moves at constant velocity unless a resultant force acts on it. Newton's second law says the resultant force equals mass times acceleration, F = ma. Newton's third law says that if A exerts a force on B, B exerts an equal and opposite force on A; the two forces act on different objects, which is why they do not cancel.</p>
<p>Mass is the amount of matter, measured in kilograms and unchanged by location. Weight is the force of gravity, measured in newtons, and W = mg. On Earth, g is about 9.8 N/kg; a 60 kg student weighs 588 N. On the Moon, g is about 1.6 N/kg, so the same student weighs 96 N but still has a mass of 60 kg. A balance compares masses; a spring balance measures weight and would give a different reading on the Moon.</p>
<p>When an object falls, its weight is constant but air resistance increases with speed. The resultant force is weight minus drag. At first the object accelerates at about g; as drag grows, the resultant force and acceleration fall. When drag equals weight, the resultant force is zero and the object moves at its terminal velocity. A skydiver reaches about 55 m/s before opening the parachute; after opening, the larger area increases drag, so the skydiver decelerates to a new, much lower terminal velocity.</p>
<p>A resultant force is the single force that has the same effect as all the forces combined. On a free-body diagram, draw each force from the object with its correct direction and relative size. For a lift accelerating upwards, the tension is greater than the weight; for a lift accelerating downwards, the tension is less. The equation is always resultant = ma, with the direction of acceleration taken as positive.</p>

<h3>Momentum and collisions</h3>
<p>Momentum is mass times velocity: p = mv, measured in kg m/s. It is a vector, so direction matters. In a closed system, total momentum before a collision equals total momentum after it. For two objects that stick together, the combined mass moves with one velocity; for an explosion, the total momentum stays zero if the system started at rest.</p>
<p>A 1,500 kg car travelling at 12 m/s collides with a stationary 1,000 kg car and they move off together. Before: 1,500 &times; 12 + 1,000 &times; 0 = 18,000 kg m/s. After: (1,500 + 1,000) &times; v = 2,500v. So v = 18,000/2,500 = 7.2 m/s in the original direction. Kinetic energy is not conserved: before it is 1/2 &times; 1,500 &times; 144 = 108,000 J; after it is 1/2 &times; 2,500 &times; 51.84 = 64,800 J. The missing 43,200 J has been transferred to thermal energy and sound, which is why the collision is inelastic.</p>
<p>The force in a collision is related to the rate of change of momentum: a longer contact time gives a smaller force for the same change in momentum. This is the physics of crumple zones, airbags and crash barriers. A 70 kg driver at 15 m/s has 1,050 kg m/s of momentum; stopping in 0.1 s requires about 10,500 N, while stopping in 1.0 s requires about 1,050 N. The change in momentum is the same; the force is reduced by extending the time.</p>

<h3>Stopping distances and safety</h3>
<p>Stopping distance is thinking distance plus braking distance. Thinking distance is the distance travelled during the driver's reaction time, so it increases with speed and with any factor that slows reaction, such as tiredness, alcohol or distraction. Braking distance depends on the square of the speed for a given braking force, so doubling the speed roughly quadruples the braking distance. Wet or icy roads reduce friction, and worn tyres or brakes reduce the braking force, both increasing the braking distance.</p>
<table border="1" cellpadding="6">
<tr><th>Factor</th><th>Thinking distance</th><th>Braking distance</th></tr>
<tr><td>Higher speed</td><td>Increases</td><td>Increases much more</td></tr>
<tr><td>Alcohol or tiredness</td><td>Increases</td><td>No direct effect</td></tr>
<tr><td>Wet road</td><td>No direct effect</td><td>Increases</td></tr>
<tr><td>Heavier vehicle</td><td>No direct effect</td><td>Increases</td></tr>
</table>
<p>Safety features work by increasing the time or distance over which the body slows. Seat belts stretch slightly, airbags inflate and deflate, and crumple zones deform. Each reduces the acceleration and therefore the force on the occupants. A helmet does the same for a cyclist: the foam compresses, extending the stopping time. The kinetic energy still has to be transferred, but the force is smaller because the transfer takes longer.</p>

<h3>Moments, pressure and springs</h3>
<p>A moment is the turning effect of a force: moment = force &times; perpendicular distance from the pivot, measured in N m. For a balanced beam, the sum of clockwise moments equals the sum of anticlockwise moments. A 200 N child sits 1.5 m from the pivot; a 150 N child sits on the other side. To balance, 150 &times; d = 200 &times; 1.5 = 300, so d = 2.0 m. The principle of moments assumes the beam's own weight acts at its centre of gravity, so include it if the beam is not uniform.</p>
<p>Pressure is force per unit area: p = F/A, measured in pascals (N/m&sup2;). A force of 500 N on an area of 0.02 m&sup2; gives 25,000 Pa. The same force on a smaller area gives a larger pressure, which is why a drawing pin has a sharp point and a snowshoe has a large area. Pressure in a fluid increases with depth: p = h&rho;g, where &rho; is density. At 2 m below the surface of water, the pressure due to the water is 2 &times; 1,000 &times; 9.8 = 19,600 Pa above atmospheric pressure.</p>
<p>Hooke's law says the extension of a spring is directly proportional to the force, provided the limit of proportionality is not exceeded: F = kx. A spring with k = 40 N/m extends 0.15 m under a force of 6 N. The spring constant is the gradient of the straight part of a force-extension graph. Beyond the limit, the graph curves and the spring may not return to its original length; that is plastic deformation, not Hooke's law.</p>

<h3>Worked example: braking and a collision</h3>
<p><strong>Question:</strong> A car of mass 1,200 kg travels at 20 m/s. The driver sees a hazard and reacts in 0.6 s before braking. The braking force is 6,000 N. (a) Find the thinking distance. (b) Find the deceleration. (c) Find the braking distance. (d) Find the total stopping distance. (e) The car then collides with a stationary 800 kg car and they lock together; find their common velocity.</p>
<p><strong>Part (a):</strong> Thinking distance = speed &times; reaction time = 20 &times; 0.6 = 12 m. The car travels at constant speed during the reaction time.</p>
<p><strong>Part (b):</strong> F = ma, so a = 6,000/1,200 = 5 m/s&sup2;. The deceleration is 5 m/s&sup2;, opposite to the motion.</p>
<p><strong>Part (c):</strong> Use v&sup2; = u&sup2; + 2as with v = 0, u = 20 and a = &minus;5: 0 = 400 &minus; 10s, so s = 40 m. Alternatively, the kinetic energy is 1/2 &times; 1,200 &times; 400 = 240,000 J, and work done = force &times; distance gives 240,000/6,000 = 40 m. Both routes agree.</p>
<p><strong>Part (d):</strong> Stopping distance = 12 + 40 = 52 m. The thinking distance is 23% of the total; at higher speeds the braking distance dominates even more.</p>
<p><strong>Part (e):</strong> Momentum before = 1,200 &times; 20 = 24,000 kg m/s. After = (1,200 + 800)v = 2,000v. So v = 12 m/s. The kinetic energy falls from 240,000 J to 1/2 &times; 2,000 &times; 144 = 144,000 J; the missing energy becomes thermal energy, sound and deformation.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using distance instead of displacement when velocity is required; direction matters.</li>
<li>Reading the gradient of a distance-time graph as acceleration instead of speed.</li>
<li>Forgetting that the area under a velocity-time graph is distance, not the gradient.</li>
<li>Using g = 10 N/kg in one line and 9.8 N/kg in the next; use the value the paper gives.</li>
<li>Treating mass and weight as the same quantity, or giving weight in kilograms.</li>
<li>Saying that action and reaction forces cancel; they act on different objects.</li>
<li>Forgetting that momentum is a vector and giving the wrong sign after a rebound.</li>
<li>Assuming kinetic energy is conserved in every collision; it is conserved only in elastic collisions.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A stone is dropped from rest and falls freely for 2.5 s. Taking g = 9.8 m/s&sup2;, find its speed and the distance fallen.</p>
<p><strong>Answer:</strong> v = u + at = 0 + 9.8 &times; 2.5 = 24.5 m/s. s = ut + at&sup2;/2 = 0 + 0.5 &times; 9.8 &times; 6.25 = 30.625 m, which is 30.6 m to 3 significant figures. Air resistance is ignored in "freely"; if it were included, both values would be smaller.</p>
<p><strong>Question 2:</strong> A force of 12 N acts on a 3 kg trolley for 4 s. Find the acceleration and the change in momentum.</p>
<p><strong>Answer:</strong> a = F/m = 12/3 = 4 m/s&sup2;. The velocity change is at = 16 m/s, so the momentum change is m&Delta;v = 3 &times; 16 = 48 kg m/s. Alternatively, impulse = F&Delta;t = 12 &times; 4 = 48 N s, which equals the momentum change.</p>
<p><strong>Question 3:</strong> A uniform metre rule is pivoted at its centre. A 4 N weight hangs 20 cm from the pivot on the left. Where must a 5 N weight be placed on the right to balance the rule?</p>
<p><strong>Answer:</strong> The clockwise moment needed is 4 &times; 0.20 = 0.80 N m. For the 5 N weight, 5 &times; d = 0.80, so d = 0.16 m = 16 cm from the pivot. Convert centimetres to metres before calculating; the unit of a moment is N m.</p>
<p><strong>Question 4:</strong> Explain why a crumple zone reduces the force on the passengers in a collision.</p>
<p><strong>Answer:</strong> The crumple zone deforms, so the car takes longer to stop. The change in momentum is fixed by the initial speed and mass, but force equals the rate of change of momentum, so a longer stopping time means a smaller force. The same reasoning applies to the passengers: the seat belt and airbag extend the time over which the passenger slows, reducing the force on the body.</p>

<h3>Revision routine that moves the grade</h3>
<p>Draw the four motion graphs from memory and label the gradient and area of each. Then take one past-paper question a day and write the known quantities with units before choosing an equation. For forces, practise free-body diagrams for a lift, a skydiver and a car on a slope; the diagram usually reveals whether to add or subtract. For momentum, always write "before" and "after" lines with signs, and state whether kinetic energy is conserved. Finally, learn the safety explanations as three steps — change in momentum, longer time, smaller force — because that sequence earns the explanation marks.</p>
`,
  },
  {
    topicSlug: "electricity-and-circuits",
    title: "IGCSE Physics (Edexcel): Electricity and Circuits",
    html: `
<h2>IGCSE Physics (Edexcel): Electricity and Circuits</h2>
<p>Edexcel International GCSE Physics (4PH1) treats electricity as a set of measurable quantities connected by three equations: charge, energy and resistance. Once you can follow charge around a circuit and decide whether a component is in series or parallel, most calculation questions become straightforward. This note covers current and charge, potential difference and energy, resistance and characteristic graphs, series and parallel circuits, power, mains safety, and static electricity, with worked examples that show the meter placements and the unit conversions.</p>

<h3>What the 4PH1 electricity section asks of you</h3>
<p>The specification expects you to describe circuits with the correct words, to use ammeters and voltmeters correctly, and to explain the difference between current, potential difference and energy. Exam questions often give a circuit diagram and ask for a current, a voltage or a power; the diagram is the information, so label it with the values you know before calculating. Explanations of mains safety and static electricity are marked on cause and effect, not on a memorised list.</p>
<ul>
<li>Using Q = It and understanding conventional current.</li>
<li>Using V = W/Q and E = QV to connect potential difference with energy.</li>
<li>Using V = IR, and interpreting current-voltage graphs for a resistor, a lamp and a diode.</li>
<li>Calculating total resistance and current in series and parallel circuits.</li>
<li>Using P = VI, P = I&sup2;R and E = Pt.</li>
<li>Explaining the live, neutral and earth wires, fuses and earthing.</li>
<li>Explaining charging by friction and the behaviour of electric fields.</li>
</ul>

<h3>Charge, current and potential difference</h3>
<p>Current is the rate of flow of charge: I = Q/t, so Q = It. One ampere is one coulomb per second. Conventional current flows from the positive terminal to the negative terminal outside the supply, even though electrons drift the other way. An ammeter measures current and is connected in series with the component; a voltmeter measures potential difference and is connected in parallel across it.</p>
<p>Potential difference is the energy transferred per unit charge: V = W/Q, so W = QV. A 12 V battery transfers 12 J of energy to each coulomb that passes through it. If 5 C flows through a 12 V battery, the energy transferred is 60 J. Potential difference is measured across a component; it is the energy transferred from electrical to other forms per coulomb in that component.</p>
<p>Charge is conserved in a circuit: the current entering a junction equals the total current leaving it. In a series circuit the current is the same at every point, because there is only one path. In a parallel circuit the current splits at each junction, with the larger share going through the smaller resistance. The sum of the currents in the branches equals the current from the supply.</p>

<h3>Resistance and current-voltage graphs</h3>
<p>Resistance is the opposition to current: R = V/I, measured in ohms. A resistor obeys Ohm's law when its resistance is constant, so the current is directly proportional to the potential difference. The current-voltage graph is a straight line through the origin, and the gradient is 1/R. A 6 &Omega; resistor connected to a 12 V supply carries 2 A.</p>
<table border="1" cellpadding="6">
<tr><th>Component</th><th>Current-voltage graph</th><th>Reason</th></tr>
<tr><td>Fixed resistor</td><td>Straight line through the origin</td><td>Constant resistance</td></tr>
<tr><td>Filament lamp</td><td>Curve, steeper at low current</td><td>The filament heats up, so resistance increases</td></tr>
<tr><td>Diode</td><td>Almost no current in reverse; sharp rise above about 0.7 V</td><td>It conducts in one direction only</td></tr>
</table>
<p>The filament lamp's graph is not a straight line because the current heats the filament, and a hotter metal has a higher resistance. The diode's graph is flat below about 0.7 V in the forward direction and flat in reverse; it is a one-way valve. A light-dependent resistor's resistance falls as light intensity rises; a thermistor's resistance falls as temperature rises. These are input sensors, not sources of power.</p>

<h3>Series and parallel circuits</h3>
<p>In series, the current is the same everywhere, the potential differences add to the supply voltage, and the total resistance is the sum of the individual resistances. Adding a resistor in series increases the total resistance and decreases the current. For two resistors of 4 &Omega; and 6 &Omega; in series, the total is 10 &Omega;; with a 12 V supply the current is 1.2 A, and the voltages are 4.8 V and 7.2 V, which add to 12 V.</p>
<p>In parallel, the potential difference across each branch equals the supply voltage, the currents add, and the total resistance is less than the smallest individual resistance. The formula is 1/R = 1/R1 + 1/R2. For 4 &Omega; and 6 &Omega; in parallel, 1/R = 1/4 + 1/6 = 5/12, so R = 2.4 &Omega;. With a 12 V supply, the branch currents are 3 A and 2 A, a total of 5 A, which is consistent with 12/2.4 = 5 A.</p>
<p>A parallel circuit is used in the home because each appliance receives the full mains voltage and can be switched independently. If one branch breaks, the others continue to work. A series circuit is used for a string of lights where one failure should switch off the whole string, or for a switch that must control the whole circuit.</p>

<h3>Electrical power and energy</h3>
<p>Power is the rate of energy transfer: P = E/t, measured in watts. In an electrical component, P = VI. Combining with V = IR gives P = I&sup2;R and P = V&sup2;/R. A 12 V lamp carrying 2 A uses 24 W; over 5 minutes it transfers 24 &times; 300 = 7,200 J. The same lamp has a resistance of 6 &Omega;, and I&sup2;R = 4 &times; 6 = 24 W, which checks.</p>
<p>Energy is measured in joules, but electricity bills use kilowatt-hours. One kWh is the energy transferred by a 1 kW appliance in 1 hour, equal to 3.6 million joules. A 2 kW heater used for 3 hours transfers 6 kWh. To calculate the cost, multiply the kWh by the price per kWh; a 6 kWh use at 30p per kWh costs 1.80.</p>
<p>Fuses are rated in amperes. Choose a fuse that is slightly above the normal current but below the current that would damage the cable. A 2 kW kettle on 230 V draws about 8.7 A, so a 13 A fuse is appropriate; a 3 A fuse would blow in normal use. The fuse is connected in the live wire so that it disconnects the supply if the current becomes too large.</p>

<h3>Mains electricity and safety</h3>
<p>Mains electricity in the UK is supplied at about 230 V and 50 Hz. The live wire carries the alternating potential difference and is dangerous; the neutral wire completes the circuit and is near zero potential; the earth wire is a safety connection to the ground. The earth wire is connected to the metal case of an appliance. If a fault makes the case live, a large current flows through the earth wire, the fuse blows, and the case becomes safe.</p>
<p>Double insulation avoids the need for an earth wire by enclosing the electrical parts in two layers of insulation; a plastic-cased appliance is often double-insulated. A residual current device (RCD) compares the current in the live and neutral wires and trips if they differ, which indicates current leaking to earth. An RCD protects against electric shock more quickly than a fuse, which protects the wiring from overheating.</p>
<p>Water reduces the resistance of skin and can provide a path to earth, so electrical appliances should not be used with wet hands or near water. Cables should be undamaged, plugs should be wired correctly, and sockets should not be overloaded. The live wire is brown, the neutral is blue, and the earth is green and yellow; the fuse is in the live wire.</p>

<h3>Static electricity and electric fields</h3>
<p>Static charge builds when two insulating materials are rubbed together and electrons transfer from one to the other. The material that gains electrons becomes negative; the one that loses them becomes positive. The charges are called static because they cannot flow through the insulator. Like charges repel, opposite charges attract, and a charged object can attract uncharged small objects by inducing a opposite charge on the near side.</p>
<p>An electric field is the region around a charge where another charge experiences a force. Field lines point from positive to negative and are closer together where the field is stronger. A spark occurs when the field is strong enough to ionise the air, allowing charge to jump between objects. This is why a charged aircraft must be earthed before refuelling, and why a metal car body protects occupants from lightning: the charge flows around the outside and reaches the ground.</p>
<p>Static electricity is useful in paint spraying and dust precipitators. In paint spraying, the paint droplets are charged and the object is earthed, so the droplets are attracted to it and less paint is wasted. In a precipitator, dust particles pick up charge and are attracted to oppositely charged plates, cleaning the exhaust gas. The same principles explain why clothes cling after tumble drying and why a Van de Graaff generator makes hair stand on end.</p>

<h3>Worked example: a mixed circuit and a mains calculation</h3>
<p><strong>Question:</strong> A 12 V supply is connected to a 4 &Omega; resistor in series with a parallel pair of 6 &Omega; and 12 &Omega; resistors. (a) Find the total resistance. (b) Find the current from the supply. (c) Find the potential difference across the 4 &Omega; resistor. (d) Find the current in the 6 &Omega; resistor. (e) A 2.3 kW kettle is used on a 230 V supply for 4 minutes; find the current and the energy transferred.</p>
<p><strong>Part (a):</strong> The parallel pair has 1/R = 1/6 + 1/12 = 3/12, so R = 4 &Omega;. The total is 4 + 4 = 8 &Omega;. The parallel combination equals the series resistor, which is a useful check but not a general rule.</p>
<p><strong>Part (b):</strong> I = V/R = 12/8 = 1.5 A. This is the current through the 4 &Omega; resistor and the total current entering the parallel pair.</p>
<p><strong>Part (c):</strong> V = IR = 1.5 &times; 4 = 6 V. The remaining 6 V is across the parallel pair, because the voltages in series add to 12 V.</p>
<p><strong>Part (d):</strong> The parallel pair has 6 V across each branch. The current in the 6 &Omega; resistor is 6/6 = 1 A; the current in the 12 &Omega; resistor is 6/12 = 0.5 A. The branch currents add to 1.5 A, which matches the supply current.</p>
<p><strong>Part (e):</strong> I = P/V = 2,300/230 = 10 A. The time is 4 &times; 60 = 240 s, so E = Pt = 2,300 &times; 240 = 552,000 J = 552 kJ. In kWh, 2.3 kW &times; (4/60) h = 0.153 kWh. A 13 A fuse is suitable; a 10 A fuse would be at its limit and could nuisance-blow.</p>

<h3>Common mistakes</h3>
<ul>
<li>Connecting an ammeter in parallel or a voltmeter in series; the meters must be placed correctly.</li>
<li>Adding resistances in parallel by simple addition instead of using reciprocals.</li>
<li>Forgetting that the total parallel resistance is smaller than the smallest branch resistance.</li>
<li>Using the supply voltage across each resistor in a series circuit instead of sharing it.</li>
<li>Confusing power (watts) with energy (joules) and forgetting to convert minutes to seconds.</li>
<li>Saying the earth wire carries current in normal operation; it carries current only in a fault.</li>
<li>Placing the fuse in the neutral wire instead of the live wire.</li>
<li>Explaining static charge as "rubbing creates charge" rather than "rubbing transfers electrons".</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A 2.5 V supply drives a current of 0.4 A through a resistor for 30 s. Find the charge that flows and the energy transferred.</p>
<p><strong>Answer:</strong> Q = It = 0.4 &times; 30 = 12 C. E = QV = 12 &times; 2.5 = 30 J. The power is P = VI = 1 W, and E = Pt = 1 &times; 30 = 30 J, which checks.</p>
<p><strong>Question 2:</strong> Two resistors of 3 &Omega; and 6 &Omega; are connected in parallel across a 9 V supply. Find the current in each resistor and the total current.</p>
<p><strong>Answer:</strong> The voltage across each branch is 9 V. The currents are 9/3 = 3 A and 9/6 = 1.5 A, so the total is 4.5 A. The equivalent resistance is 9/4.5 = 2 &Omega;, which is less than 3 &Omega; as expected.</p>
<p><strong>Question 3:</strong> Explain why a metal case should be earthed and how the earth wire protects a user.</p>
<p><strong>Answer:</strong> If a fault connects the live wire to the metal case, the case becomes live and a person touching it could receive a shock. The earth wire provides a low-resistance path from the case to the ground, so a large current flows, the fuse blows and the supply is disconnected. The case is then safe.</p>
<p><strong>Question 4:</strong> A filament lamp is connected to a supply whose voltage is gradually increased. Sketch and explain the current-voltage graph.</p>
<p><strong>Answer:</strong> The graph curves, with the current increasing less quickly at higher voltages. As the current rises, the filament's temperature rises, so its resistance increases; a higher resistance allows less current for the same voltage increase. The graph passes through the origin and is steepest at low voltages.</p>

<h3>Revision routine that moves the grade</h3>
<p>Practise circuit diagrams until you can place the meters without thinking. Then write the three equations — Q = It, V = IR and P = VI — on one card and derive the combinations (E = QV, P = I&sup2;R, P = V&sup2;/R) from them. Do one series and one parallel calculation each day, checking that the voltages add and the currents add. For mains safety, practise the fault story in four steps: fault, case live, earth path, fuse blows. For static, describe the electron transfer first and the force second; that order matches the mark scheme.</p>
`,
  },
  {
    topicSlug: "waves-and-light",
    title: "IGCSE Physics (Edexcel): Waves and Light",
    html: `
<h2>IGCSE Physics (Edexcel): Waves and Light</h2>
<p>Edexcel International GCSE Physics (4PH1) uses waves to connect sound, light, the electromagnetic spectrum and optical fibres. The same wave equation applies to all of them, and the same ray diagram rules apply to reflection, refraction and lenses. This note builds the wave model first, then applies it to reflection and refraction, lenses, the electromagnetic spectrum and sound, with worked examples that show the unit conversions and the angles measured from the normal. The aim is to choose the right relationship quickly and to draw the diagram that makes the answer visible.</p>

<h3>What the 4PH1 waves section asks of you</h3>
<p>The specification expects you to describe waves using amplitude, wavelength, frequency and speed, to use v = f&lambda;, and to explain reflection, refraction and diffraction. For light, you need ray diagrams for mirrors and lenses, the electromagnetic spectrum with uses and dangers, and the conditions for total internal reflection. For sound, you need the longitudinal wave model, the speed in different media, and the uses of ultrasound.</p>
<ul>
<li>Distinguishing transverse and longitudinal waves and using the wave equation.</li>
<li>Describing reflection, refraction, diffraction and the conditions for total internal reflection.</li>
<li>Drawing ray diagrams for convex and concave lenses and calculating magnification.</li>
<li>Recalling the electromagnetic spectrum in order, with uses and hazards.</li>
<li>Explaining sound as a longitudinal wave and comparing speeds in solids, liquids and gases.</li>
<li>Using ultrasound for distance measurement and describing its medical uses.</li>
</ul>

<h3>Wave properties and the wave equation</h3>
<p>A wave transfers energy without transferring matter. In a transverse wave, the particles oscillate perpendicular to the direction of energy transfer; light and water surface waves are transverse. In a longitudinal wave, the particles oscillate parallel to the direction of energy transfer; sound is longitudinal. The amplitude is the maximum displacement from the rest position, the wavelength is the distance between two consecutive corresponding points, and the frequency is the number of complete oscillations per second, measured in hertz.</p>
<p>The period is the time for one complete oscillation: T = 1/f. A wave with a frequency of 50 Hz has a period of 0.02 s. The wave equation is v = f&lambda;, where v is the wave speed, f is the frequency and &lambda; is the wavelength. A sound wave with a frequency of 500 Hz and a wavelength of 0.68 m travels at 500 &times; 0.68 = 340 m/s. Rearranging is part of the skill: f = v/&lambda; and &lambda; = v/f.</p>
<p>The speed of a wave depends on the medium, not on its frequency. When a wave enters a new medium, its frequency stays the same, but its speed and wavelength change. This is why light bends when it enters glass: the frequency is unchanged, the speed falls, and the wavelength shortens. The wave equation still holds in each medium with the new speed and wavelength.</p>

<h3>Reflection and refraction</h3>
<p>Reflection follows the law: the angle of incidence equals the angle of reflection, both measured from the normal. A plane mirror forms a virtual image that is the same size as the object, as far behind the mirror as the object is in front, and laterally inverted. A ray diagram should show the normal as a dashed line, the incident and reflected rays with arrows, and the virtual image behind the mirror.</p>
<p>Refraction is the change of direction when a wave passes from one medium to another because its speed changes. Entering a denser medium such as glass, light slows down and bends towards the normal. Leaving glass into air, it speeds up and bends away from the normal. The refractive index is n = sin i / sin r for light going from air into the medium, and n = 1/sin c where c is the critical angle. For glass with n = 1.5, the critical angle is sin&#8315;&sup1;(1/1.5) = 41.8&deg;.</p>
<p>Total internal reflection occurs when light travelling in a denser medium hits the boundary at an angle greater than the critical angle. The light is reflected back inside the medium instead of refracting out. This is the principle of the optical fibre: light enters at a shallow angle and reflects repeatedly along the fibre, carrying a signal with little loss. It is also why a diamond sparkles and why a prism can reflect light by 90&deg; or 180&deg;.</p>

<h3>Lenses and ray diagrams</h3>
<p>A convex lens is thicker in the middle and converges parallel rays to the principal focus. A concave lens is thinner in the middle and diverges parallel rays as if they came from a virtual focus behind the lens. The focal length is the distance from the lens to the principal focus; a shorter focal length means a more powerful lens.</p>
<p>For a convex lens, three rays are enough: a ray parallel to the principal axis refracts through the focus; a ray through the centre continues straight; a ray through the focus on the object side emerges parallel to the axis. Where two rays meet, the image forms. If the object is beyond 2F, the image is real, inverted and smaller. Between F and 2F, the image is real, inverted and larger. Inside F, the image is virtual, upright and larger, which is how a magnifying glass works.</p>
<table border="1" cellpadding="6">
<tr><th>Object position</th><th>Image type</th><th>Use</th></tr>
<tr><td>Beyond 2F</td><td>Real, inverted, diminished</td><td>Camera</td></tr>
<tr><td>At 2F</td><td>Real, inverted, same size</td><td>Copying</td></tr>
<tr><td>Between F and 2F</td><td>Real, inverted, enlarged</td><td>Projector</td></tr>
<tr><td>Inside F</td><td>Virtual, upright, enlarged</td><td>Magnifying glass</td></tr>
</table>
<p>Magnification = image height / object height. A 2 cm object produces a 6 cm image, so the magnification is 3. The image is inverted, so the magnification could be quoted as &minus;3 in a sign convention, but IGCSE answers usually give the size ratio as a positive number and describe the inversion in words. A concave lens always produces a virtual, upright, diminished image.</p>

<h3>The electromagnetic spectrum</h3>
<p>The electromagnetic spectrum, in order of increasing frequency and decreasing wavelength, is radio, microwave, infrared, visible light, ultraviolet, X-rays and gamma rays. All electromagnetic waves are transverse, travel at the speed of light in a vacuum, and can transfer energy without a medium. Visible light is a small part of the spectrum, from red at about 700 nm to violet at about 400 nm.</p>
<table border="1" cellpadding="6">
<tr><th>Region</th><th>Typical use</th><th>Hazard</th></tr>
<tr><td>Radio</td><td>Broadcasting and communications</td><td>Low energy; heating at very high intensity</td></tr>
<tr><td>Microwave</td><td>Cooking, satellite and mobile links</td><td>Heating of body tissue</td></tr>
<tr><td>Infrared</td><td>Heaters, remote controls, thermal imaging</td><td>Skin burns</td></tr>
<tr><td>Visible</td><td>Sight, photography, illumination</td><td>Bright light can damage the retina</td></tr>
<tr><td>Ultraviolet</td><td>Sterilisation, sun tanning, fluorescent lamps</td><td>Sunburn, skin cancer, eye damage</td></tr>
<tr><td>X-rays</td><td>Medical imaging, security scanning</td><td>Ionising; cell damage</td></tr>
<tr><td>Gamma rays</td><td>Sterilising equipment, cancer treatment</td><td>Ionising; cell damage</td></tr>
</table>
<p>The higher the frequency, the greater the energy of each photon, and the more likely the radiation is to ionise atoms. That is why ultraviolet, X-rays and gamma rays are the main hazards, while radio waves are not ionising. The uses follow from the properties: microwaves penetrate food and are absorbed by water; infrared is emitted by warm objects; X-rays pass through soft tissue but are absorbed by bone; gamma rays are penetrating enough to sterilise packaged equipment.</p>

<h3>Sound and ultrasound</h3>
<p>Sound is a longitudinal wave that needs a medium. It travels fastest in solids, slower in liquids and slowest in gases, because the particles are closer together and pass the vibration on more quickly. In air at room temperature, sound travels at about 340 m/s. Sound cannot travel through a vacuum, which is why there is no sound in space.</p>
<p>The frequency of a sound determines its pitch; the amplitude determines its loudness. Humans hear roughly from 20 Hz to 20,000 Hz. Ultrasound has a frequency above 20,000 Hz and is used for medical imaging, cleaning and distance measurement. An ultrasound pulse is sent out and the echo is timed; the distance is speed &times; time / 2, because the sound travels to the object and back. If an echo returns after 0.08 s in water where sound travels at 1,500 m/s, the object is 1,500 &times; 0.08 / 2 = 60 m away.</p>
<p>Seismic waves are used to study the Earth's interior. P-waves are longitudinal and travel through solids and liquids; S-waves are transverse and cannot travel through liquids. The shadow zone where S-waves are not detected is evidence that part of the Earth's core is liquid. This is the same wave model applied on a planetary scale.</p>

<h3>Worked example: refraction, a lens and an echo</h3>
<p><strong>Question:</strong> A ray of light in air hits a glass block at an angle of incidence of 40&deg;. The refractive index of the glass is 1.5. (a) Find the angle of refraction. (b) Find the critical angle for the glass. (c) A convex lens of focal length 10 cm forms an image of an object 30 cm away. Describe the image. (d) An ultrasound pulse takes 0.06 s to return from a shoal of fish; sound travels at 1,500 m/s in water. Find the depth of the shoal.</p>
<p><strong>Part (a):</strong> n = sin i / sin r, so sin r = sin 40&deg; / 1.5 = 0.6428/1.5 = 0.4285, and r = 25.4&deg;. The ray bends towards the normal because it is entering a denser medium.</p>
<p><strong>Part (b):</strong> sin c = 1/n = 1/1.5 = 0.6667, so c = 41.8&deg;. At angles greater than this, total internal reflection occurs.</p>
<p><strong>Part (c):</strong> The object is beyond 2F (2F = 20 cm) and beyond 3F, so the image is real, inverted and smaller than the object. It forms between F and 2F on the other side of the lens. A ray parallel to the axis passes through the focus, and a ray through the centre continues straight; their intersection gives the image position.</p>
<p><strong>Part (d):</strong> The sound travels to the shoal and back, so the distance is speed &times; time / 2 = 1,500 &times; 0.06 / 2 = 45 m. Forgetting to divide by 2 is the most common error in echo questions; the time is for the round trip.</p>

<h3>Common mistakes</h3>
<ul>
<li>Measuring angles from the surface instead of from the normal.</li>
<li>Using v = f&lambda; with the frequency in kilohertz or the wavelength in centimetres without converting.</li>
<li>Saying that light bends because it "wants to go straight"; the cause is the change of speed.</li>
<li>Forgetting that frequency stays constant when a wave enters a new medium.</li>
<li>Drawing a real image on the same side of the lens as the object.</li>
<li>Placing radio waves at the high-frequency end of the electromagnetic spectrum.</li>
<li>Saying sound can travel through a vacuum, or that louder sound means higher pitch.</li>
<li>Forgetting to halve the echo time when calculating a distance.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> A wave has a frequency of 2.5 kHz and a wavelength of 0.12 m. Find its speed.</p>
<p><strong>Answer:</strong> Convert the frequency to hertz: 2.5 kHz = 2,500 Hz. Then v = f&lambda; = 2,500 &times; 0.12 = 300 m/s. Leaving the frequency as 2.5 gives 0.3 m/s, which is wrong by a factor of 1,000.</p>
<p><strong>Question 2:</strong> Explain why a pencil in a glass of water appears bent at the surface.</p>
<p><strong>Answer:</strong> Light from the submerged part of the pencil travels from water into air. It speeds up at the boundary and bends away from the normal. The eye traces the rays back in straight lines, so the submerged part appears to be in a different position from where it really is. The pencil is not actually bent; the refraction changes the apparent direction of the light.</p>
<p><strong>Question 3:</strong> State two differences between a convex and a concave lens.</p>
<p><strong>Answer:</strong> A convex lens is thicker in the middle and converges parallel rays to a real focus; a concave lens is thinner in the middle and diverges parallel rays so they appear to come from a virtual focus. A convex lens can form real or virtual images; a concave lens always forms a virtual, upright, diminished image.</p>
<p><strong>Question 4:</strong> A ship sends a sonar pulse and receives the echo after 1.2 s. Sound travels at 1,500 m/s in seawater. How far away is the seabed?</p>
<p><strong>Answer:</strong> Distance = speed &times; time / 2 = 1,500 &times; 1.2 / 2 = 900 m. The pulse travels down and back, so the one-way distance is half the total.</p>

<h3>Revision routine that moves the grade</h3>
<p>Learn the electromagnetic spectrum in order with one use and one hazard for each region; write it from memory twice a week. Practise the wave equation with the frequency converted to hertz and the wavelength converted to metres before substituting. For ray diagrams, draw the normal first and measure every angle from it. For lenses, memorise the three rays and the four object positions in the table above, then draw one diagram for each position. For sound, practise echo questions with the divide-by-two step written explicitly, because it is the most frequently lost mark in the topic.</p>
`,
  },
  {
    topicSlug: "energy-and-particles",
    title: "IGCSE Physics (Edexcel): Energy, Solids, Liquids and Gases",
    html: `
<h2>IGCSE Physics (Edexcel): Energy, Solids, Liquids and Gases</h2>
<p>Edexcel International GCSE Physics (4PH1) connects energy transfer to the behaviour of particles. The same energy that raises a temperature can change a state, and the same particle model explains density, pressure and diffusion. This note covers energy stores and transfers, conservation and efficiency, specific heat capacity, specific latent heat, density and the states of matter, conduction, convection and radiation, and gas pressure and the gas laws. Worked examples show the arithmetic for heating, changing state and compressing a gas, because those three calculations carry most of the marks in this section.</p>

<h3>What the 4PH1 energy and particles section asks of you</h3>
<p>The specification expects you to describe energy stores and the pathways between them, to calculate energy changes with the correct equation, and to explain the particle model behind heating and pressure. Questions often combine two ideas: a kettle transfers electrical energy to heat water, and the water then changes state. Keep the energy chain and the particles in the same answer; the marks are usually split between the calculation and the explanation.</p>
<ul>
<li>Describing energy stores and transfers, and applying conservation of energy.</li>
<li>Calculating kinetic, gravitational potential and elastic potential energy.</li>
<li>Calculating efficiency and explaining where wasted energy goes.</li>
<li>Using E = mc&Delta;T for specific heat capacity.</li>
<li>Using E = mL for specific latent heat.</li>
<li>Calculating density and explaining the particle arrangements in solids, liquids and gases.</li>
<li>Explaining conduction, convection and radiation, and reducing unwanted transfer.</li>
<li>Explaining gas pressure and using the gas laws.</li>
</ul>

<h3>Energy stores, transfers and conservation</h3>
<p>Energy is stored in several ways: kinetic (a moving object), gravitational potential (an object raised above a reference level), elastic potential (a stretched spring), thermal (a warm object), chemical (food, fuel, batteries), nuclear, electrostatic and magnetic. Energy is transferred by mechanical work, electrical work, heating or radiation. A falling ball transfers gravitational potential energy to kinetic energy; a battery transfers chemical energy electrically to a lamp, which transfers it by heating and radiation to the surroundings.</p>
<p>The law of conservation of energy says energy cannot be created or destroyed, only transferred between stores. In practice, some energy is always transferred to the surroundings by heating, so the useful energy is less than the total input. A motor that receives 500 J electrically and transfers 350 J usefully to kinetic energy has an efficiency of 350/500 = 0.70, or 70%. The remaining 150 J is transferred to thermal energy by friction and resistance.</p>
<p>The equations for the main stores are KE = 1/2 mv&sup2;, GPE = mgh, and elastic potential energy = 1/2 kx&sup2;. A 0.5 kg ball moving at 8 m/s has 16 J of kinetic energy; lifted 3 m, it gains 0.5 &times; 9.8 &times; 3 = 14.7 J of gravitational potential energy. The two values are not equal because the ball was not thrown and caught at the same speed; energy conservation applies to a complete process, not to two arbitrary states.</p>

<h3>Specific heat capacity</h3>
<p>Specific heat capacity is the energy needed to raise the temperature of 1 kg of a substance by 1&deg;C. The equation is E = mc&Delta;T, where m is the mass in kilograms, c is the specific heat capacity in J/(kg&deg;C), and &Delta;T is the temperature change. Water has a high specific heat capacity, about 4,200 J/(kg&deg;C), which is why it takes a long time to heat and a long time to cool.</p>
<p>To heat 2 kg of water from 20&deg;C to 80&deg;C: E = 2 &times; 4,200 &times; 60 = 504,000 J = 504 kJ. A 2 kW kettle transfers 2,000 J per second, so the theoretical time is 504,000/2,000 = 252 s, or 4.2 minutes. A real kettle takes longer because some energy is transferred to the kettle body and the surroundings; the efficiency might be 80%, giving 315 s, or 5.25 minutes.</p>
<p>The temperature change is not the same as the final temperature. If a 0.4 kg block of aluminium (c = 900 J/(kg&deg;C)) absorbs 7,200 J, the temperature rise is &Delta;T = E/(mc) = 7,200/(0.4 &times; 900) = 20&deg;C. If it started at 15&deg;C, it ends at 35&deg;C. Mixing problems use the same equation with the principle that heat lost equals heat gained, assuming no losses to the surroundings.</p>

<h3>Specific latent heat</h3>
<p>Specific latent heat is the energy needed to change the state of 1 kg of a substance without changing its temperature. For melting or freezing, it is the specific latent heat of fusion; for boiling or condensing, it is the specific latent heat of vaporisation. The equation is E = mL. During a change of state, the energy goes into breaking or forming bonds between particles, not into increasing their kinetic energy, so the temperature stays constant.</p>
<p>To melt 0.5 kg of ice at 0&deg;C, with L = 334,000 J/kg: E = 0.5 &times; 334,000 = 167,000 J. To then heat the melted water to 20&deg;C: E = 0.5 &times; 4,200 &times; 20 = 42,000 J. The total is 209,000 J. Melting takes far more energy than the subsequent heating, which is why ice cools a drink so effectively. To boil 0.5 kg of water at 100&deg;C, with L = 2,260,000 J/kg, requires 1,130,000 J, more than six times the energy needed to heat the same water from 0&deg;C to 100&deg;C.</p>
<p>A heating curve for water shows the temperature rising, then a flat section at 0&deg;C while ice melts, then rising to 100&deg;C, then another flat section while water boils. The flat sections are the changes of state; the length of each is proportional to the latent heat. The curve is a graph of temperature against time, and the gradient of a rising section depends on the specific heat capacity and the power supplied.</p>

<h3>Density and states of matter</h3>
<p>Density is mass per unit volume: &rho; = m/V, measured in kg/m&sup3;. A block of mass 2.4 kg and volume 0.003 m&sup3; has a density of 800 kg/m&sup3;. To convert g/cm&sup3; to kg/m&sup3;, multiply by 1,000; water has a density of 1 g/cm&sup3; or 1,000 kg/m&sup3;. An object floats if its average density is less than the density of the liquid, because the upthrust equals the weight of the displaced liquid.</p>
<table border="1" cellpadding="6">
<tr><th>State</th><th>Particle arrangement</th><th>Motion</th><th>Shape and volume</th></tr>
<tr><td>Solid</td><td>Regular, close together</td><td>Vibrate about fixed positions</td><td>Fixed shape and volume</td></tr>
<tr><td>Liquid</td><td>Close, irregular</td><td>Move past each other</td><td>Fixed volume, takes the container's shape</td></tr>
<tr><td>Gas</td><td>Far apart, random</td><td>Fast, random motion</td><td>Fills the container</td></tr>
</table>
<p>Heating a solid makes its particles vibrate more; at the melting point, the vibrations become strong enough to overcome the forces holding the particles in place, and the solid becomes a liquid. Heating a liquid gives the particles enough energy to escape the surface and form a gas. The particles themselves do not expand; the spacing between them does. This is why a gas fills its container and a solid keeps its shape.</p>
<p>Diffusion is the spreading of particles from a region of higher concentration to one of lower concentration, caused by random motion. A drop of ink spreads through water without stirring; the smell of perfume crosses a room. Diffusion is faster at higher temperatures because the particles have more kinetic energy and move faster. In a gas, the particles are far apart, so diffusion is faster than in a liquid.</p>

<h3>Conduction, convection and radiation</h3>
<p>Conduction is the transfer of energy through a solid by particles vibrating and passing energy to their neighbours. Metals conduct well because they also have free electrons that carry energy quickly. Non-metals and gases are poor conductors because their particles are not free to move and the vibrations are passed on slowly. Insulation materials trap air, which is a poor conductor, so less energy is transferred through the walls of a house.</p>
<p>Convection is the transfer of energy in a liquid or gas by the movement of the particles themselves. Heated fluid expands, becomes less dense and rises; cooler, denser fluid sinks to take its place, setting up a convection current. Convection cannot occur in a solid because the particles cannot move from place to place. A radiator heats a room by convection, and a freezer is placed at the top of a fridge because cold, dense air sinks.</p>
<p>Radiation is the transfer of energy by electromagnetic waves, mainly infrared. It does not need a medium, so energy can reach the Earth from the Sun through space. Dark, matt surfaces absorb and emit infrared better than light, shiny surfaces. A shiny surface reflects radiation, which is why a vacuum flask has a silvered inner surface; the vacuum between the walls stops conduction and convection, and the silvering reduces radiation.</p>

<h3>Gas pressure and the gas laws</h3>
<p>Gas pressure is caused by particles colliding with the walls of the container. Each collision exerts a small force; the total force per unit area is the pressure. Increasing the temperature makes the particles move faster, so they collide more often and with more force, increasing the pressure. Decreasing the volume makes the particles collide with the walls more often, which also increases the pressure.</p>
<p>Boyle's law says that for a fixed mass of gas at constant temperature, pressure &times; volume is constant: p1V1 = p2V2. If 2.0 m&sup3; of gas at 100 kPa is compressed to 0.5 m&sup3; at constant temperature, the pressure becomes 100 &times; 2.0 / 0.5 = 400 kPa. The pressure law says that at constant volume, p/T is constant, with T in kelvin. The combined gas law is p1V1/T1 = p2V2/T2.</p>
<p>Convert temperatures to kelvin by adding 273. A gas at 27&deg;C is at 300 K. If it is heated to 327&deg;C at constant volume, the pressure multiplies by 600/300 = 2. A gas at 200 kPa and 300 K in a 3 m&sup3; container is compressed to 1 m&sup3; and heated to 400 K; the new pressure is 200 &times; 3 / 300 &times; 400 / 1 = 800 kPa. Keeping the pressure and volume in the same units is essential; the temperature must be in kelvin.</p>

<h3>Worked example: heating, melting and compressing</h3>
<p><strong>Question:</strong> A 0.8 kg block of ice at &minus;10&deg;C is heated until it becomes water at 20&deg;C. The specific heat capacity of ice is 2,100 J/(kg&deg;C), the specific latent heat of fusion is 334,000 J/kg, and the specific heat capacity of water is 4,200 J/(kg&deg;C). (a) Find the energy to warm the ice to 0&deg;C. (b) Find the energy to melt it. (c) Find the energy to warm the water to 20&deg;C. (d) Find the total energy. (e) A gas at 100 kPa in a 2 m&sup3; container is compressed to 0.8 m&sup3; at constant temperature; find the new pressure.</p>
<p><strong>Part (a):</strong> E = mc&Delta;T = 0.8 &times; 2,100 &times; 10 = 16,800 J. The temperature change is 10&deg;C, not &minus;10&deg;C; a difference is always positive when the temperature rises.</p>
<p><strong>Part (b):</strong> E = mL = 0.8 &times; 334,000 = 267,200 J. The temperature stays at 0&deg;C during melting.</p>
<p><strong>Part (c):</strong> E = 0.8 &times; 4,200 &times; 20 = 67,200 J. The water starts at 0&deg;C and ends at 20&deg;C.</p>
<p><strong>Part (d):</strong> The total is 16,800 + 267,200 + 67,200 = 351,200 J, or 351 kJ to 3 significant figures. Melting accounts for about 76% of the total, which is why ice is such an effective coolant.</p>
<p><strong>Part (e):</strong> p1V1 = p2V2, so p2 = p1V1/V2 = 100 &times; 2 / 0.8 = 250 kPa. The volume fell by a factor of 2.5, so the pressure rose by the same factor.</p>

<h3>Common mistakes</h3>
<ul>
<li>Using the final temperature instead of the temperature change in E = mc&Delta;T.</li>
<li>Forgetting to convert grams to kilograms, or minutes to seconds.</li>
<li>Using the specific heat capacity during a change of state instead of the latent heat.</li>
<li>Thinking the temperature rises while a substance is melting; it stays constant.</li>
<li>Using degrees Celsius instead of kelvin in the gas laws.</li>
<li>Adding pressures or volumes without checking that the units match.</li>
<li>Saying convection can happen in a solid; the particles cannot move.</li>
<li>Confusing density with mass, or forgetting to cube the conversion when changing cm&sup3; to m&sup3;.</li>
</ul>

<h3>Exam-style questions with answers</h3>
<p><strong>Question 1:</strong> How much energy is needed to raise the temperature of 500 g of copper from 20&deg;C to 120&deg;C? The specific heat capacity of copper is 390 J/(kg&deg;C).</p>
<p><strong>Answer:</strong> Convert the mass to kilograms: 0.5 kg. E = mc&Delta;T = 0.5 &times; 390 &times; 100 = 19,500 J. The temperature change is 100&deg;C.</p>
<p><strong>Question 2:</strong> Explain why the temperature of a boiling liquid does not rise even though energy is still being supplied.</p>
<p><strong>Answer:</strong> The energy is used to overcome the forces between the particles so that they can escape as a gas, not to increase their average kinetic energy. Temperature is a measure of the average kinetic energy of the particles, so it stays constant during the change of state. Once all the liquid has boiled, further energy raises the temperature of the gas.</p>
<p><strong>Question 3:</strong> A gas occupies 4 m&sup3; at 150 kPa and 300 K. It is heated to 450 K at constant volume. Find the new pressure.</p>
<p><strong>Answer:</strong> At constant volume, p/T is constant, so p2 = p1 T2/T1 = 150 &times; 450 / 300 = 225 kPa. The volume does not appear because it is unchanged; using the combined gas law gives the same result.</p>
<p><strong>Question 4:</strong> A vacuum flask has a double glass wall with a vacuum between the walls and a silvered inner surface. Explain how each feature reduces energy transfer.</p>
<p><strong>Answer:</strong> The vacuum stops conduction and convection because there are no particles to carry the energy. The silvered surface reflects infrared radiation back into the flask, reducing radiation. The stopper reduces convection and evaporation from the top. Together they keep a hot drink hot and a cold drink cold by reducing all three transfer mechanisms.</p>

<h3>Revision routine that moves the grade</h3>
<p>Write the energy equations on one card and label the units: E in joules, m in kilograms, c in J/(kg&deg;C), &Delta;T in &deg;C. Do one heating, one melting and one gas-law calculation each day, converting units before substituting. For the particle explanations, draw the three states side by side and describe the arrangement, motion and energy. For the transfer mechanisms, use the same three-part answer: what moves, why it moves, and how to reduce it. Finally, practise the heating curve for water from memory and label the flat sections with the latent heat.</p>
`,
  },
];
