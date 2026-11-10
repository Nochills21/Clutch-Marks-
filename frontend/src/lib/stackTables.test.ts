// @vitest-environment jsdom
import { describe, expect, it } from "vitest";
import { stackTablesIn } from "@/lib/stackTables";

function render(html: string): HTMLElement {
  const root = document.createElement("div");
  root.innerHTML = html;
  return root;
}

describe("stackTablesIn", () => {
  it("copies each column header onto its cells", () => {
    const root = render(`
      <table>
        <thead><tr><th>Property</th><th>Alcohol</th></tr></thead>
        <tbody><tr><td>Boiling point</td><td>78 °C</td></tr></tbody>
      </table>
    `);

    expect(stackTablesIn(root)).toBe(2);
    const cells = root.querySelectorAll("tbody td");
    expect(cells[0].getAttribute("data-label")).toBe("Property");
    expect(cells[1].getAttribute("data-label")).toBe("Alcohol");
    expect(root.querySelector("table")?.getAttribute("data-stacked")).toBe("true");
  });

  it("normalises whitespace in a header so the label reads as one line", () => {
    const root = render(`<table><thead><tr><th> Mean
      value </th></tr></thead><tbody><tr><td>1</td></tr></tbody></table>`);
    stackTablesIn(root);
    expect(root.querySelector("td")?.getAttribute("data-label")).toBe("Mean value");
  });

  it("leaves a headerless table alone rather than stacking unlabelled values", () => {
    const root = render(`<table><tbody><tr><td>a</td><td>b</td></tr></tbody></table>`);
    expect(stackTablesIn(root)).toBe(0);
    expect(root.querySelector("table")?.hasAttribute("data-stacked")).toBe(false);
  });

  it("does not overwrite a label that is already there", () => {
    const root = render(`<table><thead><tr><th>A</th></tr></thead>
      <tbody><tr><td data-label="Hand written">1</td></tr></tbody></table>`);
    expect(stackTablesIn(root)).toBe(0);
    expect(root.querySelector("td")?.getAttribute("data-label")).toBe("Hand written");
  });

  it("survives a missing root instead of throwing", () => {
    expect(stackTablesIn(null)).toBe(0);
    expect(stackTablesIn(undefined)).toBe(0);
  });
});
