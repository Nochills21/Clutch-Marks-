// Note bodies are stored HTML rendered through `dangerouslySetInnerHTML`, so a
// table cannot carry per-cell attributes in the markup. On a phone a 5-column
// comparison table is unreadable: it either scrolls sideways (the current
// `overflow-x: auto` behaviour, which hides half the columns) or squeezes to
// 6 px text. This pass copies each column's header onto its cells as
// `data-label`, which is what lets `index.css` stack a row into label/value
// pairs at phone widths.
//
// It is deliberately a no-op for anything it does not recognise: no table, no
// header row or an already-labelled cell all just skip, so a malformed note
// renders exactly as it did before.

/** Copy `thead` header text onto `tbody` cells as `data-label`. Returns the
 *  number of cells changed, which is what the test asserts on. */
export function stackTablesIn(root: HTMLElement | null | undefined): number {
  if (!root) return 0;
  let changed = 0;

  for (const table of Array.from(root.querySelectorAll("table"))) {
    const headers = Array.from(table.querySelectorAll("thead th")).map((th) =>
      (th.textContent ?? "").replace(/\s+/g, " ").trim(),
    );
    // No header row means nothing to label with; the table keeps the scroll
    // behaviour instead of stacking into unlabelled values.
    if (headers.length === 0) continue;

    for (const row of Array.from(table.querySelectorAll("tbody tr"))) {
      const cells = Array.from(row.children);
      cells.forEach((cell, index) => {
        const label = headers[index] ?? "";
        if (!label || cell.hasAttribute("data-label")) return;
        cell.setAttribute("data-label", label);
        changed += 1;
      });
    }

    if (changed > 0) table.setAttribute("data-stacked", "true");
  }

  return changed;
}
