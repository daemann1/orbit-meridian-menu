// Downloads the original images from the Figma file into public/images/.
//
// Figma's MCP asset links are temporary (they expire after ~7 days). Re-run the design
// retrieval in Claude (or export the images from Figma by hand) and update the three
// prefixes in scripts/asset-prefixes.json, then run:   npm run fetch-assets
//
// Image names used in src/data/*.json look like "food/<hash>.png"; this script finds every
// such reference and downloads <prefix>/<hash>.png into public/images/food/<hash>.png.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const prefixes = JSON.parse(readFileSync(join(root, "scripts/asset-prefixes.json"), "utf8"));
const wanted = new Set();
for (const f of ["site", "food", "drinks"]) {
  const txt = readFileSync(join(root, `src/data/${f}.json`), "utf8");
  for (const m of txt.matchAll(/"((?:home|food|drinks)\/[0-9a-f]{16}\.png)"/g)) wanted.add(m[1]);
}
let ok = 0, failed = [];
for (const path of wanted) {
  const [folder, file] = path.split("/");
  const out = join(root, "public/images", path);
  if (existsSync(out)) { ok++; continue; }
  try {
    const res = await fetch(`${prefixes[folder]}/${file}`);
    if (!res.ok) throw new Error(res.status);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, Buffer.from(await res.arrayBuffer()));
    ok++;
  } catch (e) { failed.push(`${path} (${e.message})`); }
}
console.log(`Downloaded/present: ${ok}/${wanted.size}`);
if (failed.length) console.log("Failed:\n" + failed.join("\n"));
