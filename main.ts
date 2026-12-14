import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));

// Draft 2 (final): the clock testifies. Concrete counts up front
// (7:00 sharp, nine snoozes, one wall-throw), the owner's battery lie
// to the boss, and a parallel punchline — the clock survived face-up
// still ticking; the excuse did not.
const line =
  "For the record, I rang at 7:00 sharp — nine snoozes, one wall-throw, and you still blamed my battery to your boss. I landed face-up, still ticking. Your excuse didn't.";

if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error(`entry.txt line must be 1-200 non-whitespace chars, got ${line.length}`);
}

fs.mkdirSync(path.join(dir, "output"), { recursive: true });
fs.writeFileSync(path.join(dir, "output", "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${line.length} chars: ${line}`);
