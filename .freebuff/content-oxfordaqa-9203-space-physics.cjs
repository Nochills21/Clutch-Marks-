// OxfordAQA International GCSE Physics 9203 — topic 3.8 Space physics.
// Statements covered: 3.8.1 Life cycle of a star, 3.8.2 Solar system and orbital
// motion, 3.8.3 Red shift and the expanding universe.
//
// The topic runs from the smallest orbit to the largest observation: gravity
// holds a planet in orbit, gravity builds a star, and the light from those stars
// is what tells us the universe is expanding.
module.exports = {
  topicSlug: "space-physics",
  title: "IGCSE Physics (OxfordAQA): Space Physics",
  html: `<h2>Space Physics</h2>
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
</ul>`,
};
