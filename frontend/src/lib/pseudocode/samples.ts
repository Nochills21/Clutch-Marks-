// Worked examples for the pseudocode lab, one pair per qualification.
//
// Every sample is a program a student would be marked on writing, not a language
// demo: a band tally, a linear search, a record array with a total, a sort with a
// BYREF swap, and two file programs. Each one is exercised by the test suite, so
// a sample that stops running fails the build rather than sitting on the page
// teaching something that does not work.
import type { Level } from "./types";

export interface Sample {
  id: string;
  level: Level;
  title: string;
  blurb: string;
  /** Prefilled INPUT values, so Run works without the student typing anything. */
  inputs?: string[];
  /** Files that exist before the program runs (A2). */
  files?: Record<string, string[]>;
  code: string;
}

export const SAMPLES: Sample[] = [
  {
    id: "igcse-band-tally",
    level: "igcse",
    title: "Count marks into bands",
    blurb: "Array, FOR loop and CASE with ranges — the shape of a Paper 2 algorithm question.",
    inputs: ["82", "64", "51", "38", "91", "70", "49", "55"],
    code: `// Read eight marks and count how many fall in each band.
DECLARE marks : ARRAY[1:8] OF INTEGER
DECLARE i : INTEGER
DECLARE distinctions : INTEGER
DECLARE passes : INTEGER
DECLARE fails : INTEGER

distinctions <- 0
passes <- 0
fails <- 0

FOR i <- 1 TO 8
    OUTPUT "Enter mark ", i
    INPUT marks[i]
NEXT i

FOR i <- 1 TO 8
    CASE OF marks[i]
        70 TO 100 : distinctions <- distinctions + 1
        50 TO 69 : passes <- passes + 1
        OTHERWISE : fails <- fails + 1
    ENDCASE
NEXT i

OUTPUT "Distinctions: ", distinctions
OUTPUT "Passes: ", passes
OUTPUT "Fails: ", fails
`,
  },
  {
    id: "igcse-linear-search",
    level: "igcse",
    title: "Linear search in a function",
    blurb: "A function with an array parameter, returning the position or −1.",
    inputs: ["51"],
    code: `// Find a value in a list. Returns the position, or -1 when it is not there.
FUNCTION LinearSearch(wanted : INTEGER, numbers : ARRAY[1:6] OF INTEGER) RETURNS INTEGER
    DECLARE i : INTEGER
    FOR i <- 1 TO 6
        IF numbers[i] = wanted THEN
            RETURN i
        ENDIF
    NEXT i
    RETURN -1
ENDFUNCTION

DECLARE numbers : ARRAY[1:6] OF INTEGER
DECLARE position : INTEGER
DECLARE wanted : INTEGER

numbers[1] <- 14
numbers[2] <- 27
numbers[3] <- 51
numbers[4] <- 8
numbers[5] <- 63
numbers[6] <- 39

OUTPUT "Which number are you looking for?"
INPUT wanted
position <- LinearSearch(wanted, numbers)

IF position = -1 THEN
    OUTPUT wanted, " is not in the list"
ELSE
    OUTPUT wanted, " is at position ", position
ENDIF

// The function takes the array by value, so this still prints 14.
OUTPUT "First item is still ", numbers[1]
`,
  },
  {
    id: "as-record-total",
    level: "as",
    title: "Records in an array",
    blurb: "TYPE … ENDTYPE, an array of records, and a total read field by field.",
    code: `// Three students, stored as records, totalled with a field access in the loop.
TYPE Student
    DECLARE Name : STRING
    DECLARE Score : INTEGER
ENDTYPE

DECLARE class : ARRAY[1:3] OF Student
DECLARE i : INTEGER
DECLARE total : INTEGER

class[1].Name <- "Amara"
class[1].Score <- 68
class[2].Name <- "Ben"
class[2].Score <- 74
class[3].Name <- "Chen"
class[3].Score <- 59

total <- 0
FOR i <- 1 TO 3
    OUTPUT class[i].Name, " scored ", class[i].Score
    total <- total + class[i].Score
NEXT i

OUTPUT "Mean score: ", total / 3
`,
  },
  {
    id: "as-bubble-sort",
    level: "as",
    title: "Bubble sort with a BYREF swap",
    blurb: "Pass-by-reference, nested loops and an in-place sort — the classic 9618 question.",
    inputs: [],
    code: `// Swap two values in place: BYREF means the caller's variables change.
PROCEDURE Swap(BYREF a : INTEGER, BYREF b : INTEGER)
    DECLARE temp : INTEGER
    temp <- a
    a <- b
    b <- temp
ENDPROCEDURE

DECLARE numbers : ARRAY[1:5] OF INTEGER
DECLARE i : INTEGER
DECLARE j : INTEGER
DECLARE swapped : BOOLEAN

numbers[1] <- 42
numbers[2] <- 7
numbers[3] <- 19
numbers[4] <- 88
numbers[5] <- 3

FOR i <- 1 TO 4
    swapped <- FALSE
    FOR j <- 1 TO 5 - i
        IF numbers[j] > numbers[j + 1] THEN
            Swap(numbers[j], numbers[j + 1])
            swapped <- TRUE
        ENDIF
    NEXT j
    IF NOT swapped THEN
        OUTPUT "Finished early after pass ", i
    ENDIF
NEXT i

OUTPUT "Sorted:"
FOR i <- 1 TO 5
    OUTPUT numbers[i]
NEXT i
`,
  },
  {
    id: "a2-file-report",
    level: "a2",
    title: "Read a file and report on it",
    blurb: "OPENFILE, EOF, READFILE and CLOSEFILE over a file supplied in the Files panel.",
    files: {
      "responses.txt": [
        "The lesson was clear and the examples helped",
        "Good",
        "I would like more practice questions on file handling",
        "Fine",
      ],
    },
    code: `// Read every line of the file, counting them and keeping the longest.
DECLARE line : STRING
DECLARE longest : STRING
DECLARE count : INTEGER

count <- 0
longest <- ""

OPENFILE "responses.txt" FOR READ
WHILE NOT EOF("responses.txt") DO
    READFILE "responses.txt", line
    count <- count + 1
    IF LENGTH(line) > LENGTH(longest) THEN
        longest <- line
    ENDIF
ENDWHILE
CLOSEFILE "responses.txt"

OUTPUT count, " responses read"
OUTPUT "Longest response: ", longest
`,
  },
  {
    id: "a2-write-then-read",
    level: "a2",
    title: "Write a file, then read it back",
    blurb: "FOR WRITE followed by FOR READ — the two-file-mode question in one program.",
    code: `// Write the first five squares to a file, then read the file back.
DECLARE i : INTEGER
DECLARE line : STRING

OPENFILE "squares.txt" FOR WRITE
FOR i <- 1 TO 5
    WRITEFILE "squares.txt", "Square of ", i, " is ", i * i
NEXT i
CLOSEFILE "squares.txt"

OPENFILE "squares.txt" FOR READ
WHILE NOT EOF("squares.txt") DO
    READFILE "squares.txt", line
    OUTPUT line
ENDWHILE
CLOSEFILE "squares.txt"
`,
  },
  {
    id: "igcse-validation-loop",
    level: "igcse",
    title: "Validate input with REPEAT",
    blurb: "A post-condition loop that will not accept a bad value — the standard 0478 input-validation answer.",
    inputs: ["150", "-3", "72"],
    code: `// Keep asking until the mark is a whole number from 0 to 100.
DECLARE mark : INTEGER
DECLARE valid : BOOLEAN

valid <- FALSE
REPEAT
    OUTPUT "Enter a mark from 0 to 100"
    INPUT mark
    IF mark >= 0 AND mark <= 100 THEN
        valid <- TRUE
    ELSE
        OUTPUT "That is not a mark in range - try again"
    ENDIF
UNTIL valid

OUTPUT "Accepted mark: ", mark
// REPEAT is the right loop here: the question must be asked at least once.
`,
  },
  {
    id: "igcse-string-handling",
    level: "igcse",
    title: "Initials from a name",
    blurb: "LENGTH, LEFT, MID and UCASE over one string, plus a check before using them.",
    inputs: ["Amara Okonkwo"],
    code: `// Read a full name and report on it with the string functions.
DECLARE fullName : STRING
DECLARE firstInitial : STRING
DECLARE surname : STRING

OUTPUT "Enter your full name"
INPUT fullName

firstInitial <- UCASE(LEFT(fullName, 1))

// Everything after the space is the surname. Find the space first.
DECLARE i : INTEGER
DECLARE spaceAt : INTEGER
spaceAt <- 0
FOR i <- 1 TO LENGTH(fullName)
    IF MID(fullName, i, 1) = " " THEN
        spaceAt <- i
    ENDIF
NEXT i

IF spaceAt = 0 THEN
    OUTPUT "Please give a first name and a surname"
ELSE
    surname <- MID(fullName, spaceAt + 1, LENGTH(fullName) - spaceAt)
    OUTPUT "Initial: ", firstInitial
    OUTPUT "Surname: ", surname
    OUTPUT "Shouted: ", UCASE(surname)
ENDIF
`,
  },
  {
    id: "as-grid-totals",
    level: "as",
    title: "Two-dimensional array totals",
    blurb: "A [1:3, 1:3] grid, nested loops and a per-row total — the 9618 array-of-arrays question.",
    code: `// Build a 3 by 3 grid, then total it row by row.
DECLARE grid : ARRAY[1:3, 1:3] OF INTEGER
DECLARE row : INTEGER
DECLARE column : INTEGER
DECLARE rowTotal : INTEGER
DECLARE total : INTEGER

FOR row <- 1 TO 3
    FOR column <- 1 TO 3
        grid[row, column] <- row * 10 + column
    NEXT column
NEXT row

total <- 0
FOR row <- 1 TO 3
    rowTotal <- 0
    FOR column <- 1 TO 3
        rowTotal <- rowTotal + grid[row, column]
    NEXT column
    OUTPUT "Row ", row, " totals ", rowTotal
    total <- total + rowTotal
NEXT row

OUTPUT "Grid total: ", total
`,
  },
];

/** The samples for a level, in the order the page lists them. */
export function samplesForLevel(level: Level): Sample[] {
  return SAMPLES.filter((sample) => sample.level === level);
}
