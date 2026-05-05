import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const idxPath = path.join(root, "index.html");
const lines = fs.readFileSync(idxPath, "utf8").split(/\r?\n/);

const startIdx = lines.findIndex((l) => l.includes('id="equipDetailPage"'));
const maintIdx = lines.findIndex((l) => l.includes('id="page-maintenance-info"'));
if (startIdx < 0 || maintIdx < 0) {
  console.error("lines not found", { startIdx, maintIdx });
  process.exit(1);
}

const detailEndIdx = maintIdx - 3;
const closeListIdx = maintIdx - 2;
if (detailEndIdx <= startIdx || closeListIdx !== detailEndIdx + 1) {
  console.error("unexpected layout", { startIdx, detailEndIdx, closeListIdx, maintIdx });
  process.exit(1);
}

const before = lines.slice(0, startIdx);
const detailBlock = lines.slice(startIdx, detailEndIdx + 1);
const closeListLine = lines[closeListIdx];
const tail = lines.slice(closeListIdx + 1);

const merged = [...before, closeListLine, "", ...detailBlock, ...tail].join("\n");
fs.writeFileSync(idxPath, merged, "utf8");
console.log("OK moved equipDetailPage");
