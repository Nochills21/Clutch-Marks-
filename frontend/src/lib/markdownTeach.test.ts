// The AI quiz feedback is markdown, and it used to be printed as text: the card
// showed `###`, `####` and `**` literally. These cases pin the grammar the
// feedback actually uses.
import { describe, expect, it } from "vitest";
import { materialContentToHtmlPlain, teachToHtmlPlain } from "./markdownTeach";

const feedback = `Hello! Well done for taking the initiative to complete this quiz.

---

### 1. Detailed Review of Incorrect Answers

#### Question 1: AI hiring tool trained on past data
* **Your answer:** "AI cannot be biased"
* **Correct answer:** "Bias amplified: the tool learns past discrimination"
* **Why the correct answer is right:** Historical data encodes past prejudice.
`;

describe("markdownTeach", () => {
  it("renders the shape the AI feedback uses", () => {
    const html = materialContentToHtmlPlain(feedback);
    expect(html).toContain("<hr />");
    expect(html).toContain("<h3>1. Detailed Review of Incorrect Answers</h3>");
    expect(html).toContain("<h4>Question 1: AI hiring tool trained on past data</h4>");
    expect(html).toContain("<ul>");
    expect(html).toContain("<li><strong>Your answer:</strong> \"AI cannot be biased\"</li>");
    expect(html).not.toContain("###");
    expect(html).not.toContain("**");
  });

  it("keeps a dash of dashes inside a sentence as text", () => {
    const html = teachToHtmlPlain("Bias --- the tool learns past discrimination.");
    expect(html).toBe("<p>Bias --- the tool learns past discrimination.</p>");
  });

  it("escapes anything that looks like markup", () => {
    const html = teachToHtmlPlain(
      "#### <img src=x onerror=alert(1)>\n* **a** <script>alert(1)</script>",
    );
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script");
    expect(html).toContain("&lt;img");
    expect(html).toContain("&lt;script&gt;");
  });
});
