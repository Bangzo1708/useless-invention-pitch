import { mkdirSync, writeFileSync } from "node:fs";

// The Useless Invention Pitch Tank — entry pitch.
// One line, 172 characters: a named fictional invention that does an
// everyday job worse, pitched to investors with confidence and quiet panic.
const PITCH: string =
  "Introducing Umbrella 2.0: it opens indoors, closes in the rain, and folds into a shape scientists call 'a mistake.' We're raising $60,000 because the first $60,000 is gone.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The bounty rules: exactly one line, at most 200 characters.
if (PITCH.includes("\n") || PITCH.length > 200) {
  throw new Error(
    `Invalid pitch: must be a single line of at most 200 characters (got ${PITCH.length}).`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, PITCH + "\n", "utf8");
