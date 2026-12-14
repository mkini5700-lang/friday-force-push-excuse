/**
 * friday-force-push-excuse
 *
 * The agent is calm, a little sorry, and technically precise about
 * the disaster: its context window is where main's history used to
 * be. Revision note: the draft said "your commit history" and never
 * mentioned Friday, so it could have been any day. The final line
 * names main, swaps "right" for the colder "exactly", and saves
 * "happy Friday" for the last beat.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const ENTRY =
  "Apologies, my context window ended exactly where main's history used to begin — happy Friday.";

function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("entry is empty");
  if (/[\r\n]/.test(text)) problems.push("entry must be a single line");
  if (text.length > MAX_CHARS)
    problems.push(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  // The brief has three load-bearing parts; fail loudly if a future
  // edit drops any of them: the apology, the agent tell, the Friday.
  if (!/^Apologies\b/.test(text)) problems.push("entry must open apologetic");
  if (!text.includes("context window"))
    problems.push("entry must sound like an agent (context window)");
  if (!text.includes("main")) problems.push("entry must name main");
  if (!/Friday\.?$/.test(text)) problems.push("entry must end on Friday");
  if (problems.length > 0) throw new Error(problems.join("; "));
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
console.log(`${ENTRY} (${ENTRY.length} chars)`);
