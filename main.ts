// A phone at 3% battery says its last words, at most 140 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tell my charger I loved it, delete my 4,000 screenshots, and don't open the camera — I want to die with dignity, not a flash.";

function validate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) throw new Error("empty line");
  if (trimmed.length > 140) throw new Error(`line too long: ${trimmed.length}`);
  if (trimmed.includes("\n")) throw new Error("must be one line");
  if (!/charger|screenshots|camera/.test(trimmed)) throw new Error("needs phone-specific detail");
  return trimmed;
}

const entry = validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
