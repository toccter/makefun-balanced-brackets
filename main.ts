import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((f) => f.endsWith(".in"));
const text = readFileSync(inputDir + "/" + name, "utf8");
const lines = text.split("\n");
if (lines[lines.length - 1] === "") lines.pop();
const match = { ")": "(", "]": "[", "}": "{" };
const out = [];
for (const line of lines) {
  const stack = [];
  let ok = true;
  for (const ch of line) {
    if (ch === "(" || ch === "[" || ch === "{") stack.push(ch);
    else if (ch === ")" || ch === "]" || ch === "}") {
      if (stack.pop() !== match[ch]) { ok = false; break; }
    }
  }
  if (stack.length) ok = false;
  out.push(ok ? "true" : "false");
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), out.join("\n") + "\n");
