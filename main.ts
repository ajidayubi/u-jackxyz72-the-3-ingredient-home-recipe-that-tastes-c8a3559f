import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";

// The entry: one line, 157 characters. Three cheap ingredients — spaghetti,
// Pecorino Romano, black pepper — and the one trick that makes it taste
// expensive: emulsifying with hot starchy pasta water until the sauce
// turns to silk.
const LINE =
  "Toss al dente spaghetti with finely grated Pecorino Romano and cracked black pepper, loosening it with hot starchy pasta water until the sauce turns to silk.";

const OUT = "/output/entry.txt";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
// Write to a temp file first, then rename into place, so a crash mid-write
// can never leave a half-written entry.txt behind for the grader to read.
const TMP = "/output/.entry.txt.tmp";
writeFileSync(TMP, LINE, "utf8");
renameSync(TMP, OUT);

// Read back and refuse to finish unless the bytes on disk are exactly the
// validated line — a truncated or altered write must fail loudly, not ship.
const written = readFileSync(OUT, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${written.length} characters to ${OUT}`);
