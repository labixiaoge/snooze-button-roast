// Snooze Button Roast — make.fun entry.
//
// Writes one line roasting an alarm clock that rings at 6 AM on a
// Saturday morning to /output/entry.txt. The program ships the line
// itself: it reads nothing from the network, no secrets, no other files.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My alarm clock rang at 6 AM on a Saturday with the urgency of a fire drill in an empty building \u2014 buddy, the only emergency here is you.";

const OUTPUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function validate(line: string): void {
  // Gate: the line must be 1-200 characters, one line, not blank.
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validate(LINE);
mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, LINE, "utf8");
