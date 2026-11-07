// OxfordAQA International GCSE Physics 9203 — topic 3.5 Electricity and magnetism.
// Statements covered: 3.5.1 Electrical circuits, 3.5.2 Magnetism and
// electromagnetism.
//
// Two statements, one idea each: a circuit is a set of relationships between
// current, potential difference and resistance, and magnetism is the same
// motion seen from another side — a current produces a field, and a field moves
// a current.
module.exports = {
  topicSlug: "electricity-and-magnetism",
  title: "IGCSE Physics (OxfordAQA): Electricity and Magnetism",
  html: `<h2>Electricity and Magnetism</h2>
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
</ul>`,
};
