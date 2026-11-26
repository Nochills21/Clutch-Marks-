import { describe, expect, it } from "vitest";
import {
  boardPaperAccess,
  drivePaperUrl,
  hostedPaperUrl,
  officialPaperPage,
  paperAccessNote,
  paperDestination,
  paperLinkLabel,
  type BoardLinkablePaper,
} from "./pastPaperFiles";

const cambridge = (subject: string, level: string): BoardLinkablePaper => ({
  title: "Cambridge IGCSE Physics 0625 — Paper 1: Multiple Choice (0625/12)",
  subject_slug: subject,
  level,
});

const edexcel: BoardLinkablePaper = {
  title: "Edexcel IAL Maths — Pure Mathematics P2 (WMA12/01)",
  subject_slug: "mathematics",
  level: "AS",
};

const oxfordaqa: BoardLinkablePaper = {
  title: "OxfordAQA International GCSE Biology 9201 — Paper 1",
  subject_slug: "biology-oxfordaqa",
  level: "IGCSE",
  source_url: "https://www.oxfordaqa.com/qualification/international-gcse-biology-9201/",
};

describe("officialPaperPage", () => {
  it("sends Cambridge rows to the qualification's past-papers page", () => {
    expect(officialPaperPage(cambridge("physics", "OL"))).toBe(
      "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-physics-0625/past-papers/",
    );
  });

  it("sends Edexcel rows to Pearson's past-paper search, not course materials", () => {
    const page = officialPaperPage(edexcel);
    expect(page).toContain("past-papers.html");
    // The course-materials page renders no paper links at all (measured in a
    // browser), so a card pointing there looked working and was not.
    expect(page).not.toContain("coursematerials");
    expect(page).toContain("Qualification-Subject=Mathematics%20(2018)");
  });

  it("keeps an official board URL as the fallback", () => {
    expect(officialPaperPage(oxfordaqa)).toBe(
      "https://www.oxfordaqa.com/qualification/international-gcse-biology-9201/",
    );
  });

  it("keeps a row's own OxfordAQA series page", () => {
    const series = "https://www.oxfordaqa.com/resources/may-june-2026-past-papers-mark-schemes-and-examiners-reports-8/";
    expect(officialPaperPage({ ...oxfordaqa, source_url: series })).toBe(series);
  });

  it("never links a third-party mirror", () => {
    const mirrored = { ...cambridge("history", "OL"), source_url: "https://pmt.physicsandmathstutor.com/download/x.pdf" };
    // No board page for that combination and no official URL to fall back on, so
    // the card is honest and has no outbound link instead of pointing at a mirror.
    expect(officialPaperPage(mirrored)).toBeNull();
  });
});

describe("paperDestination", () => {
  // Verified Pearson file for WMA12/01 January 2024; the harvester stores only
  // URLs that answered PDF bytes.
  const paperFile =
    "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Exam-materials/WMA12-01-que-20240118.pdf";
  const withFile: BoardLinkablePaper = { ...edexcel, official_paper_url: paperFile };

  it("opens the board's own file when the archive stores one", () => {
    expect(paperDestination(withFile)).toEqual({ url: paperFile, exact: true });
  });

  it("falls back to the qualification page when no file is stored", () => {
    const page = paperDestination({ ...edexcel, official_paper_url: null });
    expect(page?.exact).toBe(false);
    expect(page?.url).toBe(officialPaperPage(edexcel));
  });

  it("never treats a stored mirror URL as the paper", () => {
    const mirrored = { ...withFile, official_paper_url: "https://pmt.physicsandmathstutor.com/download/WMA12.pdf" };
    expect(paperDestination(mirrored)?.exact).toBe(false);
    expect(paperDestination(mirrored)?.url).not.toContain("physicsandmathstutor");
  });

  it("has no destination when neither a file nor a board page exists", () => {
    expect(paperDestination({ ...cambridge("history", "OL") })).toBeNull();
  });
});

describe("paper access copy", () => {
  it("promises a paper only where the board publishes one openly", () => {
    expect(boardPaperAccess(cambridge("physics", "OL"))).toBe("open");
    expect(paperLinkLabel("open")).toBe("Get the paper");
    expect(paperAccessNote("open")).toBeNull();
  });

  it("says sign-in for Pearson and schools-only for OxfordAQA", () => {
    expect(boardPaperAccess(edexcel)).toBe("sign-in");
    expect(paperLinkLabel("sign-in")).toBe("Past papers on Pearson");
    expect(paperAccessNote("sign-in")).toMatch(/sign in/i);

    expect(boardPaperAccess(oxfordaqa)).toBe("schools");
    expect(paperLinkLabel("schools")).toBe("Past papers on OxfordAQA");
    expect(paperAccessNote("schools")).toMatch(/specimen/i);
  });
});

describe("hosted copies", () => {
  const staged: BoardLinkablePaper = {
    ...edexcel,
    hosted_paper_key: "papers/2f4c1a3e-0000-4000-8000-000000000000-0123456789ab.pdf",
    official_paper_url:
      "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Exam-materials/WMA12-01-que-20240118.pdf",
  };

  it("opens the staged copy before the board's own file", () => {
    expect(paperDestination(staged)).toEqual({
      url: "/papers/2f4c1a3e-0000-4000-8000-000000000000-0123456789ab.pdf",
      exact: true,
      hosted: true,
    });
  });

  it("takes an unprefixed filename", () => {
    expect(hostedPaperUrl("0580-s24-qp-22-0123456789ab.pdf")).toBe(
      "/papers/0580-s24-qp-22-0123456789ab.pdf",
    );
  });

  it("refuses anything that is not a flat pdf under papers/", () => {
    for (const key of [
      null,
      "",
      "https://evil.test/x.pdf",
      "papers/../secret.pdf",
      "papers/a/b.pdf",
      "papers/x.html",
      "papers/x.pdf?download=1",
    ]) {
      expect(hostedPaperUrl(key)).toBeNull();
    }
  });
});

describe("Drive files", () => {
  const driveId = "1y-Og6CQiRMzX_2lhkB19ApW6zp0Km8ts";
  const linked: BoardLinkablePaper = {
    ...edexcel,
    drive_file_id: driveId,
    hosted_paper_key: "papers/whatever.pdf",
    official_paper_url:
      "https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Exam-materials/WMA12-01-que-20240118.pdf",
  };

  it("opens the Drive file before every other destination", () => {
    expect(paperDestination(linked)).toEqual({
      url: `https://drive.google.com/file/d/${driveId}/view`,
      exact: true,
      drive: true,
    });
  });

  it("refuses a URL or a short string in the id column", () => {
    for (const id of [
      null,
      "",
      "short",
      "https://drive.google.com/file/d/1y-Og6CQiRMzX_2lhkB19ApW6zp0Km8ts/view",
      "abc/def",
    ]) {
      expect(drivePaperUrl(id)).toBeNull();
    }
  });
});
