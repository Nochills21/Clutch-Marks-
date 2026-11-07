// Recursive-descent parser for Cambridge pseudocode.
//
// Everything here follows the board's own pseudocode guide rather than a
// programming language: blocks close with their own keyword (ENDIF, NEXT,
// ENDWHILE, ENDCASE, ENDPROCEDURE, ENDFUNCTION, ENDTYPE), a FOR loop's end
// bound is inclusive, and arrays are declared with their bounds. Where a student
// may reasonably write something the guide allows in another form (`=` for `←`,
// no parentheses on a procedure call, `DECLARE arr[1:10] : INTEGER`), the parser
// accepts it and the runtime carries on — the exam marks meaning, not style.
//
// One deliberate omission: the guide defines no CLASS syntax, so OOP questions
// are conceptual and there is nothing to execute. Inventing a `CLASS` block here
// would teach syntax the board never prints, which is worse than not having it.
import { FEATURE_LEVEL, FEATURE_NAME, Feature, Level, PseudocodeError } from "./types";
import { Token, tokenize } from "./tokenizer";

export type PrimitiveName = "INTEGER" | "REAL" | "STRING" | "CHAR" | "BOOLEAN" | "DATE";

export type TypeRef =
  | { kind: "primitive"; name: PrimitiveName }
  | { kind: "array"; bounds: Array<{ lower: Expr; upper: Expr }>; of: TypeRef; line: number }
  | { kind: "named"; name: string; line: number };

export type Expr =
  | { kind: "number"; value: number; line: number }
  | { kind: "string"; value: string; line: number }
  | { kind: "boolean"; value: boolean; line: number }
  | { kind: "ident"; name: string; line: number }
  | { kind: "call"; name: string; args: Expr[]; line: number }
  | { kind: "index"; base: Expr; indices: Expr[]; line: number }
  | { kind: "field"; base: Expr; name: string; line: number }
  | { kind: "unary"; op: "-" | "NOT"; operand: Expr; line: number }
  | { kind: "binary"; op: string; left: Expr; right: Expr; line: number };

/** An assignable place: a variable, an array element, or a record field. */
export type Target =
  | { kind: "var"; name: string; line: number }
  | { kind: "index"; base: Target; indices: Expr[]; line: number }
  | { kind: "field"; base: Target; name: string; line: number };

export interface Param {
  name: string;
  byRef: boolean;
  type?: TypeRef;
  line: number;
}

export interface Field {
  name: string;
  type: TypeRef;
  line: number;
}

export interface CaseBranch {
  lower: Expr;
  upper?: Expr;
  body: Stmt[];
  line: number;
}

export type Stmt =
  | { t: "declare"; name: string; type: TypeRef; line: number }
  | { t: "constant"; name: string; type?: TypeRef; value: Expr; line: number }
  | { t: "assign"; target: Target; value: Expr; line: number }
  | { t: "input"; targets: Target[]; line: number }
  | { t: "output"; values: Expr[]; line: number }
  | { t: "if"; cond: Expr; then: Stmt[]; else: Stmt[]; line: number }
  | { t: "case"; subject: Expr; branches: CaseBranch[]; otherwise: Stmt[] | null; line: number }
  | { t: "for"; name: string; from: Expr; to: Expr; step?: Expr; body: Stmt[]; line: number }
  | { t: "while"; cond: Expr; body: Stmt[]; line: number }
  | { t: "repeat"; body: Stmt[]; cond: Expr; line: number }
  | { t: "procedure"; name: string; params: Param[]; body: Stmt[]; line: number }
  | { t: "function"; name: string; params: Param[]; returns: TypeRef; body: Stmt[]; line: number }
  | { t: "call"; name: string; args: Expr[]; line: number }
  | { t: "return"; value?: Expr; line: number }
  | { t: "type"; name: string; fields: Field[]; line: number }
  | { t: "openfile"; file: Expr; mode: "READ" | "WRITE" | "APPEND"; line: number }
  | { t: "readfile"; file: Expr; target: Target; line: number }
  | { t: "writefile"; file: Expr; values: Expr[]; line: number }
  | { t: "closefile"; file: Expr; line: number };

export interface Program {
  body: Stmt[];
  /** Types declared at top level, in declaration order. */
  types: Map<string, Field[]>;
  /** Non-fatal notes: an undeclared variable, `=` used for assignment. */
  warnings: string[];
}

const PRIMITIVES = new Set<string>(["INTEGER", "REAL", "STRING", "CHAR", "BOOLEAN", "DATE"]);

/** Binary operators and their binding power. Higher binds tighter. */
const PRECEDENCE: Record<string, number> = {
  OR: 1,
  AND: 2,
  "=": 4,
  "<>": 4,
  "<": 4,
  "<=": 4,
  ">": 4,
  ">=": 4,
  "+": 5,
  "-": 5,
  "&": 5,
  "*": 6,
  "/": 6,
  DIV: 6,
  MOD: 6,
  "^": 8,
};

const LEVEL_ORDER: Level[] = ["igcse", "as", "a2"];

/** Every keyword that closes a block, so a stray one is reported as such. */
const TERMINATORS = new Set([
  "ENDIF", "ELSE", "NEXT", "ENDWHILE", "UNTIL", "ENDCASE", "OTHERWISE",
  "ENDPROCEDURE", "ENDFUNCTION", "ENDTYPE",
]);

class Parser {
  private readonly tokens: Token[];
  private pos = 0;
  private readonly level: Level;
  readonly types = new Map<string, Field[]>();
  readonly warnings: string[] = [];

  constructor(source: string, level: Level) {
    this.tokens = tokenize(source);
    this.level = level;
  }

  parse(): Program {
    const body: Stmt[] = [];
    for (;;) {
      this.skipNewlines();
      if (this.peek().kind === "eof") break;
      body.push(this.parseStatement());
    }
    return { body, types: this.types, warnings: this.warnings };
  }

  // ---- token plumbing -----------------------------------------------------

  private peek(offset = 0): Token {
    return this.tokens[Math.min(this.pos + offset, this.tokens.length - 1)];
  }

  private next(): Token {
    const token = this.peek();
    if (token.kind !== "eof") this.pos += 1;
    return token;
  }

  private skipNewlines(): void {
    while (this.peek().kind === "newline") this.pos += 1;
  }

  private checkKeyword(value: string): boolean {
    const token = this.peek();
    return token.kind === "keyword" && token.value === value;
  }

  private checkPunct(value: string): boolean {
    const token = this.peek();
    return token.kind === "punct" && token.value === value;
  }

  private expectKeyword(value: string, hint?: string): Token {
    const token = this.peek();
    if (token.kind === "keyword" && token.value === value) return this.next();
    throw new PseudocodeError(
      `Expected ${value} but found ${describe(token)}`,
      token.line,
      token.column,
      hint,
    );
  }

  private expectPunct(value: string, hint?: string): Token {
    const token = this.peek();
    if (token.kind === "punct" && token.value === value) return this.next();
    throw new PseudocodeError(
      `Expected "${value}" but found ${describe(token)}`,
      token.line,
      token.column,
      hint,
    );
  }

  private expectIdent(what: string): Token {
    const token = this.peek();
    if (token.kind === "ident") return this.next();
    // A reserved word is the most common version of this mistake — a variable
    // called `count` or `total` is fine, one called `read` or `length` is not.
    if (token.kind === "keyword") {
      throw new PseudocodeError(
        `"${token.value}" is a reserved word and cannot be used as ${what}`,
        token.line,
        token.column,
        "Rename it (for example Total or TotalCount).",
      );
    }
    throw new PseudocodeError(`Expected ${what}`, token.line, token.column);
  }

  private expectAssign(hint: string): Token {
    const token = this.peek();
    if (token.kind === "op" && (token.value === "←" || token.value === "=")) {
      if (token.value === "=") {
        this.warnings.push(`Line ${token.line}: Cambridge writes assignment as ← rather than =.`);
      }
      return this.next();
    }
    throw new PseudocodeError(
      `Expected an assignment (←) but found ${describe(token)}`,
      token.line,
      token.column,
      hint,
    );
  }

  private requireLevel(feature: Feature): void {
    const needed = FEATURE_LEVEL[feature];
    if (LEVEL_ORDER.indexOf(this.level) >= LEVEL_ORDER.indexOf(needed)) return;
    const token = this.peek();
    throw new PseudocodeError(
      `${FEATURE_NAME[feature]} are not on the ${this.level.toUpperCase()} paper`,
      token.line,
      token.column,
      `They belong to ${needed.toUpperCase()}. Switch the level selector to ${needed.toUpperCase()} to run this program.`,
    );
  }

  // ---- statements ---------------------------------------------------------

  private parseStatement(): Stmt {
    const token = this.peek();

    if (token.kind === "keyword") {
      switch (token.value) {
        case "DECLARE": return this.parseDeclare();
        case "CONSTANT": return this.parseConstant();
        case "INPUT": return this.parseInput();
        case "OUTPUT": return this.parseOutput();
        case "IF": return this.parseIf();
        case "CASE": return this.parseCase();
        case "FOR": return this.parseFor();
        case "WHILE": return this.parseWhile();
        case "REPEAT": return this.parseRepeat();
        case "PROCEDURE": return this.parseProcedure();
        case "FUNCTION": return this.parseFunction();
        case "TYPE": return this.parseTypeDefinition();
        case "CALL": return this.parseCall(true);
        case "RETURN": return this.parseReturn();
        case "OPENFILE": return this.parseOpenFile();
        case "READFILE": return this.parseReadFile();
        case "WRITEFILE": return this.parseWriteFile();
        case "CLOSEFILE": return this.parseCloseFile();
        default: break;
      }
    }

    if (token.kind === "ident") return this.parseIdentStatement();

    throw new PseudocodeError(
      `This line does not start a statement`,
      token.line,
      token.column,
      token.kind === "keyword" && TERMINATORS.has(token.value)
        ? `There is a stray ${token.value}. Every block closes once, with its own keyword.`
        : "A statement starts with DECLARE, an assignment (x ← 1), INPUT, OUTPUT, IF, CASE, FOR, WHILE, REPEAT, PROCEDURE, FUNCTION, CALL, TYPE or a file statement.",
    );
  }

  private parseDeclare(): Stmt {
    const keyword = this.expectKeyword("DECLARE");
    const name = this.expectIdent("a variable name after DECLARE");
    let type: TypeRef;
    if (this.checkPunct("[")) {
      // `DECLARE scores[1:30] : INTEGER` — the bound-first spelling some
      // textbooks use. It means the same thing as ARRAY[1:30] OF INTEGER.
      const bounds = this.parseBounds();
      this.expectPunct(":", "DECLARE needs a type after the variable name");
      type = { kind: "array", bounds, of: this.parseType(), line: keyword.line };
    } else {
      this.expectPunct(":", "DECLARE needs a type, as in DECLARE Age : INTEGER");
      type = this.parseType();
    }
    return { t: "declare", name: name.value, type, line: keyword.line };
  }

  private parseConstant(): Stmt {
    const keyword = this.expectKeyword("CONSTANT");
    const name = this.expectIdent("a constant name");
    let type: TypeRef | undefined;
    if (this.checkPunct(":")) {
      this.next();
      type = this.parseType();
    }
    const equals = this.peek();
    if (!(equals.kind === "op" && (equals.value === "=" || equals.value === "←"))) {
      throw new PseudocodeError(
        `Expected = but found ${describe(equals)}`,
        equals.line,
        equals.column,
        "A constant is written CONSTANT Name = value",
      );
    }
    this.next();
    const value = this.parseExpr();
    return { t: "constant", name: name.value, type, value, line: keyword.line };
  }

  private parseInput(): Stmt {
    const keyword = this.expectKeyword("INPUT");
    const targets: Target[] = [this.parseTarget()];
    while (this.checkPunct(",")) {
      this.next();
      targets.push(this.parseTarget());
    }
    return { t: "input", targets, line: keyword.line };
  }

  private parseOutput(): Stmt {
    const keyword = this.expectKeyword("OUTPUT");
    const values: Expr[] = [this.parseExpr()];
    while (this.checkPunct(",")) {
      this.next();
      values.push(this.parseExpr());
    }
    return { t: "output", values, line: keyword.line };
  }

  private parseIf(): Stmt {
    const keyword = this.expectKeyword("IF");
    const cond = this.parseExpr();
    this.expectKeyword("THEN", "An IF is written IF <condition> THEN");
    this.skipNewlines();
    const thenBody = this.parseBlock(["ELSE", "ENDIF"]);

    let elseBody: Stmt[] = [];
    if (this.checkKeyword("ELSE")) {
      this.next();
      this.skipNewlines();
      if (this.checkKeyword("IF")) {
        // `ELSE IF` chains share the single ENDIF the board prints at the end of
        // the chain, so the nested IF consumes it and this one does not look for
        // a second one.
        elseBody = [this.parseIf()];
        return { t: "if", cond, then: thenBody, else: elseBody, line: keyword.line };
      }
      elseBody = this.parseBlock(["ENDIF"]);
    }

    this.expectKeyword("ENDIF", "Every IF needs a closing ENDIF");
    return { t: "if", cond, then: thenBody, else: elseBody, line: keyword.line };
  }

  private parseCase(): Stmt {
    const keyword = this.expectKeyword("CASE");
    this.expectKeyword("OF", "Cambridge writes CASE OF <value>");
    const subject = this.parseExpr();
    this.skipNewlines();

    const branches: CaseBranch[] = [];
    let otherwise: Stmt[] | null = null;

    while (!this.checkKeyword("ENDCASE")) {
      if (this.peek().kind === "eof") {
        throw new PseudocodeError(
          "This CASE is never closed",
          keyword.line,
          1,
          "Add ENDCASE after the last branch.",
        );
      }

      if (this.checkKeyword("OTHERWISE")) {
        const otherwiseToken = this.next();
        this.skipNewlines();
        if (this.checkPunct(":")) this.next();
        otherwise = this.parseBlock(["ENDCASE"], { caseBranches: true });
        void otherwiseToken;
        continue;
      }

      const line = this.peek().line;
      const lower = this.parseExpr();
      let upper: Expr | undefined;
      if (this.checkKeyword("TO")) {
        this.next();
        upper = this.parseExpr();
      }
      this.expectPunct(":", 'Each CASE branch ends with a colon, as in 1 : OUTPUT "one"');
      const body = this.parseBlock(["ENDCASE"], { caseBranches: true });
      branches.push({ lower, upper, body, line });
      this.skipNewlines();
    }

    this.expectKeyword("ENDCASE");
    if (branches.length === 0 && otherwise === null) {
      throw new PseudocodeError("This CASE has no branches", keyword.line, 1, "Add at least one branch or an OTHERWISE.");
    }
    return { t: "case", subject, branches, otherwise, line: keyword.line };
  }

  private parseFor(): Stmt {
    const keyword = this.expectKeyword("FOR");
    const name = this.expectIdent("the loop counter's name");
    this.expectAssign("A FOR loop starts FOR i ← 1 TO 10");
    const from = this.parseExpr();
    this.expectKeyword("TO", "A FOR loop is written FOR i ← 1 TO 10");
    const to = this.parseExpr();
    let step: Expr | undefined;
    if (this.checkKeyword("STEP")) {
      this.next();
      step = this.parseExpr();
    }
    this.skipNewlines();
    const body = this.parseBlock(["NEXT"]);
    this.expectKeyword("NEXT", "Every FOR loop ends with NEXT");
    if (this.peek().kind === "ident") this.next(); // `NEXT i`
    return { t: "for", name: name.value, from, to, step, body, line: keyword.line };
  }

  private parseWhile(): Stmt {
    const keyword = this.expectKeyword("WHILE");
    const cond = this.parseExpr();
    this.expectKeyword("DO", "Cambridge writes WHILE <condition> DO");
    this.skipNewlines();
    const body = this.parseBlock(["ENDWHILE"]);
    this.expectKeyword("ENDWHILE", "Every WHILE loop ends with ENDWHILE");
    return { t: "while", cond, body, line: keyword.line };
  }

  private parseRepeat(): Stmt {
    const keyword = this.expectKeyword("REPEAT");
    this.skipNewlines();
    const body = this.parseBlock(["UNTIL"]);
    this.expectKeyword("UNTIL", "Every REPEAT loop ends with UNTIL <condition>");
    const cond = this.parseExpr();
    return { t: "repeat", body, cond, line: keyword.line };
  }

  private parseProcedure(): Stmt {
    const keyword = this.expectKeyword("PROCEDURE");
    const name = this.expectIdent("a procedure name");
    const params = this.parseParams();
    this.skipNewlines();
    const body = this.parseBlock(["ENDPROCEDURE"]);
    this.expectKeyword("ENDPROCEDURE", "Every procedure ends with ENDPROCEDURE");
    return { t: "procedure", name: name.value, params, body, line: keyword.line };
  }

  private parseFunction(): Stmt {
    const keyword = this.expectKeyword("FUNCTION");
    const name = this.expectIdent("a function name");
    const params = this.parseParams();
    this.expectKeyword("RETURNS", "A function declares its result type: FUNCTION Name(…) RETURNS INTEGER");
    const returns = this.parseType();
    this.skipNewlines();
    const body = this.parseBlock(["ENDFUNCTION"]);
    this.expectKeyword("ENDFUNCTION", "Every function ends with ENDFUNCTION");
    return { t: "function", name: name.value, params, returns, body, line: keyword.line };
  }

  private parseTypeDefinition(): Stmt {
    this.requireLevel("record");
    const keyword = this.expectKeyword("TYPE");
    const name = this.expectIdent("a type name");
    this.skipNewlines();
    const fields: Field[] = [];
    while (!this.checkKeyword("ENDTYPE")) {
      if (this.peek().kind === "eof") {
        throw new PseudocodeError(
          `Type ${name.value} is never closed`,
          keyword.line,
          1,
          "A TYPE block ends with ENDTYPE on its own line.",
        );
      }
      if (this.checkKeyword("DECLARE")) this.next();
      const field = this.expectIdent("a field name");
      this.expectPunct(":", `Field ${field.value} needs a type`);
      fields.push({ name: field.value, type: this.parseType(), line: field.line });
      this.skipNewlines();
    }
    this.expectKeyword("ENDTYPE");
    if (fields.length === 0) {
      throw new PseudocodeError(
        `Type ${name.value} has no fields`,
        keyword.line,
        1,
        "Give it at least one DECLARE line, for example DECLARE Name : STRING.",
      );
    }
    this.types.set(name.value.toLowerCase(), fields);
    return { t: "type", name: name.value, fields, line: keyword.line };
  }

  private parseCall(withKeyword: boolean): Stmt {
    const keyword = withKeyword ? this.expectKeyword("CALL") : this.peek();
    const name = this.expectIdent("a procedure name after CALL");
    const args = this.checkPunct("(") ? this.parseArgs() : [];
    return { t: "call", name: name.value, args, line: keyword.line };
  }

  private parseReturn(): Stmt {
    const keyword = this.expectKeyword("RETURN");
    const token = this.peek();
    const endsHere =
      token.kind === "newline" ||
      token.kind === "eof" ||
      (token.kind === "keyword" && TERMINATORS.has(token.value));
    return { t: "return", value: endsHere ? undefined : this.parseExpr(), line: keyword.line };
  }

  private parseOpenFile(): Stmt {
    this.requireLevel("file");
    const keyword = this.expectKeyword("OPENFILE");
    const file = this.parseExpr();
    this.expectKeyword("FOR", 'Write OPENFILE "results.txt" FOR WRITE');
    const mode = this.next();
    if (mode.kind !== "keyword" || !["READ", "WRITE", "APPEND"].includes(mode.value)) {
      throw new PseudocodeError(
        "A file mode must be READ, WRITE or APPEND",
        mode.line,
        mode.column,
        `Found ${describe(mode)}.`,
      );
    }
    return { t: "openfile", file, mode: mode.value as "READ" | "WRITE" | "APPEND", line: keyword.line };
  }

  private parseReadFile(): Stmt {
    this.requireLevel("file");
    const keyword = this.expectKeyword("READFILE");
    const file = this.parseExpr();
    this.expectPunct(",", 'READFILE "results.txt", Line');
    const target = this.parseTarget();
    return { t: "readfile", file, target, line: keyword.line };
  }

  private parseWriteFile(): Stmt {
    this.requireLevel("file");
    const keyword = this.expectKeyword("WRITEFILE");
    const file = this.parseExpr();
    this.expectPunct(",", 'WRITEFILE "results.txt", Line');
    const values: Expr[] = [this.parseExpr()];
    while (this.checkPunct(",")) {
      this.next();
      values.push(this.parseExpr());
    }
    return { t: "writefile", file, values, line: keyword.line };
  }

  private parseCloseFile(): Stmt {
    this.requireLevel("file");
    const keyword = this.expectKeyword("CLOSEFILE");
    return { t: "closefile", file: this.parseExpr(), line: keyword.line };
  }

  private parseIdentStatement(): Stmt {
    const first = this.peek();

    // A bare call: `PrintTotal(3)` without CALL. The guide prefers CALL, and
    // both are accepted because both mean the same thing.
    if (this.peek(1).kind === "punct" && this.peek(1).value === "(") {
      return this.parseCall(false);
    }

    const target = this.parseTarget();
    this.expectAssign("Assignment is written with ←: Count ← Count + 1");
    const value = this.parseExpr();
    return { t: "assign", target, value, line: first.line };
  }

  private parseTarget(): Target {
    const first = this.expectIdent("a variable name");
    let target: Target = { kind: "var", name: first.value, line: first.line };
    for (;;) {
      if (this.checkPunct("[")) {
        this.next();
        const indices: Expr[] = [this.parseExpr()];
        while (this.checkPunct(",")) {
          this.next();
          indices.push(this.parseExpr());
        }
        this.expectPunct("]", "Close the array index with ]");
        target = { kind: "index", base: target, indices, line: first.line };
        continue;
      }
      if (this.checkPunct(".")) {
        this.next();
        const field = this.expectIdent("a field name after the dot");
        target = { kind: "field", base: target, name: field.value, line: first.line };
        continue;
      }
      break;
    }
    return target;
  }

  private parseParams(): Param[] {
    const params: Param[] = [];
    if (!this.checkPunct("(")) return params;
    this.next();
    if (this.checkPunct(")")) {
      this.next();
      return params;
    }
    for (;;) {
      let byRef = false;
      if (this.checkKeyword("BYREF")) {
        this.requireLevel("byref");
        this.next();
        byRef = true;
      } else if (this.checkKeyword("BYVAL")) {
        this.next();
      }
      const name = this.expectIdent("a parameter name");
      let type: TypeRef | undefined;
      if (this.checkPunct(":")) {
        this.next();
        type = this.parseType();
      }
      params.push({ name: name.value, byRef, type, line: name.line });
      if (this.checkPunct(",")) {
        this.next();
        continue;
      }
      break;
    }
    this.expectPunct(")", "Close the parameter list with )");
    return params;
  }

  private parseBlock(stop: string[], options: { caseBranches?: boolean } = {}): Stmt[] {
    const body: Stmt[] = [];
    for (;;) {
      this.skipNewlines();
      const token = this.peek();
      if (token.kind === "eof") return body;
      if (token.kind === "keyword" && stop.includes(token.value)) return body;
      if (options.caseBranches && this.atCaseBranch()) return body;

      if (token.kind === "keyword" && TERMINATORS.has(token.value) && !stop.includes(token.value)) {
        throw new PseudocodeError(
          `${token.value} does not close anything here`,
          token.line,
          token.column,
          token.value === "ENDIF" || token.value === "ELSE"
            ? "Check that this IF is closed before the next block starts."
            : `The block this ${token.value} ends is already closed — or it belongs to a different block.`,
        );
      }

      body.push(this.parseStatement());
    }
  }

  /**
   * Does the next line start a new CASE branch?
   *
   * A branch header is a value followed by `:` (or `TO <value> :`), and no
   * statement can start that way, so the check is unambiguous. Without it the
   * body of one branch would swallow the header of the next one as an
   * expression statement and the error would point at the wrong line.
   */
  private atCaseBranch(): boolean {
    const token = this.peek();
    if (token.kind === "keyword" && token.value === "OTHERWISE") return true;
    if (!["number", "string", "ident"].includes(token.kind)) return false;
    const after = this.peek(1);
    if (after.kind === "punct" && after.value === ":") return true;
    if (after.kind === "keyword" && after.value === "TO") return true;
    return false;
  }

  // ---- expressions --------------------------------------------------------

  private parseExpr(minPrecedence = 0): Expr {
    let left = this.parseUnary();
    for (;;) {
      const token = this.peek();
      const op = binaryOperator(token);
      if (!op) break;
      const precedence = PRECEDENCE[op] ?? 0;
      if (precedence < minPrecedence) break;
      this.next();
      // `^` and comparisons are left-associative in the parser except that `^`
      // reads naturally as right-associative; either way `2 ^ 3 ^ 2` is an
      // expression no paper sets, so the choice only has to be consistent.
      const right = this.parseExpr(op === "^" ? precedence : precedence + 1);
      left = { kind: "binary", op, left, right, line: token.line };
    }
    return left;
  }

  private parseUnary(): Expr {
    const token = this.peek();
    if (token.kind === "op" && (token.value === "-" || token.value === "+")) {
      this.next();
      const operand = this.parseExpr(7);
      return token.value === "-"
        ? { kind: "unary", op: "-", operand, line: token.line }
        : operand;
    }
    if (token.kind === "keyword" && token.value === "NOT") {
      this.next();
      // NOT binds looser than a comparison, so `NOT Found = TRUE` means
      // NOT (Found = TRUE) — which is how the board's examples read.
      const operand = this.parseExpr(4);
      return { kind: "unary", op: "NOT", operand, line: token.line };
    }
    return this.parsePostfix(this.parsePrimary());
  }

  private parsePrimary(): Expr {
    const token = this.peek();

    if (token.kind === "number") {
      this.next();
      return { kind: "number", value: token.number ?? Number(token.value), line: token.line };
    }

    if (token.kind === "string") {
      this.next();
      return { kind: "string", value: token.value, line: token.line };
    }

    if (token.kind === "keyword" && (token.value === "TRUE" || token.value === "FALSE")) {
      this.next();
      return { kind: "boolean", value: token.value === "TRUE", line: token.line };
    }

    // DIV/MOD/EOF are keywords, but each is also callable: DIV(a, b), EOF("f.txt").
    if (token.kind === "keyword" && ["DIV", "MOD", "EOF"].includes(token.value)) {
      const after = this.peek(1);
      if (after.kind === "punct" && after.value === "(") {
        this.next();
        const args = this.parseArgs();
        return { kind: "call", name: token.value.toLowerCase(), args, line: token.line };
      }
    }

    if (token.kind === "ident") {
      this.next();
      return { kind: "ident", name: token.value, line: token.line };
    }

    if (token.kind === "punct" && token.value === "(") {
      this.next();
      const inner = this.parseExpr();
      this.expectPunct(")", "Close the bracket with )");
      return inner;
    }

    throw new PseudocodeError(
      `Expected a value but found ${describe(token)}`,
      token.line,
      token.column,
      "A value is a number, a string in quotes, TRUE/FALSE, a variable, or a function call.",
    );
  }

  private parsePostfix(start: Expr): Expr {
    let expr = start;
    for (;;) {
      if (this.checkPunct("(") && expr.kind === "ident") {
        const args = this.parseArgs();
        expr = { kind: "call", name: expr.name, args, line: expr.line };
        continue;
      }
      if (this.checkPunct("[")) {
        this.next();
        const indices: Expr[] = [this.parseExpr()];
        while (this.checkPunct(",")) {
          this.next();
          indices.push(this.parseExpr());
        }
        this.expectPunct("]", "Close the array index with ]");
        expr = { kind: "index", base: expr, indices, line: expr.line };
        continue;
      }
      if (this.checkPunct(".")) {
        this.next();
        const field = this.expectIdent("a field name after the dot");
        expr = { kind: "field", base: expr, name: field.value, line: expr.line };
        continue;
      }
      break;
    }
    return expr;
  }

  private parseArgs(): Expr[] {
    this.expectPunct("(");
    const args: Expr[] = [];
    if (this.checkPunct(")")) {
      this.next();
      return args;
    }
    for (;;) {
      args.push(this.parseExpr());
      if (this.checkPunct(",")) {
        this.next();
        continue;
      }
      break;
    }
    this.expectPunct(")", "Close the argument list with )");
    return args;
  }

  private parseBounds(): Array<{ lower: Expr; upper: Expr }> {
    this.expectPunct("[");
    const bounds: Array<{ lower: Expr; upper: Expr }> = [];
    for (;;) {
      const lower = this.parseExpr();
      this.expectPunct(":", "Array bounds are written lower:upper, as in ARRAY[1:10]");
      const upper = this.parseExpr();
      bounds.push({ lower, upper });
      if (this.checkPunct(",")) {
        this.next();
        continue;
      }
      break;
    }
    this.expectPunct("]", "Close the array bounds with ]");
    return bounds;
  }

  private parseType(): TypeRef {
    const token = this.peek();
    if (token.kind === "keyword" && token.value === "ARRAY") {
      this.next();
      const bounds = this.parseBounds();
      this.expectKeyword("OF", "An ARRAY declares its element type after OF");
      const of = this.parseType();
      return { kind: "array", bounds, of, line: token.line };
    }
    if (token.kind === "keyword" && PRIMITIVES.has(token.value)) {
      this.next();
      return { kind: "primitive", name: token.value as PrimitiveName };
    }
    if (token.kind === "ident") {
      this.next();
      return { kind: "named", name: token.value, line: token.line };
    }
    throw new PseudocodeError(
      `Expected a data type but found ${describe(token)}`,
      token.line,
      token.column,
      "Use INTEGER, REAL, STRING, CHAR, BOOLEAN, DATE, a TYPE you have defined, or ARRAY[lower:upper] OF <type>.",
    );
  }
}

function binaryOperator(token: Token): string | null {
  if (token.kind === "op" && token.value in PRECEDENCE) return token.value;
  if (token.kind === "keyword" && token.value in PRECEDENCE) return token.value;
  return null;
}

/** How a token reads inside an error message. */
function describe(token: Token): string {
  switch (token.kind) {
    case "newline": return "the end of the line";
    case "eof": return "the end of the program";
    case "string": return `"${token.value}"`;
    default: return `"${token.value}"`;
  }
}

/** Parse a program body. Throws a PseudocodeError the UI can render. */
export function parsePseudocode(source: string, level: Level): Program {
  return new Parser(source, level).parse();
}
