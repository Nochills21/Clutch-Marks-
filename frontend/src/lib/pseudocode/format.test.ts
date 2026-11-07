import { describe, expect, it } from "vitest";
import { formatPseudocode, formatWouldChange } from "./format";
import { runPseudocode } from "./index";

/**
 * The formatter's promise is narrow and testable: whitespace changes, meaning
 * does not. These tests pin both halves — the shape it produces, and the fact
 * that a formatted program still runs to the same output.
 */

const tidy = (...lines: string[]) => lines.join("\n");

describe("formatPseudocode", () => {
  it("indents an IF body and outdents ENDIF", () => {
    const input = tidy("IF mark > 50 THEN", "OUTPUT \"pass\"", "ENDIF");
    expect(formatPseudocode(input)).toBe(tidy('IF mark > 50 THEN', '  OUTPUT "pass"', "ENDIF"));
  });

  it("keeps ELSE and its body at the right levels", () => {
    const input = tidy("IF a THEN", "OUTPUT 1", "ELSE", "OUTPUT 2", "ENDIF");
    expect(formatPseudocode(input)).toBe(
      tidy("IF a THEN", "  OUTPUT 1", "ELSE", "  OUTPUT 2", "ENDIF"),
    );
  });

  it("keeps an ELSE IF chain flat instead of marching right", () => {
    const input = tidy(
      "IF mark > 80 THEN",
      "OUTPUT \"A\"",
      "ELSE IF mark > 70 THEN",
      "OUTPUT \"B\"",
      "ELSE",
      "OUTPUT \"C\"",
      "ENDIF",
    );
    expect(formatPseudocode(input)).toBe(
      tidy(
        "IF mark > 80 THEN",
        '  OUTPUT "A"',
        'ELSE IF mark > 70 THEN',
        '  OUTPUT "B"',
        "ELSE",
        '  OUTPUT "C"',
        "ENDIF",
      ),
    );
  });

  it("indents FOR/NEXT, WHILE/ENDWHILE and REPEAT/UNTIL", () => {
    const input = tidy(
      "FOR i <- 1 TO 3",
      "OUTPUT i",
      "NEXT i",
      "WHILE i < 5 DO",
      "i <- i + 1",
      "ENDWHILE",
      "REPEAT",
      "i <- i - 1",
      "UNTIL i = 0",
    );
    expect(formatPseudocode(input)).toBe(
      tidy(
        "FOR i <- 1 TO 3",
        "  OUTPUT i",
        "NEXT i",
        "WHILE i < 5 DO",
        "  i <- i + 1",
        "ENDWHILE",
        "REPEAT",
        "  i <- i - 1",
        "UNTIL i = 0",
      ),
    );
  });

  it("indents a CASE block, with OTHERWISE one level out", () => {
    const input = tidy(
      "CASE OF mark",
      "1 TO 5 : OUTPUT \"low\"",
      "OTHERWISE : OUTPUT \"high\"",
      "ENDCASE",
    );
    expect(formatPseudocode(input)).toBe(
      tidy(
        "CASE OF mark",
        '  1 TO 5 : OUTPUT "low"',
        'OTHERWISE : OUTPUT "high"',
        "ENDCASE",
      ),
    );
  });

  it("indents PROCEDURE and FUNCTION bodies, including nested blocks", () => {
    const input = tidy(
      "PROCEDURE Show(n : INTEGER)",
      "IF n > 0 THEN",
      "OUTPUT n",
      "ENDIF",
      "ENDPROCEDURE",
      "FUNCTION Twice(n : INTEGER) RETURNS INTEGER",
      "RETURN n * 2",
      "ENDFUNCTION",
    );
    expect(formatPseudocode(input)).toBe(
      tidy(
        "PROCEDURE Show(n : INTEGER)",
        "  IF n > 0 THEN",
        "    OUTPUT n",
        "  ENDIF",
        "ENDPROCEDURE",
        "FUNCTION Twice(n : INTEGER) RETURNS INTEGER",
        "  RETURN n * 2",
        "ENDFUNCTION",
      ),
    );
  });

  it("never leaves stray indentation on a blank line or a comment", () => {
    const input = tidy("", "   // a note", "", "IF a THEN", "// inside", "ENDIF");
    expect(formatPseudocode(input)).toBe(tidy("", "// a note", "", "IF a THEN", "  // inside", "ENDIF"));
  });

  it("is idempotent", () => {
    const input = tidy(
      "TYPE Student",
      "DECLARE Name : STRING",
      "ENDTYPE",
      "FOR i <- 1 TO 2",
      "IF i = 1 THEN",
      "OUTPUT \"one\"",
      "ENDIF",
      "NEXT i",
    );
    const once = formatPseudocode(input);
    expect(formatPseudocode(once)).toBe(once);
  });

  it("changes nothing but leading whitespace", () => {
    const input = tidy("if  x=1 then", 'output "yes"', "endif");
    const formatted = formatPseudocode(input);
    // Case and spacing inside the line are the student's, not the formatter's.
    expect(formatted.split("\n").map((line) => line.trim())).toEqual(
      input.split("\n").map((line) => line.trim()),
    );
  });

  it("accepts CRLF input", () => {
    expect(formatPseudocode("IF a THEN\r\nOUTPUT 1\r\nENDIF")).toBe(tidy("IF a THEN", "  OUTPUT 1", "ENDIF"));
  });

  it("leaves an already formatted program untouched (so Format is not an event)", () => {
    const source = tidy("FOR i <- 1 TO 3", "  OUTPUT i", "NEXT i");
    expect(formatWouldChange(source)).toBe(false);
    expect(formatPseudocode(source)).toBe(source);
  });

  it("does not change what the program does", () => {
    const messy = tidy(
      "DECLARE total : INTEGER",
      "total <- 0",
      "FOR i <- 1 TO 4",
      "IF i MOD 2 = 0 THEN",
      "total <- total + i",
      "ELSE",
      "total <- total + 100",
      "ENDIF",
      "NEXT i",
      "OUTPUT total",
    );
    const before = runPseudocode(messy, { level: "igcse" });
    const after = runPseudocode(formatPseudocode(messy), { level: "igcse" });
    expect(before.ok).toBe(true);
    expect(after.ok).toBe(true);
    expect(after.output).toEqual(before.output);
    expect(after.variables).toEqual(before.variables);
  });
});
