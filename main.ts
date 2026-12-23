import { mkdirSync, writeFileSync } from "node:fs";

// A phone at 3% battery, spending its final moments with priorities.
const line =
  "At 3%, tell my charger I loved him — I'm spending my last moments ignoring your 47 open tabs and unfinished texts.";

function validate(text: string): void {
  if (text.length === 0 || text.length > 140) {
    throw new Error(`line must be 1-140 chars, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("line must be a single line");
  if (!text.includes("3%")) throw new Error("line must mention the 3% battery");
  const sentenceEnds = text.match(/[.!?]+(?=\s|$)/g) ?? [];
  if (sentenceEnds.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("line must be exactly one sentence");
  }
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
