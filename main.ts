// Life-with-AI one-liner entry.
// Brief constraint: one original funny line about everyday life with AI
// assistants, at most 140 characters; humor first, then originality.
// Revision after the internal tournament: named the recipient ("to Mom")
// up front so the kidnapping punchline needs no setup, and swapped the
// flat "it replied so politely" for "it came back so polite".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;
const ENTRY =
  "I asked AI to make my text to Mom sound less angry; it came back so polite she asked if I'd been kidnapped.";

function validate(line: string): void {
  const problems: string[] = [];
  if (line.trim().length === 0) problems.push("entry is empty");
  if (line !== line.trim()) problems.push("entry has leading/trailing whitespace");
  if (/[\r\n]/.test(line)) problems.push("entry must be exactly one line");
  if (line.length > MAX_CHARS)
    problems.push(`entry is ${line.length} characters; limit is ${MAX_CHARS}`);
  if (problems.length > 0) throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, { encoding: "utf8" });
console.log(`Wrote ${ENTRY.length}/${MAX_CHARS} chars to ${target}`);
