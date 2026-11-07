// OxfordAQA International GCSE Physics 9203 — topic 3.2 Energy.
// Statements covered: 3.2.1 Forces and energy, 3.2.2 Energy transfers,
// conservation and dissipation of energy, 3.2.3 Energy resources.
//
// Three statements carry a large amount of arithmetic, so the note teaches the
// stores-and-pathways language first and then works every equation that can be
// asked, in the order an exam question uses them.
module.exports = {
  topicSlug: "energy",
  title: "IGCSE Physics (OxfordAQA): Energy",
  html: `<h2>Energy</h2>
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
</ul>`,
};
