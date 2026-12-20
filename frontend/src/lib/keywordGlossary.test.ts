import { describe, expect, it } from "vitest";
import { definitionFor, isKeywordText, markKeywordTerms, noteBodyText } from "./keywordGlossary";

// The copy is the sentence from the Edexcel IAL Computer Science networking
// note the reader was looking at when this was written: the terms are bold in
// the body, and the definition is the clause that follows each one.
const NETWORK_NOTE = `
<p>Network classifications by scale: a <strong>LAN</strong> covers one site over privately owned cabling;
a <strong>WLAN</strong> is a LAN using radio links; a <strong>WAN</strong> spans sites over leased or public
infrastructure (the internet is the largest WAN). Architectures: <strong>client–server</strong> (dedicated
servers manage accounts, files and security; centralised control and backup, but costly and a single
point of failure) versus <strong>peer-to-peer</strong> (equal machines sharing resources; cheap and simple,
but no central control or easy backup). Cloud computing extends client–server to on-demand rented
infrastructure, trading capital cost and elasticity against data-privacy and connectivity dependence.</p>
`.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");

describe("isKeywordText", () => {
  it("accepts a short bolded term", () => {
    for (const term of ["LAN", "WLAN", "client–server", "peer-to-peer", "packet switching"]) {
      expect(isKeywordText(term), term).toBe(true);
    }
  });

  it("rejects emphasis, whole sentences and numbers", () => {
    // A bolded clause is emphasis inside prose, and a bolded figure carries no
    // word to explain; both stay plain.
    expect(isKeywordText("That is why the exam rewards answers that follow the path")).toBe(false);
    expect(isKeywordText("a single point of failure")).toBe(false); // five words
    expect(isKeywordText("16")).toBe(false);
    expect(isKeywordText(" ")).toBe(false);
  });
});

describe("definitionFor", () => {
  it("quotes the clause that defines the term, not the whole paragraph", () => {
    const lanc = definitionFor("LAN", NETWORK_NOTE);
    expect(lanc?.definition).toContain("covers one site over privately owned cabling");
    // The rest of the list is a different term's definition.
    expect(lanc?.definition).not.toContain("peer-to-peer");
  });

  it("finds a definition written as 'X is …'", () => {
    const wlan = definitionFor("WLAN", NETWORK_NOTE);
    expect(wlan?.definition).toContain("is a LAN using radio links");
  });

  it("matches a dash-written term in the body whatever dash the note used", () => {
    // The reader passes the term as the note spells it, but a hyphen and an en
    // dash are the same phrase to a student.
    expect(definitionFor("client-server", NETWORK_NOTE)?.definition).toContain("dedicated servers");
    expect(definitionFor("peer-to-peer", NETWORK_NOTE)?.definition).toContain("equal machines");
  });

  it("uses a 'called X' definition written before the term", () => {
    const body =
      "Each layer adds its own header to the data it receives. The wrapping of a segment in a new header, called encapsulation, is what hides the layers from each other.";
    expect(definitionFor("encapsulation", body)?.definition).toContain("wrapping of a segment");
  });

  it("falls back to the sentence the term first appears in", () => {
    const body = "Routers forward packets between networks. A routing table lists the known destinations.";
    expect(definitionFor("routing table", body)?.definition).toBe(
      "A routing table lists the known destinations.",
    );
  });

  it("returns null when the note never mentions the term", () => {
    expect(definitionFor("subnet mask", NETWORK_NOTE)).toBeNull();
  });

  it("trims a long sentence rather than opening a wall of text", () => {
    const body = `A ${"very ".repeat(120)}long definition of the term.`;
    const found = definitionFor("term", body);
    expect(found?.definition.length).toBeLessThanOrEqual(341);
    expect(found?.definition.endsWith("…")).toBe(true);
  });
});

describe("markKeywordTerms", () => {
  const render = (html: string) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    return div;
  };

  it("decorates a term with the explanation, and leaves questions alone", () => {
    const root = render(`
      <p>Network classifications by scale: a <strong>LAN</strong> covers one site over privately owned cabling.</p>
      <p><strong>Question 1 (Unit 1, 4 marks).</strong> Describe a LAN.</p>
    `);
    const marked = markKeywordTerms(root, noteBodyText(root as unknown as HTMLElement));

    expect(marked.map((element) => element.textContent)).toEqual(["LAN"]);
    const term = root.querySelector("strong")!;
    expect(term.classList.contains("cm-keyword")).toBe(true);
    expect(term.getAttribute("role")).toBe("button");
    expect(term.getAttribute("tabindex")).toBe("0");
    expect(term.getAttribute("data-keyword")).toBe("LAN");
  });

  it("does not decorate a term inside a link or a heading", () => {
    const root = render(`
      <p>A <strong>LAN</strong> covers one site.</p>
      <h3><strong>LAN</strong></h3>
      <p><a href="/notes"><strong>LAN</strong></a></p>
    `);
    const marked = markKeywordTerms(root, noteBodyText(root as unknown as HTMLElement));
    // Only the prose mention is interactive: a heading is a title, and a link
    // already goes somewhere.
    expect(marked).toHaveLength(1);
  });
});

describe("noteBodyText", () => {
  it("collapses the note's whitespace so definitions read as sentences", () => {
    const div = document.createElement("div");
    div.innerHTML = "<p>A  <strong>LAN</strong> covers\n one site.</p>";
    // jsdom has no innerText, so this also covers the textContent fallback.
    expect(noteBodyText(div as unknown as HTMLElement)).toBe("A LAN covers one site.");
  });
});

describe("authored definitions (data-def)", () => {
  it("marks a data-def term even when the sentence heuristics would skip it", async () => {
    const { explicitDefinition, markKeywordTerms } = await import("./keywordGlossary");
    const root = document.createElement("div");
    root.innerHTML =
      '<p>A <strong data-def="The ability to distinguish two close points as separate.">resolution limit of a light microscope</strong> applies.</p>' +
      "<p>Part <strong>(a)</strong> is a label.</p>";
    const marked = markKeywordTerms(root, root.textContent ?? "");
    expect(marked).toHaveLength(1);
    expect(explicitDefinition(marked[0])).toBe("The ability to distinguish two close points as separate.");
  });

  it("ignores an empty data-def", async () => {
    const { explicitDefinition } = await import("./keywordGlossary");
    const el = document.createElement("strong");
    el.setAttribute("data-def", "   ");
    expect(explicitDefinition(el)).toBeNull();
  });
});
