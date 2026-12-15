// For the 9 AM call you definitely meant to attend, in spirit.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I missed the 9 AM call: my calendar and I are in a trial separation, and it kept the notifications.";

function insist(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

// Shape checks: one sentence, roomy cap, nothing exotic.
insist(excuse.length <= 180, "excuse exceeds the 180 character cap");
insist(excuse.length >= 50, "excuse is suspiciously brief");
insist(!excuse.includes("\n") && !excuse.includes("\r"), "single line only");
insist(!excuse.includes("  "), "no double spaces");
insist(/^[\x20-\x7E]+$/.test(excuse), "plain ASCII only");
insist(/[.!?]$/.test(excuse), "must end with punctuation");
insist((excuse.match(/[.!?]/g) ?? []).length === 1, "one sentence, no rambling");
insist(excuse.startsWith("Sorry I missed"), "lead with the apology, then the custody battle");
insist(!excuse.includes("\t"), "no tabs hiding in the apology");

// Content checks: believable setup, funny custody dispute.
insist(excuse.includes("9 AM call"), "name the call that was missed");
insist(excuse.includes("trial separation"), "the relationship status is the joke");
insist(excuse.includes("kept the notifications"), "someone has to take the blame");
insist(excuse.endsWith("kept the notifications."), "end on the custody ruling, no epilogue");
const dodgeList = ["alarm", "traffic", "overslept", "wifi died", "dog ate"];
for (const dodge of dodgeList) {
  insist(!excuse.toLowerCase().includes(dodge), `banned excuse: ${dodge}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDir === undefined || outputDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR must be set");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
const payload = excuse + "\n";
writeFileSync(entryPath, payload, "utf8");

// The calendar may ghost us; the file on disk may not.
const verified = readFileSync(entryPath, "utf8");
insist(verified === payload, "entry.txt is not byte-identical to the payload");
insist(verified.endsWith("\n") && !verified.endsWith("\n\n"), "exactly one trailing newline");

process.stdout.write(payload);
