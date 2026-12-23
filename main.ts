// Mosquito one-line entry, rebuilt in main session 23 Dec 2026.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const scenes = [
  "3:07 a.m.: I found the one ankle outside your blanket and filed it under room service.",
  "You hid under the blanket; your left ankle stayed out like it had signed the guest book.",
];
const entry = scenes[0];
if (entry.length > 100) throw new Error("too long");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), entry + "\n");
console.log(entry);
