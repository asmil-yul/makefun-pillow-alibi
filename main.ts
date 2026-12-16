// The pillow pleads not guilty with its own soft logic: a
// 3 a.m. life-raft hug read, to a pillow, as a joint sick day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Not guilty: you clung to me like a life raft at 3 a.m., so I naturally assumed we were both calling in sick.";

const fitsGate = text.length >= 1 && text.length <= 160 && !text.includes("\n");
if (!fitsGate) throw new Error(`one line of 1-160 characters required, got ${text.length}`);

// Honour the harness output directory when one is provided;
// the gate above keeps the entry at one line of 1-160 chars.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
console.log(text);
