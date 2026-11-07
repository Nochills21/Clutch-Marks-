import {
  resolveStudyRoute,
  type StudyLevel,
  type StudySubject,
  type StudyTopic,
  type SubjectWithLevels,
} from "./studyRoute";

const subject = {
  id: "subject-1",
  name: "Mathematics",
  slug: "mathematics",
} as StudySubject;

const level = {
  id: "level-1",
  subject_id: subject.id,
  level: "OL",
} as StudyLevel;

function topic(id: string, name: string, slug: string | null, sort_order: number): StudyTopic {
  return {
    id,
    name,
    slug,
    sort_order,
    subject_level_id: level.id,
  } as StudyTopic;
}

function withLevels(
  topics: StudyTopic[],
  levels: Array<StudyLevel & { topics: StudyTopic[] | null }> = [{ ...level, topics }],
): SubjectWithLevels {
  return { ...subject, subject_levels: levels };
}

describe("resolveStudyRoute", () => {
  it("reports a missing subject before looking at its children", () => {
    expect(resolveStudyRoute(null, "ol")).toEqual({ status: "subject-missing" });
  });

  it("resolves a level alias and orders topics by sort_order", () => {
    const later = topic("topic-2", "Algebra", "algebra", 2);
    const earlier = topic("topic-1", "Number", "number", 1);
    const result = resolveStudyRoute(withLevels([later, earlier]), "igcse");

    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;
    expect(result.level.id).toBe(level.id);
    expect(result.topics.map((row) => row.id)).toEqual(["topic-1", "topic-2"]);
    expect(result.topic).toBeNull();
  });

  it("reports a missing level without losing the subject", () => {
    const result = resolveStudyRoute(withLevels([]), "a2");
    expect(result.status).toBe("level-missing");
    if (result.status !== "level-missing") return;
    expect(result.subject.id).toBe(subject.id);
  });

  it("matches a stored topic slug", () => {
    const row = topic("topic-1", "Algebra — Equations", "algebra-equations", 1);
    const result = resolveStudyRoute(withLevels([row]), "ol", "algebra-equations");

    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;
    expect(result.topic?.id).toBe(row.id);
  });

  it("accepts a shortened topic slug only when it is unambiguous", () => {
    const equations = topic("topic-1", "Algebra — Equations", "algebra-equations", 1);
    const expressions = topic("topic-2", "Algebra — Expressions", "algebra-expressions", 2);

    const unique = resolveStudyRoute(withLevels([equations]), "ol", "algebra");
    expect(unique.status).toBe("ok");
    if (unique.status === "ok") expect(unique.topic?.id).toBe(equations.id);

    const ambiguous = resolveStudyRoute(withLevels([equations, expressions]), "ol", "algebra");
    expect(ambiguous.status).toBe("topic-missing");
  });

  it("reports a missing topic with the level's topic list", () => {
    const row = topic("topic-1", "Number", "number", 1);
    const result = resolveStudyRoute(withLevels([row]), "ol", "geometry");

    expect(result.status).toBe("topic-missing");
    if (result.status !== "topic-missing") return;
    expect(result.level.id).toBe(level.id);
    expect(result.topics.map((item) => item.id)).toEqual([row.id]);
  });
});
