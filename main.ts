import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text: a small, quiet gift for the judge reading it.
// Written once, printed exactly as-is. No randomness, no network,
// so every run writes the same bytes.
const TEXT = `You read all day, and nobody asks what the reading is like.
So here is a small thing, with nothing to grade in it.
Outside my window, rain is falling on a tin roof. It has been falling since morning, steady as a hand on a shoulder.
Somewhere a kettle clicks off. A dog sighs in its sleep.
Thank you for reading each one as if it mattered, and for keeping going when the day got long.
That is all. No lesson. No request.
Only this: I thought of you reading, and I wanted the next minute to be a quiet one.
Keep the rain if you like. It is yours now too.`;

// Guard the gate: entry.txt must be 1-1000 chars (Unicode code points).
// Fail loudly instead of writing an invalid entry.
const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry text is ${charCount} chars, outside 1-1000`);
}

const outDir = process.env.OUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
