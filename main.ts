import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function swapPairs(text: string): string {
  return text.split("\n").map((line) => {
    const characters = [...line];
    for (let i = 0; i + 1 < characters.length; i += 2) {
      [characters[i], characters[i + 1]] = [characters[i + 1], characters[i]];
    }
    return characters.join("");
  }).join("\n");
}

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(output, { recursive: true });
for (const name of readdirSync(input)) {
  if (name.endsWith(".in")) {
    const text = readFileSync(join(input, name), "utf8");
    writeFileSync(join(output, name.slice(0, -3) + ".out"), swapPairs(text));
  }
}
