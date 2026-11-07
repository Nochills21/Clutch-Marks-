// The loose band labels used on quiz results, on screen and in the PDF.
//
// This lives outside `pdfExport` on purpose. The results screens only need a
// word for a percentage, and importing it from the exporter used to put jsPDF
// (and the maths typesetter it drags in) into those routes' first paint. A
// label must not cost 200 kB.

/** A word for a quiz percentage: the bands students see on the results card. */
export function gradeBand(percent: number): string {
  if (percent >= 85) return "Excellent";
  if (percent >= 70) return "Strong";
  if (percent >= 55) return "Getting there";
  if (percent >= 40) return "Keep going";
  return "Needs work";
}
