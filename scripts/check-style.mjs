// House style: no icons, emoji, pictograms or decorative symbols in any
// source file. Typographic symbols (dash, middle dot, arrows) are allowed.

import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const ROOTS = ["src", "scripts", "projects.yml", "README.md", "AGENTS.md", "CLAUDE.md"];
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B55}\u{FE0F}]/u;

async function files(path) {
  try {
    const entries = await readdir(path, { withFileTypes: true });
    const out = [];
    for (const e of entries) out.push(...(await files(join(path, e.name))));
    return out;
  } catch {
    return [path];
  }
}

const offenders = [];
for (const root of ROOTS) {
  for (const file of await files(root)) {
    const lines = (await readFile(file, "utf8")).split("\n");
    lines.forEach((line, i) => { if (EMOJI.test(line)) offenders.push(`${file}:${i + 1}`); });
  }
}
if (offenders.length) {
  console.error(`decorative symbols found:\n${offenders.join("\n")}`);
  process.exit(1);
}
console.log("house style: clean");
