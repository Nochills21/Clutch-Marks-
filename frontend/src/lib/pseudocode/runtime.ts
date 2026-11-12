// Runtime for Cambridge pseudocode: the part that makes an algorithm's behaviour
// visible. A student's answer is supposed to run in their head as a trace table;
// this executes it instead, which is the only way to find out that a FOR loop
// never runs when the start is above the end, or that REPEAT always runs once.
//
// Fidelity choices that matter for marks:
//   * FOR … TO is inclusive, and STEP may be negative (end bound then is a floor).
//   * `/` is real division; DIV truncates toward zero and MOD takes the sign of
//     the dividend, exactly as the guide defines them.
//   * Arrays are indexed from the declared lower bound — usually 1, so `scores[1]`
//     is the first element and `scores[0]` is a bounds error, not an empty slot.
//   * A CASE branch may be a single value or a range (`1 TO 5 :`).
//   * Strings concatenate with `&`; `+` is tolerated with a warning because a
//     student who writes it means the same thing.
//
// Two things are deliberately strict, because they are the mistakes that cost
// marks in a real paper: conditions must actually be BOOLEAN, and assigning a
// REAL to an INTEGER variable is refused rather than silently truncated.
import { formatLiteral, Level, PseudocodeError } from "./types";
import type { Expr, Field, Param, Program, Stmt, Target, TypeRef } from "./parser";

export interface RunOptions {
  level: Level;
  /** Values `INPUT` consumes, in order. Run out and the program stops with a hint. */
  inputs?: string[];
  /** Statement budget, so an endless WHILE reports itself instead of hanging. */
  stepLimit?: number;
  /** Files that exist before the program runs, for READFILE/EOF programs. */
  files?: Record<string, string | string[]>;
  /** Seed for RANDOM/RAND, so a test can assert a value. */
  seed?: number;
  /** Maximum nested procedure/function calls before the run is stopped. */
  callDepthLimit?: number;
}

export interface VariableSnapshot {
  name: string;
  type: string;
  value: string;
  constant: boolean;
}

export interface RunResult {
  ok: boolean;
  output: string[];
  error: PseudocodeError | null;
  warnings: string[];
  variables: VariableSnapshot[];
  files: Record<string, string[]>;
  steps: number;
  inputsUsed: number;
}

// ---- values ---------------------------------------------------------------

interface ArrayValue {
  kind: "array";
  dims: Array<{ lower: number; upper: number }>;
  of: TypeRef;
  data: Value[];
}

interface RecordValue {
  kind: "record";
  typeName: string;
  fields: Map<string, Value>;
}

type Value = number | string | boolean | ArrayValue | RecordValue;

interface Cell {
  value: Value;
  type?: TypeRef;
  constant: boolean;
}

/** A writable place, so BYREF can alias a caller's variable or array element. */
interface Ref {
  get: () => Value;
  set: (value: Value) => void;
  declaredType?: TypeRef;
  label: string;
}

class Scope {
  readonly vars = new Map<string, Cell>();

  constructor(readonly parent: Scope | null) {}

  lookup(name: string): Cell | null {
    const key = name.toLowerCase();
    const own = this.vars.get(key);
    if (own) return own;
    return this.parent ? this.parent.lookup(key) : null;
  }

  owner(name: string): Scope | null {
    const key = name.toLowerCase();
    if (this.vars.has(key)) return this;
    return this.parent ? this.parent.owner(key) : null;
  }

  declare(name: string, cell: Cell): Cell {
    this.vars.set(name.toLowerCase(), cell);
    return cell;
  }
}

class ReturnSignal {
  constructor(readonly value: Value | undefined) {}
}

const MAX_ARRAY_PREVIEW = 12;
// The lab runs in the student's tab, so these ceilings protect the page rather
// than describe an exam limit. They sit far above any real answer but stop one
// program from allocating or rendering enough to freeze the browser.
const MAX_ARRAY_ELEMENTS = 1_000_000;
const MAX_OUTPUT_LINES = 5_000;
const MAX_OUTPUT_CHARS = 1_000_000;
const MAX_STRING_LENGTH = 1_000_000;

function isArray(value: Value): value is ArrayValue {
  return typeof value === "object" && value !== null && (value as ArrayValue).kind === "array";
}

function isRecord(value: Value): value is RecordValue {
  return typeof value === "object" && value !== null && (value as RecordValue).kind === "record";
}

function formatValue(value: Value): string {
  if (isArray(value)) {
    const shown = value.data.slice(0, MAX_ARRAY_PREVIEW).map(formatValue);
    const more = value.data.length > MAX_ARRAY_PREVIEW ? `, …${value.data.length - MAX_ARRAY_PREVIEW} more` : "";
    return `[${shown.join(", ")}${more}]`;
  }
  if (isRecord(value)) {
    return `{ ${[...value.fields.entries()].map(([k, v]) => `${k}: ${formatValue(v)}`).join(", ")} }`;
  }
  if (typeof value === "string") return value;
  return formatLiteral(value);
}

function typeName(type: TypeRef | undefined): string {
  if (!type) return "—";
  if (type.kind === "primitive") return type.name;
  if (type.kind === "named") return type.name.toUpperCase();
  return `ARRAY OF ${typeName(type.of)}`;
}

// ---- interpreter ----------------------------------------------------------

class Interpreter {
  private readonly options: Required<Pick<RunOptions, "stepLimit" | "callDepthLimit">> & RunOptions;
  private readonly globals = new Scope(null);
  private readonly procedures = new Map<string, Extract<Stmt, { t: "procedure" | "function" }>>();
  private readonly types: Map<string, Field[]>;
  private readonly output: string[] = [];
  private outputChars = 0;
  private readonly warnings: string[];
  private readonly inputs: string[];
  private inputsUsed = 0;
  private steps = 0;
  private depth = 0;
  private rngState: number;
  private readonly plusWarnings = new Set<number>();
  private readonly files = new Map<string, { lines: string[]; cursor: number; open: boolean; mode?: string }>();

  constructor(private readonly program: Program, options: RunOptions) {
    this.options = { stepLimit: 200_000, callDepthLimit: 200, ...options };
    this.warnings = [...program.warnings];
    this.inputs = options.inputs ?? [];
    this.types = program.types;
    this.rngState = (options.seed ?? 1) >>> 0 || 1;

    for (const [name, content] of Object.entries(options.files ?? {})) {
      this.files.set(name.toLowerCase(), {
        lines: Array.isArray(content) ? [...content] : String(content).split("\n"),
        cursor: 0,
        open: false,
      });
    }
  }

  run(): RunResult {
    try {
      // Register every subroutine before the first statement runs, so a CALL may
      // appear above the PROCEDURE it calls — which is how a paper writes it.
      for (const stmt of this.program.body) {
        if (stmt.t === "procedure" || stmt.t === "function") {
          this.procedures.set(stmt.name.toLowerCase(), stmt);
        }
      }

      const main = this.program.body.filter(
        (stmt) => stmt.t !== "procedure" && stmt.t !== "function" && stmt.t !== "type",
      );
      this.execBlock(main, this.globals);

      return {
        ok: true,
        output: this.output,
        error: null,
        warnings: dedupe(this.warnings),
        variables: this.snapshot(),
        files: this.snapshotFiles(),
        steps: this.steps,
        inputsUsed: this.inputsUsed,
      };
    } catch (error) {
      const pseudo =
        error instanceof PseudocodeError
          ? error
          : new PseudocodeError(
              error instanceof Error ? error.message : String(error),
              1,
              1,
              "This is an interpreter limitation, not necessarily a mistake in your program.",
            );
      return {
        ok: false,
        output: this.output,
        error: pseudo,
        warnings: dedupe(this.warnings),
        variables: this.snapshot(),
        files: this.snapshotFiles(),
        steps: this.steps,
        inputsUsed: this.inputsUsed,
      };
    }
  }

  // ---- statements -------------------------------------------------------

  private execBlock(stmts: Stmt[], scope: Scope): void {
    for (const stmt of stmts) this.execStatement(stmt, scope);
  }

  private execStatement(stmt: Stmt, scope: Scope): void {
    this.steps += 1;
    if (this.steps > this.options.stepLimit) {
      throw new PseudocodeError(
        `The program ran ${this.options.stepLimit.toLocaleString()} steps without finishing`,
        stmt.line,
        1,
        "A loop's condition never becomes FALSE, or its counter never reaches the end value.",
      );
    }

    switch (stmt.t) {
      case "declare": {
        const type = this.resolveType(stmt.type, stmt.line);
        const cell = scope.declare(stmt.name, { value: this.defaultValue(type, stmt.line), type, constant: false });
        void cell;
        return;
      }

      case "constant": {
        const value = this.evalExpr(stmt.value, scope);
        const type = stmt.type ? this.resolveType(stmt.type, stmt.line) : undefined;
        if (type) this.checkAssignable(stmt.name, type, value, stmt.line);
        scope.declare(stmt.name, { value, type, constant: true });
        return;
      }

      case "assign": {
        const value = this.evalExpr(stmt.value, scope);
        this.assign(stmt.target, value, scope, stmt.line);
        return;
      }

      case "input": {
        for (const target of stmt.targets) {
          if (this.inputsUsed >= this.inputs.length) {
            throw new PseudocodeError(
              "The program asked for more input than it was given",
              stmt.line,
              1,
              `This INPUT needs value ${this.inputsUsed + 1}. Add it in the Inputs panel (one value per line).`,
            );
          }
          const raw = this.inputs[this.inputsUsed];
          this.inputsUsed += 1;
          const cell = this.cellFor(target, scope, stmt.line);
          const converted = this.convertInput(raw, cell.type, target, stmt.line);
          this.assign(target, converted, scope, stmt.line);
        }
        return;
      }

      case "output": {
        const parts = stmt.values.map((value) => {
          const evaluated = this.evalExpr(value, scope);
          return typeof evaluated === "string" ? evaluated : formatValue(evaluated);
        });
        const line = parts.join(" ");
        this.outputChars += line.length + 1;
        if (this.output.length >= MAX_OUTPUT_LINES || this.outputChars > MAX_OUTPUT_CHARS) {
          throw new PseudocodeError(
            `The program produced more than ${MAX_OUTPUT_LINES.toLocaleString()} output lines`,
            stmt.line,
            1,
            "Narrow the loop range or print fewer values. The limit keeps a runaway program from freezing the page.",
          );
        }
        this.output.push(line);
        return;
      }

      case "if": {
        const condition = this.evalCondition(stmt.cond, scope, stmt.line);
        this.execBlock(condition ? stmt.then : stmt.else, scope);
        return;
      }

      case "case": {
        const subject = this.evalExpr(stmt.subject, scope);
        for (const branch of stmt.branches) {
          const lower = this.evalExpr(branch.lower, scope);
          const matches = branch.upper
            ? this.inRange(subject, lower, this.evalExpr(branch.upper, scope))
            : subject === lower;
          if (matches) {
            this.execBlock(branch.body, scope);
            return;
          }
        }
        if (stmt.otherwise) this.execBlock(stmt.otherwise, scope);
        return;
      }

      case "for": {
        const from = this.toNumber(this.evalExpr(stmt.from, scope), stmt.line, "A FOR loop's start value");
        const to = this.toNumber(this.evalExpr(stmt.to, scope), stmt.line, "A FOR loop's end value");
        const step = stmt.step ? this.toNumber(this.evalExpr(stmt.step, scope), stmt.line, "STEP") : 1;
        if (step === 0) {
          throw new PseudocodeError("STEP cannot be 0", stmt.line, 1, "STEP 0 would repeat the same value forever.");
        }
        // Declare the counter once, in the enclosing scope: Cambridge treats it
        // as the loop's own variable, and a leftover value is part of the trace.
        let cell = scope.lookup(stmt.name);
        if (!cell) {
          cell = scope.declare(stmt.name, { value: from, type: { kind: "primitive", name: "INTEGER" }, constant: false });
        }
        let ranBody = false;
        let lastCounter = from;
        for (let i = from; step > 0 ? i <= to : i >= to; i += step) {
          this.steps += 1;
          if (this.steps > this.options.stepLimit) {
            throw new PseudocodeError(
              `The program ran ${this.options.stepLimit.toLocaleString()} steps without finishing`,
              stmt.line,
              1,
              "This FOR loop's bounds and STEP never let it end.",
            );
          }
          cell.value = i;
          ranBody = true;
          lastCounter = i;
          this.execBlock(stmt.body, scope);
        }
        // Cambridge increments the counter after each iteration and then tests it,
        // so the loop ends holding the value that failed the test: end plus one
        // step, not the last value the body saw. A loop whose body never ran keeps
        // its start value, because nothing was incremented.
        cell.value = ranBody ? lastCounter + step : from;
        return;
      }

      case "while": {
        while (this.evalCondition(stmt.cond, scope, stmt.line)) {
          this.execBlock(stmt.body, scope);
          this.steps += 1;
          if (this.steps > this.options.stepLimit) {
            throw new PseudocodeError(
              `The program ran ${this.options.stepLimit.toLocaleString()} steps without finishing`,
              stmt.line,
              1,
              "Nothing inside the WHILE loop changes the condition, so it never becomes FALSE.",
            );
          }
        }
        return;
      }

      case "repeat": {
        for (;;) {
          this.execBlock(stmt.body, scope);
          if (this.evalCondition(stmt.cond, scope, stmt.line)) return;
          this.steps += 1;
          if (this.steps > this.options.stepLimit) {
            throw new PseudocodeError(
              `The program ran ${this.options.stepLimit.toLocaleString()} steps without finishing`,
              stmt.line,
              1,
              "A REPEAT loop always runs once; check the UNTIL condition can become TRUE.",
            );
          }
        }
      }

      case "call": {
        this.invoke(stmt.name, stmt.args, scope, stmt.line);
        return;
      }

      case "return": {
        const value = stmt.value ? this.evalExpr(stmt.value, scope) : undefined;
        throw new ReturnSignal(value);
      }

      case "procedure":
      case "function":
      case "type":
        // Declarations are registered before execution; nothing to do here.
        return;

      case "openfile": {
        const name = this.fileName(stmt.file, scope, stmt.line);
        const existing = this.files.get(name);
        if (stmt.mode === "WRITE" || !existing) {
          this.files.set(name, { lines: [], cursor: 0, open: true, mode: stmt.mode });
        } else {
          existing.open = true;
          existing.mode = stmt.mode;
          existing.cursor = 0;
        }
        return;
      }

      case "readfile": {
        const name = this.fileName(stmt.file, scope, stmt.line);
        const file = this.files.get(name);
        if (!file) {
          throw new PseudocodeError(
            `No file called "${name}" has been opened`,
            stmt.line,
            1,
            `Open it first with OPENFILE "${name}" FOR READ.`,
          );
        }
        if (file.cursor >= file.lines.length) {
          throw new PseudocodeError(
            `There is nothing left to read from "${name}"`,
            stmt.line,
            1,
            `Check EOF("${name}") before reading again.`,
          );
        }
        const line = file.lines[file.cursor];
        file.cursor += 1;
        const cell = this.cellFor(stmt.target, scope, stmt.line);
        this.assign(stmt.target, this.convertInput(line, cell.type, stmt.target, stmt.line), scope, stmt.line);
        return;
      }

      case "writefile": {
        const name = this.fileName(stmt.file, scope, stmt.line);
        const file = this.files.get(name);
        if (!file) {
          throw new PseudocodeError(
            `No file called "${name}" has been opened`,
            stmt.line,
            1,
            `Open it first with OPENFILE "${name}" FOR WRITE (or APPEND).`,
          );
        }
        const text = stmt.values
          .map((value) => {
            const evaluated = this.evalExpr(value, scope);
            return typeof evaluated === "string" ? evaluated : formatValue(evaluated);
          })
          .join("");
        file.lines.push(text);
        file.open = true;
        return;
      }

      case "closefile": {
        const name = this.fileName(stmt.file, scope, stmt.line);
        const file = this.files.get(name);
        if (file) file.open = false;
        return;
      }

      default: {
        const exhaustive: never = stmt;
        throw new PseudocodeError(`Unsupported statement ${JSON.stringify(exhaustive)}`, 1, 1);
      }
    }
  }

  // ---- subroutines ------------------------------------------------------

  private invoke(name: string, args: Expr[], scope: Scope, line: number): Value | undefined {
    const routine = this.procedures.get(name.toLowerCase());
    if (!routine) {
      throw new PseudocodeError(
        `There is no procedure or function called ${name}`,
        line,
        1,
        this.procedures.size
          ? `Defined here: ${[...this.procedures.keys()].join(", ")}.`
          : "Define it with PROCEDURE … ENDPROCEDURE or FUNCTION … ENDFUNCTION before calling it.",
      );
    }
    if (args.length !== routine.params.length) {
      throw new PseudocodeError(
        `${routine.name} takes ${routine.params.length} argument${routine.params.length === 1 ? "" : "s"} but ${args.length} ${args.length === 1 ? "was" : "were"} given`,
        line,
        1,
        `Its definition is ${routine.name}(${routine.params.map((p) => p.name).join(", ")}).`,
      );
    }

    if (this.depth >= this.options.callDepthLimit) {
      throw new PseudocodeError(
        `Calls are nested ${this.options.callDepthLimit} deep`,
        line,
        1,
        "A recursive routine needs a branch that returns without calling itself again.",
      );
    }

    const frame = new Scope(this.globals);
    routine.params.forEach((param: Param, index: number) => {
      const arg = args[index];
      if (param.byRef) {
        const ref = this.refFor(arg, scope, line);
        if (param.type) this.checkAssignable(param.name, this.resolveType(param.type, line), ref.get(), line);
        frame.declare(param.name, {
          get value() {
            return ref.get();
          },
          set value(next: Value) {
            ref.set(next);
          },
          type: param.type ? this.resolveType(param.type, line) : ref.declaredType,
          constant: false,
        } as unknown as Cell);
        return;
      }
      const value = this.evalExpr(arg, scope);
      const type = param.type ? this.resolveType(param.type, line) : undefined;
      if (type) this.checkAssignable(param.name, type, value, line);
      frame.declare(param.name, { value: cloneValue(value), type, constant: false });
    });

    this.depth += 1;
    try {
      if (routine.t === "procedure") {
        try {
          this.execBlock(routine.body, frame);
        } catch (signal) {
          // A procedure may RETURN without a value to leave early; there is
          // nothing to hand back, so the signal just ends the routine.
          if (!(signal instanceof ReturnSignal)) throw signal;
        }
        return undefined;
      }
      try {
        this.execBlock(routine.body, frame);
      } catch (signal) {
        if (signal instanceof ReturnSignal) {
          const type = this.resolveType(routine.returns, routine.line);
          if (signal.value === undefined) {
            throw new PseudocodeError(
              `${routine.name} must RETURN a value`,
              routine.line,
              1,
              `It is declared RETURNS ${typeName(type)}, so every path needs a RETURN <value>.`,
            );
          }
          this.checkAssignable(routine.name, type, signal.value, routine.line);
          return cloneValue(signal.value);
        }
        throw signal;
      }
      throw new PseudocodeError(
        `${routine.name} finished without returning a value`,
        routine.line,
        1,
        `Add RETURN <value> — a FUNCTION declared RETURNS ${typeName(this.resolveType(routine.returns, routine.line))} must return one on every path.`,
      );
    } finally {
      this.depth -= 1;
    }
  }

  // ---- assignment and places -------------------------------------------

  private assign(target: Target, value: Value, scope: Scope, line: number): void {
    if (target.kind === "var") {
      const key = target.name.toLowerCase();
      let cell = scope.lookup(target.name);
      if (!cell) {
        // Assignment without DECLARE. The exam marks the algorithm, not the
        // declaration, so this runs — but it says so, because forgetting to
        // declare an array's bounds is a mark-losing mistake later.
        const owner = scope;
        cell = owner.declare(target.name, { value, constant: false });
        this.warnings.push(
          `Line ${line}: ${target.name} is used without DECLARE — add DECLARE ${target.name} : <type> and an initial value.`,
        );
        void key;
        return;
      }
      if (cell.constant) {
        throw new PseudocodeError(
          `${target.name} is a constant and cannot be reassigned`,
          line,
          1,
          "Declare it with a variable (DECLARE) if its value has to change.",
        );
      }
      if (cell.type) this.checkAssignable(target.name, cell.type, value, line);
      cell.value = value;
      return;
    }

    if (target.kind === "index") {
      const container = this.readTarget(target.base, scope);
      const indices = target.indices.map((index) => this.toInteger(this.evalExpr(index, scope), index.line, "An array index"));
      this.setElement(container, indices, value, line, this.describeTarget(target));
      return;
    }

    const container = this.readTarget(target.base, scope);
    if (!isRecord(container)) {
      throw new PseudocodeError(
        `${this.describeTarget(target.base)} is not a record, so it has no field ${target.name}`,
        line,
        1,
        "Only a variable declared with a TYPE has fields.",
      );
    }
    const fieldName = target.name.toLowerCase();
    const existing = [...container.fields.keys()].find((key) => key.toLowerCase() === fieldName);
    if (!existing) {
      throw new PseudocodeError(
        `${container.typeName} has no field called ${target.name}`,
        line,
        1,
        `Its fields are ${[...container.fields.keys()].join(", ")}.`,
      );
    }
    container.fields.set(existing, value);
  }

  private setElement(container: Value, indices: number[], value: Value, line: number, label: string): void {
    if (!isArray(container)) {
      throw new PseudocodeError(`${label} is not an array`, line, 1, "Declare it with DECLARE name : ARRAY[1:10] OF <type>.");
    }
    if (indices.length !== container.dims.length) {
      throw new PseudocodeError(
        `${label} needs ${container.dims.length} index${container.dims.length === 1 ? "" : "es"} but ${indices.length} ${indices.length === 1 ? "was" : "were"} given`,
        line,
        1,
        `It is declared with ${describeDims(container.dims)}.`,
      );
    }
    const offset = this.offsetOf(container, indices, line, label);
    container.data[offset] = value;
  }

  private offsetOf(array: ArrayValue, indices: number[], line: number, label: string): number {
    let offset = 0;
    for (let d = 0; d < array.dims.length; d += 1) {
      const { lower, upper } = array.dims[d];
      const index = indices[d];
      if (index < lower || index > upper) {
        throw new PseudocodeError(
          `Index ${index} is outside ${label}'s bounds`,
          line,
          1,
          `It is declared ${describeDims(array.dims)}, so the indexes run from ${lower} to ${upper} — Cambridge arrays start at the lower bound, usually 1, not 0.`,
        );
      }
      offset = offset * (upper - lower + 1) + (index - lower);
    }
    return offset;
  }

  private cellFor(target: Target, scope: Scope, line: number): Cell {
    if (target.kind === "var") {
      const cell = scope.lookup(target.name);
      if (cell) return cell;
      return { value: "", constant: false };
    }
    const value = this.readTarget(target.base, scope);
    if (target.kind === "index" && isArray(value)) {
      const indices = target.indices.map((index) => this.toInteger(this.evalExpr(index, scope), index.line, "An array index"));
      const slot = value.data[this.offsetOf(value, indices, line, this.describeTarget(target))];
      return { value: slot, type: value.of, constant: false };
    }
    return { value: "", constant: false };
  }

  /** Read the value a Target names — the mirror of assign(). */
  private readTarget(target: Target, scope: Scope): Value {
    if (target.kind === "var") {
      const cell = scope.lookup(target.name);
      if (!cell) {
        throw new PseudocodeError(
          `${target.name} has no value`,
          target.line,
          1,
          `Give it a value before this line, or declare it (DECLARE ${target.name} : <type>).`,
        );
      }
      return cell.value;
    }
    if (target.kind === "index") {
      const container = this.readTarget(target.base, scope);
      if (!isArray(container)) {
        throw new PseudocodeError(`${this.describeTarget(target.base)} is not an array`, target.line, 1);
      }
      const indices = target.indices.map((index) => this.toInteger(this.evalExpr(index, scope), index.line, "An array index"));
      return container.data[this.offsetOf(container, indices, target.line, this.describeTarget(target.base))];
    }
    const container = this.readTarget(target.base, scope);
    if (!isRecord(container)) {
      throw new PseudocodeError(`${this.describeTarget(target.base)} is not a record, so it has no field ${target.name}`, target.line, 1);
    }
    const lower = target.name.toLowerCase();
    const key = [...container.fields.keys()].find((field) => field.toLowerCase() === lower);
    if (!key) {
      throw new PseudocodeError(
        `${container.typeName} has no field called ${target.name}`,
        target.line,
        1,
        `Its fields are ${[...container.fields.keys()].join(", ")}.`,
      );
    }
    return container.fields.get(key) as Value;
  }

  private refFor(expr: Expr, scope: Scope, line: number): Ref {
    if (expr.kind === "ident") {
      const name = expr.name;
      return {
        label: name,
        declaredType: scope.lookup(name)?.type,
        get: () => {
          const cell = scope.lookup(name);
          if (!cell) {
            throw new PseudocodeError(`${name} has no value yet`, line, 1, "Give it a value before passing it BYREF.");
          }
          return cell.value;
        },
        set: (value) => {
          const cell = scope.lookup(name) ?? scope.declare(name, { value, constant: false });
          if (cell.type) this.checkAssignable(name, cell.type, value, line);
          cell.value = value;
        },
      };
    }

    if (expr.kind === "index") {
      const container = this.evalExpr(expr.base, scope);
      const indices = expr.indices.map((index) => this.toInteger(this.evalExpr(index, scope), index.line, "An array index"));
      if (!isArray(container)) {
        throw new PseudocodeError("BYREF needs an array element here", line, 1);
      }
      const offset = this.offsetOf(container, indices, line, "this array");
      return {
        label: "array element",
        declaredType: container.of,
        get: () => container.data[offset],
        set: (value) => {
          container.data[offset] = value;
        },
      };
    }

    // Only a field is left: a variable and an array element were handled above.
    if (expr.kind !== "field") {
      throw new PseudocodeError("BYREF needs a variable, an array element or a record field", line, 1);
    }
    const container = this.evalExpr(expr.base, scope);
    if (!isRecord(container)) {
      throw new PseudocodeError(`${this.describeTarget(expr.base)} is not a record, so it has no field ${expr.name}`, line, 1);
    }
    const key = [...container.fields.keys()].find((field) => field.toLowerCase() === expr.name.toLowerCase());
    if (!key) {
      throw new PseudocodeError(`${container.typeName} has no field called ${expr.name}`, line, 1);
    }
    return {
      label: `${container.typeName}.${key}`,
      get: () => container.fields.get(key) as Value,
      set: (value) => {
        container.fields.set(key, value);
      },
    };
  }

  // ---- expressions ------------------------------------------------------

  private evalExpr(expr: Expr, scope: Scope): Value {
    switch (expr.kind) {
      case "number":
      case "string":
      case "boolean":
        return expr.value;

      case "ident": {
        const cell = scope.lookup(expr.name);
        if (!cell) {
          throw new PseudocodeError(
            `${expr.name} has no value`,
            expr.line,
            1,
            `Declare it first (DECLARE ${expr.name} : INTEGER) or assign it before this line.`,
          );
        }
        return cell.value;
      }

      case "unary": {
        const operand = this.evalExpr(expr.operand, scope);
        if (expr.op === "-") return -this.toNumber(operand, expr.line, "The value after -");
        const boolean = this.toBoolean(operand, expr.line, "NOT");
        return !boolean;
      }

      case "binary":
        return this.evalBinary(expr, scope);

      case "call": {
        // A function the program defines is looked up before the built-ins, so
        // `Factorial(5)` is the student's function and not an unknown built-in.
        const routine = this.procedures.get(expr.name.toLowerCase());
        if (routine?.t === "function") {
          return this.invoke(expr.name, expr.args, scope, expr.line) as Value;
        }
        if (routine?.t === "procedure") {
          throw new PseudocodeError(
            `${routine.name} is a procedure, so it does not produce a value`,
            expr.line,
            1,
            `Call it with its own statement: CALL ${routine.name}(…).`,
          );
        }
        return this.callBuiltin(expr, scope);
      }

      case "index": {
        const container = this.evalExpr(expr.base, scope);
        if (!isArray(container)) {
          throw new PseudocodeError(
            `${this.describeTarget(expr.base)} is not an array`,
            expr.line,
            1,
            "Indexing needs an ARRAY; strings use LEFT/MID/RIGHT or LENGTH.",
          );
        }
        const indices = expr.indices.map((index) => this.toInteger(this.evalExpr(index, scope), index.line, "An array index"));
        const offset = this.offsetOf(container, indices, expr.line, this.describeTarget(expr.base));
        return container.data[offset];
      }

      case "field": {
        const container = this.evalExpr(expr.base, scope);
        if (!isRecord(container)) {
          throw new PseudocodeError(
            `${this.describeTarget(expr.base)} is not a record, so it has no field ${expr.name}`,
            expr.line,
            1,
          );
        }
        const key = [...container.fields.keys()].find((field) => field.toLowerCase() === expr.name.toLowerCase());
        if (!key) {
          throw new PseudocodeError(
            `${container.typeName} has no field called ${expr.name}`,
            expr.line,
            1,
            `Its fields are ${[...container.fields.keys()].join(", ")}.`,
          );
        }
        return container.fields.get(key) as Value;
      }

      default: {
        const exhaustive: never = expr;
        throw new PseudocodeError(`Unsupported expression ${JSON.stringify(exhaustive)}`, 1, 1);
      }
    }
  }

  private evalBinary(expr: Extract<Expr, { kind: "binary" }>, scope: Scope): Value {
    // AND/OR short-circuit, which matters for `found = FALSE AND scores[i] > 0`
    // guarding an index that would otherwise be out of bounds.
    if (expr.op === "AND") {
      const left = this.toBoolean(this.evalExpr(expr.left, scope), expr.line, "AND");
      if (!left) return false;
      return this.toBoolean(this.evalExpr(expr.right, scope), expr.line, "AND");
    }
    if (expr.op === "OR") {
      const left = this.toBoolean(this.evalExpr(expr.left, scope), expr.line, "OR");
      if (left) return true;
      return this.toBoolean(this.evalExpr(expr.right, scope), expr.line, "OR");
    }

    const left = this.evalExpr(expr.left, scope);
    const right = this.evalExpr(expr.right, scope);

    switch (expr.op) {
      case "&":
        return this.joinText(left, right, expr.line);

      case "+":
        if (typeof left === "string" || typeof right === "string") {
          if (!this.plusWarnings.has(expr.line)) {
            this.plusWarnings.add(expr.line);
            this.warnings.push(`Line ${expr.line}: Cambridge joins strings with & rather than +.`);
          }
          return this.joinText(left, right, expr.line);
        }
        return this.finite(this.toNumber(left, expr.line, "+") + this.toNumber(right, expr.line, "+"), expr.line);

      case "-":
        return this.finite(this.toNumber(left, expr.line, "-") - this.toNumber(right, expr.line, "-"), expr.line);
      case "*":
        return this.finite(this.toNumber(left, expr.line, "*") * this.toNumber(right, expr.line, "*"), expr.line);
      case "/": {
        const divisor = this.toNumber(right, expr.line, "/");
        if (divisor === 0) {
          throw new PseudocodeError("Division by zero", expr.line, 1, "Guard the divisor with IF before dividing.");
        }
        return this.finite(this.toNumber(left, expr.line, "/") / divisor, expr.line);
      }
      case "DIV": {
        const divisor = this.toNumber(right, expr.line, "DIV");
        if (divisor === 0) {
          throw new PseudocodeError("DIV by zero", expr.line, 1, "DIV is integer division; the divisor must not be 0.");
        }
        return this.finite(Math.trunc(this.toNumber(left, expr.line, "DIV") / divisor), expr.line);
      }
      case "MOD": {
        const divisor = this.toNumber(right, expr.line, "MOD");
        if (divisor === 0) {
          throw new PseudocodeError("MOD by zero", expr.line, 1, "MOD gives the remainder; the divisor must not be 0.");
        }
        return this.finite(this.toNumber(left, expr.line, "MOD") % divisor, expr.line);
      }
      case "^":
        return this.finite(
          this.toNumber(left, expr.line, "^") ** this.toNumber(right, expr.line, "^"),
          expr.line,
        );

      case "=":
        return this.valuesEqual(left, right);
      case "<>":
        return !this.valuesEqual(left, right);
      case "<":
      case "<=":
      case ">":
      case ">=": {
        const comparison = this.compare(left, right, expr.line, expr.op);
        if (expr.op === "<") return comparison < 0;
        if (expr.op === "<=") return comparison <= 0;
        if (expr.op === ">") return comparison > 0;
        return comparison >= 0;
      }

      default:
        throw new PseudocodeError(`Unknown operator ${expr.op}`, expr.line, 1);
    }
  }

  private valuesEqual(left: Value, right: Value): boolean {
    if (typeof left === "object" || typeof right === "object") return left === right;
    return left === right;
  }

  private compare(left: Value, right: Value, line: number, op: string): number {
    if (typeof left === "number" && typeof right === "number") return left - right;
    if (typeof left === "string" && typeof right === "string") {
      return left < right ? -1 : left > right ? 1 : 0;
    }
    if (typeof left === "boolean" && typeof right === "boolean") {
      return Number(left) - Number(right);
    }
    throw new PseudocodeError(
      `Cannot compare ${describeValue(left)} with ${describeValue(right)} using ${op}`,
      line,
      1,
      "Both sides of a comparison must be the same kind of value.",
    );
  }

  // ---- built-in functions -----------------------------------------------

  private callBuiltin(expr: Extract<Expr, { kind: "call" }>, scope: Scope): Value {
    const name = expr.name.toLowerCase();
    const args = () => expr.args.map((arg) => this.evalExpr(arg, scope));
    const arity = (expected: number, hint?: string) => {
      if (expr.args.length !== expected) {
        throw new PseudocodeError(
          `${expr.name} takes ${expected} argument${expected === 1 ? "" : "s"} but ${expr.args.length} ${expr.args.length === 1 ? "was" : "were"} given`,
          expr.line,
          1,
          hint,
        );
      }
    };
    const text = (value: Value, what: string) => {
      if (typeof value !== "string") {
        throw new PseudocodeError(`${what} must be a STRING`, expr.line, 1, `Found ${describeValue(value)}.`);
      }
      return value;
    };
    // The board's numbers are digits, a sign and at most one decimal point. The
    // JavaScript grammar is wider — Number("0x10") is 16 and Number("1e3") is 1000 —
    // so STR_TO_NUM and IS_NUM read through this and not through Number().
    const NUMERIC = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

    switch (name) {
      case "length": {
        arity(1, "LENGTH(\"hello\") is 5.");
        const value = args()[0];
        // LENGTH counts the elements of an array as well as the characters of a
        // string; refusing an array told students their correct program was wrong.
        if (isArray(value)) return value.data.length;
        return text(value, "LENGTH's argument").length;
      }
      case "left": {
        arity(2, 'LEFT("computing", 4) is "comp".');
        const [value, count] = args();
        return text(value, "LEFT's first argument").slice(0, Math.max(0, this.toInteger(count, expr.line, "LEFT's count")));
      }
      case "right": {
        arity(2, 'RIGHT("computing", 3) is "ing".');
        const [value, count] = args();
        const size = Math.max(0, this.toInteger(count, expr.line, "RIGHT's count"));
        const string = text(value, "RIGHT's first argument");
        return size === 0 ? "" : string.slice(-size);
      }
      case "mid":
      case "substring": {
        arity(3, 'MID("computing", 4, 3) is "put" — the start is 1-based.');
        const [value, start, count] = args();
        const string = text(value, "MID's first argument");
        const from = this.toInteger(start, expr.line, "MID's start position");
        const size = this.toInteger(count, expr.line, "MID's length");
        if (from < 1) {
          throw new PseudocodeError(
            "MID's start position is 1-based",
            expr.line,
            1,
            "The first character is position 1, so MID(s, 0, 2) is not valid.",
          );
        }
        return string.slice(from - 1, from - 1 + Math.max(0, size));
      }
      case "ucase":
      case "to_upper": {
        arity(1, 'UCASE("abc") is "ABC".');
        return text(args()[0], "UCASE's argument").toUpperCase();
      }
      case "lcase":
      case "to_lower": {
        arity(1, 'LCASE("ABC") is "abc".');
        return text(args()[0], "LCASE's argument").toLowerCase();
      }
      case "num_to_str": {
        arity(1, 'NUM_TO_STR(42) is "42".');
        return formatLiteral(args()[0]);
      }
      case "str_to_num": {
        arity(1, 'STR_TO_NUM("42") is 42.');
        const raw = text(args()[0], "STR_TO_NUM's argument").trim();
        if (!NUMERIC.test(raw)) {
          throw new PseudocodeError(
            `STR_TO_NUM("${raw}") is not a number`,
            expr.line,
            1,
            "Check the text contains only digits, a sign and at most one decimal point.",
          );
        }
        const parsed = Number(raw);
        if (!Number.isFinite(parsed)) {
          throw new PseudocodeError(
            `STR_TO_NUM("${raw.slice(0, 40)}") is too large to represent`,
            expr.line,
            1,
            "The number must fit the lab's numeric range; split the calculation if the value is genuinely this large.",
          );
        }
        return parsed;
      }
      case "is_num": {
        arity(1, 'IS_NUM("42") is TRUE.');
        const raw = args()[0];
        return typeof raw === "string" ? NUMERIC.test(raw.trim()) : typeof raw === "number";
      }
      case "int": {
        arity(1, "INT(3.9) is 3 — it truncates toward zero.");
        return Math.trunc(this.toNumber(args()[0], expr.line, "INT"));
      }
      case "round": {
        const values = args();
        if (values.length < 1 || values.length > 2) {
          throw new PseudocodeError("ROUND takes 1 or 2 arguments", expr.line, 1, "ROUND(3.14159, 2) is 3.14.");
        }
        const places = values.length === 2 ? this.toInteger(values[1], expr.line, "ROUND's places") : 0;
        const value = this.toNumber(values[0], expr.line, "ROUND");
        // Half away from zero, scaled on the decimal the student wrote rather than
        // on the binary value: 2.675 * 100 is 267.49999999999997 in floats, so
        // multiplying first returned 2.67 where a mark scheme says 2.68. Shifting
        // the exponent through the string form ("2.675" -> "2.675e2") is exact.
        const shifted = Number(`${value}e${places}`);
        if (!Number.isFinite(shifted)) return value;
        const magnitude = Math.round(Math.abs(shifted));
        return (value < 0 ? -1 : 1) * Number(`${magnitude}e${-places}`);
      }
      case "abs": {
        arity(1, "ABS(-3) is 3.");
        return Math.abs(this.toNumber(args()[0], expr.line, "ABS"));
      }
      case "sqrt": {
        arity(1, "SQRT(16) is 4.");
        const value = this.toNumber(args()[0], expr.line, "SQRT");
        if (value < 0) {
          throw new PseudocodeError("SQRT of a negative number", expr.line, 1, "There is no real square root of a negative number.");
        }
        return Math.sqrt(value);
      }
      case "chr": {
        arity(1, "CHR(65) is \"A\".");
        return String.fromCharCode(this.toInteger(args()[0], expr.line, "CHR"));
      }
      case "asc": {
        arity(1, 'ASC("A") is 65.');
        const string = text(args()[0], "ASC's argument");
        if (string.length === 0) {
          throw new PseudocodeError("ASC of an empty string", expr.line, 1);
        }
        return string.charCodeAt(0);
      }
      case "random": {
        const values = args();
        if (values.length === 0) return this.random();
        throw new PseudocodeError("RANDOM takes no arguments", expr.line, 1, "RANDOM() returns a value from 0 to 1. Use RAND(n) for a whole number.");
      }
      case "rand": {
        arity(1, "RAND(6) returns a whole number from 0 to 5.");
        const limit = this.toInteger(args()[0], expr.line, "RAND");
        if (limit <= 0) {
          throw new PseudocodeError("RAND needs a positive argument", expr.line, 1);
        }
        return Math.floor(this.random() * limit);
      }
      case "div": {
        arity(2, "DIV(10, 3) is 3.");
        const [a, b] = args();
        const divisor = this.toNumber(b, expr.line, "DIV");
        if (divisor === 0) throw new PseudocodeError("DIV by zero", expr.line, 1);
        return Math.trunc(this.toNumber(a, expr.line, "DIV") / divisor);
      }
      case "mod": {
        arity(2, "MOD(10, 3) is 1.");
        const [a, b] = args();
        const divisor = this.toNumber(b, expr.line, "MOD");
        if (divisor === 0) throw new PseudocodeError("MOD by zero", expr.line, 1);
        return this.toNumber(a, expr.line, "MOD") % divisor;
      }
      case "eof": {
        arity(1, 'EOF("results.txt") is TRUE when there is nothing left to read.');
        const name = text(args()[0], "EOF's argument").toLowerCase();
        const file = this.files.get(name);
        if (!file) return true;
        return file.cursor >= file.lines.length;
      }
      default:
        throw new PseudocodeError(
          `${expr.name} is not a built-in function`,
          expr.line,
          1,
          `Built-ins are ${BUILTIN_NAMES.join(", ")}. A function you write yourself is called without the keyword CALL: Total(3).`,
        );
    }
  }

  /** A deterministic-enough RNG: the same seed gives the same run, which a test needs. */
  private random(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0x1_0000_0000;
  }

  // ---- types ------------------------------------------------------------

  private resolveType(type: TypeRef, line: number): TypeRef {
    if (type.kind !== "named") return type;
    const fields = this.types.get(type.name.toLowerCase());
    if (!fields) {
      throw new PseudocodeError(
        `There is no type called ${type.name}`,
        line,
        1,
        "Define it first with TYPE " + type.name + " … ENDTYPE (AS/A2), or use INTEGER, REAL, STRING, CHAR, BOOLEAN or DATE.",
      );
    }
    return type;
  }

  private defaultValue(type: TypeRef, line: number): Value {
    if (type.kind === "primitive") {
      switch (type.name) {
        case "INTEGER":
        case "REAL":
          return 0;
        case "BOOLEAN":
          return false;
        default:
          return "";
      }
    }
    if (type.kind === "named") {
      const fields = this.types.get(type.name.toLowerCase());
      if (!fields) return "";
      const values = new Map<string, Value>();
      for (const field of fields) values.set(field.name, this.defaultValue(field.type, line));
      return { kind: "record", typeName: type.name, fields: values };
    }
    const dims = type.bounds.map((bound) => {
      const lower = this.toInteger(this.evalExpr(bound.lower, this.globals), line, "An array's lower bound");
      const upper = this.toInteger(this.evalExpr(bound.upper, this.globals), line, "An array's upper bound");
      if (upper < lower) {
        throw new PseudocodeError(
          `Array bounds ${lower}:${upper} are the wrong way round`,
          line,
          1,
          "The lower bound must not be greater than the upper bound — ARRAY[1:10] holds ten elements.",
        );
      }
      return { lower, upper };
    });
    const size = dims.reduce((total, dim) => total * (dim.upper - dim.lower + 1), 1);
    if (size > MAX_ARRAY_ELEMENTS) {
      throw new PseudocodeError(
        `This array needs ${size.toLocaleString()} elements`,
        line,
        1,
        `The lab allows up to ${MAX_ARRAY_ELEMENTS.toLocaleString()}; reduce the bounds.`,
      );
    }
    return {
      kind: "array",
      dims,
      of: type.of,
      data: Array.from({ length: size }, () => this.defaultValue(type.of, line)),
    };
  }

  private checkAssignable(name: string, type: TypeRef, value: Value, line: number): void {
    if (type.kind === "primitive") {
      switch (type.name) {
        case "INTEGER":
          if (typeof value !== "number" || !Number.isInteger(value)) {
            throw new PseudocodeError(
              `${name} is declared INTEGER, so it cannot hold ${describeValue(value)}`,
              line,
              1,
              typeof value === "number" ? "Use INT(value) to drop the decimal part, or declare it REAL." : "Assign a whole number.",
            );
          }
          return;
        case "REAL":
          if (typeof value !== "number") {
            throw new PseudocodeError(`${name} is declared REAL, so it cannot hold ${describeValue(value)}`, line, 1);
          }
          return;
        case "BOOLEAN":
          if (typeof value !== "boolean") {
            throw new PseudocodeError(
              `${name} is declared BOOLEAN, so it cannot hold ${describeValue(value)}`,
              line,
              1,
              "A BOOLEAN holds TRUE or FALSE only — compare first, as in Found ← attempts > 3.",
            );
          }
          return;
        case "CHAR":
          if (typeof value !== "string" || value.length !== 1) {
            throw new PseudocodeError(`${name} is declared CHAR, so it holds exactly one character`, line, 1);
          }
          return;
        default:
          if (typeof value !== "string") {
            throw new PseudocodeError(
              `${name} is declared ${type.name}, so it cannot hold ${describeValue(value)}`,
              line,
              1,
              "Use NUM_TO_STR(value) to build text from a number.",
            );
          }
          return;
      }
    }

    if (type.kind === "array") {
      if (!isArray(value)) {
        throw new PseudocodeError(`${name} is an ARRAY, so it cannot be assigned ${describeValue(value)}`, line, 1);
      }
      return;
    }

    if (isRecord(value)) {
      if (type.name.toLowerCase() !== value.typeName.toLowerCase()) {
        throw new PseudocodeError(
          `${name} is declared ${type.name}, but the value is a ${value.typeName}`,
          line,
          1,
          "A record can only be assigned to a variable of its own TYPE.",
        );
      }
      return;
    }
    if (typeof value === "object") {
      throw new PseudocodeError(`${name} is declared ${type.name}, so it cannot hold ${describeValue(value)}`, line, 1);
    }
  }

  // ---- conversions ------------------------------------------------------

  private evalCondition(expr: Expr, scope: Scope, line: number): boolean {
    return this.toBoolean(this.evalExpr(expr, scope), expr.line ?? line, "A condition");
  }

  private toBoolean(value: Value, line: number, what: string): boolean {
    if (typeof value === "boolean") return value;
    throw new PseudocodeError(
      `${what} must be TRUE or FALSE, not ${describeValue(value)}`,
      line,
      1,
      "Cambridge conditions are comparisons: write score > 50 rather than score alone.",
    );
  }

  private toNumber(value: Value, line: number, what: string): number {
    if (typeof value === "number") return this.finite(value, line);
    throw new PseudocodeError(
      `${what} must be a number, not ${describeValue(value)}`,
      line,
      1,
      typeof value === "string" ? "Convert it with STR_TO_NUM(text) first." : undefined,
    );
  }

  private finite(value: number, line: number): number {
    if (Number.isFinite(value)) return value;
    throw new PseudocodeError(
      "This number is too large to represent",
      line,
      1,
      "The calculation overflowed. Check an exponent, a repeated multiplication, or a very large input.",
    );
  }

  private joinText(left: Value, right: Value, line: number): string {
    const joined = `${formatValue(left)}${formatValue(right)}`;
    if (joined.length > MAX_STRING_LENGTH) {
      throw new PseudocodeError(
        "This string is too long to hold in the lab",
        line,
        1,
        `Text is capped at ${MAX_STRING_LENGTH.toLocaleString()} characters so a runaway concatenation cannot freeze the page.`,
      );
    }
    return joined;
  }

  private toInteger(value: Value, line: number, what: string): number {
    const number = this.toNumber(value, line, what);
    if (!Number.isInteger(number)) {
      throw new PseudocodeError(
        `${what} must be a whole number, not ${number}`,
        line,
        1,
        "Use INT(value) or ROUND(value) to make it whole.",
      );
    }
    return number;
  }

  private convertInput(raw: string, type: TypeRef | undefined, target: Target, line: number): Value {
    if (!type || type.kind !== "primitive") return raw;
    switch (type.name) {
      case "INTEGER": {
        const parsed = Number(raw.trim());
        if (raw.trim() === "" || !Number.isInteger(parsed)) {
          throw new PseudocodeError(
            `${this.describeTarget(target)} is INTEGER but the input was "${raw}"`,
            line,
            1,
            "Type a whole number in the Inputs panel, or declare the variable STRING.",
          );
        }
        return parsed;
      }
      case "REAL": {
        const parsed = Number(raw.trim());
        if (raw.trim() === "" || !Number.isFinite(parsed)) {
          throw new PseudocodeError(
            `${this.describeTarget(target)} is REAL but the input was "${raw}"`,
            line,
            1,
            "Type a number in the Inputs panel.",
          );
        }
        return parsed;
      }
      case "BOOLEAN": {
        const text = raw.trim().toUpperCase();
        if (text === "TRUE") return true;
        if (text === "FALSE") return false;
        throw new PseudocodeError(
          `${this.describeTarget(target)} is BOOLEAN but the input was "${raw}"`,
          line,
          1,
          "Type TRUE or FALSE in the Inputs panel.",
        );
      }
      default:
        return raw;
    }
  }

  private fileName(expr: Expr, scope: Scope, line: number): string {
    const value = this.evalExpr(expr, scope);
    if (typeof value !== "string") {
      throw new PseudocodeError("A file name must be a STRING in quotes", line, 1, 'For example OPENFILE "results.txt" FOR WRITE.');
    }
    return value.toLowerCase();
  }

  private inRange(subject: Value, lower: Value, upper: Value): boolean {
    if (typeof subject === "number" && typeof lower === "number" && typeof upper === "number") {
      return subject >= lower && subject <= upper;
    }
    if (typeof subject === "string" && typeof lower === "string" && typeof upper === "string") {
      return subject >= lower && subject <= upper;
    }
    return subject === lower;
  }

  // ---- reporting --------------------------------------------------------

  private describeTarget(target: Target | Expr): string {
    if ("kind" in target) {
      switch (target.kind) {
        case "var":
        case "ident":
          return target.name;
        case "index":
          return `${this.describeTarget(target.base)}[...]`;
        case "field":
          return `${this.describeTarget(target.base)}.${target.name}`;
        default:
          return "this value";
      }
    }
    return "this value";
  }

  private snapshot(): VariableSnapshot[] {
    return [...this.globals.vars.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, cell]) => ({
        name,
        type: typeName(cell.type),
        value: formatValue(cell.value),
        constant: cell.constant,
      }));
  }

  private snapshotFiles(): Record<string, string[]> {
    const out: Record<string, string[]> = {};
    for (const [name, file] of this.files) out[name] = file.lines;
    return out;
  }
}

function describeDims(dims: Array<{ lower: number; upper: number }>): string {
  return `ARRAY[${dims.map((dim) => `${dim.lower}:${dim.upper}`).join(", ")}]`;
}

function describeValue(value: Value): string {
  if (isArray(value)) return `an array of ${value.data.length} element${value.data.length === 1 ? "" : "s"}`;
  if (isRecord(value)) return `a ${value.typeName} record`;
  if (typeof value === "string") return `the text "${value}"`;
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  return String(value);
}

function cloneValue(value: Value): Value {
  if (isArray(value)) {
    return { ...value, data: value.data.map(cloneValue) };
  }
  if (isRecord(value)) {
    return { ...value, fields: new Map([...value.fields.entries()].map(([key, inner]) => [key, cloneValue(inner)])) };
  }
  return value;
}

function dedupe(items: string[]): string[] {
  return [...new Set(items)];
}

/** The built-ins, for the reference panel and the "not a built-in" hint. */
export const BUILTIN_NAMES = [
  "LENGTH", "LEFT", "RIGHT", "MID", "UCASE", "LCASE", "NUM_TO_STR", "STR_TO_NUM",
  "IS_NUM", "INT", "ROUND", "ABS", "SQRT", "CHR", "ASC", "RANDOM", "RAND", "DIV", "MOD", "EOF",
];

/** Run a parsed program. The only entry point the UI needs. */
export function execute(program: Program, options: RunOptions): RunResult {
  return new Interpreter(program, options).run();
}
