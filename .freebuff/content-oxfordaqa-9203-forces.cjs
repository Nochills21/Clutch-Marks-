// OxfordAQA International GCSE Physics 9203 — topic 3.1 Forces and their effects.
// Statements covered: 3.1.1 Forces and their interactions, 3.1.2 Motion,
// 3.1.3 Resultant forces, 3.1.4 Momentum, 3.1.5 Safety in public transport,
// 3.1.6 Forces and terminal velocity, 3.1.7 Centre of mass, 3.1.8 Moments and
// levers.
//
// The topic is taught as one chain: a force changes a shape or a motion, so the
// note starts with what a force is and how two combine, moves to the graphs and
// equations that describe motion, and then to the three places the chain shows
// up in real life — momentum and safety, terminal velocity, and turning effects.
module.exports = {
  topicSlug: "forces-and-their-effects",
  title: "IGCSE Physics (OxfordAQA): Forces and their Effects",
  html: `<h2>Forces and their Effects</h2>
<p>A force is a push or a pull that acts between two objects, and every question in this topic is really asking what that force does. A force can change the shape of an object, change its speed, or change the direction in which it moves — nothing else. Everything that follows is that single sentence made quantitative: which forces act, what they add up to, how the motion changes once they do, and how engineers use a longer time or a shorter distance to keep a force small enough to survive. Learn each equation with the quantity it relates and its unit, because a numerical answer without units loses the mark as reliably as a wrong number.</p>

<h3>3.1.1 Forces and their interactions</h3>
<p>Some quantities are scalars: distance, speed, mass, time and energy have size but no direction. Others are vectors, and the ones you must know are force, velocity, acceleration, momentum, displacement and weight. A vector is written with an arrow, and the arrow's length shows the size while its head shows the direction. Two forces of 3 N and 4 N produce a resultant of 7 N when they act in the same direction, 1 N when they oppose, and 5 N when they act at right angles, because the two then form a right-angled triangle with the resultant as its hypotenuse.</p>
<p>Forces are either contact forces — friction, air resistance, tension, normal contact, upthrust — or non-contact forces that act across a gap: gravitational, electrostatic and magnetic. Weight is the gravitational force on a mass and always acts vertically downwards from the centre of mass, whereas mass is the quantity of matter in kilogrammes and does not change with position.</p>
<ul>
  <li><strong>Weight</strong> is measured in newtons and depends on the gravitational field strength, so 1 kg weighs 9.8 N on Earth and about 1.6 N on the Moon.</li>
  <li><strong>Mass</strong> is measured in kilogrammes and is the same everywhere, which is why a 60 kg astronaut still has 60 kg on the Moon but weighs far less.</li>
  <li><strong>Friction</strong> acts along a surface, opposing relative motion, and converts kinetic energy into heat.</li>
  <li><strong>Normal contact force</strong> acts at right angles to a surface and is not always equal to the weight — on a slope it is smaller.</li>
  <li><strong>Tension</strong> pulls along a rope or cable, and it is the same at both ends of a light string.</li>
  <li><strong>Upthrust</strong> is the upward force from a fluid and explains why objects float when it balances the weight.</li>
</ul>
<p>Newton's third law states that if object A exerts a force on object B, then B exerts an equal and opposite force on A. The two forces are always the same type, always on different objects, and never cancel, because a resultant force is found by adding the forces on one object only. A book resting on a table pushes the table down and the table pushes the book up: those two forces act on different bodies, so they cannot balance each other.</p>

<h3>3.1.2 Motion</h3>
<p>Speed is how fast something moves regardless of direction; velocity is speed in a stated direction. Acceleration is the rate of change of velocity, so an object moving in a circle at constant speed is accelerating because its direction is changing.</p>
<p>a = Δv ÷ t</p>
<p><em>Key:</em> a = acceleration (m/s²); Δv = change in velocity (m/s), found as final minus initial velocity; t = time taken (s).</p>
<p>A distance-time graph shows distance travelled against time, and its gradient is the speed. A velocity-time graph shows velocity against time, and its gradient is the acceleration while the area under it is the distance travelled. On a velocity-time graph a horizontal line means constant velocity, a straight rising line means uniform acceleration, and a line falling towards zero on the time axis means deceleration.</p>
<p>v = u + a t</p>
<p><em>Key:</em> v = final velocity (m/s); u = initial velocity (m/s); a = acceleration (m/s²); t = time (s).</p>
<p>v² = u² + 2 a s</p>
<p><em>Key:</em> v = final velocity (m/s); u = initial velocity (m/s); a = acceleration (m/s²); s = displacement (m).</p>
<p>s = u t + ½ a t²</p>
<p><em>Key:</em> s = displacement (m); u = initial velocity (m/s); t = time (s); a = acceleration (m/s²).</p>

<h3>3.1.3 Resultant forces</h3>
<p>The resultant force is the single force that has the same effect as all the forces acting on an object added together. If the resultant is zero the object is in equilibrium: it stays at rest, or continues at constant velocity. That is Newton's first law, and it is why a car cruising at a steady 70 mph has a driving force exactly equal to the total drag and friction on it.</p>
<p>F = m a</p>
<p><em>Key:</em> F = resultant force (N); m = mass (kg); a = acceleration (m/s²).</p>
<p>Newton's second law is the most used equation in the topic, and the three ways it is examined are all the same relation rearranged. A larger force gives a larger acceleration on the same mass; a larger mass has a smaller acceleration for the same force; and a resultant of zero gives zero acceleration. Always subtract opposing forces before dividing, because F in the equation is the resultant and not the driving force alone.</p>

<h3>3.1.4 Momentum P</h3>
<p>Momentum is a vector and describes how hard an object is to stop. It is the product of mass and velocity, so a heavy slow lorry can have the same momentum as a light fast car, and the two need the same impulse to stop.</p>
<p>p = m v</p>
<p><em>Key:</em> p = momentum (kg m/s); m = mass (kg); v = velocity (m/s).</p>
<p>In a closed system with no external resultant force, total momentum before an interaction equals total momentum after it. That single statement answers every collision and explosion question: add the momenta before, taking one direction as positive, and set the total equal to the total after. In an explosion the total momentum stays zero, so the fragments fly apart with equal and opposite momenta.</p>
<p>F = Δp ÷ Δt</p>
<p><em>Key:</em> F = force (N); Δp = change in momentum (kg m/s); Δt = time over which it changes (s).</p>
<p>This form of Newton's second law says a force is the rate of change of momentum, and it is the version engineers use. Rearranged as F × Δt = Δp, it says the same change in momentum can be produced by a large force over a short time or a small force over a long time. That product is called the impulse, and it is the whole of the next section.</p>

<h3>3.1.5 Safety in public transport</h3>
<p>Every safety feature in a vehicle does the same thing: it increases the time over which a passenger's momentum falls to zero, and because the change in momentum is fixed by the collision, a longer time means a smaller force on the body.</p>
<div><table border="1">
  <tr><th>Feature</th><th>What it does</th><th>Why that reduces injury</th></tr>
  <tr><td>Crumple zone</td><td>Collapses progressively at the front of the car</td><td>Increases the time taken to stop, so the decelerating force on the occupants is smaller</td></tr>
  <tr><td>Seat belt</td><td>Stretches slightly and holds the passenger back</td><td>Increases the stopping time and spreads the force over a wide area of the chest rather than a small point</td></tr>
  <tr><td>Air bag</td><td>Inflates to cushion the head and chest</td><td>Increases the stopping distance and time, and spreads the force over a larger area, reducing pressure</td></tr>
  <tr><td>Helmet</td><td>A crushable inner layer inside a hard shell</td><td>Slows the head more gradually and spreads the impact load</td></tr>
</table></div>
<p>Pressure matters as much as force here, because pressure is force per unit area. The same force spread over a hundred times the area gives a hundredth of the pressure, which is why a seat belt is wide and an air bag is large rather than a narrow strap that would cut into the body.</p>

<h3>3.1.6 Forces and terminal velocity</h3>
<p>When an object falls, weight pulls it down and drag opposes the motion. Drag increases with speed, with the cross-sectional area of the object and with the density of the fluid, so as a skydiver speeds up the drag grows until it equals the weight. At that moment the resultant force is zero, the acceleration is zero, and the object falls at a constant maximum speed called the terminal velocity.</p>
<ul>
  <li>At release the speed is zero, drag is zero, and the resultant is the full weight, so acceleration is greatest.</li>
  <li>As speed rises, drag rises and the resultant force and acceleration fall, so the gain in speed per second becomes smaller.</li>
  <li>At terminal velocity the forces balance, acceleration is zero, and the velocity stays constant.</li>
  <li>Opening a parachute increases the area and so the drag, so the resultant acts upwards and the skydiver decelerates to a new, much lower terminal velocity.</li>
</ul>
<p>In the absence of air resistance every object falls with the same acceleration, about 9.8 m/s² near the Earth, regardless of mass. A feather and a coin fall together in a vacuum because drag, not gravity, is what makes them separate in air.</p>

<h3>3.1.7 Centre of mass</h3>
<p>The centre of mass is the point at which an object's whole weight can be taken to act. For a uniform ruler it is at the midpoint; for a symmetrical shape it lies on every axis of symmetry; for an irregular lamina it is found experimentally by hanging the shape freely from a pin and drawing a plumb line from the pin, then repeating from a second point. The centre of mass is where the two lines cross.</p>
<p>An object is stable when its centre of mass lies above its base. Lowering the centre of mass or widening the base makes toppling harder, which is why a racing car is low and wide, why a double-decker bus is forbidden from carrying standing passengers upstairs, and why a tall cupboard is fixed to the wall.</p>
<p>The object topples when a vertical line through its centre of mass falls outside the edge of its base. That is the sentence to write when asked why a block on a slope tips over before it slides.</p>

<h3>3.1.8 Moments and levers</h3>
<p>A moment is the turning effect of a force about a pivot, and it depends on both the force and how far from the pivot it acts.</p>
<p>moment = F × d</p>
<p><em>Key:</em> moment = turning effect (N m); F = force (N); d = perpendicular distance from the pivot to the line of action of the force (m).</p>
<p>The principle of moments states that for an object in equilibrium the total clockwise moment about any point equals the total anticlockwise moment about that point. A lever is a device that exploits the principle: a small force applied far from the pivot balances a large load close to it, so the machine multiplies force at the cost of moving further.</p>
<p>mechanical advantage = load ÷ effort</p>
<p><em>Key:</em> mechanical advantage = how many times the machine multiplies the force (no unit); load = the force overcome (N); effort = the force applied (N).</p>
<p>A lever with the effort two metres from the pivot and the load half a metre away has a mechanical advantage of four, because a 100 N effort balances a 400 N load. Gears are levers in the same sense: a small gear driving a large one turns more slowly but with greater torque, and the ratio of the teeth counts gives the ratio of the turning effects.</p>

<h3>Worked example: stopping a car</h3>
<p>A car of mass 1200 kg travelling at 20 m/s is brought to rest in 4.0 s by a steady braking force. Calculate the deceleration, the braking force and the distance travelled while stopping.</p>
<p>a = Δv ÷ t = (0 - 20) ÷ 4.0 = -5.0 m/s², so the deceleration is 5.0 m/s². F = m a = 1200 × 5.0 = 6000 N. For the distance, s = (u + v) ÷ 2 × t = (20 + 0) ÷ 2 × 4.0 = 40 m.</p>
<p><em>Key:</em> Δv = change in velocity (m/s); t = time (s); a = acceleration (m/s²); m = mass (kg); F = force (N); s = distance (m); u and v = initial and final velocity (m/s).</p>
<p>Now change one thing: the same car stops in 2.0 s instead. The change in velocity is identical, so the deceleration doubles to 10 m/s² and the force doubles to 12,000 N, while the distance halves to 20 m. That is the physics behind the safety table above — the crumple zone lengthens the time so the force stays survivable.</p>
<p>Check the units: kg × m/s² gives kg m/s², which is the newton. If an answer comes out in kg m/s, momentum and force have been confused, and that is the commonest slip in this topic.</p>

<h3>Worked example: momentum in a collision</h3>
<p>A trolley of mass 2.0 kg moving at 3.0 m/s collides with a stationary trolley of mass 1.0 kg and they stick together. Calculate the velocity of the pair afterwards and the momentum of the 2.0 kg trolley before the collision.</p>
<p>p = m v = 2.0 × 3.0 = 6.0 kg m/s. Before: total momentum = 6.0 + 0 = 6.0 kg m/s. After: (2.0 + 1.0) × v = 6.0, so v = 2.0 m/s in the original direction.</p>
<p><em>Key:</em> p = momentum (kg m/s); m = mass (kg); v = velocity (m/s); the combined mass is 3.0 kg because the trolleys move together.</p>
<p>If the pair stopped in 0.10 s, the force on them would be F = Δp ÷ Δt = 6.0 ÷ 0.10 = 60 N. A longer stopping time of 0.50 s would give 12 N for the same change in momentum, which is exactly why barriers and crash cushions are designed to deform.</p>

<h3>Worked example: a balanced beam</h3>
<p>A uniform metre rule is pivoted at its centre. A 2.0 N weight hangs 30 cm to the left of the pivot. Where must a 1.5 N weight hang on the right to balance it?</p>
<p>Anticlockwise moment = 2.0 × 0.30 = 0.60 N m. For balance, 1.5 × d = 0.60, so d = 0.40 m, which is 40 cm to the right of the pivot.</p>
<p><em>Key:</em> moment = turning effect (N m); 2.0 and 1.5 = forces (N); 0.30 and d = perpendicular distances from the pivot (m).</p>
<p>Distances must be converted to metres before multiplying, because the unit of a moment is the newton metre. Leaving 30 cm as 30 gives 60 N m, which is a thousand times too large and is the most frequent error in moment questions.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Adding forces without direction. Two 5 N forces in opposite directions give a resultant of zero, not 10 N.</li>
  <li>Using the driving force in F = m a instead of the resultant force, which double-counts friction and drag.</li>
  <li>Treating mass and weight as the same quantity, or giving weight in kilogrammes.</li>
  <li>Reading the gradient of a distance-time graph as acceleration. On a distance-time graph the gradient is speed; acceleration is the gradient of a velocity-time graph.</li>
  <li>Forgetting that the area under a velocity-time graph is distance, so a deceleration back to zero has area under the axis.</li>
  <li>Measuring a moment distance along the force instead of perpendicular to it.</li>
  <li>Saying a seat belt "absorbs the force". It cannot change the change in momentum; it increases the time, which reduces the force.</li>
  <li>Claiming a falling object has no weight at terminal velocity. Its weight is unchanged; the drag has grown to equal it.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the difference between mass and weight, including their units. <em>Answer:</em> Mass is the quantity of matter in an object, measured in kilogrammes, and is the same everywhere. Weight is the gravitational force on that mass, measured in newtons, and changes with gravitational field strength.</li>
  <li>A cyclist and bicycle of total mass 90 kg accelerate from rest at 2.0 m/s². Calculate the resultant force. <em>Answer:</em> F = m a = 90 × 2.0 = 180 N.</li>
  <li>Explain why a car's crumple zone reduces injury in a collision. <em>Answer:</em> It collapses, so the car and its occupants take longer to stop. The change in momentum is the same, but a longer time gives a smaller force on the occupants through F = Δp ÷ Δt.</li>
  <li>A skydiver jumps and later opens a parachute. Describe how the forces change and how the motion develops. <em>Answer:</em> At first weight exceeds drag and the skydiver accelerates; drag grows with speed until it equals weight and the skydiver falls at a constant terminal velocity. Opening the parachute increases drag, so the resultant acts upwards and the skydiver decelerates to a lower terminal velocity.</li>
  <li>Describe how to find the centre of mass of an irregular card. <em>Answer:</em> Suspend the card freely from a pin through a hole near its edge and draw a plumb line down from the pin. Repeat from a second hole. The centre of mass is where the two lines cross.</li>
  <li>A 0.50 kg ball moving at 8.0 m/s is caught and held stationary in 0.20 s. Calculate the force on the hands. <em>Answer:</em> Change in momentum = 0.50 × 8.0 = 4.0 kg m/s. F = Δp ÷ Δt = 4.0 ÷ 0.20 = 20 N.</li>
  <li>Explain why a double-decker bus must not carry standing passengers upstairs. <em>Answer:</em> Standing passengers raise the centre of mass, which narrows the angle through which the bus can tilt before the vertical line from the centre of mass passes outside the base, so it topples more easily.</li>
  <li>A 4.0 N weight hangs 20 cm from the pivot of a lever. What effort applied 80 cm from the pivot balances it? <em>Answer:</em> Moment = 4.0 × 0.20 = 0.80 N m, so effort = 0.80 ÷ 0.80 = 1.0 N.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can classify quantities as scalars or vectors and give examples of contact and non-contact forces.</li>
  <li>I can find a resultant force for forces in the same line and at right angles.</li>
  <li>I can read speed from a distance-time graph and acceleration and distance from a velocity-time graph.</li>
  <li>I can use a = Δv ÷ t, F = m a, v = u + a t and v² = u² + 2 a s correctly.</li>
  <li>I can calculate momentum and apply conservation of momentum to collisions and explosions.</li>
  <li>I can explain each vehicle safety feature in terms of the time over which momentum changes.</li>
  <li>I can describe terminal velocity for a falling object and for a parachutist.</li>
  <li>I can find a centre of mass and explain stability in terms of its height and the width of the base.</li>
  <li>I can calculate moments, apply the principle of moments and find a mechanical advantage.</li>
</ul>`,
};
