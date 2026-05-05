import fs from "fs";
const p = new URL("./index.html", import.meta.url);
let lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
// Line numbers 744-975 (1-based) -> indices 743..974
const block = lines.slice(743, 975);
lines = lines.slice(0, 743).concat(lines.slice(975));
// After cut: equipListPage should end with "        </div>" then "        </div>" for page-equipment-info
let insertIdx = -1;
for (let i = 0; i < lines.length - 1; i++) {
  if (lines[i] === "        </div>" && lines[i + 1] === "        </div>") {
    const ctx = lines.slice(Math.max(0, i - 30), i + 1).join("\n");
    if (ctx.includes("equipFacilityTotalHint") && ctx.includes("page-maintenance-info") === false) {
      insertIdx = i;
      break;
    }
  }
}
if (insertIdx === -1) {
  for (let i = 0; i < lines.length - 1; i++) {
    if (lines[i] === "        </div>" && lines[i + 1] === "        </div>") {
      insertIdx = i;
      break;
    }
  }
}
if (insertIdx === -1) {
  console.error("Could not find insert point");
  process.exit(1);
}
const out = lines.slice(0, insertIdx + 1).concat([""], block, [""], lines.slice(insertIdx + 1));
fs.writeFileSync(p, out.join("\n").replace(/\n+$/, "\n"), "utf8");
console.log("Inserted after line", insertIdx + 1, "block lines", block.length);
