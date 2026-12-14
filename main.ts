import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { sentence } from "./sentence.ts";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

const trimmed = sentence.trimEnd();
if (trimmed !== sentence) {
  throw new Error("Sentence must not have trailing whitespace");
}
if (trimmed.length < 1 || trimmed.length > 199) {
  throw new Error(`Sentence must be 1-199 characters, got ${trimmed.length}`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, sentence + "\n", "utf8");

console.log(sentence.length);
