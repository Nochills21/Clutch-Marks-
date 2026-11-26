// The original eight command words are the high-frequency exam-technique set.
// The question bank also uses ordinary instruction verbs ("find", "solve",
// "simplify", "write" and so on). They are commands even when they are not in
// the short Cambridge list, so they belong on the same page: a student who is
// told to "expand" should not have to guess what shape of answer earns the
// marks. The wording here is our own explanation of the task, not a quotation
// from a board document.
import type { CommandWord } from "./commandWords";

export interface CommandWordNote {
  /** One worked answer that shows the word in use. */
  example: string;
  /** Where a student meets this word, and why that subject asks for it. */
  context: string;
}

/**
 * Command words observed in live `questions.question_text` rows, re-audited
 * 2026-11-25 across all 7,589 stems.
 *
 * The first audit (2026-11-12) read first words only, so it caught the low-
 * frequency imperatives (`name`, `identify`, `determine`) but missed verbs the
 * bank uses inside a stem — `list`, `contrast`, `measure`, `predict`, `order`,
 * `record`, `label`, `plot`, `match` and `analyse` all appear there and had no
 * page entry, while the page claimed to cover every command word in the bank.
 * The words below are the ones the re-audit found in real stems (counts: order
 * 47, list 22, measure 20, predict 17, contrast 10, record 7, label 4, analyse
 * 3, plot 3, match 2). `deduce` stays as an extra: it is a standard command
 * word even though the bank has no question using it.
 */
export const AUDITED_EXAM_COMMAND_WORDS = [
  "analyse",
  "calculate",
  "choose",
  "classify",
  "compare",
  "complete",
  "construct",
  "contrast",
  "convert",
  "describe",
  "differentiate",
  "draw",
  "estimate",
  "evaluate",
  "expand",
  "explain",
  "express",
  "factorise",
  "find",
  "give",
  "hence",
  "identify",
  "integrate",
  "justify",
  "label",
  "list",
  "match",
  "measure",
  "name",
  "order",
  "plot",
  "predict",
  "prove",
  "record",
  "select",
  "show",
  "simplify",
  "sketch",
  "solve",
  "state",
  "suggest",
  "use",
  "work",
  "write",
  "determine",
] as const;

export const COMMAND_WORD_NOTES: Record<string, CommandWordNote> = {
  state: {
    example: "State the SI unit of electric charge: the coulomb (C).",
    context: "Physics 0625/9702 and Chemistry 0620: a one-mark recall answer, usually at the start of a paper.",
  },
  describe: {
    example: "Describe the trend: as the length of the wire increases, its resistance increases.",
    context: "Physics and Chemistry: observations, stages or trends, without the cause the next question may ask for.",
  },
  explain: {
    example: "Explain why resistance rises: the filament gets hotter, so the lattice vibrates more and electrons collide more often.",
    context: "All sciences: the mechanism or reason behind a fact, where the linking step earns the mark.",
  },
  calculate: {
    example: "Calculate the power: P = I²R = (0.50)² × 12 = 3.0 W.",
    context: "Physics, Chemistry and Maths: a numerical answer with the equation, substitution and unit shown.",
  },
  compare: {
    example: "Compare series and parallel circuits: series has one path and the same current everywhere, whereas parallel has branches and the same p.d. across each.",
    context: "All sciences: paired statements about both things, not a description of only one.",
  },
  deduce: {
    example: "Deduce the pressure change: at constant temperature, a smaller volume means the molecules hit the walls more often, so pressure rises.",
    context: "Physics and Chemistry: reach a conclusion from the information in the question rather than recalling a fact.",
  },
  suggest: {
    example: "Suggest why a metal cup feels colder: metal conducts heat away from your hand faster than plastic does.",
    context: "Physics, Chemistry and Biology: apply a known principle to a situation you have not been taught directly.",
  },
  evaluate: {
    example: "Evaluate renewables: they avoid CO₂ and have low running costs, but output varies and construction is expensive; with storage and a mix of sources they are a sound choice.",
    context: "All sciences: weigh both sides and finish with a judgement that follows from the evidence.",
  },
  find: {
    example: "Find x when 3x + 4 = 19: subtract 4 to get 3x = 15, then divide by 3 to get x = 5.",
    context: "Maths 0580/9709 and Physics: work out a value from the data, showing the method when the question carries method marks.",
  },
  solve: {
    example: "Solve 2x − 7 = 11: add 7 to both sides, then divide by 2, giving x = 9.",
    context: "Maths: find every value that satisfies an equation and show the inverse operations.",
  },
  simplify: {
    example: "Simplify 3a + 2b − a + 4b: collect like terms to get 2a + 6b.",
    context: "Maths and algebra-based subjects: rewrite an expression in a shorter equivalent form.",
  },
  write: {
    example: "Write 0.00042 in standard form: 4.2 × 10⁻⁴.",
    context: "Maths and Physics: put an answer into the exact form the question names, such as standard form or a fraction.",
  },
  expand: {
    example: "Expand (x + 3)(x − 5): multiply every term to get x² − 2x − 15.",
    context: "Maths: remove brackets and collect the resulting terms.",
  },
  differentiate: {
    example: "Differentiate y = 3x² + 2x: dy/dx = 6x + 2.",
    context: "A-level Maths 9709 and Physics: find the gradient or rate of change of a function.",
  },
  convert: {
    example: "Convert 72 km/h to m/s: 72 × 1000 ÷ 3600 = 20 m/s.",
    context: "Physics and Maths: change units before substituting into an equation.",
  },
  estimate: {
    example: "Estimate 49.7 × 2.1 by rounding to 1 significant figure: 50 × 2 = 100.",
    context: "Maths and Physics: use rounded values to get a sensible approximate answer, then say whether it is reasonable.",
  },
  factorise: {
    example: "Factorise x² − 7x + 12: (x − 3)(x − 4).",
    context: "Maths: write an expression as a product of factors, often to solve an equation.",
  },
  express: {
    example: "Express 0.36 as a fraction in its simplest form: 9/25.",
    context: "Maths: rewrite a value in the requested form without changing it.",
  },
  integrate: {
    example: "Integrate 6x² + 4 with respect to x: 2x³ + 4x + c.",
    context: "A-level Maths 9709 and Physics: find an antiderivative, remembering the constant of integration.",
  },
  give: {
    example: "Give one example of a vector quantity: velocity.",
    context: "All sciences: supply a named example or short answer, often with no explanation required.",
  },
  use: {
    example: "Use v = u + at with u = 2 m/s, a = 3 m/s² and t = 4 s: v = 2 + 3 × 4 = 14 m/s.",
    context: "Physics, Chemistry and Maths: apply the equation or data the question supplies rather than starting from memory.",
  },
  classify: {
    example: "Classify the reaction between ethene and bromine: addition.",
    context: "Chemistry and Biology: place an example into the correct named group or category.",
  },
  prove: {
    example: "Prove that the sum of two odd numbers is even: write them as 2n + 1 and 2m + 1, so the sum is 2(n + m + 1).",
    context: "Maths: build a general argument that covers every case, not just one numerical example.",
  },
  complete: {
    example: "Complete the table for y = 2x + 1: when x is 0, 1 and 2, y is 1, 3 and 5.",
    context: "Maths and sciences: fill every missing entry in a table or diagram the question has started.",
  },
  draw: {
    example: "Draw y = 2x + 1 for −2 ≤ x ≤ 2: a straight line through (0, 1) with gradient 2 across the full range.",
    context: "Maths and Physics: produce an accurate graph or diagram with axes, labels and a sensible scale.",
  },
  sketch: {
    example: "Sketch y = (x − 2)²: a U-shaped parabola with its minimum at (2, 0).",
    context: "Maths: show the shape and key features of a graph without plotting every point.",
  },
  select: {
    example: "Select the SI unit of resistance: the ohm (Ω).",
    context: "Multiple-choice papers and Computer Science: choose the one option that fits the stated condition.",
  },
  construct: {
    example: "Construct a 6 cm, 8 cm, 10 cm triangle: use ruler and compasses so the sides meet accurately.",
    context: "Maths: make an accurate drawing with the instruments the question allows, usually leaving construction arcs.",
  },
  hence: {
    example: "Given 2x + 3 = 11, hence find 4x: x = 4, so 4x = 16.",
    context: "Maths and Physics: use the result you have just found; it is not a request to start the calculation again.",
  },
  choose: {
    example: "Choose the correct word equation for an acid plus a metal: acid + metal → salt + hydrogen.",
    context: "Multiple-choice papers: select one option, often the only one that is both chemically and grammatically correct.",
  },
  justify: {
    example: "Justify the mean of 2, 3, 4, 5 and 6 being 4: the values total 20, and 20 ÷ 5 = 4.",
    context: "All sciences and Maths: give the evidence or reasoning that supports a statement, not just the statement again.",
  },
  show: {
    example: "Show that (x + 3)² = x² + 6x + 9: expand (x + 3)(x + 3) and collect the terms.",
    context: "Maths and Physics: derive the given result step by step, usually because the answer is supplied to you.",
  },
  work: {
    example: "Work out 15% of 80: 0.15 × 80 = 12.",
    context: "Maths and Physics: carry out the calculation the question asks for, showing the method where it carries marks.",
  },
  name: {
    example: "Name the arthropod group with jointed legs, two pairs of antennae and more than eight legs: crustaceans.",
    context: "Biology 0610/9700 and Chemistry: give the label, group or process the question asks for, without writing a description.",
  },
  identify: {
    example: "Identify the sensor in a greenhouse system that reads temperature: a thermistor.",
    context: "Physics, Chemistry and Computer Science: pick out the named component, substance or feature from the information supplied.",
  },
  determine: {
    example: "Determine the nature of the stationary point of y = x² − 4x at x = 2: d²y/dx² = 2, so it is a minimum.",
    context: "Maths, Physics and Chemistry: establish a value or property from the data, showing the decisive step.",
  },
  list: {
    example: "List two products of the complete combustion of methane: carbon dioxide and water.",
    context: "Chemistry and Biology: a counted answer, where each correct item is a mark and extra items are not read.",
  },
  contrast: {
    example: "Contrast diffusion and osmosis: diffusion moves any particle down a gradient, whereas osmosis moves only water across a partially permeable membrane.",
    context: "Biology and Chemistry: two-sided differences, where a one-sided description scores half at best.",
  },
  measure: {
    example: "Measure the length of the block with a ruler: 4.2 cm, read to the nearest millimetre.",
    context: "Physics and Chemistry practicals: a reading taken from the instrument, quoted to the resolution it can show.",
  },
  record: {
    example: "Record the burette reading before and after the titration in the table, with the volume in the column heading.",
    context: "Practical papers in Chemistry, Biology and Physics: a table entry, not a sentence about the experiment.",
  },
  predict: {
    example: "Predict the current when the resistance halves at the same voltage: it doubles.",
    context: "Physics and Maths: an outcome from the stated pattern, where saying what the prediction rests on carries the mark.",
  },
  order: {
    example: "Order the stages of mitosis: prophase, metaphase, anaphase, telophase.",
    context: "Biology and Physics: a sequence the question defines, where one swapped pair loses the mark.",
  },
  label: {
    example: "Label the part of the leaf where most photosynthesis happens: the palisade mesophyll.",
    context: "Biology and Physics diagrams: a term written on the right part of the figure, spelled as the syllabus spells it.",
  },
  plot: {
    example: "Plot the (time, temperature) pairs on the axes supplied and draw a smooth curve through them.",
    context: "Practical analysis in Physics, Chemistry and Biology: points from a table placed on a scaled grid.",
  },
  match: {
    example: "Match each gas to its test: hydrogen — lighted splint pops; oxygen — glowing splint relights.",
    context: "Chemistry, Biology and Computer Science: one-to-one pairs from two lists, with every item used once.",
  },
  analyse: {
    example: "Analyse the table: the rate doubles every 10 °C up to 40 °C and then falls, so 40 °C is the optimum.",
    context: "Physics, Chemistry and Biology data questions: the parts of a pattern and what each one shows.",
  },
};

/**
 * The extra entries. They use one drill each: the reference page is where a
 * student reads the distinction, and one applied check is enough to make the
 * definition concrete without turning the trainer into a second textbook.
 */
export const ADDITIONAL_COMMAND_WORDS: CommandWord[] = [
  {
    word: "name",
    wants: "Give the label, group or process the question asks for, without explaining it.",
    shape: "One correct name or short phrase, usually one mark.",
    trap: "Writing a description of the thing instead of its name, or naming a related process that does not fit the evidence.",
    drills: [
      {
        prompt: "Name the nutrient present when Biuret turns violet. (1 mark)",
        options: ["Starch", "Protein", "Reducing sugar", "Fat"],
        answer: 1,
        why: "Biuret turns violet in the presence of protein. Starch is tested with iodine, reducing sugar with Benedict's, and fat with an emulsion test.",
      },
    ],
  },
  {
    word: "identify",
    wants: "Pick out the named component, substance or feature from the information given.",
    shape: "The item itself, with just enough evidence to show why it is the one asked for.",
    trap: "Describing the whole system, or choosing a component that performs a different job.",
    drills: [
      {
        prompt: "A greenhouse system reads temperature and switches a heater. Identify the sensor. (1 mark)",
        options: ["An LDR", "A buzzer", "A thermistor", "A relay"],
        answer: 2,
        why: "A thermistor changes resistance with temperature, so it is the sensor that reads it. An LDR senses light, a buzzer is an output and a relay switches a circuit.",
      },
    ],
  },
  {
    word: "determine",
    wants: "Establish a value or property from the information, with the decisive step visible.",
    shape: "The result, plus the calculation or test that establishes it.",
    trap: "Guessing the answer, or stating the result without showing how the data leads to it.",
    drills: [
      {
        prompt: "The curve y = x² − 4x has a stationary point at x = 2. Determine its nature. (2 marks)",
        options: [
          "A minimum, because d²y/dx² = 2, which is positive",
          "A maximum, because d²y/dx² = 2, which is positive",
          "A point of inflection, because the first derivative is zero",
          "A minimum, because the curve crosses the x-axis at x = 2",
        ],
        answer: 0,
        why: "The second derivative is positive, so the curve is concave up and the stationary point is a minimum. The sign decides the nature; a zero first derivative only finds the point.",
      },
    ],
  },
  {
    word: "find",
    wants: "Work out the value or answer asked for, showing enough method for the marks.",
    shape: "The value or expression, with the calculation or reasoning that produced it.",
    trap: "Writing only the final answer when method marks are available, or searching for a remembered fact instead of using the data given.",
    drills: [
      {
        prompt: "Find the value of x when 3x + 4 = 19. (2 marks)",
        options: [
          "x = 5",
          "x = 5, from 3x = 15 and x = 15 ÷ 3",
          "x = 23, from adding 4 to both sides",
          "x = 6.3, from dividing 19 by 3",
        ],
        answer: 1,
        why: "“Find” still rewards a visible method here: subtract 4, then divide by 3. The bare answer may lose the method mark, and the other two use the wrong operation.",
      },
    ],
  },
  {
    word: "solve",
    wants: "Find every value that satisfies the equation or condition, showing the steps.",
    shape: "The solution set, with the inverse operations or logical steps that lead to it.",
    trap: "Stopping at one solution when the equation has more, or changing both sides without keeping the equation balanced.",
    drills: [
      {
        prompt: "Solve 2x − 7 = 11. (2 marks)",
        options: [
          "x = 2",
          "x = 9 only",
          "x = 9, from 2x = 18 and x = 18 ÷ 2",
          "x = 18, from adding 7 to the left-hand side only",
        ],
        answer: 2,
        why: "Adding 7 to both sides gives 2x = 18, and dividing by 2 gives x = 9. The bare 9 can miss the method mark; the other options do not balance the equation.",
      },
    ],
  },
  {
    word: "simplify",
    wants: "Rewrite the expression in a shorter equivalent form, without changing its value.",
    shape: "A single expression with like terms collected and unnecessary brackets removed.",
    trap: "Changing the value while making it look shorter, or combining terms that are not alike.",
    drills: [
      {
        prompt: "Simplify 3a + 2b − a + 4b. (2 marks)",
        options: [
          "2a + 2b",
          "2a + 6b",
          "4a + 6b",
          "3a + 6b",
        ],
        answer: 1,
        why: "The a terms give 3a − a = 2a, and the b terms give 2b + 4b = 6b. The other options combine unlike terms or keep the original a term.",
      },
    ],
  },
  {
    word: "write",
    wants: "Put the answer into the exact form the question names.",
    shape: "The requested form, such as standard form, a fraction or a unit, with no unnecessary working.",
    trap: "Giving a correct value in the wrong form, such as 42 × 10⁻⁵ when standard form requires 4.2 × 10⁻⁴.",
    drills: [
      {
        prompt: "Write 0.00042 in standard form. (1 mark)",
        options: [
          "42 × 10⁻⁵",
          "4.2 × 10⁴",
          "4.2 × 10⁻⁴",
          "0.42 × 10⁻³",
        ],
        answer: 2,
        why: "Standard form is A × 10ⁿ with 1 ≤ A < 10. Only 4.2 × 10⁻⁴ meets that rule; the others are equal in value but not in the required form.",
      },
    ],
  },
  {
    word: "expand",
    wants: "Multiply out the brackets and collect any like terms.",
    shape: "An equivalent expression with no brackets.",
    trap: "Multiplying only the first terms, or losing a negative sign when the brackets have two terms each.",
    drills: [
      {
        prompt: "Expand (x + 3)(x − 5). (2 marks)",
        options: [
          "x² + 2x − 15",
          "x² − 8x − 15",
          "x² − 15",
          "x² − 2x − 15",
        ],
        answer: 3,
        why: "Every term in the first bracket multiplies every term in the second: x² − 5x + 3x − 15 = x² − 2x − 15. The other options lose the middle terms or their signs.",
      },
    ],
  },
  {
    word: "differentiate",
    wants: "Find the derivative of the function with respect to the stated variable.",
    shape: "The derivative, with each term differentiated and the notation stated.",
    trap: "Dropping the constant term, or using the power rule without reducing the index by one.",
    drills: [
      {
        prompt: "Differentiate y = 3x² + 2x with respect to x. (2 marks)",
        options: [
          "dy/dx = 6x + 2",
          "dy/dx = 3x + 2",
          "dy/dx = 6x² + 2x",
          "dy/dx = 6x",
        ],
        answer: 0,
        why: "Differentiate each term: 3x² becomes 6x and 2x becomes 2. The constant term would disappear, but there is none here; the other options keep a power or drop a term incorrectly.",
      },
    ],
  },
  {
    word: "convert",
    wants: "Change the value into the requested unit or form, keeping the quantity equivalent.",
    shape: "The converted value with the new unit, and the conversion factor shown when it carries a mark.",
    trap: "Multiplying when the unit gets larger, or forgetting to convert every term before calculating.",
    drills: [
      {
        prompt: "Convert 72 km/h to m/s. (2 marks)",
        options: [
          "259.2 m/s",
          "20 m/s",
          "7.2 m/s",
          "72,000 m/s",
        ],
        answer: 1,
        why: "Multiply by 1000 to turn kilometres into metres, then divide by 3600 to turn hours into seconds: 72 × 1000 ÷ 3600 = 20 m/s.",
      },
    ],
  },
  {
    word: "estimate",
    wants: "Use rounded values to get a sensible approximate answer, then judge whether it is reasonable.",
    shape: "The rounded calculation, the approximate answer, and a sentence comparing it with the exact value.",
    trap: "Rounding after calculating, or giving a precise-looking answer that ignores how rough the inputs were.",
    drills: [
      {
        prompt: "Estimate 49.7 × 2.1 by rounding each value to 1 significant figure. (2 marks)",
        options: [
          "50",
          "104.37",
          "100",
          "105",
        ],
        answer: 2,
        why: "49.7 rounds to 50 and 2.1 rounds to 2, so the estimate is 50 × 2 = 100. The exact 104.37 is not an estimate; 105 is a rounded exact answer, not the requested one-significant-figure method.",
      },
    ],
  },
  {
    word: "factorise",
    wants: "Write the expression as a product of factors.",
    shape: "The product, with the factors fully factorised and any common factor taken out.",
    trap: "Giving the expanded form, or choosing two numbers that multiply to the constant but do not add to the middle coefficient.",
    drills: [
      {
        prompt: "Factorise x² − 7x + 12. (2 marks)",
        options: [
          "(x + 3)(x + 4)",
          "(x − 2)(x − 6)",
          "(x − 1)(x − 12)",
          "(x − 3)(x − 4)",
        ],
        answer: 3,
        why: "The two numbers must multiply to +12 and add to −7: −3 and −4. The other pairs multiply to 12 but do not give the correct middle term.",
      },
    ],
  },
  {
    word: "express",
    wants: "Rewrite the value in the requested form, without changing it.",
    shape: "The same quantity in the named form, such as a simplified fraction or a percentage.",
    trap: "Stopping at an unsimplified fraction, or changing the value while changing the form.",
    drills: [
      {
        prompt: "Express 0.36 as a fraction in its simplest form. (1 mark)",
        options: [
          "9/25",
          "36/100",
          "18/50",
          "3/8",
        ],
        answer: 0,
        why: "0.36 = 36/100, and dividing the numerator and denominator by 4 gives 9/25. The other fractions are either unsimplified or a different value.",
      },
    ],
  },
  {
    word: "integrate",
    wants: "Find an antiderivative of the function, including the constant of integration where it is indefinite.",
    shape: "The integrated expression with each term raised by one power and divided by the new power, plus c.",
    trap: "Forgetting + c, or increasing the power without dividing by it.",
    drills: [
      {
        prompt: "Integrate 6x² + 4 with respect to x. (2 marks)",
        options: [
          "12x + c",
          "2x³ + 4x + c",
          "2x³ + 4 + c",
          "6x³ + 4x + c",
        ],
        answer: 1,
        why: "6x² integrates to 2x³, and 4 integrates to 4x. The constant of integration is required for an indefinite integral; the other options differentiate the power or omit the x term.",
      },
    ],
  },
  {
    word: "give",
    wants: "Supply a named example or short answer, usually without explanation.",
    shape: "One correct example, value or fact that answers the question directly.",
    trap: "Giving a category instead of an example, or adding an explanation that does not earn an extra mark.",
    drills: [
      {
        prompt: "Give one example of a vector quantity. (1 mark)",
        options: [
          "Speed",
          "Mass",
          "Velocity",
          "Distance",
        ],
        answer: 2,
        why: "Velocity has both magnitude and direction, so it is a vector. Speed, mass and distance have magnitude only and are scalars.",
      },
    ],
  },
  {
    word: "use",
    wants: "Apply the equation, graph or information the question supplies.",
    shape: "The substitution or reading from the resource, followed by the result it gives.",
    trap: "Reciting the equation without substituting, or using a remembered value instead of the data in the question.",
    drills: [
      {
        prompt: "Use v = u + at to find v when u = 2 m/s, a = 3 m/s² and t = 4 s. (2 marks)",
        options: [
          "5 m/s",
          "24 m/s",
          "9 m/s",
          "14 m/s",
        ],
        answer: 3,
        why: "Substitute the supplied values: v = 2 + 3 × 4 = 14 m/s. The other answers add or multiply the wrong quantities; “use” means the given equation is the route to the mark.",
      },
    ],
  },
  {
    word: "classify",
    wants: "Place the example into the correct named group or category.",
    shape: "The category name, with the feature that puts the example in it.",
    trap: "Using a description instead of a category, or choosing a category that is true but not the one the example belongs to.",
    drills: [
      {
        prompt: "Classify the reaction between ethene and bromine. (1 mark)",
        options: [
          "Addition",
          "Substitution",
          "Combustion",
          "Neutralisation",
        ],
        answer: 0,
        why: "The bromine adds across the carbon–carbon double bond, so the reaction is an addition. Substitution would replace an atom, and the other two are different reaction types.",
      },
    ],
  },
  {
    word: "prove",
    wants: "Build a general argument that establishes the statement for every case.",
    shape: "A logical chain from definitions or known facts to the required conclusion.",
    trap: "Testing a few numbers and calling that a proof, or assuming the result you are trying to prove.",
    drills: [
      {
        prompt: "Prove that the sum of two odd numbers is even. (3 marks)",
        options: [
          "Odd + odd = even",
          "Try 3 + 5 = 8 and 7 + 9 = 16, so it is true",
          "An even number is divisible by 2",
          "Let the odd numbers be 2n + 1 and 2m + 1; their sum is 2(n + m + 1), which is even",
        ],
        answer: 3,
        why: "The algebra covers every pair of odd numbers and shows the factor 2 explicitly. Examples can illustrate but cannot prove a general statement, and the other two options only state a definition or the conclusion.",
      },
    ],
  },
  {
    word: "complete",
    wants: "Fill every missing entry in the table, diagram or sentence the question has started.",
    shape: "The missing values or labels in the correct places, with the rest of the resource unchanged.",
    trap: "Leaving some cells blank, or rewriting values that were already given and correct.",
    drills: [
      {
        prompt: "Complete the table for y = 2x + 1 when x = 0, 1 and 2. (2 marks)",
        options: [
          "y = 1, 2, 3",
          "y = 0, 2, 4",
          "y = 1, 3, 5",
          "y = 1, 4, 9",
        ],
        answer: 2,
        why: "Substitute each x: 2(0) + 1 = 1, 2(1) + 1 = 3 and 2(2) + 1 = 5. The other rows use the wrong operation or square x.",
      },
    ],
  },
  {
    word: "draw",
    wants: "Produce an accurate graph or diagram with the required labels, scale and features.",
    shape: "A plotted line or drawing on labelled axes or with labelled parts, accurate enough to read.",
    trap: "Sketching the right shape by eye but missing the scale, labels or required range.",
    drills: [
      {
        prompt: "Draw the graph of y = 2x + 1 for −2 ≤ x ≤ 2. (3 marks)",
        options: [
          "A line through the origin with gradient 1",
          "A curve through (0, 1)",
          "A straight line through (0, 1) with gradient 1/2",
          "A straight line through (0, 1) with gradient 2, across the full range of x",
        ],
        answer: 3,
        why: "The gradient is 2 and the y-intercept is 1, and “draw” expects the line across the stated range. The others have the wrong gradient or shape and would not read as y = 2x + 1.",
      },
    ],
  },
  {
    word: "sketch",
    wants: "Show the shape and key features of the graph, without plotting every point.",
    shape: "A clear curve or line with intercepts, turning points and asymptotes marked where relevant.",
    trap: "Treating a sketch as an accurate plot, or missing a key feature such as the vertex or an intercept.",
    drills: [
      {
        prompt: "Sketch the graph of y = (x − 2)². (2 marks)",
        options: [
          "A U-shaped parabola with its minimum at (2, 0)",
          "A straight line through (2, 0)",
          "A U-shaped parabola with its minimum at (0, 2)",
          "An inverted U with a maximum at (2, 0)",
        ],
        answer: 0,
        why: "The squared term makes a U shape, and the minimum moves from (0, 0) to (2, 0). A sketch needs that shape and the key point; the others change the graph's form or position.",
      },
    ],
  },
  {
    word: "select",
    wants: "Choose the one option that satisfies the condition in the question.",
    shape: "The chosen option, with no need to justify it unless the question also asks you to.",
    trap: "Choosing a familiar word without checking the condition, or selecting more than one option when only one is allowed.",
    drills: [
      {
        prompt: "Select the SI unit of resistance. (1 mark)",
        options: [
          "The volt (V)",
          "The ohm (Ω)",
          "The ampere (A)",
          "The watt (W)",
        ],
        answer: 1,
        why: "Resistance is measured in ohms. The volt is potential difference, the ampere is current and the watt is power.",
      },
    ],
  },
  {
    word: "construct",
    wants: "Make an accurate drawing using the instruments the question allows.",
    shape: "The required figure, with construction arcs, labels and measurements left visible.",
    trap: "Drawing a freehand approximation, or rubbing out the arcs that show the construction was accurate.",
    drills: [
      {
        prompt: "Construct a triangle with sides 6 cm, 8 cm and 10 cm. (3 marks)",
        options: [
          "Draw any triangle and label the sides 6 cm, 8 cm and 10 cm",
          "Draw a 6 cm base and a 10 cm vertical side, then join",
          "Use a ruler and compasses to draw the 6 cm and 8 cm sides, then the 10 cm side; the right angle is at the 6 cm/8 cm vertex",
          "Use a protractor to draw a 90° angle and make every side 8 cm",
        ],
        answer: 2,
        why: "The side lengths must be constructed accurately, not just written on a sketch. The 6–8–10 triangle is right-angled, but the marks are for the construction and the correct side lengths.",
      },
    ],
  },
  {
    word: "hence",
    wants: "Use the result you have just found to take the next step.",
    shape: "A short link from the previous answer to the new value, without repeating the whole method.",
    trap: "Starting the calculation again from the original information and ignoring the result above.",
    drills: [
      {
        prompt: "Given that 2x + 3 = 11, hence find the value of 4x. (2 marks)",
        options: [
          "4x = 11",
          "x = 7, so 4x = 28",
          "4x = 8",
          "x = 4, so 4x = 16",
        ],
        answer: 3,
        why: "The first result is x = 4, so 4x = 16. “Hence” asks you to use that x value rather than restart from 2x + 3 = 11; the other options use the wrong value or skip the link.",
      },
    ],
  },
  {
    word: "choose",
    wants: "Select one option from those offered.",
    shape: "The chosen option, or its letter, exactly as the paper asks.",
    trap: "Selecting a word because it looks familiar without checking that it fits the whole stem.",
    drills: [
      {
        prompt: "Choose the correct equation for the reaction of an acid with a metal. (1 mark)",
        options: [
          "acid + metal → salt + hydrogen",
          "acid + metal → salt + water",
          "acid + base → salt + hydrogen",
          "acid + carbonate → salt + hydrogen",
        ],
        answer: 0,
        why: "A metal displaces hydrogen from an acid, giving a salt and hydrogen. The second is acid plus base, and the others name the wrong reactants or products.",
      },
    ],
  },
  {
    word: "justify",
    wants: "Give the evidence or reasoning that supports the statement.",
    shape: "The statement plus the specific data, calculation or principle that makes it true.",
    trap: "Repeating the statement in different words, or giving a reason that would support a different conclusion.",
    drills: [
      {
        prompt: "A student says the mean of 2, 3, 4, 5 and 6 is 4. Justify the statement. (2 marks)",
        options: [
          "The middle value is 4",
          "The values add to 20 and there are 5 of them, so 20 ÷ 5 = 4",
          "The mean is always the middle value",
          "The values are all different",
        ],
        answer: 1,
        why: "The justification is the calculation: the total is 20 and dividing by the five values gives 4. The median being 4 is a different statistic, and the other statements do not support the mean.",
      },
    ],
  },
  {
    word: "show",
    wants: "Derive the given result step by step, making the reasoning visible.",
    shape: "A logical sequence that starts from the information given and ends at the stated result.",
    trap: "Restating the result, or skipping the step that connects the starting expression to the answer.",
    drills: [
      {
        prompt: "Show that (x + 3)² = x² + 6x + 9. (2 marks)",
        options: [
          "Substitute x = 1 into both sides",
          "State that squaring removes the brackets",
          "Expand (x + 3)(x + 3) to get x² + 3x + 3x + 9 = x² + 6x + 9",
          "Expand to x² + 9",
        ],
        answer: 2,
        why: "The mark is for the expansion and collection of the two middle terms. One substitution can check a value but does not show the identity, and the other options skip the algebra.",
      },
    ],
  },
  {
    word: "work",
    wants: "Carry out the calculation the question asks for, showing the method where it carries marks.",
    shape: "The calculation or substitution, followed by the result with its unit or required form.",
    trap: "Writing only the answer when the method is worth marks, or stopping before the requested rounding or unit change.",
    drills: [
      {
        prompt: "Work out the mean of 4, 7, 9 and 12. (2 marks)",
        options: [
          "8, from (4 + 7 + 9 + 12) ÷ 4",
          "32, from adding the four values",
          "9, because it is halfway between 7 and 12",
          "7, because it is the lowest value after 4",
        ],
        answer: 0,
        why: "The mean is the total divided by the number of values: 4 + 7 + 9 + 12 = 32, and 32 ÷ 4 = 8. The other options add without dividing or choose an unrelated value.",
      },
    ],
  },
  {
    word: "list",
    wants: "Give the items the question asks for, one per line, without explaining any of them.",
    shape: "A short set of named items — as many as the marks or the wording asks for — each one earning its mark.",
    trap: "Writing a paragraph that mentions the items, so the examiner has to hunt for them, or giving more items than the question allows.",
    drills: [
      {
        prompt: "List two greenhouse gases released by burning fossil fuels. (2 marks)",
        options: [
          "Methane and ozone",
          "Carbon dioxide and methane",
          "Carbon dioxide and oxygen",
          "Nitrogen and argon",
        ],
        answer: 1,
        why: "Burning fossil fuels releases carbon dioxide, and methane is the other greenhouse gas on the list. Oxygen and nitrogen are not greenhouse gases, and ozone is not a product of combustion here.",
      },
    ],
  },
  {
    word: "contrast",
    wants: "Say how two things differ, giving both sides of every difference you name.",
    shape: "Paired statements that name the difference outright: “A is … whereas B is …”.",
    trap: "Describing each one in turn and leaving the reader to infer the difference — that is a description, and the comparison marks go unearned.",
    drills: [
      {
        prompt: "Contrast ionic and covalent bonding. (2 marks)",
        options: [
          "Ionic bonds are strong and covalent bonds are weak",
          "Ionic compounds conduct electricity and covalent compounds do not",
          "Ionic bonding transfers electrons between atoms, whereas covalent bonding shares electron pairs",
          "Ionic bonding happens between non-metals and covalent bonding between metals",
        ],
        answer: 2,
        why: "The contrast is the electron behaviour on both sides: transfer versus sharing. The strength and conduction claims are not true in general, and the last option reverses the usual metal/non-metal pattern.",
      },
    ],
  },
  {
    word: "measure",
    wants: "Take a reading from the apparatus and quote it, rather than working the value out.",
    shape: "The reading itself, with its unit and no more decimal places than the instrument can show.",
    trap: "Calculating a value instead of reading the scale, or quoting a precision the instrument does not have.",
    drills: [
      {
        prompt: "A measuring cylinder's scale reads 46 mL with the meniscus at eye level. Measure the volume. (1 mark)",
        options: [
          "46 mL",
          "46.0 mL, read to 0.1 mL",
          "23 mL, half the cylinder",
          "About 50 mL",
        ],
        answer: 0,
        why: "The measurement is what the scale shows: 46 mL. A tenth of a millilitre needs a burette, and “about” is not a reading at all.",
      },
    ],
  },
  {
    word: "record",
    wants: "Write down what you observe or measure, in the table or space the question provides.",
    shape: "The value or observation entered against the right row, with the unit in the heading rather than repeated in every cell.",
    trap: "Writing the observation as prose when a table is given, or dropping the unit so the number cannot be read.",
    drills: [
      {
        prompt: "A solution cools from 24 °C to 18 °C as a salt dissolves. Record the temperature change. (1 mark)",
        options: [
          "-6 °C",
          "6 °C, the fall from 24 °C to 18 °C",
          "42 °C, the two readings added",
          "24 °C, the starting temperature",
        ],
        answer: 1,
        why: "The change is the difference between the readings, 24 − 18 = 6 °C, and “change” is recorded as a fall. Copying both readings records the data, not the change.",
      },
    ],
  },
  {
    word: "predict",
    wants: "State what will happen next, using the pattern or result the question has given you.",
    shape: "The expected outcome, plus the trend or result it follows from.",
    trap: "Repeating the observation already given as if it were a prediction, or predicting without saying what it rests on.",
    drills: [
      {
        prompt: "Doubling the length of a wire doubles its resistance. Predict the resistance of 4.0 m of the wire if 2.0 m measures 3.0 Ω. (1 mark)",
        options: ["3.0 Ω", "1.5 Ω", "6.0 Ω", "12 Ω"],
        answer: 2,
        why: "The stated pattern doubles resistance with length, so doubling 2.0 m to 4.0 m gives 6.0 Ω. The others halve it, ignore the change or double it twice.",
      },
    ],
  },
  {
    word: "order",
    wants: "Arrange the items in the sequence the question specifies — size, time, or stage.",
    shape: "The given items reordered, each used once, in the order the wording asks for.",
    trap: "Sorting by the wrong criterion, or dropping an item so the list comes out one short.",
    drills: [
      {
        prompt: "Order these stages of mitosis: anaphase, prophase, telophase, metaphase. (1 mark)",
        options: [
          "Prophase, metaphase, anaphase, telophase",
          "Prophase, anaphase, metaphase, telophase",
          "Metaphase, prophase, anaphase, telophase",
          "Anaphase, metaphase, telophase, prophase",
        ],
        answer: 0,
        why: "Chromosomes condense (prophase), line up (metaphase), separate (anaphase), then the nuclei re-form (telophase). Every other option swaps two of those stages.",
      },
    ],
  },
  {
    word: "label",
    wants: "Write the name on the diagram at the point the question indicates.",
    shape: "The correct term on the right part of the figure, spelled the way the syllabus spells it.",
    trap: "Naming the whole organ when the part is what the mark is for, or putting the label on the wrong structure.",
    drills: [
      {
        prompt: "Label the vessel that carries oxygenated blood from the lungs to the left atrium. (1 mark)",
        options: ["Pulmonary artery", "Pulmonary vein", "Vena cava", "Aorta"],
        answer: 1,
        why: "The pulmonary vein returns oxygenated blood from the lungs. The pulmonary artery carries deoxygenated blood to them, and the vena cava and aorta belong to the body circuit.",
      },
    ],
  },
  {
    word: "plot",
    wants: "Mark the data points on the axes provided and draw the line or curve the question asks for.",
    shape: "Points placed from the table on labelled axes with a sensible scale, then a line or curve of best fit.",
    trap: "Joining neighbours with straight segments when a smooth curve is expected, or misreading the scale so the points sit in the wrong place.",
    drills: [
      {
        prompt: "A table gives the points (1, 2), (2, 4), (3, 6) and (4, 8). Plot them and draw the line. (2 marks)",
        options: [
          "Plot all four points, then draw one straight line through the origin that passes through them",
          "Plot the points and join each neighbour with its own straight segment",
          "Plot only the first and last points and join those two",
          "Plot the points on axes with no scale marked",
        ],
        answer: 0,
        why: "Every pair has the same ratio, so one straight line through the origin fits all four points. Segment-by-segment joining hides the relationship, and two points are not a plot of the data.",
      },
    ],
  },
  {
    word: "match",
    wants: "Pair each item in one list with the single item in the other that belongs with it.",
    shape: "Each pair stated, with every item used once: a term and its partner, or a term and its meaning.",
    trap: "Using one item twice, or pairing on a surface similarity instead of the relationship the question is testing.",
    drills: [
      {
        prompt: "Match each enzyme to the substrate it acts on: amylase, catalase. (2 marks)",
        options: [
          "Amylase — hydrogen peroxide; catalase — starch",
          "Amylase — starch; catalase — hydrogen peroxide",
          "Amylase — protein; catalase — starch",
          "Amylase — starch; catalase — starch",
        ],
        answer: 1,
        why: "Amylase digests starch and catalase breaks down hydrogen peroxide. The other pairs swap them, or give substrates those enzymes do not act on.",
      },
    ],
  },
  {
    word: "analyse",
    wants: "Break the data or argument into its parts and say what each part shows.",
    shape: "Statements about the parts — trend, anomaly, control — tied to the numbers, ending in what they mean together.",
    trap: "Reading the table row by row without saying what the pattern shows, which is a description rather than an analysis.",
    drills: [
      {
        prompt: "A graph shows reaction rate rising with temperature to 40 °C, then falling sharply. Analyse the pattern. (2 marks)",
        options: [
          "The rate rises at first and later falls",
          "The rate is highest at 40 °C",
          "The rate is unaffected by temperature until 40 °C",
          "The rate rises to 40 °C because collisions become more frequent, then falls as the enzyme denatures",
        ],
        answer: 3,
        why: "An analysis names both parts and the cause of each: more frequent collisions up to the optimum, then denaturation. Stating the rise and fall is the description the analysis has to explain.",
      },
    ],
  },
];
