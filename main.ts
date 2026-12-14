// Life-with-AI one-liner entry, second revision.
//
// The tournament winner stays word for word; this revision rebuilds how
// the line is composed and checked. The joke is two beats: the setup
// (asking AI to soften a text to Mom) and the punchline (so polite she
// suspected a kidnapping). Composing from named beats makes the turn
// explicit, and the read-back check proves entry.txt on disk is exactly
// the validated line, not just what we meant to write.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const SETUP = "I asked AI to make my text to Mom sound less angry";
const PUNCHLINE = "it came back so polite she asked if I'd been kidnapped.";
const ENTRY = `${SETUP}; ${PUNCHLINE}`;

function validate(line: string): void {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("entry is empty");
  if (line !== line.trim()) problems.push("entry has leading/trailing whitespace");
  if (/[\r\n]/.test(line)) problems.push("entry must be exactly one line");
  if (!line.includes(";")) problems.push("entry lost its two-beat turn");
  if (line.length > MAX_CHARS)
    problems.push(`entry is ${line.length} characters; limit is ${MAX_CHARS}`);
  if (problems.length > 0) throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, { encoding: "utf8" });

const written = readFileSync(target, "utf8");
if (written !== ENTRY)
  throw new Error("read-back mismatch: entry.txt differs from the validated line");

console.log(`Wrote ${ENTRY.length}/${MAX_CHARS} chars to ${target} (read-back verified)`);
