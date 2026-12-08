// The GPS Has No Idea Where You Are — make.fun entry.
// A single joke line, spoken by a GPS unit to a driver who is completely
// lost: calm chirpy navigation voice, a confident wrong turn, and a cheerful
// reroute a moment after the missed exit. Writes exactly one line of text
// to /output/entry.txt (the gate requires 1-200 characters, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You missed your exit — no problem! In 200 metres, turn left at the cow. She has lived here for years. I have been lost since Tuesday.";

// The gate only accepts 1-200 characters of UTF-8 text, a single line, and
// not only white space. Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Entry is ${LINE.length} characters; the gate needs 1-200.`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
