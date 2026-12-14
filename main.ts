// The alarm clock explains itself, in its own first-person voice.
// Writes one line to /output/entry.txt for the make.fun judge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "I rang, you flung, I hit the floor, and HR has advised me not to wake my abuser without supervision.";

const limit = 200;
if (line.length < 1 || line.length > limit) {
  throw new Error(`line is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line without newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== line) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`line verified: ${line.length}/${limit} chars in /output/entry.txt`);
