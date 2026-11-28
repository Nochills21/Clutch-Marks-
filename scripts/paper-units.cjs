// Exact unit/module maps for the modular past-paper archives.
//
// OxfordAQA IAL lives in `ial-units.cjs`. This file covers the Edexcel IAL
// qualifications that the archive stores under the `biology`, `chemistry`,
// `physics` and `mathematics` subjects. It is the single source of truth for
// both `audit-paper-units.cjs` and `group-edexcel-papers-by-unit.cjs`, so a
// data repair cannot disagree with the check that follows it.
//
// Sources:
//   Biology  — Pearson IAL Biology: Unit 1 Topics 1-2, Unit 2 Topics 3-4,
//              Unit 4 Topics 5-6, Unit 5 Topics 7-8; Units 3/6 are practical.
//   Chemistry— Pearson IAL Chemistry: Unit 1 Topics 1-5, Unit 2 Topics 6-10,
//              Unit 4 Topics 11-15, Unit 5 Topics 16-20; Units 3/6 practical.
//   Physics  — Pearson IAL Physics: Unit 1 mechanics/materials, Unit 2
//              waves/electricity, Unit 4 further mechanics/fields/particles,
//              Unit 5 thermodynamics/nuclear decay/oscillations/cosmology;
//              Units 3/6 practical.
//   Maths    — Edexcel IAL Mathematics is examined by named modules (P1, P2,
//              M1, S1, P3, S2 in this archive), not by a single unit. Pure
//              topics are allowed in both pure modules at their level; S1/S2
//              and M1 topics are restricted to their module.
//
// A topic may legitimately span two units or modules. Physics has three such
// cases in the stored topic set: circular motion/SHM (Unit 4 circular motion,
// Unit 5 oscillations), nuclear/particle/nuclear decay (Unit 4 particles,
// Unit 5 decay), and circular motion/gravitational fields (Unit 4 motion,
// Unit 5 astrophysics). Those topics list every valid value; the audit fails
// a row only when its value is in none of them.
//
// `medical-physics` is a Cambridge topic. The Edexcel specification's Unit 5
// uses medical physics only as an application, not as a content section, so it
// has no Edexcel unit and a stray Edexcel row there is a real misfiling.

const EDEXCEL_SCIENCES = new Set(["biology", "chemistry", "physics"]);
const EDEXCEL_SUBJECTS = new Set([...EDEXCEL_SCIENCES, "mathematics"]);
const PRACTICAL_UNITS = new Set([3, 6]);

const TOPIC_UNITS = {
  biology: {
    AS: {
      "molecules-transport-and-health": ["1"],
      "membranes-proteins-dna-and-gene-expression": ["1"],
      "cell-structure-reproduction-and-development": ["2"],
      "plant-structure-biodiversity-and-conservation": ["2"],
    },
    A2: {
      "energy-flow-ecosystems-and-environment": ["4"],
      "microbiology-immunity-and-forensics": ["4"],
      "respiration-muscles-and-internal-environment": ["5"],
      "coordination-response-and-gene-technology": ["5"],
    },
  },
  chemistry: {
    AS: {
      "formulae-equations-and-amount-of-substance": ["1"],
      "atomic-structure-and-the-periodic-table": ["1"],
      "bonding-and-structure": ["1"],
      "introductory-organic-chemistry-and-alkanes": ["1"],
      alkenes: ["1"],
      energetics: ["2"],
      "intermolecular-forces": ["2"],
      "redox-chemistry-and-groups-1-2-and-7": ["2"],
      "introduction-to-kinetics-and-equilibria": ["2"],
      "organic-halogenoalkanes-alcohols-and-spectra": ["2"],
    },
    A2: {
      kinetics: ["4"],
      "entropy-and-energetics": ["4"],
      "chemical-equilibria": ["4"],
      "acid-base-equilibria": ["4"],
      "organic-carbonyls-carboxylic-acids-and-chirality": ["4"],
      "redox-equilibria": ["5"],
      "transition-metals-and-their-chemistry": ["5"],
      "organic-arenes": ["5"],
      "organic-nitrogen-compounds": ["5"],
      "organic-synthesis": ["5"],
    },
  },
  physics: {
    AS: {
      kinematics: ["1"],
      dynamics: ["1"],
      "forces-and-equilibrium": ["1"],
      "work-energy-and-power": ["1"],
      "materials-deformation": ["1"],
      waves: ["2"],
      superposition: ["2"],
      "electricity-d-c-circuits": ["2"],
      "quantum-physics": ["2"],
      "physical-quantities-and-measurement": ["1"],
    },
    A2: {
      "circular-motion-and-shm": ["4", "5"],
      "thermal-physics": ["5"],
      "electric-fields-and-capacitance": ["4"],
      "magnetic-fields-and-electromagnetism": ["4"],
      "nuclear-physics": ["4", "5"],
      "oscillations-and-waves-ii": ["5"],
      "astronomy-and-cosmology": ["5"],
      "further-mechanics": ["4"],
      "motion-in-a-circle-and-gravity": ["4", "5"],
      "medical-physics": [],
    },
  },
};

const TOPIC_MODULES = {
  mathematics: {
    AS: {
      quadratics: ["P1", "P2"],
      functions: ["P1", "P2"],
      "coordinate-geometry": ["P1", "P2"],
      "circular-measure": ["P2"],
      trigonometry: ["P2"],
      "sequences-and-series": ["P1", "P2"],
      differentiation: ["P1", "P2"],
      integration: ["P1", "P2"],
      proof: ["P1", "P2"],
      "exponentials-and-logarithms": ["P2"],
      "statistics-s1": ["S1"],
      "numerical-measures-of-central-tendency": ["S1"],
      "measures-of-variation-and-standard-deviation": ["S1"],
      probability: ["S1"],
      "probability-distributions": ["S1"],
      "the-normal-distribution": ["S1"],
      "mechanics-m1": ["M1"],
    },
    A2: {
      "further-algebra": ["P3"],
      "further-trigonometry": ["P3"],
      "differentiation-ii": ["P3"],
      "integration-ii": ["P3"],
      "complex-numbers": ["P3"],
      vectors: ["P3"],
      "permutations-and-combinations": ["S2"],
      "binomial-distribution": ["S2"],
      "poisson-distribution": ["S2"],
      "continuous-random-variables": ["S2"],
      "sampling-and-estimation": ["S2"],
      "hypothesis-testing": ["S2"],
      "binomial-expansion": ["P3"],
      proof: ["P3"],
      "sequences-and-series": ["P3"],
      "coordinate-geometry": ["P3"],
      "exponentials-and-logarithms": ["P3"],
      "numerical-methods": ["P3"],
      "differential-equations": ["P3"],
    },
  },
};

const text = (value) => (value === null || value === undefined ? "" : String(value));

/** The Edexcel unit number carried by a science row, or null. */
function unitFromPaper(row) {
  const direct = text(row.paper_number).match(/^\s*Unit\s+(\d+)\b/i);
  if (direct) return Number(direct[1]);
  if (/\bEdexcel IAL\b/i.test(text(row.title))) {
    const title = text(row.title).match(/\bUnit\s+(\d+)\b/i);
    if (title) return Number(title[1]);
  }
  return null;
}

/** The named Edexcel IAL Maths module carried by a row (`P1`, `M1`, `S2`), or null. */
function moduleFromTitle(row) {
  if (!/\bEdexcel IAL Maths\b/i.test(text(row.title))) return null;
  const match = text(row.title).match(/\b(P[1-4]|M[1-3]|S[1-3]|D1|FP[1-3])\b/);
  return match ? match[1].toUpperCase() : null;
}

/**
 * Classify an Edexcel IAL row for the exact map.
 * Returns null for Cambridge/other rows, including Cambridge Maths papers
 * stored under the same `mathematics` subject as Edexcel IAL Maths.
 */
function edexcelPaper(row) {
  const subject = text(row.topic_subject).toLowerCase();
  if (!EDEXCEL_SUBJECTS.has(subject)) return null;
  if (EDEXCEL_SCIENCES.has(subject)) {
    const unit = unitFromPaper(row);
    if (unit === null) {
      // An Edexcel title with no Unit number is not a Cambridge row; it is a
      // paper the map cannot classify, and the audit must not skip it silently.
      if (/\bEdexcel IAL\b/i.test(text(row.title))) {
        return {
          kind: "unit",
          value: null,
          practical: false,
          unparsed: true,
          subject,
          level: text(row.topic_level).toUpperCase(),
        };
      }
      return null;
    }
    return {
      kind: "unit",
      value: String(unit),
      practical: PRACTICAL_UNITS.has(unit),
      subject,
      level: text(row.topic_level).toUpperCase(),
    };
  }
  if (!/\bEdexcel IAL Maths\b/i.test(text(row.title))) return null;
  const module = moduleFromTitle(row);
  if (!module) {
    return {
      kind: "module",
      value: null,
      practical: false,
      unparsed: true,
      subject,
      level: text(row.topic_level).toUpperCase(),
    };
  }
  return {
    kind: "module",
    value: module,
    practical: false,
    subject,
    level: text(row.topic_level).toUpperCase(),
  };
}

/** All valid values for a topic, or null when the topic has no map entry. */
function expectedForTopic(subjectSlug, level, topicSlug) {
  const subject = text(subjectSlug).toLowerCase();
  const key = text(level).toUpperCase();
  const units = TOPIC_UNITS[subject]?.[key]?.[topicSlug];
  if (units) return [...units];
  const modules = TOPIC_MODULES[subject]?.[key]?.[topicSlug];
  if (modules) return [...modules];
  return null;
}

/** Whether this subject/level has an exact Edexcel map (even if some rows are Cambridge). */
function hasEdexcelMap(subjectSlug, level) {
  const subject = text(subjectSlug).toLowerCase();
  const key = text(level).toUpperCase();
  return Boolean(TOPIC_UNITS[subject]?.[key] || TOPIC_MODULES[subject]?.[key]);
}

module.exports = {
  EDEXCEL_SCIENCES,
  EDEXCEL_SUBJECTS,
  PRACTICAL_UNITS,
  TOPIC_UNITS,
  TOPIC_MODULES,
  edexcelPaper,
  expectedForTopic,
  hasEdexcelMap,
};
