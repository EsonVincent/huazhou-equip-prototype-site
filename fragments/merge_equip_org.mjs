import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const read = (p) => fs.readFileSync(p, "utf8");

const h = read(path.join(__dirname, "equip_org_head.html"));
const me = read(path.join(__dirname, "equip_org_main_engine.html"));
const sibRaw = read(path.join(root, "_equip_org_siblings.txt"));
const sibBlock = sibRaw
  .split(/\r?\n/)
  .filter((line) => !/^\s*<!--/.test(line))
  .join("\n");
const tc = read(path.join(__dirname, "equip_org_tree_close.html"));
const d = read(path.join(__dirname, "equip_org_detail.html"));

const newPage = `${h}\n${me}\n${sibBlock}${tc}${d}`;

const idxPath = path.join(root, "index.html");
let c = read(idxPath);
const startMarker = "        <!-- 设备机构维护（初版：占位列表） -->";
const endMarker = '        <div id="page-placeholder"';
const i0 = c.indexOf(startMarker);
const i1 = c.indexOf(endMarker);
if (i0 < 0 || i1 < 0 || i1 <= i0) {
  console.error("markers not found", { i0, i1 });
  process.exit(1);
}
c = c.slice(0, i0) + newPage + "\n\n" + c.slice(i1);
fs.writeFileSync(idxPath, c, "utf8");
console.log("OK", c.length);
