/**
 * The full Pearson Edexcel International GCSE topic lists for the five Wave 1
 * cells, at the granularity the specifications themselves use for their numbered
 * topics. These are the headings from the contents pages, not the four-strand
 * seed summaries the cells shipped with.
 *
 * `previousSlug` is the seed topic a row replaces. The seeder renames that row in
 * place, so its notes and syllabus statements stay attached to the same topic id.
 * The matrix probe requires this manifest for the Edexcel IGCSE cells, which is
 * why those cells stay red until every row below exists with a notes row.
 */

const TOPICS = {
  mathematics: [
    {
      slug: "numbers-and-the-number-system",
      previousSlug: "number-and-ratio",
      name: "Numbers and the Number System",
      description:
        "4MA1 Topic 1: integers, fractions, decimals, percentages, ratio, proportion, powers, roots, standard form and bounds.",
      sortOrder: 1,
    },
    {
      slug: "equations-formulae-and-identities",
      previousSlug: "algebra-and-sequences",
      name: "Equations, Formulae and Identities",
      description:
        "4MA1 Topic 2: algebraic manipulation, equations, formulae, identities, inequalities and algebraic proof.",
      sortOrder: 2,
    },
    {
      slug: "sequences-functions-and-graphs",
      name: "Sequences, Functions and Graphs",
      description:
        "4MA1 Topic 3: sequences, function notation, straight-line and quadratic graphs, graph transformations and kinematics.",
      sortOrder: 3,
    },
    {
      slug: "geometry-and-trigonometry",
      name: "Geometry and Trigonometry",
      description:
        "4MA1 Topic 4: angles, polygons, congruence, similarity, circle geometry, mensuration, Pythagoras and trigonometry.",
      sortOrder: 4,
    },
    {
      slug: "vectors-and-transformation-geometry",
      name: "Vectors and Transformation Geometry",
      description:
        "4MA1 Topic 5: vectors, vector geometry and proofs, translations, reflections, rotations and enlargements.",
      sortOrder: 5,
    },
    {
      slug: "statistics-and-probability",
      name: "Statistics and Probability",
      description:
        "4MA1 Topic 6: data collection and presentation, averages, cumulative frequency, histograms, scatter graphs and probability.",
      sortOrder: 6,
    },
  ],
  physics: [
    {
      slug: "forces-and-motion",
      name: "Forces and Motion",
      description:
        "4PH1 Topic 1: units, movement and position, forces, shape, momentum and Newton's laws.",
      sortOrder: 1,
    },
    {
      slug: "electricity",
      previousSlug: "electricity-and-circuits",
      name: "Electricity",
      description:
        "4PH1 Topic 2: mains electricity, energy and voltage in circuits, resistance, electrical power and electric charge.",
      sortOrder: 2,
    },
    {
      slug: "waves",
      previousSlug: "waves-and-light",
      name: "Waves",
      description:
        "4PH1 Topic 3: wave properties, the electromagnetic spectrum, light, refraction, lenses and sound.",
      sortOrder: 3,
    },
    {
      slug: "energy-resources-and-energy-transfers",
      name: "Energy Resources and Energy Transfers",
      description:
        "4PH1 Topic 4: energy stores and transfers, conservation, efficiency, work, power and electricity generation.",
      sortOrder: 4,
    },
    {
      slug: "solids-liquids-and-gases",
      previousSlug: "energy-and-particles",
      name: "Solids, Liquids and Gases",
      description:
        "4PH1 Topic 5: density, pressure, changes of state, the kinetic model and ideal gas molecules.",
      sortOrder: 5,
    },
    {
      slug: "magnetism-and-electromagnetism",
      name: "Magnetism and Electromagnetism",
      description:
        "4PH1 Topic 6: magnetic fields, electromagnets, the motor effect, electromagnetic induction and transformers.",
      sortOrder: 6,
    },
    {
      slug: "radioactivity-and-particles",
      name: "Radioactivity and Particles",
      description:
        "4PH1 Topic 7: atomic structure, isotopes, radioactive decay, half-life, fission, fusion and nuclear safety.",
      sortOrder: 7,
    },
    {
      slug: "astrophysics",
      name: "Astrophysics",
      description:
        "4PH1 Topic 8: motion in the universe, stellar evolution, galaxies, redshift, the Big Bang and cosmology.",
      sortOrder: 8,
    },
  ],
  chemistry: [
    {
      slug: "principles-of-chemistry",
      previousSlug: "atomic-structure-and-bonding",
      name: "Principles of Chemistry",
      description:
        "4CH1 Topic 1: states of matter, elements and compounds, atomic structure, bonding, formulae, equations and the mole.",
      sortOrder: 1,
    },
    {
      slug: "inorganic-chemistry",
      previousSlug: "chemical-reactions-and-energy",
      name: "Inorganic Chemistry",
      description:
        "4CH1 Topic 2: the periodic table, groups, metals, extraction, acids, bases, salts, tests and gas chemistry.",
      sortOrder: 2,
    },
    {
      slug: "physical-chemistry",
      previousSlug: "quantitative-chemistry",
      name: "Physical Chemistry",
      description:
        "4CH1 Topic 3: energetics, rates of reaction, reversible reactions, equilibrium and electrolysis.",
      sortOrder: 3,
    },
    {
      slug: "organic-chemistry",
      previousSlug: "organic-chemistry-and-polymers",
      name: "Organic Chemistry",
      description:
        "4CH1 Topic 4: alkanes, alkenes, alcohols, carboxylic acids, esters, polymers, crude oil and fuels.",
      sortOrder: 4,
    },
  ],
  biology: [
    {
      slug: "nature-and-variety-of-living-organisms",
      name: "The Nature and Variety of Living Organisms",
      description:
        "4BI1 Topic 1: characteristics of living organisms, the five kingdoms, viruses and classification.",
      sortOrder: 1,
    },
    {
      slug: "structure-and-functions-in-living-organisms",
      previousSlug: "cells-and-transport",
      name: "Structure and Functions in Living Organisms",
      description:
        "4BI1 Topic 2: organisation, cell structure, biological molecules, movement, nutrition, respiration, transport, excretion and coordination.",
      sortOrder: 2,
    },
    {
      slug: "reproduction-and-inheritance",
      previousSlug: "genetics-and-reproduction",
      name: "Reproduction and Inheritance",
      description:
        "4BI1 Topic 3: reproduction in plants and animals, inheritance, variation, selection and genetic technology.",
      sortOrder: 3,
    },
    {
      slug: "ecology-and-the-environment",
      previousSlug: "ecology-and-human-impact",
      name: "Ecology and the Environment",
      description:
        "4BI1 Topic 4: ecosystems, food chains, cycles, populations, biodiversity and human effects on the environment.",
      sortOrder: 4,
    },
    {
      slug: "use-of-biological-resources",
      previousSlug: "enzymes-and-nutrition",
      name: "Use of Biological Resources",
      description:
        "4BI1 Topic 5: food production, crop and livestock management, fish farming, microorganisms, fermentation and genetic modification.",
      sortOrder: 5,
    },
  ],
  "computer-science": [
    {
      slug: "problem-solving",
      previousSlug: "algorithms-and-programming",
      name: "Problem Solving",
      description:
        "4CP0 Topic 1: algorithms, standard algorithms, trace tables, decomposition, abstraction and computational thinking.",
      sortOrder: 1,
    },
    {
      slug: "programming",
      name: "Programming",
      description:
        "4CP0 Topic 2: developing code, programming constructs, data types and structures, input/output, operators and subprograms.",
      sortOrder: 2,
    },
    {
      slug: "data",
      previousSlug: "data-representation",
      name: "Data",
      description:
        "4CP0 Topic 3: binary, hexadecimal, units, character sets, images, sound, compression, encryption and data storage.",
      sortOrder: 3,
    },
    {
      slug: "computers",
      previousSlug: "computer-systems-and-networks",
      name: "Computers",
      description:
        "4CP0 Topic 4: the CPU, memory, storage, operating systems, logic, hardware and system architecture.",
      sortOrder: 4,
    },
    {
      slug: "communication-and-the-internet",
      previousSlug: "databases-and-cyber-security",
      name: "Communication and the Internet",
      description:
        "4CP0 Topic 5: networks, protocols, the internet, the web, databases, cyber security and online threats.",
      sortOrder: 5,
    },
    {
      slug: "the-bigger-picture",
      name: "The Bigger Picture",
      description:
        "4CP0 Topic 6: emerging technology, artificial intelligence, robotics, ethical, legal, environmental and social impacts.",
      sortOrder: 6,
    },
  ],
};

/** Keyed by the matrix probe's `family/level/board` cell id. */
const CELLS = Object.fromEntries(
  Object.entries(TOPICS).map(([family, topics]) => [`${family}/IGCSE/edexcel`, topics]),
);

module.exports = { TOPICS, CELLS };
