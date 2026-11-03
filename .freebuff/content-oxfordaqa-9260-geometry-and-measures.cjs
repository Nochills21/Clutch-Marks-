// OxfordAQA International GCSE Mathematics 9260 — topic 3.3 Geometry and measures.
// Statements covered: 3.3.1 Properties and constructions, 3.3.2 Mensuration and
// calculation, 3.3.3 Transformations, Matrices and Vectors.
//
// The specification keeps matrices and vectors in the same statement, which is
// the Extension tier's clearest departure from a standard IGCSE: both are
// treated as transformations of the plane and are worked as such.
module.exports = {
  topicSlug: "geometry-and-measures",
  title: "IGCSE Mathematics (OxfordAQA): Geometry and measures",
  html: `<h2>Geometry and measures</h2>
<p>Geometry and measures is worth a quarter of the OxfordAQA 9260 papers, and it is the topic where a diagram is part of the working rather than an illustration. Statement 3.3.1 asks for the properties of shapes — angle facts, circle theorems, constructions and loci — and 3.3.2 is mensuration: the calculation of length, area and volume, with Pythagoras and trigonometry carrying the calculation into triangles. The Core tier stops there, while the Extension tier adds the sine and cosine rules, transformations with matrices, and vectors. Everything in 3.3 rests on three ideas — that angles in a triangle add to 180°, that similar shapes have proportional sides, and that a measurement is only meaningful with its unit — so those three ideas are worth being certain about before the rest.</p>

<h3>1. Angle facts and polygons</h3>
<p>Angles on a straight line add to 180°, angles around a point add to 360°, and vertically opposite angles are equal. Parallel lines give equal corresponding angles, equal alternate angles and co-interior angles that add to 180°.</p>
<ul>
  <li>The interior angles of a triangle add to 180°; of a quadrilateral, 360°.</li>
  <li>An exterior angle of a triangle equals the sum of the two opposite interior angles.</li>
  <li>For a polygon with n sides, the interior angles add to (n − 2) × 180°, and each exterior angle of a regular polygon is 360° ÷ n.</li>
  <li>A regular pentagon has interior angles of 108° and exterior angles of 72°.</li>
  <li>An isosceles triangle has two equal sides and two equal base angles — the reason many "find the angle" questions can be answered with one fact.</li>
</ul>

<h3>2. Circle theorems</h3>
<p>The circle theorems are stated theorems, not facts to rediscover, and a reason must be quoted for each step in a proof-style question.</p>
<ul>
  <li>The angle in a semicircle is 90°.</li>
  <li>The angle at the centre is twice the angle at the circumference standing on the same arc.</li>
  <li>Angles in the same segment are equal.</li>
  <li>A tangent is perpendicular to the radius at the point of contact.</li>
  <li>Two tangents drawn from an external point are equal in length.</li>
  <li>Opposite angles of a cyclic quadrilateral add to 180°.</li>
  <li>The perpendicular from the centre to a chord bisects the chord.</li>
</ul>

<h3>3. Constructions and loci</h3>
<p>A construction is done with a straight edge and a pair of compasses and must leave the construction arcs visible; the arcs are the evidence that the method was used.</p>
<ul>
  <li>To bisect an angle, draw an arc from the vertex, then equal arcs from the two crossing points, and join the vertex to where they meet.</li>
  <li>To bisect a line, draw equal arcs from each end and join the two crossing points.</li>
  <li>To construct a perpendicular from a point, use the same arc method, and a perpendicular bisector is the locus of points equidistant from two given points.</li>
  <li>A locus is the set of all points satisfying a condition: a fixed distance from a point is a circle, a fixed distance from a line is a pair of parallel lines, and equidistance from two lines is the angle bisector.</li>
  <li>A region satisfying two conditions is the overlap of their loci, and it is the overlap that a shaded-region question asks for.</li>
</ul>

<h3>4. Perimeter, area and circles</h3>
<p>Area is measured in square units and perimeter in linear units; a question that mixes them is testing whether the units were read.</p>
<p>area of a circle = πr² and circumference = 2πr</p>
<p>where r is the radius and π is 3.14159…, used as 3.14 or the calculator key unless told otherwise.</p>
<ul>
  <li>Rectangle: area = length × width. Triangle: area = ½ × base × height, where the height is perpendicular to the base.</li>
  <li>Parallelogram: area = base × height. Trapezium: area = ½ × (a + b) × height.</li>
  <li>A sector's area is the fraction of the circle given by the angle: (θ ÷ 360) × πr².</li>
  <li>Arc length is the same fraction of the circumference: (θ ÷ 360) × 2πr.</li>
  <li>A compound shape is split into rectangles, triangles or sectors, and the parts are added — or subtracted, when a piece is removed.</li>
</ul>

<h3>5. Volume and surface area</h3>
<p>Volume is measured in cubic units and surface area in square units. A prism is any solid with a constant cross-section, and its volume is the cross-sectional area multiplied by its length.</p>
<ul>
  <li>Cuboid: volume = length × width × height; surface area = 2(lw + lh + wh).</li>
  <li>Cylinder: volume = πr²h; curved surface area = 2πrh.</li>
  <li>Cone: volume = ⅓πr²h. Sphere: volume = 4/3 πr³; surface area = 4πr².</li>
  <li>Density links mass and volume: density = mass ÷ volume, so a mass in grams and a volume in cm³ give grams per cm³.</li>
  <li>A flow problem uses volume per second: a pipe delivering 2 litres per second fills a 1.2 m³ tank in 600 seconds.</li>
</ul>

<h3>6. Pythagoras and trigonometry</h3>
<p>Pythagoras applies to right-angled triangles and trigonometry to their angles and sides. Both need the sides identified relative to the angle being used.</p>
<p>a² + b² = c²</p>
<p>where c is the hypotenuse, the side opposite the right angle, and a and b are the other two sides.</p>
<ul>
  <li>A 3-4-5 triangle is right-angled, and so is any multiple of it.</li>
  <li>The hypotenuse is 13 when the other sides are 5 and 12, because 25 + 144 = 169.</li>
  <li>sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, tan θ = opposite ÷ adjacent.</li>
  <li>To find a side, use the ratio containing the known side and the unknown; to find an angle, use the inverse function.</li>
  <li>An angle of elevation is measured up from the horizontal and an angle of depression down from it; the two are equal when taken between the same pair of parallel lines.</li>
</ul>

<h3>7. The sine and cosine rules (Extension)</h3>
<p>When a triangle is not right-angled, the sine rule handles a matching side and angle, and the cosine rule handles three sides and one angle.</p>
<p>a ÷ sin A = b ÷ sin B = c ÷ sin C</p>
<p>where a is the side opposite angle A, and the same pairing holds for the other two sides.</p>
<p>cosine rule: a² = b² + c² − 2bc cos A</p>
<p>where A is the angle between sides b and c, and the rule is used when two sides and the included angle are known, or all three sides.</p>
<p>Area of a triangle with an included angle: area = ½ab sin C, where C is the angle between sides a and b. The ambiguous case of the sine rule gives two possible angles, and both are reported unless the diagram rules one out.</p>

<h3>8. Transformations</h3>
<p>A transformation moves or resizes a shape. The four named in the specification are translation, reflection, rotation and enlargement, and a full-mark answer names the transformation and gives every quantity that defines it.</p>
<ul>
  <li>Translation is described by a column vector, and the shape does not turn.</li>
  <li>Reflection is described by the mirror line, given as an equation.</li>
  <li>Rotation is described by the angle, the direction and the centre.</li>
  <li>Enlargement is described by the scale factor and the centre; a negative scale factor places the image on the other side of the centre.</li>
  <li>An enlargement with scale factor k multiplies lengths by k, areas by k² and volumes by k³.</li>
</ul>

<h3>9. Matrices (Extension)</h3>
<p>A matrix is a rectangular array of numbers, and a 2 × 2 matrix can represent a transformation of the plane. Multiplying a matrix by a position vector gives the image point.</p>
<p>The identity matrix leaves every point where it is: the entries are 1 on the leading diagonal and 0 elsewhere.</p>
<p>where a 2 × 2 matrix has the form with four entries, and the identity has 1s on the diagonal from top left to bottom right.</p>
<ul>
  <li>Matrix multiplication is row by column, and the orders must match: a 2 × 2 by a 2 × 1 gives a 2 × 1.</li>
  <li>Matrix multiplication is not commutative, so AB is usually not BA.</li>
  <li>A rotation of 90° anticlockwise about the origin has a matrix with 0, −1, 1 and 0 as its entries, reading across the rows.</li>
  <li>A reflection in the y-axis has −1 and 1 on the diagonal and 0 elsewhere.</li>
  <li>The determinant of a 2 × 2 matrix is ad − bc, and its sign tells you whether the transformation reverses orientation.</li>
</ul>

<h3>10. Vectors (Extension)</h3>
<p>A vector has magnitude and direction and is written as a column vector or in bold. Two vectors are equal when both components are equal, and a scalar multiple changes the length but not the line of action.</p>
<ul>
  <li>Adding vectors places them nose to tail: the sum is the single vector from the start of the first to the end of the second.</li>
  <li>Subtracting a vector is adding its negative, which reverses its direction.</li>
  <li>The magnitude of a column vector with components x and y is √(x² + y²), by Pythagoras.</li>
  <li>Points are collinear when one vector is a scalar multiple of another, and a midpoint is found by averaging the position vectors.</li>
  <li>A vector proof shows that two paths from the same start to the same end are equal, which is why it is written as a chain of substitutions.</li>
</ul>

<h3>11. Worked example</h3>
<p>A triangle has sides 8 cm and 11 cm with an included angle of 40°. Find the third side and the area.</p>
<p>The third side uses the cosine rule: a² = 8² + 11² − 2 × 8 × 11 × cos 40°. Now 64 + 121 = 185 and 2 × 8 × 11 = 176, with cos 40° = 0.766, so a² = 185 − 134.8 = 50.2 and a = 7.09 cm to three significant figures.</p>
<p>The area uses the included angle: ½ × 8 × 11 × sin 40° = 44 × 0.643 = 28.3 cm².</p>
<p>Now the same triangle as a vector problem. If a point P divides the side of length 7.09 in the ratio 2 : 1, its position vector is two thirds of the way along, so the vector from P to the opposite vertex is a combination of the two side vectors — the standard proof that three medians meet at a point.</p>

<h3>12. Typical mistakes</h3>
<ul>
  <li>Using the sine rule when the cosine rule is needed, which happens whenever the known angle is not opposite a known side.</li>
  <li>Forgetting to square-root the result of Pythagoras, or adding the squares when one side is the hypotenuse.</li>
  <li>Mixing units, such as an area in cm² and a length in mm, without converting.</li>
  <li>Describing a rotation without its centre, or a reflection without the equation of the mirror line.</li>
  <li>Assuming an enlargement with a negative scale factor keeps the image on the same side of the centre.</li>
  <li>Leaving a construction without its arcs, which loses the method marks even when the line is right.</li>
  <li>Quoting a circle theorem in a proof without naming it.</li>
</ul>

<h3>13. Exam-style questions</h3>
<ol>
  <li>Find the interior angle of a regular octagon. (135°.)</li>
  <li>A cylinder has radius 4 cm and height 9 cm. Find its volume, to three significant figures. (452 cm³.)</li>
  <li>In a right-angled triangle the hypotenuse is 15 cm and one side is 9 cm. Find the other side. (12 cm.)</li>
  <li>Find the area of a triangle with sides 6 cm and 9 cm and an included angle of 55°. (22.1 cm².)</li>
  <li>Describe fully the transformation mapping a shape onto its image after a turn of 90° clockwise about the origin. (A rotation of 90° clockwise about the origin.)</li>
  <li>A vector has components 3 and −4. Find its magnitude. (5.)</li>
</ol>

<h3>14. Revision checklist</h3>
<ul>
  <li>Use angle facts, including parallel lines, polygons and the circle theorems.</li>
  <li>Perform the standard constructions and describe a locus.</li>
  <li>Calculate perimeter, area, arc length, sector area, volume and surface area.</li>
  <li>Apply Pythagoras, right-angled trigonometry, the sine rule and the cosine rule.</li>
  <li>Describe a transformation fully and use scale factors for length, area and volume.</li>
  <li>Multiply matrices and use them to represent transformations.</li>
  <li>Add, subtract and scale vectors, and prove points are collinear.</li>
</ul>`,
};
