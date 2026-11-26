// Official Pearson Edexcel International GCSE Mathematics A (4MA1) statements
// for the four topics that previously carried combined sub-topic summaries.
//
// Pearson reuses the same statement number and letter in the Foundation and
// Higher tiers (for example 1.3.A appears in both, with different wording). The
// live table's unique key is (board, spec_code, code), so each row carries a
// tier suffix: 1.3.A-F for Foundation and 1.3.A-H for Higher. The suffix is not
// part of Pearson's code; the tier column carries the board's own tier name.
//
// Higher rows are only the statements that the Higher Tier adds. Where the
// Higher specification says "See Foundation Tier", the Foundation row is the
// only statement for that code.
module.exports = {
  subjectSlug: "mathematics-edexcel",
  label: "Mathematics A (Edexcel) IGCSE",
  topics: [
    {
      slug: "numbers-and-the-number-system",
      name: "Numbers and the Number System",
      statements: [
        { code: "1.1.A-F", tier: "Foundation", title: "understand and use integers (positive, negative and zero)" },
        { code: "1.1.B-F", tier: "Foundation", title: "understand place value" },
        { code: "1.1.C-F", tier: "Foundation", title: "use directed numbers in practical situations" },
        { code: "1.1.D-F", tier: "Foundation", title: "order integers" },
        { code: "1.1.E-F", tier: "Foundation", title: "use the four rules of addition, subtraction, multiplication and division" },
        { code: "1.1.F-F", tier: "Foundation", title: "use brackets and the hierarchy of operations" },
        { code: "1.1.G-F", tier: "Foundation", title: "use the terms odd, even, prime numbers, factors and multiples" },
        { code: "1.1.H-F", tier: "Foundation", title: "identify prime factors, common factors and common multiples" },

        { code: "1.2.A-F", tier: "Foundation", title: "understand and use equivalent fractions, simplifying a fraction by cancelling common factors" },
        { code: "1.2.B-F", tier: "Foundation", title: "understand and use mixed numbers and vulgar fractions" },
        { code: "1.2.C-F", tier: "Foundation", title: "identify common denominators" },
        { code: "1.2.D-F", tier: "Foundation", title: "order fractions and calculate a given fraction of a given quantity" },
        { code: "1.2.E-F", tier: "Foundation", title: "express a given number as a fraction of another number" },
        { code: "1.2.F-F", tier: "Foundation", title: "use common denominators to add and subtract fractions and mixed numbers" },
        { code: "1.2.G-F", tier: "Foundation", title: "convert a fraction to a decimal or a percentage" },
        { code: "1.2.H-F", tier: "Foundation", title: "understand and use unit fractions as multiplicative inverses" },
        { code: "1.2.I-F", tier: "Foundation", title: "multiply and divide fractions and mixed numbers" },

        { code: "1.3.A-F", tier: "Foundation", title: "use decimal notation" },
        { code: "1.3.B-F", tier: "Foundation", title: "understand place value" },
        { code: "1.3.C-F", tier: "Foundation", title: "order decimals" },
        { code: "1.3.D-F", tier: "Foundation", title: "convert a decimal to a fraction or a percentage" },
        { code: "1.3.E-F", tier: "Foundation", title: "recognise that a terminating decimal is a fraction" },
        { code: "1.3.A-H", tier: "Higher", title: "convert recurring decimals into fractions" },

        { code: "1.4.A-F", tier: "Foundation", title: "identify square numbers and cube numbers" },
        { code: "1.4.B-F", tier: "Foundation", title: "calculate squares, square roots, cubes and cube roots" },
        { code: "1.4.C-F", tier: "Foundation", title: "use index notation and index laws for multiplication and division of positive and negative integer powers including zero" },
        { code: "1.4.D-F", tier: "Foundation", title: "express integers as a product of powers of prime factors" },
        { code: "1.4.E-F", tier: "Foundation", title: "find highest common factors (HCF) and lowest common multiples (LCM)" },
        { code: "1.4.A-H", tier: "Higher", title: "understand the meaning of surds" },
        { code: "1.4.B-H", tier: "Higher", title: "manipulate surds, including rationalising a denominator" },
        { code: "1.4.C-H", tier: "Higher", title: "use index laws to simplify and evaluate numerical expressions involving integer, fractional and negative powers" },

        { code: "1.5.A-F", tier: "Foundation", title: "understand the definition of a set" },
        { code: "1.5.B-F", tier: "Foundation", title: "use the set notation ∪, ∩, ∈ and ∉ (E = universal set, ∅ = empty set)" },
        { code: "1.5.C-F", tier: "Foundation", title: "understand the concept of the universal set and the empty set and the symbols for these sets" },
        { code: "1.5.D-F", tier: "Foundation", title: "understand and use the complement of a set" },
        { code: "1.5.E-F", tier: "Foundation", title: "use Venn diagrams to represent sets" },
        { code: "1.5.A-H", tier: "Higher", title: "understand sets defined in algebraic terms, and understand and use subsets" },
        { code: "1.5.B-H", tier: "Higher", title: "use Venn diagrams to represent sets and the number of elements in sets" },
        { code: "1.5.C-H", tier: "Higher", title: "use the notation n(A) for the number of elements in the set A" },
        { code: "1.5.D-H", tier: "Higher", title: "use sets in practical situations" },

        { code: "1.6.A-F", tier: "Foundation", title: "understand that percentage means number of parts per 100" },
        { code: "1.6.B-F", tier: "Foundation", title: "express a given number as a percentage of another number" },
        { code: "1.6.C-F", tier: "Foundation", title: "express a percentage as a fraction and as a decimal" },
        { code: "1.6.D-F", tier: "Foundation", title: "understand the multiplicative nature of percentages as operators" },
        { code: "1.6.E-F", tier: "Foundation", title: "solve simple percentage problems, including percentage increase and decrease" },
        { code: "1.6.F-F", tier: "Foundation", title: "use reverse percentages" },
        { code: "1.6.G-F", tier: "Foundation", title: "use compound interest and depreciation" },
        { code: "1.6.A-H", tier: "Higher", title: "use repeated percentage change" },
        { code: "1.6.B-H", tier: "Higher", title: "solve compound interest problems" },

        { code: "1.7.A-F", tier: "Foundation", title: "use ratio notation, including reduction to its simplest form and its various links to fraction notation" },
        { code: "1.7.B-F", tier: "Foundation", title: "divide a quantity in a given ratio or ratios" },
        { code: "1.7.C-F", tier: "Foundation", title: "use the process of proportionality to evaluate unknown quantities" },
        { code: "1.7.D-F", tier: "Foundation", title: "calculate an unknown quantity from quantities that vary in direct proportion" },
        { code: "1.7.E-F", tier: "Foundation", title: "solve word problems about ratio and proportion" },

        { code: "1.8.A-F", tier: "Foundation", title: "round integers to a given power of 10" },
        { code: "1.8.B-F", tier: "Foundation", title: "round to a given number of significant figures or decimal places" },
        { code: "1.8.C-F", tier: "Foundation", title: "identify upper and lower bounds where values are given to a degree of accuracy" },
        { code: "1.8.D-F", tier: "Foundation", title: "use estimation to evaluate approximations to numerical calculations" },
        { code: "1.8.A-H", tier: "Higher", title: "solve problems using upper and lower bounds where values are given to a degree of accuracy" },

        { code: "1.9.A-F", tier: "Foundation", title: "calculate with and interpret numbers in the form a × 10ⁿ where n is an integer and 1 ≤ a < 10" },
        { code: "1.9.A-H", tier: "Higher", title: "solve problems involving standard form" },

        { code: "1.10.A-F", tier: "Foundation", title: "use and apply number in everyday personal, domestic or community life" },
        { code: "1.10.B-F", tier: "Foundation", title: "carry out calculations using standard units of mass, length, area, volume and capacity" },
        { code: "1.10.C-F", tier: "Foundation", title: "understand and carry out calculations using time, and carry out calculations using money, including converting between currencies" },

        { code: "1.11.A-F", tier: "Foundation", title: "use a scientific electronic calculator to determine numerical results" },
      ],
    },
    {
      slug: "equations-formulae-and-identities",
      name: "Equations, Formulae and Identities",
      statements: [
        { code: "2.1.A-F", tier: "Foundation", title: "understand that symbols may be used to represent numbers in equations or variables in expressions and formulae" },
        { code: "2.1.B-F", tier: "Foundation", title: "understand that algebraic expressions follow the generalised rules of arithmetic" },
        { code: "2.1.C-F", tier: "Foundation", title: "use index notation for positive and negative integer powers (including zero)" },
        { code: "2.1.D-F", tier: "Foundation", title: "use index laws in simple cases" },
        { code: "2.1.A-H", tier: "Higher", title: "use index notation involving fractional, negative and zero powers" },

        { code: "2.2.A-F", tier: "Foundation", title: "evaluate expressions by substituting numerical values for letters" },
        { code: "2.2.B-F", tier: "Foundation", title: "collect like terms" },
        { code: "2.2.C-F", tier: "Foundation", title: "multiply a single term over a bracket" },
        { code: "2.2.D-F", tier: "Foundation", title: "take out common factors" },
        { code: "2.2.E-F", tier: "Foundation", title: "expand the product of two simple linear expressions" },
        { code: "2.2.F-F", tier: "Foundation", title: "understand the concept of a quadratic expression and be able to factorise such expressions (limited to x² + bx + c)" },
        { code: "2.2.A-H", tier: "Higher", title: "expand the product of two or more linear expressions" },
        { code: "2.2.B-H", tier: "Higher", title: "understand the concept of a quadratic expression and be able to factorise such expressions" },
        { code: "2.2.C-H", tier: "Higher", title: "manipulate algebraic fractions where the numerator and/or the denominator can be numeric, linear or quadratic" },
        { code: "2.2.D-H", tier: "Higher", title: "complete the square for a given quadratic expression" },
        { code: "2.2.E-H", tier: "Higher", title: "use algebra to support and construct proofs" },

        { code: "2.3.A-F", tier: "Foundation", title: "understand that a letter may represent an unknown number or a variable" },
        { code: "2.3.B-F", tier: "Foundation", title: "use correct notational conventions for algebraic expressions and formulae" },
        { code: "2.3.C-F", tier: "Foundation", title: "substitute positive and negative integers, decimals and fractions for words and letters in expressions and formulae" },
        { code: "2.3.D-F", tier: "Foundation", title: "use formulae from mathematics and other real-life contexts expressed initially in words or diagrammatic form and convert to letters and symbols" },
        { code: "2.3.E-F", tier: "Foundation", title: "derive a formula or expression" },
        { code: "2.3.F-F", tier: "Foundation", title: "change the subject of a formula where the subject appears once" },
        { code: "2.3.A-H", tier: "Higher", title: "understand the process of manipulating formulae or equations to change the subject, to include cases where the subject may appear twice or a power of the subject occurs" },

        { code: "2.4.A-F", tier: "Foundation", title: "solve linear equations, with integer or fractional coefficients, in one unknown in which the unknown appears on either side or both sides of the equation" },
        { code: "2.4.B-F", tier: "Foundation", title: "set up simple linear equations from given data" },

        { code: "2.5.A-H", tier: "Higher", title: "set up problems involving direct or inverse proportion and relate algebraic solutions to graphical representation of the equations" },

        { code: "2.6.A-F", tier: "Foundation", title: "calculate the exact solution of two simultaneous equations in two unknowns" },
        { code: "2.6.A-H", tier: "Higher", title: "calculate the exact solution of two simultaneous equations in two unknowns" },
        { code: "2.6.B-H", tier: "Higher", title: "interpret the equations as lines and the common solution as the point of intersection" },

        { code: "2.7.A-F", tier: "Foundation", title: "solve quadratic equations by factorisation (limited to x² + bx + c = 0)" },
        { code: "2.7.A-H", tier: "Higher", title: "solve quadratic equations by factorisation" },
        { code: "2.7.B-H", tier: "Higher", title: "solve quadratic equations by using the quadratic formula or completing the square" },
        { code: "2.7.C-H", tier: "Higher", title: "form and solve quadratic equations from data given in a context" },
        { code: "2.7.D-H", tier: "Higher", title: "solve simultaneous equations in two unknowns, one equation being linear and the other being quadratic" },

        { code: "2.8.A-F", tier: "Foundation", title: "understand and use the symbols >, <, ≥ and ≤" },
        { code: "2.8.B-F", tier: "Foundation", title: "understand and use the convention for open and closed intervals on a number line" },
        { code: "2.8.C-F", tier: "Foundation", title: "solve simple linear inequalities in one variable and represent the solution set on a number line" },
        { code: "2.8.D-F", tier: "Foundation", title: "represent simple linear inequalities on rectangular Cartesian graphs" },
        { code: "2.8.E-F", tier: "Foundation", title: "identify regions on rectangular Cartesian graphs defined by simple linear inequalities" },
        { code: "2.8.A-H", tier: "Higher", title: "solve quadratic inequalities in one unknown and represent the solution set on a number line" },
        { code: "2.8.B-H", tier: "Higher", title: "identify harder examples of regions defined by linear inequalities" },
      ],
    },
    {
      slug: "geometry-and-trigonometry",
      name: "Geometry and Trigonometry",
      statements: [
        { code: "4.1.A-F", tier: "Foundation", title: "distinguish between acute, obtuse, reflex and right angles" },
        { code: "4.1.B-F", tier: "Foundation", title: "use angle properties of intersecting lines, parallel lines and angles on a straight line" },
        { code: "4.1.C-F", tier: "Foundation", title: "understand the exterior angle of a triangle property and the angle sum of a triangle property" },
        { code: "4.1.D-F", tier: "Foundation", title: "understand the terms isosceles, equilateral and right-angled triangles and the angle properties of these triangles" },

        { code: "4.2.A-F", tier: "Foundation", title: "recognise and give the names of polygons" },
        { code: "4.2.B-F", tier: "Foundation", title: "understand and use the term quadrilateral and the angle sum property of quadrilaterals" },
        { code: "4.2.C-F", tier: "Foundation", title: "understand and use the properties of the parallelogram, rectangle, square, rhombus, trapezium and kite" },
        { code: "4.2.D-F", tier: "Foundation", title: "understand the term regular polygon and calculate interior and exterior angles of regular polygons" },
        { code: "4.2.E-F", tier: "Foundation", title: "understand and use the angle sum of polygons" },
        { code: "4.2.F-F", tier: "Foundation", title: "understand congruence as meaning the same shape and size" },
        { code: "4.2.G-F", tier: "Foundation", title: "understand that two or more polygons with the same shape and size are said to be congruent to each other" },

        { code: "4.3.A-F", tier: "Foundation", title: "identify any lines of symmetry and the order of rotational symmetry of a given two-dimensional figure" },

        { code: "4.4.A-F", tier: "Foundation", title: "interpret scales on a range of measuring instruments" },
        { code: "4.4.B-F", tier: "Foundation", title: "calculate time intervals in terms of the 24-hour and the 12-hour clock" },
        { code: "4.4.C-F", tier: "Foundation", title: "make sensible estimates of a range of measures" },
        { code: "4.4.D-F", tier: "Foundation", title: "understand angle measure including three-figure bearings" },
        { code: "4.4.E-F", tier: "Foundation", title: "measure an angle to the nearest degree" },
        { code: "4.4.F-F", tier: "Foundation", title: "understand and use the relationship between average speed, distance and time" },
        { code: "4.4.G-F", tier: "Foundation", title: "use compound measure such as speed, density and pressure" },

        { code: "4.5.A-F", tier: "Foundation", title: "measure and draw lines to the nearest millimetre" },
        { code: "4.5.B-F", tier: "Foundation", title: "construct triangles and other two-dimensional shapes using a combination of a ruler, a protractor and compasses" },
        { code: "4.5.C-F", tier: "Foundation", title: "solve problems using scale drawings" },
        { code: "4.5.D-F", tier: "Foundation", title: "use straight edge and compasses to: (i) construct the perpendicular bisector of a line segment (ii) construct the bisector of an angle" },

        { code: "4.6.A-F", tier: "Foundation", title: "recognise the terms centre, radius, chord, diameter, circumference, tangent, arc, sector and segment of a circle" },
        { code: "4.6.B-F", tier: "Foundation", title: "understand chord and tangent properties of circles" },
        { code: "4.6.A-H", tier: "Higher", title: "understand and use the internal and external intersecting chord properties" },
        { code: "4.6.B-H", tier: "Higher", title: "recognise the term cyclic quadrilateral" },
        { code: "4.6.C-H", tier: "Higher", title: "understand and use angle properties of the circle including: (i) the angle subtended by an arc at the centre of a circle is twice the angle subtended at any point on the remaining part of the circumference (ii) the angle subtended at the circumference by a diameter is a right angle (iii) angles in the same segment are equal (iv) the sum of the opposite angles of a cyclic quadrilateral is 180° (v) the alternate segment theorem" },

        { code: "4.7.A-F", tier: "Foundation", title: "give informal reasons, where required, when arriving at numerical solutions to geometrical problems" },
        { code: "4.7.A-H", tier: "Higher", title: "provide reasons, using standard geometrical statements, to support numerical values for angles obtained in any geometrical context involving lines, polygons and circles" },

        { code: "4.8.A-F", tier: "Foundation", title: "know, understand and use Pythagoras' theorem in two dimensions" },
        { code: "4.8.B-F", tier: "Foundation", title: "know, understand and use sine, cosine and tangent of acute angles to determine lengths and angles of a right-angled triangle" },
        { code: "4.8.C-F", tier: "Foundation", title: "apply trigonometrical methods to solve problems in two dimensions" },
        { code: "4.8.A-H", tier: "Higher", title: "understand and use sine, cosine and tangent of obtuse angles" },
        { code: "4.8.B-H", tier: "Higher", title: "understand and use angles of elevation and depression" },
        { code: "4.8.C-H", tier: "Higher", title: "understand and use the sine and cosine rules for any triangle" },
        { code: "4.8.D-H", tier: "Higher", title: "use Pythagoras' theorem in three dimensions" },
        { code: "4.8.E-H", tier: "Higher", title: "understand and use the formula ½ab sin C for the area of a triangle" },
        { code: "4.8.F-H", tier: "Higher", title: "apply trigonometrical methods to solve problems in three dimensions, including finding the angle between a line and a plane" },

        { code: "4.9.A-F", tier: "Foundation", title: "convert measurements within the metric system to include linear and area units" },
        { code: "4.9.B-F", tier: "Foundation", title: "find the perimeter of shapes made from triangles and rectangles" },
        { code: "4.9.C-F", tier: "Foundation", title: "find the area of simple shapes using the formulae for the areas of triangles and rectangles" },
        { code: "4.9.D-F", tier: "Foundation", title: "find the area of parallelograms and trapezia" },
        { code: "4.9.E-F", tier: "Foundation", title: "find circumferences and areas of circles using relevant formulae; find perimeters and areas of semicircles" },
        { code: "4.9.A-H", tier: "Higher", title: "find perimeters and areas of sectors of circles" },

        { code: "4.10.A-F", tier: "Foundation", title: "recognise and give the names of solids" },
        { code: "4.10.B-F", tier: "Foundation", title: "understand the terms face, edge and vertex in the context of 3D solids" },
        { code: "4.10.C-F", tier: "Foundation", title: "find the surface area of simple shapes using the area formulae for triangles and rectangles" },
        { code: "4.10.D-F", tier: "Foundation", title: "find the surface area of a cylinder" },
        { code: "4.10.E-F", tier: "Foundation", title: "find the volume of prisms, including cuboids and cylinders, using an appropriate formula" },
        { code: "4.10.F-F", tier: "Foundation", title: "convert between units of volume within the metric system" },
        { code: "4.10.A-H", tier: "Higher", title: "find the surface area and volume of a sphere and a right circular cone using relevant formulae" },

        { code: "4.11.A-F", tier: "Foundation", title: "understand and use the geometrical properties that similar figures have corresponding lengths in the same ratio but corresponding angles remain unchanged" },
        { code: "4.11.B-F", tier: "Foundation", title: "use and interpret maps and scale drawings" },
        { code: "4.11.A-H", tier: "Higher", title: "understand that areas of similar figures are in the ratio of the square of corresponding sides" },
        { code: "4.11.B-H", tier: "Higher", title: "understand that volumes of similar figures are in the ratio of the cube of corresponding sides" },
        { code: "4.11.C-H", tier: "Higher", title: "use areas and volumes of similar figures in solving problems" },
      ],
    },
    {
      slug: "statistics-and-probability",
      name: "Statistics and Probability",
      statements: [
        { code: "6.1.A-F", tier: "Foundation", title: "use different methods of presenting data" },
        { code: "6.1.B-F", tier: "Foundation", title: "use appropriate methods of tabulation to enable the construction of statistical diagrams" },
        { code: "6.1.C-F", tier: "Foundation", title: "interpret statistical diagrams" },
        { code: "6.1.A-H", tier: "Higher", title: "construct and interpret histograms" },
        { code: "6.1.B-H", tier: "Higher", title: "construct cumulative frequency diagrams from tabulated data" },
        { code: "6.1.C-H", tier: "Higher", title: "use cumulative frequency diagrams" },

        { code: "6.2.A-F", tier: "Foundation", title: "understand the concept of average" },
        { code: "6.2.B-F", tier: "Foundation", title: "calculate the mean, median, mode and range for a discrete data set" },
        { code: "6.2.C-F", tier: "Foundation", title: "calculate an estimate for the mean for grouped data" },
        { code: "6.2.D-F", tier: "Foundation", title: "identify the modal class for grouped data" },
        { code: "6.2.A-H", tier: "Higher", title: "estimate the median from a cumulative frequency diagram" },
        { code: "6.2.B-H", tier: "Higher", title: "understand the concept of a measure of spread" },
        { code: "6.2.C-H", tier: "Higher", title: "find the interquartile range from a discrete data set" },
        { code: "6.2.D-H", tier: "Higher", title: "estimate the interquartile range from a cumulative frequency diagram" },

        { code: "6.3.A-F", tier: "Foundation", title: "understand the language of probability" },
        { code: "6.3.B-F", tier: "Foundation", title: "understand and use the probability scale" },
        { code: "6.3.C-F", tier: "Foundation", title: "understand and use estimates or measures of probability from theoretical models" },
        { code: "6.3.D-F", tier: "Foundation", title: "find probabilities from a Venn diagram" },
        { code: "6.3.E-F", tier: "Foundation", title: "understand the concepts of a sample space and an event, and how the probability of an event happening can be determined from the sample space" },
        { code: "6.3.F-F", tier: "Foundation", title: "list all the outcomes for single events and for two successive events in a systematic way" },
        { code: "6.3.G-F", tier: "Foundation", title: "estimate probabilities from previously collected data" },
        { code: "6.3.H-F", tier: "Foundation", title: "calculate the probability of the complement of an event happening" },
        { code: "6.3.I-F", tier: "Foundation", title: "use the addition rule of probability for mutually exclusive events" },
        { code: "6.3.J-F", tier: "Foundation", title: "understand and use the term expected frequency" },
        { code: "6.3.A-H", tier: "Higher", title: "draw and use tree diagrams" },
        { code: "6.3.B-H", tier: "Higher", title: "determine the probability that two or more independent events will occur" },
        { code: "6.3.C-H", tier: "Higher", title: "use simple conditional probability when combining events" },
        { code: "6.3.D-H", tier: "Higher", title: "apply probability to simple problems" },
      ],
    },
  ],
};
