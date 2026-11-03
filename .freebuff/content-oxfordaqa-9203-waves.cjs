// OxfordAQA International GCSE Physics 9203 — topic 3.3 Waves.
// Statements covered: 3.3.1 General properties of waves, 3.3.2 The
// electromagnetic spectrum, 3.3.3 Sound and ultrasound, 3.3.4 Reflection,
// 3.3.5 Refraction and total internal reflection, 3.3.6 Lenses and the eye.
//
// One wave equation carries the whole topic, so the note teaches it once, then
// reuses it for light, sound and ultrasound before moving to what happens at a
// boundary — reflection, refraction and the lens.
module.exports = {
  topicSlug: "waves",
  title: "IGCSE Physics (OxfordAQA): Waves",
  html: `<h2>Waves</h2>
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
</ul>`,
};
