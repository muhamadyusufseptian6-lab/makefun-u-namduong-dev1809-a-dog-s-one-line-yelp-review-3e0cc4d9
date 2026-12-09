import fs from "node:fs";
import path from "node:path";

// A Dog's One-Line Yelp Review — entry program (kit: program/v1, node22).
// Writes one dog-written Yelp review to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Kit gate (RULES.txt, authoritative): UTF-8, 1-200 characters, not only
// whitespace. Stdlib only, deterministic, no network.
const ENTRY =
  "Five stars. Dinner arrives at 6 p.m., I hear the crunch before I taste it. I inhale it in 11 seconds. The chef gets 5 stars. The crunch gets 1.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside kit gate 1-200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, ENTRY, "utf8");

// Read-back self-check: the file on disk must be exactly the gated line.
const written = fs.readFileSync(outFile, "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: entry.txt differs from ENTRY");
}
if (written.length < 1 || written.length > 200 || written.trim().length === 0) {
  throw new Error("read-back failed the kit gate 1-200 characters");
}
