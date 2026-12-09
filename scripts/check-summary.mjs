// Prints one line per finding of the newest `hyperframes check` report, so the full JSON never has to be read.
import fs from "node:fs";
import path from "node:path";

const dir = path.resolve(process.argv[2] ?? "slide/.hyperframes/artifacts/checks");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => path.join(dir, f));
files.sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
const report = JSON.parse(fs.readFileSync(files[0], "utf8"));
const seen = new Map();
const walk = (o, where) => {
  if (!o || typeof o !== "object") return;
  if (Array.isArray(o)) return o.forEach((x) => walk(x, where));
  if (o.code && o.severity) {
    const key = `${where} ${o.severity} ${o.code}`;
    const msg = String(o.message ?? "").slice(0, 160);
    const cur = seen.get(key) ?? { n: 0, msg, at: [] };
    cur.n += 1;
    if (o.time !== undefined && cur.at.length < 6) cur.at.push(o.time);
    seen.set(key, cur);
    return;
  }
  for (const [k, v] of Object.entries(o)) walk(v, where ? `${where}/${k}` : k);
};
walk(report, "");
console.log(`ok=${report.ok} report=${path.basename(files[0])}`);
for (const [k, v] of seen) console.log(`${k} x${v.n} t=[${v.at.join(",")}] ${v.msg}`);
