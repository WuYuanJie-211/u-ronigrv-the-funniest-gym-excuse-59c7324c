// The Funniest Gym Excuse — one-line entry.
// Writes the chosen line to /output/entry.txt, byte-identical, mode 0644.
import { mkdirSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";

const LINE =
  "My calves sent a group text at 6 a.m.: 'We're on strike until further notice' — and my thighs liked the message.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, { encoding: "utf8", flag: "w" });
chmodSync(OUT_FILE, 0o644);

const back = readFileSync(OUT_FILE, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt content does not match the chosen line");
}
const bytes = Buffer.byteLength(back, "utf8");
if (bytes !== Buffer.byteLength(LINE, "utf8")) {
  throw new Error("entry.txt byte length does not match the chosen line");
}
if (back.endsWith("\n") || back.length > 160) {
  throw new Error("entry.txt must be a single line of at most 160 characters");
}
const mode = statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${OUT_FILE} (${LINE.length} chars, ${bytes} bytes, mode 644)`);
