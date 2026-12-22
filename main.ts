// Entry for make.fun bounty u-jackxyz72-the-mosquito-that-found-you-at-3-a-m-one-9beb0c46, entered as @0xzan.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "3:07 a.m., behind your left curtain: I bit the ankle you dangled out like room service.";
const MAX = 100;
function validate(s: string): string {
  if (!s.trim()) throw new Error("empty entry");
  if (s.length > MAX) throw new Error(`entry is ${s.length} chars, limit ${MAX}`);
  return s;
}
const entry = validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/${MAX} chars)`);
