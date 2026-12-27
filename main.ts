const fs = require("fs");
const path = require("path");
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).find((f) => f.endsWith(".in"));
const data = fs.readFileSync(path.join(inDir, name));
const stack = new Uint8Array(1048576);
const out = [];
let depth = 0;
let ok = true;
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if (c === 10) {
    out.push(ok && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    ok = true;
  } else if (ok) {
    if (c === 40 || c === 91 || c === 123) {
      stack[depth++] = c;
    } else if (c === 41 || c === 93 || c === 125) {
      const want = c === 41 ? 40 : c - 2;
      if (depth === 0 || stack[--depth] !== want) ok = false;
    }
  }
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, name.slice(0, -3) + ".out"), out.join(""));
