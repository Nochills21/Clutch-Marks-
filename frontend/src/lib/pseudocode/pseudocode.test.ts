import { describe, expect, it } from "vitest";
import { runPseudocode, checkPseudocode } from "./index";
import { SAMPLES } from "./samples";
import type { Level } from "./types";

const run = (code: string, level: Level = "a2", extra: Record<string, unknown> = {}) =>
  runPseudocode(code, { level, ...extra });

const output = (code: string, level: Level = "a2", extra: Record<string, unknown> = {}) =>
  run(code, level, extra).output;

const errorOf = (code: string, level: Level = "a2", extra: Record<string, unknown> = {}) => {
  const result = run(code, level, extra);
  expect(result.ok, `expected failure but the program ran: ${JSON.stringify(result.output)}`).toBe(false);
  return result.error!;
};

describe("the core language", () => {
  it("evaluates arithmetic with the usual precedence", () => {
    expect(output("OUTPUT 2 + 3 * 4")).toEqual(["14"]);
    expect(output("OUTPUT (2 + 3) * 4")).toEqual(["20"]);
    expect(output("OUTPUT -2 ^ 2")).toEqual(["-4"]);
    // ^ is right-associative, as in mathematics: 2 ^ (3 ^ 2).
    expect(output("OUTPUT 2 ^ 3 ^ 2")).toEqual(["512"]);
  });

  it("gives DIV and MOD the board's meaning", () => {
    // DIV truncates toward zero and MOD keeps the dividend's sign, which is what
    // an examiner expects for -7 DIV 2 = -3 and -7 MOD 2 = -1.
    expect(output("OUTPUT 10 DIV 3")).toEqual(["3"]);
    expect(output("OUTPUT 10 MOD 3")).toEqual(["1"]);
    expect(output("OUTPUT -7 DIV 2")).toEqual(["-3"]);
    expect(output("OUTPUT -7 MOD 2")).toEqual(["-1"]);
    expect(output("OUTPUT DIV(10, 3)")).toEqual(["3"]);
    expect(output("OUTPUT MOD(10, 3)")).toEqual(["1"]);
  });

  it("concatenates with & and starts real division with /", () => {
    expect(output('OUTPUT "comp" & "uting"')).toEqual(["computing"]);
    expect(output("OUTPUT 7 / 2")).toEqual(["3.5"]);
  });

  it("accepts both arrow spellings, and tolerates = with a warning", () => {
    expect(output("x <- 1\nOUTPUT x")).toEqual(["1"]);
    expect(output("x ← 1\nOUTPUT x")).toEqual(["1"]);
    const assignedWithEquals = run("x = 2\nOUTPUT x");
    expect(assignedWithEquals.output).toEqual(["2"]);
    expect(assignedWithEquals.warnings.join(" ")).toContain("←");
  });

  it("runs comments without swallowing the line after them", () => {
    expect(output('// a comment\nOUTPUT "kept"\n// another')).toEqual(["kept"]);
  });

  it("prints TRUE and FALSE in capitals", () => {
    expect(output("OUTPUT TRUE, FALSE")).toEqual(["TRUE FALSE"]);
  });
});

describe("selection", () => {
  it("chooses between IF and ELSE", () => {
    const program = `
      DECLARE a : INTEGER
      a <- 9
      IF a > 5 THEN
          OUTPUT "big"
      ELSE
          OUTPUT "small"
      ENDIF`;
    expect(output(program)).toEqual(["big"]);
  });

  it("matches CASE values, ranges and OTHERWISE", () => {
    const grade = (mark: number) => `
      DECLARE mark : INTEGER
      mark <- ${mark}
      CASE OF mark
          70 TO 100 : OUTPUT "A"
          50 TO 69  : OUTPUT "B"
          OTHERWISE : OUTPUT "U"
      ENDCASE`;
    expect(output(grade(85))).toEqual(["A"]);
    expect(output(grade(50))).toEqual(["B"]);
    expect(output(grade(12))).toEqual(["U"]);
  });

  it("matches a string CASE subject", () => {
    const program = `
      DECLARE day : STRING
      day <- "Sat"
      CASE OF day
          "Sat" : OUTPUT "weekend"
          "Sun" : OUTPUT "weekend"
          OTHERWISE : OUTPUT "school"
      ENDCASE`;
    expect(output(program)).toEqual(["weekend"]);
  });

  it("refuses a condition that is not BOOLEAN", () => {
    const error = errorOf("DECLARE n : INTEGER\nn <- 5\nIF n THEN\n OUTPUT 1\nENDIF");
    expect(error.message).toContain("TRUE or FALSE");
    expect(error.hint).toContain("comparison");
  });
});

describe("iteration", () => {
  it("includes the end bound in a FOR loop", () => {
    const program = `
      DECLARE i : INTEGER
      DECLARE total : INTEGER
      total <- 0
      FOR i <- 1 TO 5
          total <- total + i
      NEXT i
      OUTPUT total`;
    expect(output(program)).toEqual(["15"]);
  });

  it("counts down with a negative STEP and stops at the end value", () => {
    const program = `
      DECLARE i : INTEGER
      FOR i <- 3 TO 1 STEP -1
          OUTPUT i
      NEXT i`;
    expect(output(program)).toEqual(["3", "2", "1"]);
  });

  it("does not run a FOR loop whose start is already past the end", () => {
    expect(output("FOR i <- 5 TO 1\n OUTPUT i\nNEXT i")).toEqual([]);
  });

  it("runs WHILE zero times and REPEAT at least once", () => {
    const whileProgram = `
      DECLARE n : INTEGER
      n <- 10
      WHILE n < 5 DO
          OUTPUT "never"
      ENDWHILE
      OUTPUT "done"`;
    expect(output(whileProgram)).toEqual(["done"]);

    const repeatProgram = `
      DECLARE n : INTEGER
      n <- -5
      REPEAT
          n <- n + 1
      UNTIL n > 0
      OUTPUT n`;
    expect(output(repeatProgram)).toEqual(["1"]);
  });

  it("breaks out of an endless loop instead of hanging the page", () => {
    const started = Date.now();
    const error = errorOf("WHILE 1 = 1 DO\n OUTPUT \"spin\"\nENDWHILE", "igcse", { stepLimit: 500 });
    expect(error.message).toContain("steps");
    expect(error.hint).toContain("never becomes FALSE");
    expect(Date.now() - started).toBeLessThan(4_000);
  });
});

describe("arrays", () => {
  it("indexes from the declared lower bound", () => {
    const program = `
      DECLARE scores : ARRAY[1:3] OF INTEGER
      scores[1] <- 10
      scores[3] <- 30
      OUTPUT scores[1], scores[2], scores[3]`;
    expect(output(program)).toEqual(["10 0 30"]);
  });

  it("reports an out-of-bounds index with the real bounds", () => {
    const program = `
      DECLARE scores : ARRAY[1:3] OF INTEGER
      scores[0] <- 10`;
    const error = errorOf(program);
    expect(error.message).toContain("outside");
    expect(error.hint).toContain("1 to 3");
    expect(error.hint).toContain("not 0");
  });

  it("handles two dimensions in row-major order", () => {
    const program = `
      DECLARE grid : ARRAY[1:2, 1:3] OF INTEGER
      grid[1, 2] <- 7
      grid[2, 3] <- 9
      OUTPUT grid[1, 2] + grid[2, 3]`;
    expect(output(program)).toEqual(["16"]);
  });

  it("supports the bound-first DECLARE spelling", () => {
    const program = `
      DECLARE totals[1:2] : INTEGER
      totals[2] <- 4
      OUTPUT totals[2]`;
    expect(output(program)).toEqual(["4"]);
  });
});

describe("subroutines", () => {
  it("changes the caller's variable through BYREF, and not through BYVAL", () => {
    const program = `
      PROCEDURE Swap(BYREF a : INTEGER, BYREF b : INTEGER)
          DECLARE temp : INTEGER
          temp <- a
          a <- b
          b <- temp
      ENDPROCEDURE
      PROCEDURE NoChange(x : INTEGER)
          x <- 99
      ENDPROCEDURE

      DECLARE first : INTEGER
      DECLARE second : INTEGER
      first <- 1
      second <- 2
      CALL Swap(first, second)
      CALL NoChange(first)
      OUTPUT first, second`;
    expect(output(program)).toEqual(["2 1"]);
  });

  it("returns from a function, including out of a loop", () => {
    const program = `
      FUNCTION FindFirstNegative(numbers : ARRAY[1:4] OF INTEGER) RETURNS INTEGER
          DECLARE i : INTEGER
          FOR i <- 1 TO 4
              IF numbers[i] < 0 THEN
                  RETURN i
              ENDIF
          NEXT i
          RETURN 0
      ENDFUNCTION
      DECLARE values : ARRAY[1:4] OF INTEGER
      values[1] <- 4
      values[2] <- 8
      values[3] <- -2
      OUTPUT FindFirstNegative(values)`;
    expect(output(program)).toEqual(["3"]);
  });

  it("supports recursion", () => {
    const program = `
      FUNCTION Factorial(n : INTEGER) RETURNS INTEGER
          IF n <= 1 THEN
              RETURN 1
          ENDIF
          RETURN n * Factorial(n - 1)
      ENDFUNCTION
      OUTPUT Factorial(5)`;
    expect(output(program)).toEqual(["120"]);
  });

  it("stops runaway recursion with a hint instead of a stack overflow", () => {
    const program = `
      FUNCTION Forever(n : INTEGER) RETURNS INTEGER
          RETURN Forever(n + 1)
      ENDFUNCTION
      OUTPUT Forever(1)`;
    const error = errorOf(program, "a2", { callDepthLimit: 40 });
    expect(error.message).toContain("nested");
    expect(error.hint).toContain("recursive");
  });

  it("refuses an assignment to a constant", () => {
    const error = errorOf("CONSTANT Pi = 3.14\nPi <- 3");
    expect(error.message).toContain("constant");
  });
});

describe("types and declarations", () => {
  it("refuses a REAL in an INTEGER variable rather than truncating it", () => {
    const error = errorOf("DECLARE count : INTEGER\ncount <- 2.5");
    expect(error.message).toContain("INTEGER");
    expect(error.hint).toContain("INT(");
  });

  it("checks CHAR holds exactly one character", () => {
    const error = errorOf('DECLARE initial : CHAR\ninitial <- "ab"');
    expect(error.message).toContain("CHAR");
  });

  it("warns when a variable is used without DECLARE, and still runs", () => {
    const result = run("total <- 5\nOUTPUT total");
    expect(result.output).toEqual(["5"]);
    expect(result.warnings.join(" ")).toContain("without DECLARE");
  });

  it("reports a missing ENDIF as the block problem it is", () => {
    const error = errorOf('IF 1 = 1 THEN\n OUTPUT "yes"');
    expect(error.message).toContain("ENDIF");
  });
});

describe("records (AS)", () => {
  it("declares a TYPE, fills its fields and reads them back", () => {
    const program = `
      TYPE Student
          DECLARE Name : STRING
          DECLARE Age : INTEGER
      ENDTYPE
      DECLARE pupil : Student
      pupil.Name <- "Amara"
      pupil.Age <- 16
      OUTPUT pupil.Name, pupil.Age`;
    expect(output(program, "as")).toEqual(["Amara 16"]);
  });

  it("keeps records in an array", () => {
    const program = `
      TYPE Point
          DECLARE X : INTEGER
          DECLARE Y : INTEGER
      ENDTYPE
      DECLARE points : ARRAY[1:2] OF Point
      points[1].X <- 3
      points[2].Y <- 4
      OUTPUT points[1].X + points[2].Y`;
    expect(output(program, "as")).toEqual(["7"]);
  });

  it("rejects TYPE below AS, naming the level that has it", () => {
    const error = errorOf("TYPE Student\n DECLARE Name : STRING\nENDTYPE", "igcse");
    expect(error.message).toContain("IGCSE");
    expect(error.hint).toContain("AS");
  });

  it("rejects BYREF below AS", () => {
    const error = errorOf("PROCEDURE P(BYREF x : INTEGER)\n x <- 1\nENDPROCEDURE", "igcse");
    expect(error.hint).toContain("AS");
  });
});

describe("files (A2)", () => {
  it("writes a file, then reads it back line by line", () => {
    const program = `
      DECLARE i : INTEGER
      DECLARE line : STRING
      OPENFILE "out.txt" FOR WRITE
      FOR i <- 1 TO 3
          WRITEFILE "out.txt", "row ", i
      NEXT i
      CLOSEFILE "out.txt"

      OPENFILE "out.txt" FOR READ
      WHILE NOT EOF("out.txt") DO
          READFILE "out.txt", line
          OUTPUT line
      ENDWHILE
      CLOSEFILE "out.txt"`;
    const result = run(program, "a2");
    expect(result.output).toEqual(["row 1", "row 2", "row 3"]);
    expect(result.files["out.txt"]).toEqual(["row 1", "row 2", "row 3"]);
  });

  it("reads a file supplied before the run", () => {
    const program = `
      DECLARE line : STRING
      OPENFILE "data.txt" FOR READ
      READFILE "data.txt", line
      OUTPUT line`;
    expect(output(program, "a2", { files: { "data.txt": ["first line", "second"] } })).toEqual(["first line"]);
  });

  it("stops reading past the end with a hint to check EOF", () => {
    const program = `
      DECLARE line : STRING
      OPENFILE "one.txt" FOR READ
      READFILE "one.txt", line
      READFILE "one.txt", line`;
    const error = errorOf(program, "a2", { files: { "one.txt": ["only"] } });
    expect(error.message).toContain("nothing left");
    expect(error.hint).toContain("EOF");
  });

  it("rejects file handling below A2", () => {
    const error = errorOf('OPENFILE "a.txt" FOR READ', "as");
    expect(error.message).toContain("AS");
    expect(error.hint).toContain("A2");
  });
});

describe("input", () => {
  it("converts input to the declared type", () => {
    const program = `
      DECLARE age : INTEGER
      DECLARE name : STRING
      INPUT name
      INPUT age
      OUTPUT name, " is ", age + 1`;
    expect(output(program, "igcse", { inputs: ["Sam", "15"] })).toEqual(["Sam  is  16"]);
  });

  it("explains a value that is not the declared type", () => {
    const program = "DECLARE age : INTEGER\nINPUT age";
    const error = errorOf(program, "igcse", { inputs: ["fifteen"] });
    expect(error.message).toContain("INTEGER");
    expect(error.hint).toContain("whole number");
  });

  it("says which input is missing rather than throwing", () => {
    const error = errorOf("DECLARE n : INTEGER\nINPUT n", "igcse", { inputs: [] });
    expect(error.message).toContain("more input");
    expect(error.hint).toContain("Inputs panel");
  });
});

describe("built-in functions", () => {
  it("does string handling with 1-based MID", () => {
    const program = `
      OUTPUT LENGTH("computing")
      OUTPUT LEFT("computing", 4)
      OUTPUT RIGHT("computing", 3)
      OUTPUT MID("computing", 4, 3)
      OUTPUT UCASE("ab")
      OUTPUT LCASE("AB")`;
    expect(output(program)).toEqual(["9", "comp", "ing", "put", "AB", "ab"]);
  });

  it("converts and rounds the way a mark scheme expects", () => {
    const program = `
      OUTPUT NUM_TO_STR(42) & "!"
      OUTPUT STR_TO_NUM("19") + 1
      OUTPUT ROUND(2.345, 2)
      OUTPUT ROUND(2.5)
      OUTPUT INT(-3.7)
      OUTPUT ABS(-4)`;
    expect(output(program)).toEqual(["42!", "20", "2.35", "3", "-3", "4"]);
  });

  it("gives RAND a deterministic value when seeded, and the documented range", () => {
    const program = "OUTPUT RAND(10)";
    const first = run(program, "a2", { seed: 7 }).output;
    const second = run(program, "a2", { seed: 7 }).output;
    expect(first).toEqual(second);
    expect(Number(first[0])).toBeGreaterThanOrEqual(0);
    expect(Number(first[0])).toBeLessThan(10);
  });

  it("names the built-ins when a function does not exist", () => {
    const error = errorOf("OUTPUT TOTALLY(3)");
    expect(error.message).toContain("not a built-in");
    expect(error.hint).toContain("LENGTH");
  });
});

describe("the shipped samples", () => {
  it("has at least one sample per level", () => {
    const levels = new Set(SAMPLES.map((sample) => sample.level));
    expect(levels).toEqual(new Set(["igcse", "as", "a2"]));
  });

  it("runs every sample cleanly at its own level", () => {
    for (const sample of SAMPLES) {
      const result = run(sample.code, sample.level, {
        inputs: sample.inputs ?? [],
        files: sample.files ?? {},
        seed: 11,
      });
      expect(
        result.ok,
        `${sample.id} failed: ${result.error?.message} (line ${result.error?.line})`,
      ).toBe(true);
      expect(result.output.length, `${sample.id} printed nothing`).toBeGreaterThan(0);
    }
  });

  it("keeps the 1-based array fact visible in the linear-search sample", () => {
    const sample = SAMPLES.find((s) => s.id === "igcse-linear-search")!;
    const result = run(sample.code, sample.level, { inputs: sample.inputs });
    expect(result.output).toContain("First item is still  14");
    expect(result.output.some((line) => line.includes("position  3"))).toBe(true);
  });
});

describe("checkPseudocode", () => {
  it("returns null for a valid program and an error for a broken one", () => {
    expect(checkPseudocode("OUTPUT 1", "igcse")).toBeNull();
    const error = checkPseudocode("IF 1 = 1 THEN\n OUTPUT 1", "igcse");
    expect(error?.message).toContain("ENDIF");
  });

  it("applies the level gate without running anything", () => {
    const error = checkPseudocode("OPENFILE \"a.txt\" FOR READ", "igcse");
    expect(error?.hint).toContain("A2");
  });
});
