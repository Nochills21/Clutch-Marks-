with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$forces-and-their-effects$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Forces and their Effects</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Forces and their Effects$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Forces and their Effects$lit$, $lit$<h2>Forces and their Effects</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$energy$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Energy</h2>
<p>Energy is the capacity to do work, it is measured in joules, and it is always conserved: it can be transferred from one store to another and from one object to another, but the total amount never changes. What changes is how useful it is. A car engine turns the chemical energy in petrol into motion, and most of the petrol's energy leaves as heat to the surroundings rather than as movement, which is why the topic pairs conservation with dissipation. This note builds the stores-and-pathways language, then the equations that make energy quantitative — work, kinetic and potential energy, power, efficiency and specific heat capacity — and ends with the resources that supply the energy in the first place.</p>

<h3>3.2.1 Forces and energy</h3>
<p>Work is done whenever a force moves an object through a distance in the direction of the force. Lifting a box, pushing a trolley and stretching a spring all transfer energy, and the amount transferred is the work done.</p>
<p>W = F s</p>
<p><em>Key:</em> W = work done, equal to the energy transferred (J); F = force (N); s = distance moved in the direction of the force (m).</p>
<p>Two consequences follow from the equation and both are examined. A force that does not move its object does no work, which is why holding a heavy bag still transfers no energy however tiring it feels. And a force that acts at right angles to the motion does no work either, which is why the Moon's gravity does not change its speed as it orbits.</p>
<p>An object lifted against gravity gains energy in the gravitational potential store, and the gain is the weight multiplied by the height raised.</p>
<p>ΔE = m g h</p>
<p><em>Key:</em> ΔE = gain in gravitational potential energy (J); m = mass (kg); g = gravitational field strength (N/kg), about 9.8 N/kg on Earth; h = height raised (m).</p>
<p>A moving object has energy in its kinetic store, and doubling the speed quadruples that energy because the velocity is squared.</p>
<p>E = ½ m v²</p>
<p><em>Key:</em> E = kinetic energy (J); m = mass (kg); v = speed (m/s); the ½ comes from the derivation from Newton's second law and is not a constant to be forgotten.</p>
<p>These two equations are usually asked together. A ball dropped from a height converts potential energy to kinetic energy, so m g h = ½ m v² and the mass cancels, which is why every object falls at the same speed from the same height in the absence of air resistance.</p>

<h3>3.2.2 Energy transfers, conservation and dissipation of energy</h3>
<p>Energy is stored in a small number of ways: kinetic, gravitational potential, elastic potential, chemical, thermal (internal), nuclear, electrostatic and magnetic. Energy is transferred between stores by four pathways: mechanically by a force doing work, electrically by a current doing work, by heating because of a temperature difference, and by radiation such as light or sound.</p>
<p>Describing a transfer means naming the store it starts in, the pathway, and the store it ends in, in that order. "A battery lights a lamp" scores nothing; "chemical energy in the battery is transferred electrically to the thermal and light stores of the lamp and surroundings" scores the marks.</p>
<ul>
  <li>A falling ball: gravitational potential to kinetic, then kinetic to thermal in the ground and air on impact.</li>
  <li>A torch: chemical to electrical to light and thermal, with the lamp heating as well as glowing.</li>
  <li>A stretched catapult: elastic potential to kinetic as it releases, and some to thermal in the elastic band and air.</li>
  <li>A kettle: electrical to thermal in the water, with some lost by heating the air and the kettle body.</li>
  <li>Food eaten and used in exercise: chemical to kinetic and thermal in the muscles.</li>
  <li>A microphone: sound to electrical, which is the reverse of a loudspeaker.</li>
</ul>
<p>Dissipation is the transfer of energy to the surroundings by heating, spreading it into a larger and cooler body of matter. Dissipated energy is not destroyed and it is not "used up"; it is simply too spread out to be transferred usefully again. That is why a machine can never be 100 per cent efficient, and why the energy that powers a car ultimately warms the atmosphere rather than the road.</p>
<p>efficiency = useful output ÷ total input × 100 %</p>
<p><em>Key:</em> efficiency = the percentage of the input energy that is transferred usefully (no unit, reported as a percentage); useful output = energy transferred usefully (J); total input = energy supplied (J).</p>
<p>Power is the rate at which energy is transferred, and it is what separates two machines that do the same job in different times.</p>
<p>P = E ÷ t</p>
<p><em>Key:</em> P = power (W); E = energy transferred (J); t = time (s); 1 W = 1 J/s.</p>

<h3>3.2.3 Energy resources</h3>
<p>A renewable resource is replenished as it is used, on a human timescale; a non-renewable one is used faster than it forms, so it will eventually run out. Every resource has costs as well as benefits, and an exam answer scores by naming both sides of one specific comparison rather than by praising renewables in general.</p>
<div><table border="1">
  <tr><th>Resource</th><th>Renewable?</th><th>Main advantage</th><th>Main disadvantage</th></tr>
  <tr><td>Coal, oil, gas</td><td>No</td><td>Reliable and high energy density; existing infrastructure</td><td>Releases carbon dioxide and sulfur dioxide; finite</td></tr>
  <tr><td>Nuclear fission</td><td>No</td><td>Very high energy density and no carbon dioxide during operation</td><td>Radioactive waste and decommissioning; high capital cost</td></tr>
  <tr><td>Wind</td><td>Yes</td><td>No fuel and no emissions in use</td><td>Output varies with the weather; visual and noise impact</td></tr>
  <tr><td>Solar</td><td>Yes</td><td>No fuel, no moving parts, works at small scale</td><td>Output falls at night and in cloud; large area needed</td></tr>
  <tr><td>Hydroelectric</td><td>Yes</td><td>Can respond to demand within seconds</td><td>Flooding a valley destroys habitat and displaces people</td></tr>
  <tr><td>Tidal and wave</td><td>Yes</td><td>Predictable timing</td><td>Expensive to build and maintain in a harsh environment</td></tr>
  <tr><td>Geothermal</td><td>Yes</td><td>Constant output whatever the weather</td><td>Only practical where hot rock is near the surface</td></tr>
  <tr><td>Biofuel</td><td>Yes</td><td>Can be carbon neutral over its lifecycle</td><td>Competes with food crops for land and water</td></tr>
</table></div>
<p>Two comparisons are worth remembering in words. A renewable resource is not automatically low impact: a hydroelectric scheme floods a valley, and a wind farm changes a landscape. And "no carbon dioxide" is a claim about operation, not about construction — the steel, concrete and transport in building any power station release carbon dioxide before it generates a single joule.</p>

<h3>Worked example: work, power and efficiency</h3>
<p>A crane lifts a 250 kg load through 12 m in 20 s. Calculate the work done, the useful power output, and the efficiency if the crane's motor draws 40,000 J of energy from the supply in that time.</p>
<p>W = F s, and the force needed to lift at constant speed equals the weight, so F = m g = 250 × 9.8 = 2450 N. W = 2450 × 12 = 29,400 J. Power P = E ÷ t = 29,400 ÷ 20 = 1470 W. Efficiency = 29,400 ÷ 40,000 × 100 % = 73.5 %.</p>
<p><em>Key:</em> m = mass (kg); g = gravitational field strength (N/kg); F = force (N); s = distance (m); W = work done (J); E = energy transferred (J); t = time (s); P = power (W).</p>
<p>The 10,600 J not transferred usefully is not lost: it heats the motor, the cables and the air through friction and electrical resistance. The efficiency figure is a statement about how much of the input reached the load, not about whether energy was conserved.</p>

<h3>Worked example: kinetic and potential energy</h3>
<p>A 0.20 kg ball is thrown upwards at 15 m/s. Calculate its kinetic energy at the moment of release, the maximum height it reaches, and its speed when it returns to the same height.</p>
<p>E = ½ m v² = ½ × 0.20 × 15² = 22.5 J. At the top all of that is in the gravitational store, so m g h = 22.5, giving h = 22.5 ÷ (0.20 × 9.8) = 11.5 m. On return, the same energy is kinetic again, so the speed is 15 m/s in the opposite direction.</p>
<p><em>Key:</em> E = kinetic energy (J); m = mass (kg); v = speed (m/s); h = height (m); g = gravitational field strength (N/kg).</p>
<p>Note the squared term: at half the speed the ball has a quarter of the kinetic energy, not half. That is why a car at 60 mph needs four times the braking distance of one at 30 mph.</p>

<h3>Worked example: heating water</h3>
<p>An electric kettle contains 1.5 kg of water and heats it from 20 °C to 100 °C. Calculate the energy transferred to the water, and the time taken if the kettle is rated at 2000 W and is 80 % efficient.</p>
<p>ΔE = m c Δθ = 1.5 × 4200 × 80 = 504,000 J. At 80 % efficiency the input must be 504,000 ÷ 0.80 = 630,000 J, so t = E ÷ P = 630,000 ÷ 2000 = 315 s, about 5.3 minutes.</p>
<p><em>Key:</em> ΔE = energy transferred to the water (J); m = mass (kg); c = specific heat capacity of water (4200 J/kg °C); Δθ = temperature rise (°C); P = power (W); t = time (s).</p>
<p>Specific heat capacity is the energy needed to raise the temperature of one kilogramme of a substance by one degree Celsius. Water's value is unusually large, which is why it is used in central heating and why coastal climates are milder than inland ones.</p>

<h3>Worked example: cost and payback</h3>
<p>A 3000 W immersion heater runs for 2.0 hours a day. Calculate the energy used in one week and the cost at 30 p per kilowatt-hour.</p>
<p>Energy per day = 3.0 kW × 2.0 h = 6.0 kWh; per week = 42 kWh. Cost = 42 × 0.30 = £12.60.</p>
<p><em>Key:</em> 3.0 kW = the power in kilowatts (3000 W ÷ 1000); 2.0 h = time in hours; 6.0 kWh = energy in kilowatt-hours; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Kilowatt-hours are used for billing because a joule is far too small: one kilowatt-hour is 3,600,000 J. Converting power to kW and time to hours before multiplying is the step that most often goes wrong, and mixing watts with hours gives an answer a thousand times too large.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying energy is "used up" or "lost". It is dissipated — transferred to the surroundings by heating — and the total is conserved.</li>
  <li>Confusing power and energy. Power is the rate of transfer in watts; energy is the amount in joules.</li>
  <li>Forgetting that doubling speed quadruples kinetic energy.</li>
  <li>Using the mass in grammes in E = ½ m v² or ΔE = m c Δθ, which gives an answer a thousand times too small.</li>
  <li>Writing efficiency as a decimal when the question asks for a percentage, or exceeding 100 % by dividing useful output by output instead of input.</li>
  <li>Naming the store and the pathway as if they were interchangeable: a battery stores chemical energy, it does not store electricity.</li>
  <li>Claiming renewable resources have no environmental cost. Wind, tidal and hydro schemes all change habitats.</li>
  <li>Mixing kilowatts and watts in a cost calculation, giving a bill wrong by a factor of a thousand.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the law of conservation of energy. <em>Answer:</em> Energy cannot be created or destroyed, only transferred from one store to another or from one object to another; the total amount stays the same.</li>
  <li>A 60 kg student climbs a flight of stairs 3.5 m high in 4.0 s. Calculate the gain in gravitational potential energy and the useful power developed. <em>Answer:</em> ΔE = m g h = 60 × 9.8 × 3.5 = 2058 J; P = E ÷ t = 2058 ÷ 4.0 = 514 W.</li>
  <li>Describe the energy transfers in a torch when it is switched on. <em>Answer:</em> Chemical energy in the battery is transferred electrically to the lamp, which transfers it to the light and thermal stores; some energy is dissipated to the surroundings by heating.</li>
  <li>A motor lifts a 12 kg load at a steady 0.50 m/s using 90 W of electrical power. Calculate the useful power output and the efficiency. <em>Answer:</em> Weight = 12 × 9.8 = 118 N; useful power = F v = 118 × 0.50 = 59 W; efficiency = 59 ÷ 90 × 100 % = 66 %.</li>
  <li>Explain why a machine can never be 100 % efficient. <em>Answer:</em> Some energy is always transferred to the surroundings by heating through friction, air resistance or electrical resistance, and that dissipated energy cannot be transferred usefully again.</li>
  <li>Compare a wind farm with a coal-fired power station in terms of reliability and environmental impact. <em>Answer:</em> The coal station is reliable because its output can be controlled and increased on demand, but it releases carbon dioxide and sulfur dioxide and the fuel is finite. The wind farm releases no gases while operating and the fuel is free, but its output varies with the weather and the turbines affect the landscape and can be noisy.</li>
  <li>0.50 kg of water is heated by 30 °C. Calculate the energy needed, taking the specific heat capacity as 4200 J/kg °C. <em>Answer:</em> ΔE = m c Δθ = 0.50 × 4200 × 30 = 63,000 J.</li>
  <li>A 2000 W heater is used for 3.0 hours. Calculate the energy used in kilowatt-hours and the cost at 28 p per kilowatt-hour. <em>Answer:</em> 2.0 kW × 3.0 h = 6.0 kWh; 6.0 × 0.28 = £1.68.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can name the energy stores and the four transfer pathways.</li>
  <li>I can describe a transfer as store, pathway, store.</li>
  <li>I can calculate work done, gravitational potential energy and kinetic energy.</li>
  <li>I can explain dissipation and why no machine is 100 % efficient.</li>
  <li>I can calculate efficiency and power and rearrange both equations.</li>
  <li>I can use ΔE = m c Δθ with the correct units for mass and temperature change.</li>
  <li>I can convert between joules and kilowatt-hours and calculate the cost of energy.</li>
  <li>I can compare renewable and non-renewable resources on reliability, cost and environmental impact.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Energy$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Energy$lit$, $lit$<h2>Energy</h2>
<p>Energy is the capacity to do work, it is measured in joules, and it is always conserved: it can be transferred from one store to another and from one object to another, but the total amount never changes. What changes is how useful it is. A car engine turns the chemical energy in petrol into motion, and most of the petrol's energy leaves as heat to the surroundings rather than as movement, which is why the topic pairs conservation with dissipation. This note builds the stores-and-pathways language, then the equations that make energy quantitative — work, kinetic and potential energy, power, efficiency and specific heat capacity — and ends with the resources that supply the energy in the first place.</p>

<h3>3.2.1 Forces and energy</h3>
<p>Work is done whenever a force moves an object through a distance in the direction of the force. Lifting a box, pushing a trolley and stretching a spring all transfer energy, and the amount transferred is the work done.</p>
<p>W = F s</p>
<p><em>Key:</em> W = work done, equal to the energy transferred (J); F = force (N); s = distance moved in the direction of the force (m).</p>
<p>Two consequences follow from the equation and both are examined. A force that does not move its object does no work, which is why holding a heavy bag still transfers no energy however tiring it feels. And a force that acts at right angles to the motion does no work either, which is why the Moon's gravity does not change its speed as it orbits.</p>
<p>An object lifted against gravity gains energy in the gravitational potential store, and the gain is the weight multiplied by the height raised.</p>
<p>ΔE = m g h</p>
<p><em>Key:</em> ΔE = gain in gravitational potential energy (J); m = mass (kg); g = gravitational field strength (N/kg), about 9.8 N/kg on Earth; h = height raised (m).</p>
<p>A moving object has energy in its kinetic store, and doubling the speed quadruples that energy because the velocity is squared.</p>
<p>E = ½ m v²</p>
<p><em>Key:</em> E = kinetic energy (J); m = mass (kg); v = speed (m/s); the ½ comes from the derivation from Newton's second law and is not a constant to be forgotten.</p>
<p>These two equations are usually asked together. A ball dropped from a height converts potential energy to kinetic energy, so m g h = ½ m v² and the mass cancels, which is why every object falls at the same speed from the same height in the absence of air resistance.</p>

<h3>3.2.2 Energy transfers, conservation and dissipation of energy</h3>
<p>Energy is stored in a small number of ways: kinetic, gravitational potential, elastic potential, chemical, thermal (internal), nuclear, electrostatic and magnetic. Energy is transferred between stores by four pathways: mechanically by a force doing work, electrically by a current doing work, by heating because of a temperature difference, and by radiation such as light or sound.</p>
<p>Describing a transfer means naming the store it starts in, the pathway, and the store it ends in, in that order. "A battery lights a lamp" scores nothing; "chemical energy in the battery is transferred electrically to the thermal and light stores of the lamp and surroundings" scores the marks.</p>
<ul>
  <li>A falling ball: gravitational potential to kinetic, then kinetic to thermal in the ground and air on impact.</li>
  <li>A torch: chemical to electrical to light and thermal, with the lamp heating as well as glowing.</li>
  <li>A stretched catapult: elastic potential to kinetic as it releases, and some to thermal in the elastic band and air.</li>
  <li>A kettle: electrical to thermal in the water, with some lost by heating the air and the kettle body.</li>
  <li>Food eaten and used in exercise: chemical to kinetic and thermal in the muscles.</li>
  <li>A microphone: sound to electrical, which is the reverse of a loudspeaker.</li>
</ul>
<p>Dissipation is the transfer of energy to the surroundings by heating, spreading it into a larger and cooler body of matter. Dissipated energy is not destroyed and it is not "used up"; it is simply too spread out to be transferred usefully again. That is why a machine can never be 100 per cent efficient, and why the energy that powers a car ultimately warms the atmosphere rather than the road.</p>
<p>efficiency = useful output ÷ total input × 100 %</p>
<p><em>Key:</em> efficiency = the percentage of the input energy that is transferred usefully (no unit, reported as a percentage); useful output = energy transferred usefully (J); total input = energy supplied (J).</p>
<p>Power is the rate at which energy is transferred, and it is what separates two machines that do the same job in different times.</p>
<p>P = E ÷ t</p>
<p><em>Key:</em> P = power (W); E = energy transferred (J); t = time (s); 1 W = 1 J/s.</p>

<h3>3.2.3 Energy resources</h3>
<p>A renewable resource is replenished as it is used, on a human timescale; a non-renewable one is used faster than it forms, so it will eventually run out. Every resource has costs as well as benefits, and an exam answer scores by naming both sides of one specific comparison rather than by praising renewables in general.</p>
<div><table border="1">
  <tr><th>Resource</th><th>Renewable?</th><th>Main advantage</th><th>Main disadvantage</th></tr>
  <tr><td>Coal, oil, gas</td><td>No</td><td>Reliable and high energy density; existing infrastructure</td><td>Releases carbon dioxide and sulfur dioxide; finite</td></tr>
  <tr><td>Nuclear fission</td><td>No</td><td>Very high energy density and no carbon dioxide during operation</td><td>Radioactive waste and decommissioning; high capital cost</td></tr>
  <tr><td>Wind</td><td>Yes</td><td>No fuel and no emissions in use</td><td>Output varies with the weather; visual and noise impact</td></tr>
  <tr><td>Solar</td><td>Yes</td><td>No fuel, no moving parts, works at small scale</td><td>Output falls at night and in cloud; large area needed</td></tr>
  <tr><td>Hydroelectric</td><td>Yes</td><td>Can respond to demand within seconds</td><td>Flooding a valley destroys habitat and displaces people</td></tr>
  <tr><td>Tidal and wave</td><td>Yes</td><td>Predictable timing</td><td>Expensive to build and maintain in a harsh environment</td></tr>
  <tr><td>Geothermal</td><td>Yes</td><td>Constant output whatever the weather</td><td>Only practical where hot rock is near the surface</td></tr>
  <tr><td>Biofuel</td><td>Yes</td><td>Can be carbon neutral over its lifecycle</td><td>Competes with food crops for land and water</td></tr>
</table></div>
<p>Two comparisons are worth remembering in words. A renewable resource is not automatically low impact: a hydroelectric scheme floods a valley, and a wind farm changes a landscape. And "no carbon dioxide" is a claim about operation, not about construction — the steel, concrete and transport in building any power station release carbon dioxide before it generates a single joule.</p>

<h3>Worked example: work, power and efficiency</h3>
<p>A crane lifts a 250 kg load through 12 m in 20 s. Calculate the work done, the useful power output, and the efficiency if the crane's motor draws 40,000 J of energy from the supply in that time.</p>
<p>W = F s, and the force needed to lift at constant speed equals the weight, so F = m g = 250 × 9.8 = 2450 N. W = 2450 × 12 = 29,400 J. Power P = E ÷ t = 29,400 ÷ 20 = 1470 W. Efficiency = 29,400 ÷ 40,000 × 100 % = 73.5 %.</p>
<p><em>Key:</em> m = mass (kg); g = gravitational field strength (N/kg); F = force (N); s = distance (m); W = work done (J); E = energy transferred (J); t = time (s); P = power (W).</p>
<p>The 10,600 J not transferred usefully is not lost: it heats the motor, the cables and the air through friction and electrical resistance. The efficiency figure is a statement about how much of the input reached the load, not about whether energy was conserved.</p>

<h3>Worked example: kinetic and potential energy</h3>
<p>A 0.20 kg ball is thrown upwards at 15 m/s. Calculate its kinetic energy at the moment of release, the maximum height it reaches, and its speed when it returns to the same height.</p>
<p>E = ½ m v² = ½ × 0.20 × 15² = 22.5 J. At the top all of that is in the gravitational store, so m g h = 22.5, giving h = 22.5 ÷ (0.20 × 9.8) = 11.5 m. On return, the same energy is kinetic again, so the speed is 15 m/s in the opposite direction.</p>
<p><em>Key:</em> E = kinetic energy (J); m = mass (kg); v = speed (m/s); h = height (m); g = gravitational field strength (N/kg).</p>
<p>Note the squared term: at half the speed the ball has a quarter of the kinetic energy, not half. That is why a car at 60 mph needs four times the braking distance of one at 30 mph.</p>

<h3>Worked example: heating water</h3>
<p>An electric kettle contains 1.5 kg of water and heats it from 20 °C to 100 °C. Calculate the energy transferred to the water, and the time taken if the kettle is rated at 2000 W and is 80 % efficient.</p>
<p>ΔE = m c Δθ = 1.5 × 4200 × 80 = 504,000 J. At 80 % efficiency the input must be 504,000 ÷ 0.80 = 630,000 J, so t = E ÷ P = 630,000 ÷ 2000 = 315 s, about 5.3 minutes.</p>
<p><em>Key:</em> ΔE = energy transferred to the water (J); m = mass (kg); c = specific heat capacity of water (4200 J/kg °C); Δθ = temperature rise (°C); P = power (W); t = time (s).</p>
<p>Specific heat capacity is the energy needed to raise the temperature of one kilogramme of a substance by one degree Celsius. Water's value is unusually large, which is why it is used in central heating and why coastal climates are milder than inland ones.</p>

<h3>Worked example: cost and payback</h3>
<p>A 3000 W immersion heater runs for 2.0 hours a day. Calculate the energy used in one week and the cost at 30 p per kilowatt-hour.</p>
<p>Energy per day = 3.0 kW × 2.0 h = 6.0 kWh; per week = 42 kWh. Cost = 42 × 0.30 = £12.60.</p>
<p><em>Key:</em> 3.0 kW = the power in kilowatts (3000 W ÷ 1000); 2.0 h = time in hours; 6.0 kWh = energy in kilowatt-hours; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Kilowatt-hours are used for billing because a joule is far too small: one kilowatt-hour is 3,600,000 J. Converting power to kW and time to hours before multiplying is the step that most often goes wrong, and mixing watts with hours gives an answer a thousand times too large.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying energy is "used up" or "lost". It is dissipated — transferred to the surroundings by heating — and the total is conserved.</li>
  <li>Confusing power and energy. Power is the rate of transfer in watts; energy is the amount in joules.</li>
  <li>Forgetting that doubling speed quadruples kinetic energy.</li>
  <li>Using the mass in grammes in E = ½ m v² or ΔE = m c Δθ, which gives an answer a thousand times too small.</li>
  <li>Writing efficiency as a decimal when the question asks for a percentage, or exceeding 100 % by dividing useful output by output instead of input.</li>
  <li>Naming the store and the pathway as if they were interchangeable: a battery stores chemical energy, it does not store electricity.</li>
  <li>Claiming renewable resources have no environmental cost. Wind, tidal and hydro schemes all change habitats.</li>
  <li>Mixing kilowatts and watts in a cost calculation, giving a bill wrong by a factor of a thousand.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the law of conservation of energy. <em>Answer:</em> Energy cannot be created or destroyed, only transferred from one store to another or from one object to another; the total amount stays the same.</li>
  <li>A 60 kg student climbs a flight of stairs 3.5 m high in 4.0 s. Calculate the gain in gravitational potential energy and the useful power developed. <em>Answer:</em> ΔE = m g h = 60 × 9.8 × 3.5 = 2058 J; P = E ÷ t = 2058 ÷ 4.0 = 514 W.</li>
  <li>Describe the energy transfers in a torch when it is switched on. <em>Answer:</em> Chemical energy in the battery is transferred electrically to the lamp, which transfers it to the light and thermal stores; some energy is dissipated to the surroundings by heating.</li>
  <li>A motor lifts a 12 kg load at a steady 0.50 m/s using 90 W of electrical power. Calculate the useful power output and the efficiency. <em>Answer:</em> Weight = 12 × 9.8 = 118 N; useful power = F v = 118 × 0.50 = 59 W; efficiency = 59 ÷ 90 × 100 % = 66 %.</li>
  <li>Explain why a machine can never be 100 % efficient. <em>Answer:</em> Some energy is always transferred to the surroundings by heating through friction, air resistance or electrical resistance, and that dissipated energy cannot be transferred usefully again.</li>
  <li>Compare a wind farm with a coal-fired power station in terms of reliability and environmental impact. <em>Answer:</em> The coal station is reliable because its output can be controlled and increased on demand, but it releases carbon dioxide and sulfur dioxide and the fuel is finite. The wind farm releases no gases while operating and the fuel is free, but its output varies with the weather and the turbines affect the landscape and can be noisy.</li>
  <li>0.50 kg of water is heated by 30 °C. Calculate the energy needed, taking the specific heat capacity as 4200 J/kg °C. <em>Answer:</em> ΔE = m c Δθ = 0.50 × 4200 × 30 = 63,000 J.</li>
  <li>A 2000 W heater is used for 3.0 hours. Calculate the energy used in kilowatt-hours and the cost at 28 p per kilowatt-hour. <em>Answer:</em> 2.0 kW × 3.0 h = 6.0 kWh; 6.0 × 0.28 = £1.68.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can name the energy stores and the four transfer pathways.</li>
  <li>I can describe a transfer as store, pathway, store.</li>
  <li>I can calculate work done, gravitational potential energy and kinetic energy.</li>
  <li>I can explain dissipation and why no machine is 100 % efficient.</li>
  <li>I can calculate efficiency and power and rearrange both equations.</li>
  <li>I can use ΔE = m c Δθ with the correct units for mass and temperature change.</li>
  <li>I can convert between joules and kilowatt-hours and calculate the cost of energy.</li>
  <li>I can compare renewable and non-renewable resources on reliability, cost and environmental impact.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$waves$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Waves</h2>
<p>A wave is a transfer of energy without a transfer of matter: the medium oscillates about a fixed point while the disturbance travels through it. That distinction answers a whole family of exam questions at once, from "why does a floating duck bob but not move towards the shore" to "why is light able to cross empty space while sound is not". This note starts with the quantities that describe every wave, then applies them to the electromagnetic spectrum, sound and ultrasound, and finally to what happens when a wave meets a boundary — reflection, refraction, total internal reflection, and the converging lens that focuses light onto the retina.</p>

<h3>3.3.1 General properties of waves</h3>
<p>A transverse wave has oscillations perpendicular to the direction of travel, as in light, water ripples and a shaken rope. A longitudinal wave has oscillations parallel to the direction of travel, as in sound, where the air is alternately compressed and rarefied. Only longitudinal waves can travel through a fluid as pressure waves, and only transverse waves can be polarised, which is the property sunglasses exploit.</p>
<p>Six quantities describe a wave, and they are related by one equation.</p>
<p>v = f λ</p>
<p><em>Key:</em> v = wave speed (m/s); f = frequency (Hz); λ = wavelength (m); the wavelength is the distance between two consecutive crests, or between two consecutive compressions.</p>
<p>Frequency is the number of oscillations per second. The period is the time for one complete oscillation, and it is the reciprocal of the frequency: T = 1 ÷ f, where T is the period in seconds and f the frequency in hertz. Amplitude is the maximum displacement from the rest position, and it measures how much energy the wave carries: doubling the amplitude quadruples the energy, whereas changing the frequency does not change a wave's speed in a given medium.</p>
<ul>
  <li>When a wave crosses into a new medium its speed changes; its frequency stays the same because it is set by the source, so its wavelength must change to keep v = f λ true.</li>
  <li>All waves can be reflected, refracted, diffracted and can interfere.</li>
  <li>Diffraction is the spreading of a wave after passing an obstacle or a gap, and it is most noticeable when the gap is about the same size as the wavelength — which is why you hear someone through a doorway but cannot see them.</li>
  <li>Wavefronts are lines joining points in step, drawn one wavelength apart, and they are perpendicular to the ray direction.</li>
</ul>

<h3>3.3.2 The electromagnetic spectrum</h3>
<p>Electromagnetic waves are transverse, travel at 3.0 × 10⁸ m/s in a vacuum, and need no medium. The spectrum, in order of increasing wavelength, is radio, microwave, infrared, visible, ultraviolet, X-ray and gamma. Visible light occupies a very narrow band from red at about 700 nm to violet at about 400 nm, with red having the longest wavelength and the lowest frequency of the visible colours.</p>
<div><table border="1">
  <tr><th>Region</th><th>A typical use</th><th>A hazard and its reason</th></tr>
  <tr><td>Radio</td><td>Broadcasting and communication</td><td>Low energy per photon; heating is the main concern at very high intensity</td></tr>
  <tr><td>Microwave</td><td>Satellite links, mobile phones, cooking</td><td>Heating of body tissue; microwaves are absorbed by water</td></tr>
  <tr><td>Infrared</td><td>Remote controls, thermal imaging, grills</td><td>Skin burns from heating</td></tr>
  <tr><td>Visible</td><td>Sight, photography, fibre optics</td><td>Bright light dazzles and can damage the retina</td></tr>
  <tr><td>Ultraviolet</td><td>Sun tanning, sterilising, vitamin D synthesis</td><td>Sunburn, skin ageing and skin cancer; damage to the retina</td></tr>
  <tr><td>X-ray</td><td>Medical imaging, airport security</td><td>Ionising, so it can damage DNA and cause cancer; used only when justified</td></tr>
  <tr><td>Gamma</td><td>Sterilising equipment, cancer treatment</td><td>Ionising; cell damage and mutations, so it is shielded with lead</td></tr>
</table></div>
<p>All electromagnetic waves travel at the same speed in a vacuum, so the order of the spectrum is equally an order of frequency, of wavelength and of energy per photon. Only the short-wavelength end — ultraviolet, X-rays and gamma — is ionising, because a photon's energy rises as its wavelength falls.</p>

<h3>3.3.3 Sound and ultrasound</h3>
<p>Sound is a longitudinal wave that needs a medium, travelling fastest in solids, slower in liquids and slowest in gases because the particles are further apart. It cannot travel through a vacuum, which is why there is no sound in space. The frequency of a sound sets its pitch and its amplitude sets its loudness.</p>
<p>Humans hear roughly 20 Hz to 20,000 Hz. Ultrasound is sound above that range and is useful precisely because it is inaudible and short in wavelength, so it can resolve small structures. Its two standard uses are medical scanning, where a pulse is reflected from a boundary between tissues of different density and the echo time gives the depth, and cleaning, where high-frequency vibration dislodges dirt.</p>
<p>The echo method is a straight application of the wave equation to a return journey, and the factor of two is where marks are lost.</p>
<p>s = v t ÷ 2</p>
<p><em>Key:</em> s = distance to the reflecting surface (m); v = speed of the wave in the medium (m/s), about 1500 m/s in water and soft tissue; t = total time for the pulse to travel there and back (s); the 2 accounts for the return journey.</p>

<h3>3.3.4 Reflection</h3>
<p>When a wave is reflected from a plane surface, the angle of incidence equals the angle of reflection, and both are measured between the ray and the normal — the line drawn perpendicular to the surface at the point of incidence. Measuring from the surface instead of the normal is the single commonest error in this section.</p>
<ul>
  <li>The incident ray, the reflected ray and the normal all lie in the same plane.</li>
  <li>The image in a plane mirror is virtual, upright, laterally inverted and the same size as the object, and it appears as far behind the mirror as the object is in front.</li>
  <li>A virtual image is one from which light only appears to come, so it cannot be projected onto a screen.</li>
  <li>Diffuse reflection from a rough surface scatters light in all directions, which is why a wall is visible from anywhere in a room while a mirror is not.</li>
</ul>

<h3>3.3.5 Refraction and total internal reflection</h3>
<p>Refraction is the change of direction of a wave as it crosses a boundary where its speed changes. Entering a denser medium the wave slows, and it bends towards the normal; leaving it the wave speeds up and bends away. Light entering glass at an angle therefore bends towards the normal, and the pencil that appears broken in a glass of water is the everyday version of the same effect.</p>
<p>n = sin i ÷ sin r</p>
<p><em>Key:</em> n = refractive index of the material (no unit); i = angle of incidence in the less dense medium, measured from the normal (degrees); r = angle of refraction in the material, measured from the normal (degrees).</p>
<p>When light travels from a denser medium towards a less dense one, the angle of refraction is larger than the angle of incidence. Above a particular angle of incidence, called the critical angle, the light cannot leave the medium at all and is totally internally reflected back inside it.</p>
<p>sin C = 1 ÷ n</p>
<p><em>Key:</em> C = critical angle (degrees); n = refractive index of the denser medium (no unit); the equation only applies when light is travelling from the denser medium into the less dense one.</p>
<p>Total internal reflection is the principle of the optical fibre. Light entering the core at a shallow angle strikes the boundary with the cladding beyond the critical angle and is reflected along the fibre with almost no loss, which is why a fibre carries a signal for tens of kilometres where a copper cable would lose it in a few.</p>

<h3>3.3.6 Lenses and the eye</h3>
<p>A converging lens is thicker in the middle and brings parallel rays to a principal focus; the focal length is the distance from the lens to that point. A diverging lens is thinner in the middle and spreads rays apart. The power of a lens measures how strongly it converges light, and a short focal length means a powerful lens.</p>
<p>P = 1 ÷ f</p>
<p><em>Key:</em> P = power of the lens (dioptres, D); f = focal length in metres (m); a 20 cm focal length is 0.20 m, so the power is 5.0 D.</p>
<p>magnification = image height ÷ object height</p>
<p><em>Key:</em> magnification = how many times larger the image is (no unit); image height and object height must be in the same unit (mm or cm).</p>
<p>In the eye, the cornea does most of the focusing and the lens makes the fine adjustment. The iris controls the pupil diameter and so the amount of light entering, and the retina carries the light-sensitive cells. The image on the retina is real, inverted and smaller than the object, and the brain interprets it the right way up.</p>
<ul>
  <li><strong>Short sight (myopia)</strong> means distant objects focus in front of the retina, because the eyeball is too long or the lens too strong; a diverging lens corrects it.</li>
  <li><strong>Long sight (hyperopia)</strong> means near objects would focus behind the retina; a converging lens corrects it.</li>
  <li><strong>Colour blindness</strong> is a lack of particular cone cells and is not corrected by a lens.</li>
  <li><strong>Cataract</strong> is clouding of the lens, treated by replacing it with an artificial one of fixed power.</li>
</ul>

<h3>Worked example: wave speed in a ripple tank</h3>
<p>Ripples pass a point at 8 per second and the distance between successive crests is 2.5 cm. Calculate the speed of the waves and the period of one oscillation.</p>
<p>v = f λ = 8 × 0.025 = 0.20 m/s. T = 1 ÷ f = 1 ÷ 8 = 0.125 s.</p>
<p><em>Key:</em> f = frequency (Hz); λ = wavelength, converted from 2.5 cm to 0.025 m; v = wave speed (m/s); T = period (s).</p>
<p>Converting the wavelength to metres before multiplying is compulsory, because the frequency is in hertz, which is per second. An answer of 20 m/s is a conversion error and would be 100 times too large.</p>

<h3>Worked example: ultrasound depth measurement</h3>
<p>An ultrasound pulse is sent into soft tissue and its echo returns after 60 µs. Taking the speed of sound in tissue as 1500 m/s, calculate the depth of the reflecting boundary.</p>
<p>s = v t ÷ 2 = 1500 × 60 × 10⁻⁶ ÷ 2 = 0.045 m, or 4.5 cm.</p>
<p><em>Key:</em> v = speed of sound in tissue (m/s); t = total echo time (s), with 60 µs written as 60 × 10⁻⁶ s; 2 = the there-and-back factor; s = depth (m).</p>
<p>A scan showing a boundary 9.0 cm deep would return its echo after 120 µs, because both the distance and the time double. Checking that proportionality is quicker than redoing the arithmetic, and it catches a forgotten factor of two.</p>

<h3>Worked example: critical angle and refractive index</h3>
<p>Light passes from glass of refractive index 1.5 into air. Calculate the critical angle, and state what happens to a ray striking the boundary at 50°.</p>
<p>sin C = 1 ÷ n = 1 ÷ 1.5 = 0.667, so C = 41.8°. A ray at 50° exceeds the critical angle, so it is totally internally reflected back into the glass and none of it leaves.</p>
<p><em>Key:</em> C = critical angle (degrees); n = refractive index of the glass (no unit); 1 = the refractive index of air; 50° = the angle of incidence measured from the normal, not from the glass surface.</p>
<p>If the same glass were surrounded by water of refractive index 1.33 instead of air, the critical angle would be larger, because the ratio of the two refractive indices is closer to one. Total internal reflection only happens when light moves from the denser medium towards the less dense one, which is why a ray entering the glass from air can never be totally internally reflected at that first surface.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Measuring angles from the surface instead of from the normal.</li>
  <li>Forgetting the factor of two in an echo calculation, or doubling the wrong quantity.</li>
  <li>Saying the frequency changes when light enters glass. The speed and wavelength change; the frequency is fixed by the source.</li>
  <li>Thinking the image in a plane mirror is real, or that it can be caught on a screen.</li>
  <li>Mixing up short and long sight, or naming the wrong lens as the correction.</li>
  <li>Giving the wavelength in centimetres in v = f λ, which gives a speed 100 times too small.</li>
  <li>Claiming sound travels through a vacuum because "it is a wave". Sound needs a medium; light does not.</li>
  <li>Confusing the focal length in centimetres with the power in dioptres, which needs the length in metres.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State two differences between transverse and longitudinal waves. <em>Answer:</em> In a transverse wave the oscillations are perpendicular to the direction of travel and it can be polarised; in a longitudinal wave they are parallel and it cannot. Light is transverse and sound is longitudinal.</li>
  <li>A wave has frequency 250 Hz and wavelength 1.2 m. Calculate its speed. <em>Answer:</em> v = f λ = 250 × 1.2 = 300 m/s.</li>
  <li>Explain why a swimming pool looks shallower than it is. <em>Answer:</em> Light from the bottom of the pool travels from water into air and speeds up, bending away from the normal at the surface. The brain assumes the light travelled in a straight line, so the bottom appears nearer the surface.</li>
  <li>Describe how an optical fibre keeps light inside the core. <em>Answer:</em> Light strikes the boundary between the core and the cladding at an angle greater than the critical angle, so it undergoes total internal reflection and is reflected back along the fibre.</li>
  <li>A ship sends a sonar pulse that returns after 1.6 s. Taking the speed of sound in sea water as 1500 m/s, calculate the distance to the sea bed. <em>Answer:</em> s = v t ÷ 2 = 1500 × 1.6 ÷ 2 = 1200 m.</li>
  <li>Explain how a converging lens corrects long sight. <em>Answer:</em> A long-sighted eye does not converge near rays enough, so they would focus behind the retina. The converging lens adds convergence so the rays focus on the retina.</li>
  <li>State two properties that make ultrasound suitable for medical scanning. <em>Answer:</em> It is inaudible and harmless at diagnostic intensities, and its short wavelength allows small structures to be resolved; unlike X-rays it is not ionising.</li>
  <li>A lens has a focal length of 25 cm. Calculate its power. <em>Answer:</em> f = 0.25 m, so P = 1 ÷ 0.25 = 4.0 D.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can label a wave diagram with amplitude, wavelength and crest, and use v = f λ and T = 1 ÷ f.</li>
  <li>I can order the electromagnetic spectrum and give one use and one hazard for each region.</li>
  <li>I can explain why sound needs a medium and why light does not.</li>
  <li>I can use the echo method correctly, including the factor of two.</li>
  <li>I can draw and describe reflection, including where the normal is.</li>
  <li>I can explain refraction in terms of a change of speed and use n = sin i ÷ sin r.</li>
  <li>I can calculate a critical angle and explain total internal reflection in an optical fibre.</li>
  <li>I can describe the eye, the correction for short and long sight, and calculate lens power and magnification.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Waves$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Waves$lit$, $lit$<h2>Waves</h2>
<p>A wave is a transfer of energy without a transfer of matter: the medium oscillates about a fixed point while the disturbance travels through it. That distinction answers a whole family of exam questions at once, from "why does a floating duck bob but not move towards the shore" to "why is light able to cross empty space while sound is not". This note starts with the quantities that describe every wave, then applies them to the electromagnetic spectrum, sound and ultrasound, and finally to what happens when a wave meets a boundary — reflection, refraction, total internal reflection, and the converging lens that focuses light onto the retina.</p>

<h3>3.3.1 General properties of waves</h3>
<p>A transverse wave has oscillations perpendicular to the direction of travel, as in light, water ripples and a shaken rope. A longitudinal wave has oscillations parallel to the direction of travel, as in sound, where the air is alternately compressed and rarefied. Only longitudinal waves can travel through a fluid as pressure waves, and only transverse waves can be polarised, which is the property sunglasses exploit.</p>
<p>Six quantities describe a wave, and they are related by one equation.</p>
<p>v = f λ</p>
<p><em>Key:</em> v = wave speed (m/s); f = frequency (Hz); λ = wavelength (m); the wavelength is the distance between two consecutive crests, or between two consecutive compressions.</p>
<p>Frequency is the number of oscillations per second. The period is the time for one complete oscillation, and it is the reciprocal of the frequency: T = 1 ÷ f, where T is the period in seconds and f the frequency in hertz. Amplitude is the maximum displacement from the rest position, and it measures how much energy the wave carries: doubling the amplitude quadruples the energy, whereas changing the frequency does not change a wave's speed in a given medium.</p>
<ul>
  <li>When a wave crosses into a new medium its speed changes; its frequency stays the same because it is set by the source, so its wavelength must change to keep v = f λ true.</li>
  <li>All waves can be reflected, refracted, diffracted and can interfere.</li>
  <li>Diffraction is the spreading of a wave after passing an obstacle or a gap, and it is most noticeable when the gap is about the same size as the wavelength — which is why you hear someone through a doorway but cannot see them.</li>
  <li>Wavefronts are lines joining points in step, drawn one wavelength apart, and they are perpendicular to the ray direction.</li>
</ul>

<h3>3.3.2 The electromagnetic spectrum</h3>
<p>Electromagnetic waves are transverse, travel at 3.0 × 10⁸ m/s in a vacuum, and need no medium. The spectrum, in order of increasing wavelength, is radio, microwave, infrared, visible, ultraviolet, X-ray and gamma. Visible light occupies a very narrow band from red at about 700 nm to violet at about 400 nm, with red having the longest wavelength and the lowest frequency of the visible colours.</p>
<div><table border="1">
  <tr><th>Region</th><th>A typical use</th><th>A hazard and its reason</th></tr>
  <tr><td>Radio</td><td>Broadcasting and communication</td><td>Low energy per photon; heating is the main concern at very high intensity</td></tr>
  <tr><td>Microwave</td><td>Satellite links, mobile phones, cooking</td><td>Heating of body tissue; microwaves are absorbed by water</td></tr>
  <tr><td>Infrared</td><td>Remote controls, thermal imaging, grills</td><td>Skin burns from heating</td></tr>
  <tr><td>Visible</td><td>Sight, photography, fibre optics</td><td>Bright light dazzles and can damage the retina</td></tr>
  <tr><td>Ultraviolet</td><td>Sun tanning, sterilising, vitamin D synthesis</td><td>Sunburn, skin ageing and skin cancer; damage to the retina</td></tr>
  <tr><td>X-ray</td><td>Medical imaging, airport security</td><td>Ionising, so it can damage DNA and cause cancer; used only when justified</td></tr>
  <tr><td>Gamma</td><td>Sterilising equipment, cancer treatment</td><td>Ionising; cell damage and mutations, so it is shielded with lead</td></tr>
</table></div>
<p>All electromagnetic waves travel at the same speed in a vacuum, so the order of the spectrum is equally an order of frequency, of wavelength and of energy per photon. Only the short-wavelength end — ultraviolet, X-rays and gamma — is ionising, because a photon's energy rises as its wavelength falls.</p>

<h3>3.3.3 Sound and ultrasound</h3>
<p>Sound is a longitudinal wave that needs a medium, travelling fastest in solids, slower in liquids and slowest in gases because the particles are further apart. It cannot travel through a vacuum, which is why there is no sound in space. The frequency of a sound sets its pitch and its amplitude sets its loudness.</p>
<p>Humans hear roughly 20 Hz to 20,000 Hz. Ultrasound is sound above that range and is useful precisely because it is inaudible and short in wavelength, so it can resolve small structures. Its two standard uses are medical scanning, where a pulse is reflected from a boundary between tissues of different density and the echo time gives the depth, and cleaning, where high-frequency vibration dislodges dirt.</p>
<p>The echo method is a straight application of the wave equation to a return journey, and the factor of two is where marks are lost.</p>
<p>s = v t ÷ 2</p>
<p><em>Key:</em> s = distance to the reflecting surface (m); v = speed of the wave in the medium (m/s), about 1500 m/s in water and soft tissue; t = total time for the pulse to travel there and back (s); the 2 accounts for the return journey.</p>

<h3>3.3.4 Reflection</h3>
<p>When a wave is reflected from a plane surface, the angle of incidence equals the angle of reflection, and both are measured between the ray and the normal — the line drawn perpendicular to the surface at the point of incidence. Measuring from the surface instead of the normal is the single commonest error in this section.</p>
<ul>
  <li>The incident ray, the reflected ray and the normal all lie in the same plane.</li>
  <li>The image in a plane mirror is virtual, upright, laterally inverted and the same size as the object, and it appears as far behind the mirror as the object is in front.</li>
  <li>A virtual image is one from which light only appears to come, so it cannot be projected onto a screen.</li>
  <li>Diffuse reflection from a rough surface scatters light in all directions, which is why a wall is visible from anywhere in a room while a mirror is not.</li>
</ul>

<h3>3.3.5 Refraction and total internal reflection</h3>
<p>Refraction is the change of direction of a wave as it crosses a boundary where its speed changes. Entering a denser medium the wave slows, and it bends towards the normal; leaving it the wave speeds up and bends away. Light entering glass at an angle therefore bends towards the normal, and the pencil that appears broken in a glass of water is the everyday version of the same effect.</p>
<p>n = sin i ÷ sin r</p>
<p><em>Key:</em> n = refractive index of the material (no unit); i = angle of incidence in the less dense medium, measured from the normal (degrees); r = angle of refraction in the material, measured from the normal (degrees).</p>
<p>When light travels from a denser medium towards a less dense one, the angle of refraction is larger than the angle of incidence. Above a particular angle of incidence, called the critical angle, the light cannot leave the medium at all and is totally internally reflected back inside it.</p>
<p>sin C = 1 ÷ n</p>
<p><em>Key:</em> C = critical angle (degrees); n = refractive index of the denser medium (no unit); the equation only applies when light is travelling from the denser medium into the less dense one.</p>
<p>Total internal reflection is the principle of the optical fibre. Light entering the core at a shallow angle strikes the boundary with the cladding beyond the critical angle and is reflected along the fibre with almost no loss, which is why a fibre carries a signal for tens of kilometres where a copper cable would lose it in a few.</p>

<h3>3.3.6 Lenses and the eye</h3>
<p>A converging lens is thicker in the middle and brings parallel rays to a principal focus; the focal length is the distance from the lens to that point. A diverging lens is thinner in the middle and spreads rays apart. The power of a lens measures how strongly it converges light, and a short focal length means a powerful lens.</p>
<p>P = 1 ÷ f</p>
<p><em>Key:</em> P = power of the lens (dioptres, D); f = focal length in metres (m); a 20 cm focal length is 0.20 m, so the power is 5.0 D.</p>
<p>magnification = image height ÷ object height</p>
<p><em>Key:</em> magnification = how many times larger the image is (no unit); image height and object height must be in the same unit (mm or cm).</p>
<p>In the eye, the cornea does most of the focusing and the lens makes the fine adjustment. The iris controls the pupil diameter and so the amount of light entering, and the retina carries the light-sensitive cells. The image on the retina is real, inverted and smaller than the object, and the brain interprets it the right way up.</p>
<ul>
  <li><strong>Short sight (myopia)</strong> means distant objects focus in front of the retina, because the eyeball is too long or the lens too strong; a diverging lens corrects it.</li>
  <li><strong>Long sight (hyperopia)</strong> means near objects would focus behind the retina; a converging lens corrects it.</li>
  <li><strong>Colour blindness</strong> is a lack of particular cone cells and is not corrected by a lens.</li>
  <li><strong>Cataract</strong> is clouding of the lens, treated by replacing it with an artificial one of fixed power.</li>
</ul>

<h3>Worked example: wave speed in a ripple tank</h3>
<p>Ripples pass a point at 8 per second and the distance between successive crests is 2.5 cm. Calculate the speed of the waves and the period of one oscillation.</p>
<p>v = f λ = 8 × 0.025 = 0.20 m/s. T = 1 ÷ f = 1 ÷ 8 = 0.125 s.</p>
<p><em>Key:</em> f = frequency (Hz); λ = wavelength, converted from 2.5 cm to 0.025 m; v = wave speed (m/s); T = period (s).</p>
<p>Converting the wavelength to metres before multiplying is compulsory, because the frequency is in hertz, which is per second. An answer of 20 m/s is a conversion error and would be 100 times too large.</p>

<h3>Worked example: ultrasound depth measurement</h3>
<p>An ultrasound pulse is sent into soft tissue and its echo returns after 60 µs. Taking the speed of sound in tissue as 1500 m/s, calculate the depth of the reflecting boundary.</p>
<p>s = v t ÷ 2 = 1500 × 60 × 10⁻⁶ ÷ 2 = 0.045 m, or 4.5 cm.</p>
<p><em>Key:</em> v = speed of sound in tissue (m/s); t = total echo time (s), with 60 µs written as 60 × 10⁻⁶ s; 2 = the there-and-back factor; s = depth (m).</p>
<p>A scan showing a boundary 9.0 cm deep would return its echo after 120 µs, because both the distance and the time double. Checking that proportionality is quicker than redoing the arithmetic, and it catches a forgotten factor of two.</p>

<h3>Worked example: critical angle and refractive index</h3>
<p>Light passes from glass of refractive index 1.5 into air. Calculate the critical angle, and state what happens to a ray striking the boundary at 50°.</p>
<p>sin C = 1 ÷ n = 1 ÷ 1.5 = 0.667, so C = 41.8°. A ray at 50° exceeds the critical angle, so it is totally internally reflected back into the glass and none of it leaves.</p>
<p><em>Key:</em> C = critical angle (degrees); n = refractive index of the glass (no unit); 1 = the refractive index of air; 50° = the angle of incidence measured from the normal, not from the glass surface.</p>
<p>If the same glass were surrounded by water of refractive index 1.33 instead of air, the critical angle would be larger, because the ratio of the two refractive indices is closer to one. Total internal reflection only happens when light moves from the denser medium towards the less dense one, which is why a ray entering the glass from air can never be totally internally reflected at that first surface.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Measuring angles from the surface instead of from the normal.</li>
  <li>Forgetting the factor of two in an echo calculation, or doubling the wrong quantity.</li>
  <li>Saying the frequency changes when light enters glass. The speed and wavelength change; the frequency is fixed by the source.</li>
  <li>Thinking the image in a plane mirror is real, or that it can be caught on a screen.</li>
  <li>Mixing up short and long sight, or naming the wrong lens as the correction.</li>
  <li>Giving the wavelength in centimetres in v = f λ, which gives a speed 100 times too small.</li>
  <li>Claiming sound travels through a vacuum because "it is a wave". Sound needs a medium; light does not.</li>
  <li>Confusing the focal length in centimetres with the power in dioptres, which needs the length in metres.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State two differences between transverse and longitudinal waves. <em>Answer:</em> In a transverse wave the oscillations are perpendicular to the direction of travel and it can be polarised; in a longitudinal wave they are parallel and it cannot. Light is transverse and sound is longitudinal.</li>
  <li>A wave has frequency 250 Hz and wavelength 1.2 m. Calculate its speed. <em>Answer:</em> v = f λ = 250 × 1.2 = 300 m/s.</li>
  <li>Explain why a swimming pool looks shallower than it is. <em>Answer:</em> Light from the bottom of the pool travels from water into air and speeds up, bending away from the normal at the surface. The brain assumes the light travelled in a straight line, so the bottom appears nearer the surface.</li>
  <li>Describe how an optical fibre keeps light inside the core. <em>Answer:</em> Light strikes the boundary between the core and the cladding at an angle greater than the critical angle, so it undergoes total internal reflection and is reflected back along the fibre.</li>
  <li>A ship sends a sonar pulse that returns after 1.6 s. Taking the speed of sound in sea water as 1500 m/s, calculate the distance to the sea bed. <em>Answer:</em> s = v t ÷ 2 = 1500 × 1.6 ÷ 2 = 1200 m.</li>
  <li>Explain how a converging lens corrects long sight. <em>Answer:</em> A long-sighted eye does not converge near rays enough, so they would focus behind the retina. The converging lens adds convergence so the rays focus on the retina.</li>
  <li>State two properties that make ultrasound suitable for medical scanning. <em>Answer:</em> It is inaudible and harmless at diagnostic intensities, and its short wavelength allows small structures to be resolved; unlike X-rays it is not ionising.</li>
  <li>A lens has a focal length of 25 cm. Calculate its power. <em>Answer:</em> f = 0.25 m, so P = 1 ÷ 0.25 = 4.0 D.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can label a wave diagram with amplitude, wavelength and crest, and use v = f λ and T = 1 ÷ f.</li>
  <li>I can order the electromagnetic spectrum and give one use and one hazard for each region.</li>
  <li>I can explain why sound needs a medium and why light does not.</li>
  <li>I can use the echo method correctly, including the factor of two.</li>
  <li>I can draw and describe reflection, including where the normal is.</li>
  <li>I can explain refraction in terms of a change of speed and use n = sin i ÷ sin r.</li>
  <li>I can calculate a critical angle and explain total internal reflection in an optical fibre.</li>
  <li>I can describe the eye, the correction for short and long sight, and calculate lens power and magnification.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$particle-model-of-matter$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Particle Model of Matter</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Particle Model of Matter$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Particle Model of Matter$lit$, $lit$<h2>Particle Model of Matter</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$electricity-and-magnetism$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Electricity and Magnetism</h2>
<p>An electric current is a flow of charge, and every circuit question is asking how that flow is shared, driven and opposed. Potential difference drives the flow, resistance opposes it, and the rules for series and parallel circuits are just consequences of charge being conserved and of energy being transferred per unit charge. Magnetism follows from the same physics: a current is moving charge, moving charge creates a magnetic field, and a current in a magnetic field experiences a force. This note builds the circuit relationships first, then the magnetic ones, so the two halves share one foundation instead of being memorised separately.</p>

<h3>3.5.1 Electrical circuits: current and charge</h3>
<p>Current is the rate of flow of charge, and charge is measured in coulombs. One ampere is one coulomb per second, so a current of 2 A delivers 2 C every second.</p>
<p>Q = I t</p>
<p><em>Key:</em> Q = charge (C); I = current (A); t = time (s).</p>
<p>In a series circuit the current is the same at every point, because charge cannot pile up or disappear: whatever leaves the cell must return to it. In a parallel circuit the current splits between the branches, and the current entering the junction equals the total current leaving it. That statement is the conservation of charge, and it is what makes a parallel circuit's total current larger than any one branch's.</p>
<p>Current is measured with an ammeter connected in series with the component, and potential difference with a voltmeter connected in parallel across it. Reversing those two connections is the commonest practical error: an ammeter in parallel shorts the component out, and a voltmeter in series blocks the current.</p>

<h3>3.5.1 Electrical circuits: potential difference and resistance</h3>
<p>Potential difference is the energy transferred per unit charge between two points, measured in volts. One volt is one joule per coulomb, so a 12 V battery transfers 12 J of energy to every coulomb that passes through it.</p>
<p>V = I R</p>
<p><em>Key:</em> V = potential difference (V); I = current (A); R = resistance (Ω); the equation is usually used rearranged as R = V ÷ I or I = V ÷ R.</p>
<p>Resistance is a measure of how hard it is for charge to flow through a component. It depends on the material, its length, its cross-sectional area and its temperature: a longer wire has more resistance, a thicker one has less, and a filament lamp's resistance rises as it heats up.</p>
<ul>
  <li><strong>Ohmic conductor</strong> at constant temperature: current is proportional to potential difference, so the graph of I against V is a straight line through the origin and the resistance is constant.</li>
  <li><strong>Filament lamp:</strong> the line curves, because as the current rises the filament gets hotter and its resistance increases.</li>
  <li><strong>Diode:</strong> negligible current flows in the reverse direction, and beyond a small threshold in the forward direction the current rises steeply.</li>
  <li><strong>Thermistor:</strong> resistance falls as temperature rises, which is why it is used as a temperature sensor.</li>
  <li><strong>Light-dependent resistor:</strong> resistance falls as the light intensity rises.</li>
</ul>

<h3>3.5.1 Electrical circuits: series and parallel</h3>
<div><table border="1">
  <tr><th>Quantity</th><th>Series</th><th>Parallel</th></tr>
  <tr><td>Current</td><td>Same everywhere</td><td>Splits between branches; the currents add to the total</td></tr>
  <tr><td>Potential difference</td><td>Shared between components; the values add to the supply</td><td>The same across every branch</td></tr>
  <tr><td>Resistance</td><td>Total is the sum of the individual resistances</td><td>Total is less than the smallest individual resistance</td></tr>
  <tr><td>Effect of adding a component</td><td>Increases the total resistance and reduces the current</td><td>Provides another path, so the total resistance falls and the current rises</td></tr>
</table></div>
<p>The parallel rule surprises students because adding a resistor makes the total resistance smaller. It is not a contradiction: the extra branch gives charge a second route, so the same potential difference drives a larger total current, and a larger current for the same potential difference means a smaller resistance. Every lamp in a house is in parallel for the same reason — each one gets the full mains potential difference, and one can be switched off without breaking the others.</p>

<h3>3.5.1 Electrical circuits: power and energy</h3>
<p>Electrical power is the rate at which a component transfers energy, and energy is what the electricity bill charges for.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power (W); I = current (A); V = potential difference (V); 1 W = 1 J/s.</p>
<p>E = P t = I V t</p>
<p><em>Key:</em> E = energy transferred (J); P = power (W); t = time (s); I = current (A); V = potential difference (V).</p>
<p>Combining P = I V with V = I R gives two more forms, P = I² R and P = V² ÷ R, and the useful one depends on what a question fixes. If the current is the same through two resistors, P = I² R shows the larger resistance dissipating more; if the potential difference is the same across them, P = V² ÷ R shows the smaller resistance dissipating more. Choosing the form is half the work.</p>

<h3>3.5.2 Magnetism and electromagnetism</h3>
<p>A permanent magnet has a north pole and a south pole, and like poles repel while unlike poles attract. A magnetic field is the region where a magnetic force can be felt; field lines run from north to south outside a magnet, and the closer they are the stronger the field. A plotting compass placed in the field lines up along the field line at that point.</p>
<p>An electromagnet is a coil of wire carrying a current, usually wound around an iron core. It has three advantages over a permanent magnet: it can be switched off, its strength can be varied by changing the current, and its polarity can be reversed by reversing the current.</p>
<ul>
  <li>The field of a straight wire is a set of concentric circles around the wire, becoming more widely spaced further away.</li>
  <li>A solenoid produces a field like a bar magnet's, with the field inside the coil strong and uniform.</li>
  <li>Adding an iron core concentrates the field and makes the electromagnet much stronger.</li>
  <li>Increasing the current, the number of turns or moving the coil's turns closer together all strengthen the field.</li>
</ul>
<p>When a current-carrying wire is placed in a magnetic field, it experiences a force, and this is the motor effect. The direction of the force is given by Fleming's left-hand rule: the first finger points along the field, the second finger along the current, and the thumb shows the force. The force is largest when the wire is at right angles to the field and zero when it lies along the field.</p>
<p>The force can be increased by increasing the current, by using a stronger magnetic field, or by having more turns of wire in the field. A simple motor uses this force on a coil, with a commutator reversing the current every half turn so that the coil keeps rotating in the same direction instead of stopping. In a loudspeaker the same effect moves a cone; in a microphone the reverse happens, because a moving coil in a magnetic field induces a current.</p>

<h3>Worked example: a series circuit</h3>
<p>Two resistors of 4.0 Ω and 6.0 Ω are connected in series to a 12 V battery. Calculate the total resistance, the current and the potential difference across each resistor.</p>
<p>Total resistance = 4.0 + 6.0 = 10 Ω. I = V ÷ R = 12 ÷ 10 = 1.2 A, the same through both. Across the 4.0 Ω resistor, V = I R = 1.2 × 4.0 = 4.8 V; across the 6.0 Ω resistor, V = 1.2 × 6.0 = 7.2 V. The two add to 12 V, which is the check that the work is right.</p>
<p><em>Key:</em> R = resistance (Ω); V = potential difference (V); I = current (A); the sum of the two potential differences must equal the supply because energy is conserved.</p>

<h3>Worked example: a parallel circuit</h3>
<p>The same two resistors are now connected in parallel across the same 12 V battery. Calculate the current in each branch and the total current.</p>
<p>Each branch has the full 12 V, so I = 12 ÷ 4.0 = 3.0 A in one and 12 ÷ 6.0 = 2.0 A in the other. Total current = 3.0 + 2.0 = 5.0 A, which is the sum, not the difference.</p>
<p><em>Key:</em> 12 V = the potential difference across each branch (V); 4.0 Ω and 6.0 Ω = the branch resistances (Ω); 3.0 A and 2.0 A = the branch currents (A); 5.0 A = the total current entering the junction (A).</p>
<p>The total resistance is then 12 ÷ 5.0 = 2.4 Ω, which is smaller than either branch, as the parallel rule requires. If an answer come out larger, the branch currents were added when they should have been used to find the total resistance, or the potential differences were shared.</p>

<h3>Worked example: power and energy in a kettle</h3>
<p>A kettle draws 10 A from a 230 V supply. Calculate its power, the energy it transfers in 3.0 minutes, and the cost at 30 p per kilowatt-hour.</p>
<p>P = I V = 10 × 230 = 2300 W, or 2.3 kW. t = 3.0 × 60 = 180 s, so E = P t = 2300 × 180 = 414,000 J. In kilowatt-hours that is 2.3 × 0.050 h = 0.115 kWh, costing 0.115 × 0.30 = 3.5 p.</p>
<p><em>Key:</em> I = current (A); V = potential difference (V); P = power (W); t = time (s or h, depending on the unit of energy wanted); 0.050 h = 3.0 minutes expressed in hours; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Working in joules first and converting afterwards is safer than mixing units, because the joule answer can be checked against the power rating: a 2.3 kW kettle running for three minutes must transfer a few hundred kilojoules, and 414,000 J is that.</p>

<h3>Worked example: the motor effect</h3>
<p>A wire carrying 2.0 A lies at right angles to a magnetic field. Explain what happens to the force if the current is doubled and the wire is turned to lie along the field.</p>
<p>Doubling the current doubles the force, because the force is proportional to the current. Turning the wire to lie along the field reduces the force to zero, because the force is greatest at right angles to the field and vanishes when the wire is parallel to it.</p>
<p><em>Key:</em> 2.0 A = the current in the wire (A); right angles = the orientation giving the maximum force; parallel = the orientation giving no force; the direction of the force is found from Fleming's left-hand rule, not from the current alone.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Adding the currents in a series circuit. The current is the same everywhere in series; it is the potential differences that add.</li>
  <li>Saying the total resistance in parallel is the sum. It is always less than the smallest branch resistance.</li>
  <li>Connecting a voltmeter in series or an ammeter in parallel.</li>
  <li>Treating the resistance of a filament lamp as constant. It rises as the filament heats.</li>
  <li>Using P = I V when one of the quantities is unknown and needs two steps to find.</li>
  <li>Forgetting that power in watts multiplied by time in seconds gives joules, not kilowatt-hours.</li>
  <li>Thinking an electromagnet is stronger with fewer turns, or that reversing the current changes its strength rather than its polarity.</li>
  <li>Describing the force on a wire in a magnetic field as always present, when it is zero if the wire lies along the field.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the difference between current and potential difference. <em>Answer:</em> Current is the rate of flow of charge, measured in amperes; potential difference is the energy transferred per unit charge between two points, measured in volts.</li>
  <li>A current of 0.40 A flows for 5.0 minutes. Calculate the charge that passes. <em>Answer:</em> Q = I t = 0.40 × 300 = 120 C.</li>
  <li>Explain why the total resistance of two resistors in parallel is less than either resistance. <em>Answer:</em> Each resistor provides a separate path for charge, so for the same potential difference more current flows in total. A larger total current for the same potential difference means a smaller total resistance.</li>
  <li>A 6.0 Ω resistor carries 2.0 A. Calculate the potential difference across it and the power dissipated. <em>Answer:</em> V = I R = 2.0 × 6.0 = 12 V; P = I V = 2.0 × 12 = 24 W.</li>
  <li>Describe how to make an electromagnet stronger. <em>Answer:</em> Increase the current, increase the number of turns on the coil, or add an iron core; winding the turns closer together also concentrates the field.</li>
  <li>State Fleming's left-hand rule and what it predicts. <em>Answer:</em> With the first finger along the field, the second finger along the current and the thumb at right angles to both, the thumb gives the direction of the force on the wire. It predicts the direction of the motor effect.</li>
  <li>Explain why a filament lamp's resistance increases as the current through it rises. <em>Answer:</em> The current heats the filament, and a higher temperature makes the ions in the metal vibrate more, so electrons collide with them more often and the resistance rises.</li>
  <li>An electric heater rated at 1500 W runs for 4.0 hours. Calculate the energy used in kilowatt-hours. <em>Answer:</em> Energy is power multiplied by time, so E = P t = 1.5 × 4.0 = 6.0 kWh; the power is 1.5 kW because 1500 W ÷ 1000 = 1.5 kW.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can define current, charge and potential difference with their units.</li>
  <li>I can use Q = I t, V = I R and P = I V and rearrange each one.</li>
  <li>I can describe the current, potential difference and resistance rules for series and parallel circuits.</li>
  <li>I can sketch and interpret the current-potential difference graphs for a resistor, a filament lamp and a diode.</li>
  <li>I can calculate energy transferred and convert between joules and kilowatt-hours.</li>
  <li>I can describe a magnetic field and how to plot it with a compass.</li>
  <li>I can explain how an electromagnet works and how to strengthen it.</li>
  <li>I can apply Fleming's left-hand rule to the motor effect and explain how a motor keeps turning.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Electricity and Magnetism$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Electricity and Magnetism$lit$, $lit$<h2>Electricity and Magnetism</h2>
<p>An electric current is a flow of charge, and every circuit question is asking how that flow is shared, driven and opposed. Potential difference drives the flow, resistance opposes it, and the rules for series and parallel circuits are just consequences of charge being conserved and of energy being transferred per unit charge. Magnetism follows from the same physics: a current is moving charge, moving charge creates a magnetic field, and a current in a magnetic field experiences a force. This note builds the circuit relationships first, then the magnetic ones, so the two halves share one foundation instead of being memorised separately.</p>

<h3>3.5.1 Electrical circuits: current and charge</h3>
<p>Current is the rate of flow of charge, and charge is measured in coulombs. One ampere is one coulomb per second, so a current of 2 A delivers 2 C every second.</p>
<p>Q = I t</p>
<p><em>Key:</em> Q = charge (C); I = current (A); t = time (s).</p>
<p>In a series circuit the current is the same at every point, because charge cannot pile up or disappear: whatever leaves the cell must return to it. In a parallel circuit the current splits between the branches, and the current entering the junction equals the total current leaving it. That statement is the conservation of charge, and it is what makes a parallel circuit's total current larger than any one branch's.</p>
<p>Current is measured with an ammeter connected in series with the component, and potential difference with a voltmeter connected in parallel across it. Reversing those two connections is the commonest practical error: an ammeter in parallel shorts the component out, and a voltmeter in series blocks the current.</p>

<h3>3.5.1 Electrical circuits: potential difference and resistance</h3>
<p>Potential difference is the energy transferred per unit charge between two points, measured in volts. One volt is one joule per coulomb, so a 12 V battery transfers 12 J of energy to every coulomb that passes through it.</p>
<p>V = I R</p>
<p><em>Key:</em> V = potential difference (V); I = current (A); R = resistance (Ω); the equation is usually used rearranged as R = V ÷ I or I = V ÷ R.</p>
<p>Resistance is a measure of how hard it is for charge to flow through a component. It depends on the material, its length, its cross-sectional area and its temperature: a longer wire has more resistance, a thicker one has less, and a filament lamp's resistance rises as it heats up.</p>
<ul>
  <li><strong>Ohmic conductor</strong> at constant temperature: current is proportional to potential difference, so the graph of I against V is a straight line through the origin and the resistance is constant.</li>
  <li><strong>Filament lamp:</strong> the line curves, because as the current rises the filament gets hotter and its resistance increases.</li>
  <li><strong>Diode:</strong> negligible current flows in the reverse direction, and beyond a small threshold in the forward direction the current rises steeply.</li>
  <li><strong>Thermistor:</strong> resistance falls as temperature rises, which is why it is used as a temperature sensor.</li>
  <li><strong>Light-dependent resistor:</strong> resistance falls as the light intensity rises.</li>
</ul>

<h3>3.5.1 Electrical circuits: series and parallel</h3>
<div><table border="1">
  <tr><th>Quantity</th><th>Series</th><th>Parallel</th></tr>
  <tr><td>Current</td><td>Same everywhere</td><td>Splits between branches; the currents add to the total</td></tr>
  <tr><td>Potential difference</td><td>Shared between components; the values add to the supply</td><td>The same across every branch</td></tr>
  <tr><td>Resistance</td><td>Total is the sum of the individual resistances</td><td>Total is less than the smallest individual resistance</td></tr>
  <tr><td>Effect of adding a component</td><td>Increases the total resistance and reduces the current</td><td>Provides another path, so the total resistance falls and the current rises</td></tr>
</table></div>
<p>The parallel rule surprises students because adding a resistor makes the total resistance smaller. It is not a contradiction: the extra branch gives charge a second route, so the same potential difference drives a larger total current, and a larger current for the same potential difference means a smaller resistance. Every lamp in a house is in parallel for the same reason — each one gets the full mains potential difference, and one can be switched off without breaking the others.</p>

<h3>3.5.1 Electrical circuits: power and energy</h3>
<p>Electrical power is the rate at which a component transfers energy, and energy is what the electricity bill charges for.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power (W); I = current (A); V = potential difference (V); 1 W = 1 J/s.</p>
<p>E = P t = I V t</p>
<p><em>Key:</em> E = energy transferred (J); P = power (W); t = time (s); I = current (A); V = potential difference (V).</p>
<p>Combining P = I V with V = I R gives two more forms, P = I² R and P = V² ÷ R, and the useful one depends on what a question fixes. If the current is the same through two resistors, P = I² R shows the larger resistance dissipating more; if the potential difference is the same across them, P = V² ÷ R shows the smaller resistance dissipating more. Choosing the form is half the work.</p>

<h3>3.5.2 Magnetism and electromagnetism</h3>
<p>A permanent magnet has a north pole and a south pole, and like poles repel while unlike poles attract. A magnetic field is the region where a magnetic force can be felt; field lines run from north to south outside a magnet, and the closer they are the stronger the field. A plotting compass placed in the field lines up along the field line at that point.</p>
<p>An electromagnet is a coil of wire carrying a current, usually wound around an iron core. It has three advantages over a permanent magnet: it can be switched off, its strength can be varied by changing the current, and its polarity can be reversed by reversing the current.</p>
<ul>
  <li>The field of a straight wire is a set of concentric circles around the wire, becoming more widely spaced further away.</li>
  <li>A solenoid produces a field like a bar magnet's, with the field inside the coil strong and uniform.</li>
  <li>Adding an iron core concentrates the field and makes the electromagnet much stronger.</li>
  <li>Increasing the current, the number of turns or moving the coil's turns closer together all strengthen the field.</li>
</ul>
<p>When a current-carrying wire is placed in a magnetic field, it experiences a force, and this is the motor effect. The direction of the force is given by Fleming's left-hand rule: the first finger points along the field, the second finger along the current, and the thumb shows the force. The force is largest when the wire is at right angles to the field and zero when it lies along the field.</p>
<p>The force can be increased by increasing the current, by using a stronger magnetic field, or by having more turns of wire in the field. A simple motor uses this force on a coil, with a commutator reversing the current every half turn so that the coil keeps rotating in the same direction instead of stopping. In a loudspeaker the same effect moves a cone; in a microphone the reverse happens, because a moving coil in a magnetic field induces a current.</p>

<h3>Worked example: a series circuit</h3>
<p>Two resistors of 4.0 Ω and 6.0 Ω are connected in series to a 12 V battery. Calculate the total resistance, the current and the potential difference across each resistor.</p>
<p>Total resistance = 4.0 + 6.0 = 10 Ω. I = V ÷ R = 12 ÷ 10 = 1.2 A, the same through both. Across the 4.0 Ω resistor, V = I R = 1.2 × 4.0 = 4.8 V; across the 6.0 Ω resistor, V = 1.2 × 6.0 = 7.2 V. The two add to 12 V, which is the check that the work is right.</p>
<p><em>Key:</em> R = resistance (Ω); V = potential difference (V); I = current (A); the sum of the two potential differences must equal the supply because energy is conserved.</p>

<h3>Worked example: a parallel circuit</h3>
<p>The same two resistors are now connected in parallel across the same 12 V battery. Calculate the current in each branch and the total current.</p>
<p>Each branch has the full 12 V, so I = 12 ÷ 4.0 = 3.0 A in one and 12 ÷ 6.0 = 2.0 A in the other. Total current = 3.0 + 2.0 = 5.0 A, which is the sum, not the difference.</p>
<p><em>Key:</em> 12 V = the potential difference across each branch (V); 4.0 Ω and 6.0 Ω = the branch resistances (Ω); 3.0 A and 2.0 A = the branch currents (A); 5.0 A = the total current entering the junction (A).</p>
<p>The total resistance is then 12 ÷ 5.0 = 2.4 Ω, which is smaller than either branch, as the parallel rule requires. If an answer come out larger, the branch currents were added when they should have been used to find the total resistance, or the potential differences were shared.</p>

<h3>Worked example: power and energy in a kettle</h3>
<p>A kettle draws 10 A from a 230 V supply. Calculate its power, the energy it transfers in 3.0 minutes, and the cost at 30 p per kilowatt-hour.</p>
<p>P = I V = 10 × 230 = 2300 W, or 2.3 kW. t = 3.0 × 60 = 180 s, so E = P t = 2300 × 180 = 414,000 J. In kilowatt-hours that is 2.3 × 0.050 h = 0.115 kWh, costing 0.115 × 0.30 = 3.5 p.</p>
<p><em>Key:</em> I = current (A); V = potential difference (V); P = power (W); t = time (s or h, depending on the unit of energy wanted); 0.050 h = 3.0 minutes expressed in hours; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Working in joules first and converting afterwards is safer than mixing units, because the joule answer can be checked against the power rating: a 2.3 kW kettle running for three minutes must transfer a few hundred kilojoules, and 414,000 J is that.</p>

<h3>Worked example: the motor effect</h3>
<p>A wire carrying 2.0 A lies at right angles to a magnetic field. Explain what happens to the force if the current is doubled and the wire is turned to lie along the field.</p>
<p>Doubling the current doubles the force, because the force is proportional to the current. Turning the wire to lie along the field reduces the force to zero, because the force is greatest at right angles to the field and vanishes when the wire is parallel to it.</p>
<p><em>Key:</em> 2.0 A = the current in the wire (A); right angles = the orientation giving the maximum force; parallel = the orientation giving no force; the direction of the force is found from Fleming's left-hand rule, not from the current alone.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Adding the currents in a series circuit. The current is the same everywhere in series; it is the potential differences that add.</li>
  <li>Saying the total resistance in parallel is the sum. It is always less than the smallest branch resistance.</li>
  <li>Connecting a voltmeter in series or an ammeter in parallel.</li>
  <li>Treating the resistance of a filament lamp as constant. It rises as the filament heats.</li>
  <li>Using P = I V when one of the quantities is unknown and needs two steps to find.</li>
  <li>Forgetting that power in watts multiplied by time in seconds gives joules, not kilowatt-hours.</li>
  <li>Thinking an electromagnet is stronger with fewer turns, or that reversing the current changes its strength rather than its polarity.</li>
  <li>Describing the force on a wire in a magnetic field as always present, when it is zero if the wire lies along the field.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>State the difference between current and potential difference. <em>Answer:</em> Current is the rate of flow of charge, measured in amperes; potential difference is the energy transferred per unit charge between two points, measured in volts.</li>
  <li>A current of 0.40 A flows for 5.0 minutes. Calculate the charge that passes. <em>Answer:</em> Q = I t = 0.40 × 300 = 120 C.</li>
  <li>Explain why the total resistance of two resistors in parallel is less than either resistance. <em>Answer:</em> Each resistor provides a separate path for charge, so for the same potential difference more current flows in total. A larger total current for the same potential difference means a smaller total resistance.</li>
  <li>A 6.0 Ω resistor carries 2.0 A. Calculate the potential difference across it and the power dissipated. <em>Answer:</em> V = I R = 2.0 × 6.0 = 12 V; P = I V = 2.0 × 12 = 24 W.</li>
  <li>Describe how to make an electromagnet stronger. <em>Answer:</em> Increase the current, increase the number of turns on the coil, or add an iron core; winding the turns closer together also concentrates the field.</li>
  <li>State Fleming's left-hand rule and what it predicts. <em>Answer:</em> With the first finger along the field, the second finger along the current and the thumb at right angles to both, the thumb gives the direction of the force on the wire. It predicts the direction of the motor effect.</li>
  <li>Explain why a filament lamp's resistance increases as the current through it rises. <em>Answer:</em> The current heats the filament, and a higher temperature makes the ions in the metal vibrate more, so electrons collide with them more often and the resistance rises.</li>
  <li>An electric heater rated at 1500 W runs for 4.0 hours. Calculate the energy used in kilowatt-hours. <em>Answer:</em> Energy is power multiplied by time, so E = P t = 1.5 × 4.0 = 6.0 kWh; the power is 1.5 kW because 1500 W ÷ 1000 = 1.5 kW.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can define current, charge and potential difference with their units.</li>
  <li>I can use Q = I t, V = I R and P = I V and rearrange each one.</li>
  <li>I can describe the current, potential difference and resistance rules for series and parallel circuits.</li>
  <li>I can sketch and interpret the current-potential difference graphs for a resistor, a filament lamp and a diode.</li>
  <li>I can calculate energy transferred and convert between joules and kilowatt-hours.</li>
  <li>I can describe a magnetic field and how to plot it with a compass.</li>
  <li>I can explain how an electromagnet works and how to strengthen it.</li>
  <li>I can apply Fleming's left-hand rule to the motor effect and explain how a motor keeps turning.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$generating-and-distributing-electricity-and-household-use$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Generating and Distributing Electricity and Household Use</h2>
<p>Electricity is not a fuel; it is a way of moving energy from where it is produced to where it is used. Following that journey explains almost every fact in this topic. A generator converts the energy in a fuel, a falling head of water or the wind into electrical energy, a transformer raises the potential difference so that less energy is wasted in the cables, a second transformer lowers it to a safe level, and the appliance converts it into light, heat or motion. This note follows that chain, then shows what the same physics looks like inside a motor and inside a plug.</p>

<h3>3.6.1 Generating electricity</h3>
<p>Nearly all commercial electricity is generated by electromagnetic induction: a conductor is moved through a magnetic field, or a magnetic field is moved past a conductor, and a potential difference is induced across it. The effect is larger with a stronger magnet, with more turns on the coil, and with faster relative motion.</p>
<ul>
  <li><strong>Power station:</strong> a fuel is burned to heat water into steam, the steam drives a turbine, and the turbine turns a generator. Coal, oil, gas and nuclear plants differ only in how the water is heated.</li>
  <li><strong>Hydroelectric:</strong> water stored behind a dam falls through pipes and turns the turbines, so the energy comes from the gravitational store of the water.</li>
  <li><strong>Wind:</strong> moving air turns the blades of a turbine, which drives the generator directly.</li>
  <li><strong>Tidal and wave:</strong> the movement of water due to the Moon's gravity turns the turbines, with the advantage that the timing is predictable.</li>
  <li><strong>Geothermal:</strong> hot rock heats water, and the steam drives the turbine, with no fuel and no weather dependence.</li>
  <li><strong>Solar cells:</strong> light is converted directly into electrical energy, with no moving parts and no turbine at all.</li>
</ul>
<p>An a.c. generator produces an alternating current: a coil rotating in a magnetic field has the induced potential difference reverse every half turn, so the current changes direction many times a second. Mains electricity in the United Kingdom alternates at 50 Hz, meaning fifty complete cycles each second. A dynamo on a bicycle is the same device, and a d.c. generator uses a commutator to keep the current in one direction.</p>

<h3>3.6.2 Electricity transmission and distribution</h3>
<p>Energy is lost as heat in a transmission cable because the cable has resistance. The loss depends on the current, and much more strongly on it than on the potential difference: for a fixed power, raising the potential difference lowers the current, and the heating in the cable falls with the square of the current.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power transmitted (W); I = current in the cables (A); V = potential difference (V); for the same power, a larger V means a smaller I.</p>
<p>That is why the National Grid steps the potential difference up to hundreds of kilovolts for transmission and back down to 230 V for use. A transformer changes the potential difference of an alternating supply, and it works only with alternating current because it depends on a changing magnetic field.</p>
<p>V₁ ÷ V₂ = N₁ ÷ N₂</p>
<p><em>Key:</em> V₁ and V₂ = potential differences in the primary and secondary coils (V); N₁ and N₂ = the numbers of turns on the primary and secondary coils; a step-up transformer has more turns on the secondary.</p>
<p>An ideal transformer transfers all the power, so the current falls in the same ratio as the potential difference rises:</p>
<p>V₁ I₁ = V₂ I₂</p>
<p><em>Key:</em> V₁ and I₁ = potential difference and current in the primary (V and A); V₂ and I₂ = the same in the secondary; the product is power (W), which is conserved in an ideal transformer.</p>
<p>Real transformers are not quite ideal: some energy is lost as heat in the coils, and some is lost because the core is repeatedly magnetised and demagnetised. Laminating the core reduces these losses by restricting the eddy currents that would otherwise circulate in it.</p>

<h3>3.6.3 Using electricity in the home</h3>
<p>Mains electricity is supplied at about 230 V and alternates at 50 Hz. The three wires in a cable have three different jobs, and confusing them is both a physics error and a safety hazard.</p>
<div><table border="1">
  <tr><th>Wire</th><th>Colour</th><th>Function</th></tr>
  <tr><td>Live</td><td>Brown</td><td>Carries the alternating potential difference from the supply at about 230 V</td></tr>
  <tr><td>Neutral</td><td>Blue</td><td>Completes the circuit and is at about 0 V, so current can return to the supply</td></tr>
  <tr><td>Earth</td><td>Green and yellow stripes</td><td>A safety connection to the ground, carrying current away if the metal case becomes live</td></tr>
</table></div>
<p>A fuse and a circuit breaker both protect the circuit by breaking it if the current becomes too large, and they are connected in the live wire so that the appliance is isolated from the supply when they operate. A fuse contains a thin wire that melts; a circuit breaker uses an electromagnet or a bimetallic strip and can be reset. The earth wire protects a metal case: if the live wire touches the case, a large current flows to earth, the fuse melts and the case cannot give a shock.</p>
<p>Double-insulated appliances have plastic cases and no earth wire, because there is no metal case that could become live. That is not a lower standard of safety but a different way of achieving it.</p>
<p>The power of an appliance, the time it is used and the price of a kilowatt-hour determine the cost of running it.</p>
<p>cost = power × time × price</p>
<p><em>Key:</em> cost = money spent (in the currency of the price); power = rating of the appliance in kilowatts (kW); time = hours of use (h); price = cost of one kilowatt-hour; the product of kilowatts and hours is energy in kilowatt-hours.</p>

<h3>3.6.4 The motor effect</h3>
<p>A wire carrying a current in a magnetic field experiences a force, and that force is the motor effect. Its direction is found with Fleming's left-hand rule: first finger along the field from north to south, second finger along the current from positive to negative, thumb showing the force. The force is greatest when the wire is at right angles to the field and zero when it is parallel to it.</p>
<p>In a motor, a coil is placed between the poles of a magnet. Current flows one way round the coil, so one side is pushed up and the other down, producing a turning effect. After half a turn the sides would swap, so a commutator reverses the current at exactly that moment and the coil keeps turning the same way. A loudspeaker uses the same force to move a cone, and a moving-coil meter uses it to deflect a pointer.</p>
<p>The reverse of the motor effect is electromagnetic induction: moving a wire in a magnetic field, or changing the field through a coil, induces a potential difference. That is how a generator, a bicycle dynamo and a microphone work, and it is also why a transformer needs alternating current — a steady field induces nothing.</p>

<h3>3.6.5 Transferring electrical energy</h3>
<p>Every appliance transfers electrical energy into another store, and the rate at which it does so is its power. The energy transferred is the power multiplied by the time, and the equations that connect them with current and potential difference are the ones to have ready.</p>
<p>E = P t</p>
<p><em>Key:</em> E = energy transferred (J); P = power (W); t = time (s); dividing by 3,600,000 converts joules to kilowatt-hours.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power (W); I = current (A); V = potential difference (V); a 3 kW kettle on 230 V draws about 13 A, which is why it needs a 13 A fuse.</p>
<p>Useful output is always less than the input, and the missing energy is dissipated to the surroundings by heating rather than destroyed.</p>
<p>efficiency = useful output ÷ total input × 100 %</p>
<p><em>Key:</em> efficiency = percentage of input transferred usefully; useful output and total input in the same unit (J or W); a filament lamp is only a few per cent efficient because most of its input becomes heat.</p>

<h3>Worked example: a step-up transformer</h3>
<p>A transformer has 500 turns on the primary and 10,000 on the secondary. It is supplied with 230 V and the primary current is 4.0 A. Calculate the secondary potential difference and, assuming an ideal transformer, the secondary current.</p>
<p>V₂ = V₁ × N₂ ÷ N₁ = 230 × 10,000 ÷ 500 = 4600 V. For an ideal transformer V₁ I₁ = V₂ I₂, so I₂ = (230 × 4.0) ÷ 4600 = 0.20 A.</p>
<p><em>Key:</em> V₁ = 230 V (primary potential difference); N₁ = 500 and N₂ = 10,000 (turns); V₂ = 4600 V (secondary); I₁ = 4.0 A (primary current); I₂ = 0.20 A (secondary current).</p>
<p>The potential difference rose by a factor of twenty and the current fell by the same factor, which is the whole point of a step-up transformer: the power is unchanged, but the transmission current is small, so the heating in the cables is small.</p>

<h3>Worked example: cost of running an appliance</h3>
<p>A 2500 W tumble dryer is used for 1.5 hours, three times a week. Calculate the weekly energy use and the weekly cost at 30 p per kilowatt-hour.</p>
<p>Power = 2.5 kW, so one use costs 2.5 × 1.5 = 3.75 kWh. Three uses give 11.25 kWh, costing 11.25 × 0.30 = £3.38.</p>
<p><em>Key:</em> 2.5 kW = the power in kilowatts; 1.5 h = the time for one use; 3.75 kWh = energy per use; 11.25 kWh = energy per week; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Notice the conversion: 2500 W must become 2.5 kW before multiplying by hours. Using 2500 with hours gives a figure a thousand times too large, which is the commonest arithmetic error in cost questions.</p>

<h3>Worked example: choosing a fuse</h3>
<p>A 2.0 kW heater is plugged into a 230 V supply. Calculate the current and choose a suitable fuse from 3 A, 5 A and 13 A.</p>
<p>I = P ÷ V = 2000 ÷ 230 = 8.7 A. The 13 A fuse is the correct choice, because a fuse must be rated just above the working current: a 5 A fuse would melt in normal use, and a fuse rated far above the current would not protect the cable.</p>
<p><em>Key:</em> P = 2000 W (power rating); V = 230 V (mains potential difference); I = current (A); the fuse rating must exceed the working current but not by a large margin.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying a transformer changes the power. It changes the potential difference and the current, and the power is (nearly) unchanged.</li>
  <li>Claiming a transformer works on direct current. It needs a changing field, so it needs alternating current.</li>
  <li>Connecting a fuse in the neutral wire, which leaves the appliance live when the fuse blows.</li>
  <li>Thinking the earth wire carries current in normal operation. It carries current only when something has gone wrong.</li>
  <li>Using watts with hours in a cost calculation instead of kilowatts.</li>
  <li>Choosing a fuse far larger than the working current, which removes the protection it is there to give.</li>
  <li>Describing electricity as a fuel, or saying power stations "make" energy. They transfer it.</li>
  <li>Forgetting that the heating in a cable depends on the square of the current, so halving the current quarters the loss.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>Describe the energy transfers in a coal-fired power station. <em>Answer:</em> Chemical energy in the coal is transferred by heating to water, making steam; the steam's energy is transferred mechanically to the turbine, which drives the generator, which transfers it electrically to the grid. Much energy is dissipated to the surroundings by heating.</li>
  <li>Explain why the National Grid transmits electricity at a very high potential difference. <em>Answer:</em> For a given power, a higher potential difference means a lower current, and the energy wasted as heat in the cables depends on the square of the current, so the loss is much smaller.</li>
  <li>A transformer has 200 turns on the primary and 4000 on the secondary, with 12 V on the primary. Calculate the secondary potential difference. <em>Answer:</em> V₂ = 12 × 4000 ÷ 200 = 240 V.</li>
  <li>State the function of the earth wire and explain how it protects a user. <em>Answer:</em> It provides a low-resistance path to the ground. If the live wire touches the metal case, a large current flows to earth, the fuse melts and the case cannot deliver a shock.</li>
  <li>Explain the difference between a fuse and a circuit breaker. <em>Answer:</em> Both break the circuit when the current is too large, but a fuse contains a wire that melts and must be replaced, while a circuit breaker trips a switch that can be reset.</li>
  <li>State Fleming's left-hand rule and explain how a commutator keeps a motor turning. <em>Answer:</em> The first finger points along the field, the second along the current and the thumb shows the force. The commutator reverses the current every half turn, so the force on each side of the coil reverses at the same moment and the coil continues in the same direction.</li>
  <li>A 1200 W microwave runs for 10 minutes. Calculate the energy transferred in kilowatt-hours and the cost at 32 p per kilowatt-hour. <em>Answer:</em> 1.2 kW × (10 ÷ 60) h = 0.20 kWh; cost = 0.20 × 0.32 = 6.4 p.</li>
  <li>Explain why a step-down transformer cannot be used with a direct current supply. <em>Answer:</em> A transformer works by electromagnetic induction, which needs a changing magnetic field. A direct current produces a steady field, so no potential difference is induced in the secondary coil.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can describe how electricity is generated from fuel, water, wind and light.</li>
  <li>I can explain why the grid uses high potential difference and alternating current.</li>
  <li>I can use V₁ ÷ V₂ = N₁ ÷ N₂ and V₁ I₁ = V₂ I₂.</li>
  <li>I can identify the three wires in a plug, their colours and their functions.</li>
  <li>I can explain how a fuse, a circuit breaker and an earth wire protect the user.</li>
  <li>I can apply Fleming's left-hand rule and explain the motor effect and the commutator.</li>
  <li>I can calculate power, energy, cost and efficiency for household appliances.</li>
  <li>I can choose a suitable fuse rating for an appliance from its power rating.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Generating and Distributing Electricity$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Generating and Distributing Electricity$lit$, $lit$<h2>Generating and Distributing Electricity and Household Use</h2>
<p>Electricity is not a fuel; it is a way of moving energy from where it is produced to where it is used. Following that journey explains almost every fact in this topic. A generator converts the energy in a fuel, a falling head of water or the wind into electrical energy, a transformer raises the potential difference so that less energy is wasted in the cables, a second transformer lowers it to a safe level, and the appliance converts it into light, heat or motion. This note follows that chain, then shows what the same physics looks like inside a motor and inside a plug.</p>

<h3>3.6.1 Generating electricity</h3>
<p>Nearly all commercial electricity is generated by electromagnetic induction: a conductor is moved through a magnetic field, or a magnetic field is moved past a conductor, and a potential difference is induced across it. The effect is larger with a stronger magnet, with more turns on the coil, and with faster relative motion.</p>
<ul>
  <li><strong>Power station:</strong> a fuel is burned to heat water into steam, the steam drives a turbine, and the turbine turns a generator. Coal, oil, gas and nuclear plants differ only in how the water is heated.</li>
  <li><strong>Hydroelectric:</strong> water stored behind a dam falls through pipes and turns the turbines, so the energy comes from the gravitational store of the water.</li>
  <li><strong>Wind:</strong> moving air turns the blades of a turbine, which drives the generator directly.</li>
  <li><strong>Tidal and wave:</strong> the movement of water due to the Moon's gravity turns the turbines, with the advantage that the timing is predictable.</li>
  <li><strong>Geothermal:</strong> hot rock heats water, and the steam drives the turbine, with no fuel and no weather dependence.</li>
  <li><strong>Solar cells:</strong> light is converted directly into electrical energy, with no moving parts and no turbine at all.</li>
</ul>
<p>An a.c. generator produces an alternating current: a coil rotating in a magnetic field has the induced potential difference reverse every half turn, so the current changes direction many times a second. Mains electricity in the United Kingdom alternates at 50 Hz, meaning fifty complete cycles each second. A dynamo on a bicycle is the same device, and a d.c. generator uses a commutator to keep the current in one direction.</p>

<h3>3.6.2 Electricity transmission and distribution</h3>
<p>Energy is lost as heat in a transmission cable because the cable has resistance. The loss depends on the current, and much more strongly on it than on the potential difference: for a fixed power, raising the potential difference lowers the current, and the heating in the cable falls with the square of the current.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power transmitted (W); I = current in the cables (A); V = potential difference (V); for the same power, a larger V means a smaller I.</p>
<p>That is why the National Grid steps the potential difference up to hundreds of kilovolts for transmission and back down to 230 V for use. A transformer changes the potential difference of an alternating supply, and it works only with alternating current because it depends on a changing magnetic field.</p>
<p>V₁ ÷ V₂ = N₁ ÷ N₂</p>
<p><em>Key:</em> V₁ and V₂ = potential differences in the primary and secondary coils (V); N₁ and N₂ = the numbers of turns on the primary and secondary coils; a step-up transformer has more turns on the secondary.</p>
<p>An ideal transformer transfers all the power, so the current falls in the same ratio as the potential difference rises:</p>
<p>V₁ I₁ = V₂ I₂</p>
<p><em>Key:</em> V₁ and I₁ = potential difference and current in the primary (V and A); V₂ and I₂ = the same in the secondary; the product is power (W), which is conserved in an ideal transformer.</p>
<p>Real transformers are not quite ideal: some energy is lost as heat in the coils, and some is lost because the core is repeatedly magnetised and demagnetised. Laminating the core reduces these losses by restricting the eddy currents that would otherwise circulate in it.</p>

<h3>3.6.3 Using electricity in the home</h3>
<p>Mains electricity is supplied at about 230 V and alternates at 50 Hz. The three wires in a cable have three different jobs, and confusing them is both a physics error and a safety hazard.</p>
<div><table border="1">
  <tr><th>Wire</th><th>Colour</th><th>Function</th></tr>
  <tr><td>Live</td><td>Brown</td><td>Carries the alternating potential difference from the supply at about 230 V</td></tr>
  <tr><td>Neutral</td><td>Blue</td><td>Completes the circuit and is at about 0 V, so current can return to the supply</td></tr>
  <tr><td>Earth</td><td>Green and yellow stripes</td><td>A safety connection to the ground, carrying current away if the metal case becomes live</td></tr>
</table></div>
<p>A fuse and a circuit breaker both protect the circuit by breaking it if the current becomes too large, and they are connected in the live wire so that the appliance is isolated from the supply when they operate. A fuse contains a thin wire that melts; a circuit breaker uses an electromagnet or a bimetallic strip and can be reset. The earth wire protects a metal case: if the live wire touches the case, a large current flows to earth, the fuse melts and the case cannot give a shock.</p>
<p>Double-insulated appliances have plastic cases and no earth wire, because there is no metal case that could become live. That is not a lower standard of safety but a different way of achieving it.</p>
<p>The power of an appliance, the time it is used and the price of a kilowatt-hour determine the cost of running it.</p>
<p>cost = power × time × price</p>
<p><em>Key:</em> cost = money spent (in the currency of the price); power = rating of the appliance in kilowatts (kW); time = hours of use (h); price = cost of one kilowatt-hour; the product of kilowatts and hours is energy in kilowatt-hours.</p>

<h3>3.6.4 The motor effect</h3>
<p>A wire carrying a current in a magnetic field experiences a force, and that force is the motor effect. Its direction is found with Fleming's left-hand rule: first finger along the field from north to south, second finger along the current from positive to negative, thumb showing the force. The force is greatest when the wire is at right angles to the field and zero when it is parallel to it.</p>
<p>In a motor, a coil is placed between the poles of a magnet. Current flows one way round the coil, so one side is pushed up and the other down, producing a turning effect. After half a turn the sides would swap, so a commutator reverses the current at exactly that moment and the coil keeps turning the same way. A loudspeaker uses the same force to move a cone, and a moving-coil meter uses it to deflect a pointer.</p>
<p>The reverse of the motor effect is electromagnetic induction: moving a wire in a magnetic field, or changing the field through a coil, induces a potential difference. That is how a generator, a bicycle dynamo and a microphone work, and it is also why a transformer needs alternating current — a steady field induces nothing.</p>

<h3>3.6.5 Transferring electrical energy</h3>
<p>Every appliance transfers electrical energy into another store, and the rate at which it does so is its power. The energy transferred is the power multiplied by the time, and the equations that connect them with current and potential difference are the ones to have ready.</p>
<p>E = P t</p>
<p><em>Key:</em> E = energy transferred (J); P = power (W); t = time (s); dividing by 3,600,000 converts joules to kilowatt-hours.</p>
<p>P = I V</p>
<p><em>Key:</em> P = power (W); I = current (A); V = potential difference (V); a 3 kW kettle on 230 V draws about 13 A, which is why it needs a 13 A fuse.</p>
<p>Useful output is always less than the input, and the missing energy is dissipated to the surroundings by heating rather than destroyed.</p>
<p>efficiency = useful output ÷ total input × 100 %</p>
<p><em>Key:</em> efficiency = percentage of input transferred usefully; useful output and total input in the same unit (J or W); a filament lamp is only a few per cent efficient because most of its input becomes heat.</p>

<h3>Worked example: a step-up transformer</h3>
<p>A transformer has 500 turns on the primary and 10,000 on the secondary. It is supplied with 230 V and the primary current is 4.0 A. Calculate the secondary potential difference and, assuming an ideal transformer, the secondary current.</p>
<p>V₂ = V₁ × N₂ ÷ N₁ = 230 × 10,000 ÷ 500 = 4600 V. For an ideal transformer V₁ I₁ = V₂ I₂, so I₂ = (230 × 4.0) ÷ 4600 = 0.20 A.</p>
<p><em>Key:</em> V₁ = 230 V (primary potential difference); N₁ = 500 and N₂ = 10,000 (turns); V₂ = 4600 V (secondary); I₁ = 4.0 A (primary current); I₂ = 0.20 A (secondary current).</p>
<p>The potential difference rose by a factor of twenty and the current fell by the same factor, which is the whole point of a step-up transformer: the power is unchanged, but the transmission current is small, so the heating in the cables is small.</p>

<h3>Worked example: cost of running an appliance</h3>
<p>A 2500 W tumble dryer is used for 1.5 hours, three times a week. Calculate the weekly energy use and the weekly cost at 30 p per kilowatt-hour.</p>
<p>Power = 2.5 kW, so one use costs 2.5 × 1.5 = 3.75 kWh. Three uses give 11.25 kWh, costing 11.25 × 0.30 = £3.38.</p>
<p><em>Key:</em> 2.5 kW = the power in kilowatts; 1.5 h = the time for one use; 3.75 kWh = energy per use; 11.25 kWh = energy per week; 0.30 = price in pounds per kilowatt-hour.</p>
<p>Notice the conversion: 2500 W must become 2.5 kW before multiplying by hours. Using 2500 with hours gives a figure a thousand times too large, which is the commonest arithmetic error in cost questions.</p>

<h3>Worked example: choosing a fuse</h3>
<p>A 2.0 kW heater is plugged into a 230 V supply. Calculate the current and choose a suitable fuse from 3 A, 5 A and 13 A.</p>
<p>I = P ÷ V = 2000 ÷ 230 = 8.7 A. The 13 A fuse is the correct choice, because a fuse must be rated just above the working current: a 5 A fuse would melt in normal use, and a fuse rated far above the current would not protect the cable.</p>
<p><em>Key:</em> P = 2000 W (power rating); V = 230 V (mains potential difference); I = current (A); the fuse rating must exceed the working current but not by a large margin.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Saying a transformer changes the power. It changes the potential difference and the current, and the power is (nearly) unchanged.</li>
  <li>Claiming a transformer works on direct current. It needs a changing field, so it needs alternating current.</li>
  <li>Connecting a fuse in the neutral wire, which leaves the appliance live when the fuse blows.</li>
  <li>Thinking the earth wire carries current in normal operation. It carries current only when something has gone wrong.</li>
  <li>Using watts with hours in a cost calculation instead of kilowatts.</li>
  <li>Choosing a fuse far larger than the working current, which removes the protection it is there to give.</li>
  <li>Describing electricity as a fuel, or saying power stations "make" energy. They transfer it.</li>
  <li>Forgetting that the heating in a cable depends on the square of the current, so halving the current quarters the loss.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>Describe the energy transfers in a coal-fired power station. <em>Answer:</em> Chemical energy in the coal is transferred by heating to water, making steam; the steam's energy is transferred mechanically to the turbine, which drives the generator, which transfers it electrically to the grid. Much energy is dissipated to the surroundings by heating.</li>
  <li>Explain why the National Grid transmits electricity at a very high potential difference. <em>Answer:</em> For a given power, a higher potential difference means a lower current, and the energy wasted as heat in the cables depends on the square of the current, so the loss is much smaller.</li>
  <li>A transformer has 200 turns on the primary and 4000 on the secondary, with 12 V on the primary. Calculate the secondary potential difference. <em>Answer:</em> V₂ = 12 × 4000 ÷ 200 = 240 V.</li>
  <li>State the function of the earth wire and explain how it protects a user. <em>Answer:</em> It provides a low-resistance path to the ground. If the live wire touches the metal case, a large current flows to earth, the fuse melts and the case cannot deliver a shock.</li>
  <li>Explain the difference between a fuse and a circuit breaker. <em>Answer:</em> Both break the circuit when the current is too large, but a fuse contains a wire that melts and must be replaced, while a circuit breaker trips a switch that can be reset.</li>
  <li>State Fleming's left-hand rule and explain how a commutator keeps a motor turning. <em>Answer:</em> The first finger points along the field, the second along the current and the thumb shows the force. The commutator reverses the current every half turn, so the force on each side of the coil reverses at the same moment and the coil continues in the same direction.</li>
  <li>A 1200 W microwave runs for 10 minutes. Calculate the energy transferred in kilowatt-hours and the cost at 32 p per kilowatt-hour. <em>Answer:</em> 1.2 kW × (10 ÷ 60) h = 0.20 kWh; cost = 0.20 × 0.32 = 6.4 p.</li>
  <li>Explain why a step-down transformer cannot be used with a direct current supply. <em>Answer:</em> A transformer works by electromagnetic induction, which needs a changing magnetic field. A direct current produces a steady field, so no potential difference is induced in the secondary coil.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can describe how electricity is generated from fuel, water, wind and light.</li>
  <li>I can explain why the grid uses high potential difference and alternating current.</li>
  <li>I can use V₁ ÷ V₂ = N₁ ÷ N₂ and V₁ I₁ = V₂ I₂.</li>
  <li>I can identify the three wires in a plug, their colours and their functions.</li>
  <li>I can explain how a fuse, a circuit breaker and an earth wire protect the user.</li>
  <li>I can apply Fleming's left-hand rule and explain the motor effect and the commutator.</li>
  <li>I can calculate power, energy, cost and efficiency for household appliances.</li>
  <li>I can choose a suitable fuse rating for an appliance from its power rating.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$nuclear-physics$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Nuclear Physics</h2>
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
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Nuclear Physics$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Nuclear Physics$lit$, $lit$<h2>Nuclear Physics</h2>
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
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$ and t.slug = $lit$space-physics$lit$
), upd as (
  update public.study_materials sm
  set content = $lit$<h2>Space Physics</h2>
<p>Everything in this topic is held together by one force. Gravity keeps the Moon in orbit, gathers gas into stars, crushes dead stars into objects a few kilometres across, and shapes the galaxies whose light tells us the universe is expanding. The physics is therefore unusually economical: a single inverse-square law of gravitation explains the orbit, the star and the black hole, and a single observation — the shift of spectral lines towards the red — explains how we know the universe had a beginning. This note works outward, from the solar system to the life cycle of stars and finally to red shift and the evidence for the Big Bang.</p>

<h3>3.8.2 Solar system and orbital motion</h3>
<p>The solar system consists of the Sun, eight planets, their moons, dwarf planets, asteroids and comets. The inner four planets — Mercury, Venus, Earth and Mars — are small and rocky; the outer four — Jupiter, Saturn, Uranus and Neptune — are large, gaseous and far apart. The Sun contains almost all of the mass of the system, which is why everything else orbits it.</p>
<p>A satellite is an object in orbit around a larger body. Gravity provides the force that keeps it in orbit, and that force acts towards the centre of the orbit, at right angles to the satellite's velocity. Because the force is perpendicular to the motion it does no work, so the satellite's speed does not change: it is in free fall, but moving sideways fast enough to keep missing the Earth.</p>
<p>v = 2 π r ÷ T</p>
<p><em>Key:</em> v = orbital speed (m/s); r = radius of the orbit (m); T = orbital period, the time for one orbit (s); 2 π is the circumference of a circle of unit radius, so 2 π r is the distance travelled in one orbit.</p>
<p>A smaller orbit means a shorter period and a larger speed, which is why a satellite in low Earth orbit completes a circuit in about ninety minutes while the Moon takes twenty-seven days. Geostationary satellites orbit once per day above the equator, so they stay over the same point of the Earth's surface and are used for television and communication.</p>
<ul>
  <li>Weight is the gravitational force on a mass and falls with distance from the planet; mass does not change.</li>
  <li>The strength of gravity falls as the square of the distance from the centre of the body, so doubling the distance quarters the force.</li>
  <li>An orbit is a balance: too slow and the object falls to the surface, too fast and it escapes.</li>
  <li>The seasons are caused by the tilt of the Earth's axis, not by its changing distance from the Sun.</li>
</ul>
<p>A light year is the distance light travels in one year, about 9.5 × 10¹² km. It is a distance, not a time, and it is used because the distances between stars are far too large for kilometres to be convenient.</p>

<h3>3.8.1 Life cycle of a star</h3>
<p>A star is born when a cloud of gas and dust, called a nebula, collapses under its own gravity. As the cloud contracts, gravitational potential energy becomes thermal energy, the core heats up, and when it is hot enough hydrogen nuclei fuse into helium. The outward pressure of the radiation produced by fusion balances the inward pull of gravity, and the star becomes stable on the main sequence. Our Sun is in that stage now.</p>
<ul>
  <li><strong>Nebula:</strong> a cold cloud of hydrogen and dust, collapsing under gravity.</li>
  <li><strong>Protostar:</strong> the collapsing core, heating as it shrinks but not yet fusing.</li>
  <li><strong>Main sequence:</strong> hydrogen fusing to helium in the core, with radiation pressure balancing gravity; this is the longest stage of a star's life.</li>
  <li><strong>Red giant:</strong> the core hydrogen is used up, the core contracts and heats, and the outer layers expand and cool, so the star becomes larger and redder.</li>
  <li><strong>White dwarf:</strong> for a star like the Sun, the outer layers are shed as a planetary nebula and the exposed core remains, hot and small, no longer fusing.</li>
  <li><strong>Supernova:</strong> a much more massive star fuses heavier elements until iron, which cannot release energy by fusion; the core collapses and the star explodes, briefly outshining an entire galaxy.</li>
  <li><strong>Neutron star or black hole:</strong> the remnant of a supernova, a neutron star if the core is below a certain mass limit and a black hole if it is above it, because gravity then overwhelms every other force.</li>
</ul>
<div><table border="1">
  <tr><th>Star's mass</th><th>End of the main sequence</th><th>Final remnant</th></tr>
  <tr><td>About the Sun's mass</td><td>Red giant, then outer layers shed</td><td>White dwarf</td></tr>
  <tr><td>Several times the Sun's mass</td><td>Red supergiant, then supernova</td><td>Neutron star</td></tr>
  <tr><td>Very large</td><td>Red supergiant, then supernova</td><td>Black hole</td></tr>
</table></div>
<p>Fusion in stars is also the origin of the elements. Hydrogen and helium were made in the early universe, but carbon, oxygen, iron and everything heavier were made inside stars and scattered by supernovae, which is why the statement that we are made of stardust is literally true.</p>

<h3>3.8.3 Red shift and the expanding universe</h3>
<p>Light from a star or galaxy can be split into a spectrum with dark lines at particular wavelengths, produced by the elements in it. Those lines act as a fingerprint: hydrogen lines always appear at the same set of wavelengths in a laboratory. When the same lines are observed in light from a distant galaxy, they are shifted towards the red end of the spectrum — longer wavelengths — and the amount of shift grows with the distance of the galaxy.</p>
<p>z = Δ λ ÷ λ</p>
<p><em>Key:</em> z = red shift, a ratio with no unit; Δ λ = the change in wavelength (m or nm); λ = the wavelength measured in the laboratory (m or nm); a positive z means the light has been stretched.</p>
<p>Red shift is interpreted as the Doppler effect for light: a source moving away from the observer has its waves stretched, so its lines move to longer wavelengths. The further away a galaxy is, the faster it is receding, which is Hubble's law. The conclusion drawn from that pattern is that space itself is expanding, and that all the matter was once concentrated in a very small, very hot region — the Big Bang.</p>
<ul>
  <li>The observation: spectral lines from distant galaxies are shifted towards the red, and the shift is larger for more distant galaxies.</li>
  <li>The interpretation: the galaxies are moving away from us, and the universe is expanding.</li>
  <li>The conclusion: if the universe is expanding, it was smaller, hotter and denser in the past, so it began in a hot Big Bang about 13.8 billion years ago.</li>
  <li>Further evidence: the cosmic microwave background, the faint uniform microwave radiation left over from the early universe, and the observed proportions of hydrogen and helium.</li>
  <li>A common misunderstanding: the galaxies are not moving through space from a centre. Space is expanding between them, so every observer sees the others receding, wherever they are.</li>
</ul>

<h3>Worked example: orbital speed of a satellite</h3>
<p>A satellite orbits the Earth at a radius of 7.0 × 10⁶ m from the centre of the Earth and completes one orbit in 100 minutes. Calculate its orbital speed.</p>
<p>T = 100 × 60 = 6000 s. The circumference is 2 π r = 2 × 3.14 × 7.0 × 10⁶ = 4.40 × 10⁷ m. So v = 4.40 × 10⁷ ÷ 6000 = 7.3 × 10³ m/s, about 7.3 km/s.</p>
<p><em>Key:</em> r = orbital radius (m), measured from the centre of the Earth and not from its surface; T = period (s), converted from 100 minutes; 2 π r = the distance travelled in one orbit (m); v = orbital speed (m/s).</p>
<p>Adding the Earth's radius to the altitude is compulsory. A satellite 300 km above the surface is 6.7 × 10⁶ m from the centre, not 3.0 × 10⁵ m, and using the altitude alone gives a speed about twenty times too large.</p>

<h3>Worked example: comparing orbits</h3>
<p>Two satellites orbit the Earth, one at twice the orbital radius of the other. State how their periods compare and explain the reasoning.</p>
<p>The larger orbit has twice the circumference, so if the speeds were equal its period would be twice as long. In fact the gravitational force is weaker at the larger radius, so the outer satellite moves more slowly, and its period is more than twice as long — about 2.8 times for a factor of two in radius.</p>
<p><em>Key:</em> 2 = the ratio of the orbital radii; 2.8 = the ratio of the periods, from the relationship between period and radius for orbits around the same body; the reasoning combines the larger circumference with the lower speed.</p>
<p>The key idea is that a satellite's speed is not something you choose; it is set by the orbit it is in. Changing the radius changes both the distance to travel and the speed it must travel at.</p>

<h3>Worked example: red shift</h3>
<p>A hydrogen line has a laboratory wavelength of 656 nm. In the light from a distant galaxy the same line appears at 669 nm. Calculate the red shift and state what it shows.</p>
<p>Δ λ = 669 - 656 = 13 nm, so z = 13 ÷ 656 = 0.020. The lines are shifted to longer wavelengths, so the galaxy is receding, and a shift of about 2 per cent is a moderate recession speed compared with the most distant galaxies observed.</p>
<p><em>Key:</em> 656 nm = the rest wavelength measured in the laboratory; 669 nm = the observed wavelength; 13 nm = the change in wavelength; z = the red shift ratio, with no unit.</p>
<p>A blue shift would give a negative change and a galaxy moving towards us, which happens within our own local group. At cosmological distances the shift is always to the red, which is the observation that started the whole argument.</p>

<h3>Worked example: a light year</h3>
<p>Light travels at 3.0 × 10⁸ m/s. Calculate the length of a light year in metres and in kilometres.</p>
<p>One year = 365 × 24 × 3600 = 3.15 × 10⁷ s. So the distance is 3.0 × 10⁸ × 3.15 × 10⁷ = 9.5 × 10¹⁵ m, or 9.5 × 10¹² km.</p>
<p><em>Key:</em> 3.0 × 10⁸ m/s = the speed of light; 3.15 × 10⁷ s = the number of seconds in a year; the product is the distance in metres; dividing by 1000 gives kilometres.</p>
<p>Because a light year is a distance, "the star is 4.2 light years away" means its light left 4.2 years ago. Looking further away is therefore looking further back in time, which is why distant galaxies are seen as they were billions of years ago.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Treating a light year as a time. It is a distance.</li>
  <li>Using the altitude of a satellite as the orbital radius instead of adding the Earth's radius.</li>
  <li>Saying there is no gravity in orbit. Gravity provides the centripetal force; the satellite is in free fall.</li>
  <li>Explaining the seasons by the Earth's distance from the Sun rather than by the tilt of its axis.</li>
  <li>Confusing a red giant with a red supergiant, or giving a white dwarf as the remnant of a massive star.</li>
  <li>Claiming a star stops releasing energy when it becomes a white dwarf. It is hot and glowing, but no longer fusing.</li>
  <li>Saying galaxies move away from a centre in space. Space expands between them, so the recession is seen from every galaxy.</li>
  <li>Describing red shift as light losing energy on its way to us. The shift is caused by the expansion of space, not by the journey tiring the light.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>Describe how gravity keeps a satellite in orbit. <em>Answer:</em> Gravity acts towards the centre of the orbit and provides the force needed to change the satellite's direction continuously. Because the force is perpendicular to the velocity it does no work, so the speed stays constant while the direction changes.</li>
  <li>Explain why a satellite in a lower orbit travels faster than one in a higher orbit. <em>Answer:</em> Gravity is stronger closer to the Earth, so a larger force is available to provide the change of direction, which requires a higher speed. A higher orbit has weaker gravity and a longer path, so the satellite moves more slowly.</li>
  <li>Describe the life cycle of a star about the mass of the Sun. <em>Answer:</em> A nebula collapses to a protostar, hydrogen fusion begins and it becomes a main-sequence star. When the core hydrogen is used up it expands into a red giant, then sheds its outer layers, leaving a white dwarf that cools over a very long time.</li>
  <li>Explain what happens to a star much more massive than the Sun at the end of its life. <em>Answer:</em> It expands into a red supergiant and fuses heavier elements until iron forms. The core then collapses and the star explodes as a supernova, leaving a neutron star or, if massive enough, a black hole.</li>
  <li>State what is meant by red shift and what it tells us. <em>Answer:</em> Spectral lines from a distant galaxy appear at longer wavelengths than in the laboratory. This shows the galaxy is receding, and the greater the distance the greater the shift, which is evidence that the universe is expanding.</li>
  <li>Explain how red shift supports the Big Bang theory. <em>Answer:</em> If galaxies are moving apart now, then in the past they were closer together. Extrapolating backwards gives a time when all matter was concentrated in a very small, hot region, which is what the Big Bang theory describes.</li>
  <li>A galaxy's hydrogen line at 486 nm is observed at 492 nm. Calculate the red shift. <em>Answer:</em> Δ λ = 6 nm, so z = 6 ÷ 486 = 0.012.</li>
  <li>Explain why the elements heavier than helium exist in the Earth. <em>Answer:</em> They were made by fusion inside stars and scattered into space by supernovae, and the Earth formed from that enriched material.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can describe the structure of the solar system and the difference between the inner and outer planets.</li>
  <li>I can explain orbital motion in terms of gravity and use v = 2 π r ÷ T.</li>
  <li>I can state what a light year is and convert between metres and kilometres.</li>
  <li>I can describe each stage in the life cycle of a star and say which remnant follows which mass.</li>
  <li>I can explain why fusion releases energy and why it needs high temperature.</li>
  <li>I can define red shift, calculate z, and explain what it shows.</li>
  <li>I can describe the evidence for the Big Bang and explain why the expansion has no centre.</li>
</ul>$lit$, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = $lit$IGCSE Physics (OxfordAQA): Space Physics$lit$
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, $lit$IGCSE Physics (OxfordAQA): Space Physics$lit$, $lit$<h2>Space Physics</h2>
<p>Everything in this topic is held together by one force. Gravity keeps the Moon in orbit, gathers gas into stars, crushes dead stars into objects a few kilometres across, and shapes the galaxies whose light tells us the universe is expanding. The physics is therefore unusually economical: a single inverse-square law of gravitation explains the orbit, the star and the black hole, and a single observation — the shift of spectral lines towards the red — explains how we know the universe had a beginning. This note works outward, from the solar system to the life cycle of stars and finally to red shift and the evidence for the Big Bang.</p>

<h3>3.8.2 Solar system and orbital motion</h3>
<p>The solar system consists of the Sun, eight planets, their moons, dwarf planets, asteroids and comets. The inner four planets — Mercury, Venus, Earth and Mars — are small and rocky; the outer four — Jupiter, Saturn, Uranus and Neptune — are large, gaseous and far apart. The Sun contains almost all of the mass of the system, which is why everything else orbits it.</p>
<p>A satellite is an object in orbit around a larger body. Gravity provides the force that keeps it in orbit, and that force acts towards the centre of the orbit, at right angles to the satellite's velocity. Because the force is perpendicular to the motion it does no work, so the satellite's speed does not change: it is in free fall, but moving sideways fast enough to keep missing the Earth.</p>
<p>v = 2 π r ÷ T</p>
<p><em>Key:</em> v = orbital speed (m/s); r = radius of the orbit (m); T = orbital period, the time for one orbit (s); 2 π is the circumference of a circle of unit radius, so 2 π r is the distance travelled in one orbit.</p>
<p>A smaller orbit means a shorter period and a larger speed, which is why a satellite in low Earth orbit completes a circuit in about ninety minutes while the Moon takes twenty-seven days. Geostationary satellites orbit once per day above the equator, so they stay over the same point of the Earth's surface and are used for television and communication.</p>
<ul>
  <li>Weight is the gravitational force on a mass and falls with distance from the planet; mass does not change.</li>
  <li>The strength of gravity falls as the square of the distance from the centre of the body, so doubling the distance quarters the force.</li>
  <li>An orbit is a balance: too slow and the object falls to the surface, too fast and it escapes.</li>
  <li>The seasons are caused by the tilt of the Earth's axis, not by its changing distance from the Sun.</li>
</ul>
<p>A light year is the distance light travels in one year, about 9.5 × 10¹² km. It is a distance, not a time, and it is used because the distances between stars are far too large for kilometres to be convenient.</p>

<h3>3.8.1 Life cycle of a star</h3>
<p>A star is born when a cloud of gas and dust, called a nebula, collapses under its own gravity. As the cloud contracts, gravitational potential energy becomes thermal energy, the core heats up, and when it is hot enough hydrogen nuclei fuse into helium. The outward pressure of the radiation produced by fusion balances the inward pull of gravity, and the star becomes stable on the main sequence. Our Sun is in that stage now.</p>
<ul>
  <li><strong>Nebula:</strong> a cold cloud of hydrogen and dust, collapsing under gravity.</li>
  <li><strong>Protostar:</strong> the collapsing core, heating as it shrinks but not yet fusing.</li>
  <li><strong>Main sequence:</strong> hydrogen fusing to helium in the core, with radiation pressure balancing gravity; this is the longest stage of a star's life.</li>
  <li><strong>Red giant:</strong> the core hydrogen is used up, the core contracts and heats, and the outer layers expand and cool, so the star becomes larger and redder.</li>
  <li><strong>White dwarf:</strong> for a star like the Sun, the outer layers are shed as a planetary nebula and the exposed core remains, hot and small, no longer fusing.</li>
  <li><strong>Supernova:</strong> a much more massive star fuses heavier elements until iron, which cannot release energy by fusion; the core collapses and the star explodes, briefly outshining an entire galaxy.</li>
  <li><strong>Neutron star or black hole:</strong> the remnant of a supernova, a neutron star if the core is below a certain mass limit and a black hole if it is above it, because gravity then overwhelms every other force.</li>
</ul>
<div><table border="1">
  <tr><th>Star's mass</th><th>End of the main sequence</th><th>Final remnant</th></tr>
  <tr><td>About the Sun's mass</td><td>Red giant, then outer layers shed</td><td>White dwarf</td></tr>
  <tr><td>Several times the Sun's mass</td><td>Red supergiant, then supernova</td><td>Neutron star</td></tr>
  <tr><td>Very large</td><td>Red supergiant, then supernova</td><td>Black hole</td></tr>
</table></div>
<p>Fusion in stars is also the origin of the elements. Hydrogen and helium were made in the early universe, but carbon, oxygen, iron and everything heavier were made inside stars and scattered by supernovae, which is why the statement that we are made of stardust is literally true.</p>

<h3>3.8.3 Red shift and the expanding universe</h3>
<p>Light from a star or galaxy can be split into a spectrum with dark lines at particular wavelengths, produced by the elements in it. Those lines act as a fingerprint: hydrogen lines always appear at the same set of wavelengths in a laboratory. When the same lines are observed in light from a distant galaxy, they are shifted towards the red end of the spectrum — longer wavelengths — and the amount of shift grows with the distance of the galaxy.</p>
<p>z = Δ λ ÷ λ</p>
<p><em>Key:</em> z = red shift, a ratio with no unit; Δ λ = the change in wavelength (m or nm); λ = the wavelength measured in the laboratory (m or nm); a positive z means the light has been stretched.</p>
<p>Red shift is interpreted as the Doppler effect for light: a source moving away from the observer has its waves stretched, so its lines move to longer wavelengths. The further away a galaxy is, the faster it is receding, which is Hubble's law. The conclusion drawn from that pattern is that space itself is expanding, and that all the matter was once concentrated in a very small, very hot region — the Big Bang.</p>
<ul>
  <li>The observation: spectral lines from distant galaxies are shifted towards the red, and the shift is larger for more distant galaxies.</li>
  <li>The interpretation: the galaxies are moving away from us, and the universe is expanding.</li>
  <li>The conclusion: if the universe is expanding, it was smaller, hotter and denser in the past, so it began in a hot Big Bang about 13.8 billion years ago.</li>
  <li>Further evidence: the cosmic microwave background, the faint uniform microwave radiation left over from the early universe, and the observed proportions of hydrogen and helium.</li>
  <li>A common misunderstanding: the galaxies are not moving through space from a centre. Space is expanding between them, so every observer sees the others receding, wherever they are.</li>
</ul>

<h3>Worked example: orbital speed of a satellite</h3>
<p>A satellite orbits the Earth at a radius of 7.0 × 10⁶ m from the centre of the Earth and completes one orbit in 100 minutes. Calculate its orbital speed.</p>
<p>T = 100 × 60 = 6000 s. The circumference is 2 π r = 2 × 3.14 × 7.0 × 10⁶ = 4.40 × 10⁷ m. So v = 4.40 × 10⁷ ÷ 6000 = 7.3 × 10³ m/s, about 7.3 km/s.</p>
<p><em>Key:</em> r = orbital radius (m), measured from the centre of the Earth and not from its surface; T = period (s), converted from 100 minutes; 2 π r = the distance travelled in one orbit (m); v = orbital speed (m/s).</p>
<p>Adding the Earth's radius to the altitude is compulsory. A satellite 300 km above the surface is 6.7 × 10⁶ m from the centre, not 3.0 × 10⁵ m, and using the altitude alone gives a speed about twenty times too large.</p>

<h3>Worked example: comparing orbits</h3>
<p>Two satellites orbit the Earth, one at twice the orbital radius of the other. State how their periods compare and explain the reasoning.</p>
<p>The larger orbit has twice the circumference, so if the speeds were equal its period would be twice as long. In fact the gravitational force is weaker at the larger radius, so the outer satellite moves more slowly, and its period is more than twice as long — about 2.8 times for a factor of two in radius.</p>
<p><em>Key:</em> 2 = the ratio of the orbital radii; 2.8 = the ratio of the periods, from the relationship between period and radius for orbits around the same body; the reasoning combines the larger circumference with the lower speed.</p>
<p>The key idea is that a satellite's speed is not something you choose; it is set by the orbit it is in. Changing the radius changes both the distance to travel and the speed it must travel at.</p>

<h3>Worked example: red shift</h3>
<p>A hydrogen line has a laboratory wavelength of 656 nm. In the light from a distant galaxy the same line appears at 669 nm. Calculate the red shift and state what it shows.</p>
<p>Δ λ = 669 - 656 = 13 nm, so z = 13 ÷ 656 = 0.020. The lines are shifted to longer wavelengths, so the galaxy is receding, and a shift of about 2 per cent is a moderate recession speed compared with the most distant galaxies observed.</p>
<p><em>Key:</em> 656 nm = the rest wavelength measured in the laboratory; 669 nm = the observed wavelength; 13 nm = the change in wavelength; z = the red shift ratio, with no unit.</p>
<p>A blue shift would give a negative change and a galaxy moving towards us, which happens within our own local group. At cosmological distances the shift is always to the red, which is the observation that started the whole argument.</p>

<h3>Worked example: a light year</h3>
<p>Light travels at 3.0 × 10⁸ m/s. Calculate the length of a light year in metres and in kilometres.</p>
<p>One year = 365 × 24 × 3600 = 3.15 × 10⁷ s. So the distance is 3.0 × 10⁸ × 3.15 × 10⁷ = 9.5 × 10¹⁵ m, or 9.5 × 10¹² km.</p>
<p><em>Key:</em> 3.0 × 10⁸ m/s = the speed of light; 3.15 × 10⁷ s = the number of seconds in a year; the product is the distance in metres; dividing by 1000 gives kilometres.</p>
<p>Because a light year is a distance, "the star is 4.2 light years away" means its light left 4.2 years ago. Looking further away is therefore looking further back in time, which is why distant galaxies are seen as they were billions of years ago.</p>

<h3>Typical mistakes</h3>
<ul>
  <li>Treating a light year as a time. It is a distance.</li>
  <li>Using the altitude of a satellite as the orbital radius instead of adding the Earth's radius.</li>
  <li>Saying there is no gravity in orbit. Gravity provides the centripetal force; the satellite is in free fall.</li>
  <li>Explaining the seasons by the Earth's distance from the Sun rather than by the tilt of its axis.</li>
  <li>Confusing a red giant with a red supergiant, or giving a white dwarf as the remnant of a massive star.</li>
  <li>Claiming a star stops releasing energy when it becomes a white dwarf. It is hot and glowing, but no longer fusing.</li>
  <li>Saying galaxies move away from a centre in space. Space expands between them, so the recession is seen from every galaxy.</li>
  <li>Describing red shift as light losing energy on its way to us. The shift is caused by the expansion of space, not by the journey tiring the light.</li>
</ul>

<h3>Exam-style questions</h3>
<ol>
  <li>Describe how gravity keeps a satellite in orbit. <em>Answer:</em> Gravity acts towards the centre of the orbit and provides the force needed to change the satellite's direction continuously. Because the force is perpendicular to the velocity it does no work, so the speed stays constant while the direction changes.</li>
  <li>Explain why a satellite in a lower orbit travels faster than one in a higher orbit. <em>Answer:</em> Gravity is stronger closer to the Earth, so a larger force is available to provide the change of direction, which requires a higher speed. A higher orbit has weaker gravity and a longer path, so the satellite moves more slowly.</li>
  <li>Describe the life cycle of a star about the mass of the Sun. <em>Answer:</em> A nebula collapses to a protostar, hydrogen fusion begins and it becomes a main-sequence star. When the core hydrogen is used up it expands into a red giant, then sheds its outer layers, leaving a white dwarf that cools over a very long time.</li>
  <li>Explain what happens to a star much more massive than the Sun at the end of its life. <em>Answer:</em> It expands into a red supergiant and fuses heavier elements until iron forms. The core then collapses and the star explodes as a supernova, leaving a neutron star or, if massive enough, a black hole.</li>
  <li>State what is meant by red shift and what it tells us. <em>Answer:</em> Spectral lines from a distant galaxy appear at longer wavelengths than in the laboratory. This shows the galaxy is receding, and the greater the distance the greater the shift, which is evidence that the universe is expanding.</li>
  <li>Explain how red shift supports the Big Bang theory. <em>Answer:</em> If galaxies are moving apart now, then in the past they were closer together. Extrapolating backwards gives a time when all matter was concentrated in a very small, hot region, which is what the Big Bang theory describes.</li>
  <li>A galaxy's hydrogen line at 486 nm is observed at 492 nm. Calculate the red shift. <em>Answer:</em> Δ λ = 6 nm, so z = 6 ÷ 486 = 0.012.</li>
  <li>Explain why the elements heavier than helium exist in the Earth. <em>Answer:</em> They were made by fusion inside stars and scattered into space by supernovae, and the Earth formed from that enriched material.</li>
</ol>

<h3>Revision checklist</h3>
<ul>
  <li>I can describe the structure of the solar system and the difference between the inner and outer planets.</li>
  <li>I can explain orbital motion in terms of gravity and use v = 2 π r ÷ T.</li>
  <li>I can state what a light year is and convert between metres and kilometres.</li>
  <li>I can describe each stage in the life cycle of a star and say which remnant follows which mass.</li>
  <li>I can explain why fusion releases energy and why it needs high temperature.</li>
  <li>I can define red shift, calculate z, and explain what it shows.</li>
  <li>I can describe the evidence for the Big Bang and explain why the expansion has no centre.</li>
</ul>$lit$, 'notes'
from t
where not exists (select 1 from upd);
