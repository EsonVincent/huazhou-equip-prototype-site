import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const idxPath = path.join(root, "index.html");
let s = fs.readFileSync(idxPath, "utf8");

const modalStart =
  "\n            <div class=\"equip-detail-panel\" data-modal-detail-panel=\"related\" hidden>";
const footerMarker = "\n      <div class=\"modal-footer\">";
const idxModal = s.indexOf(modalStart);
const idxFooter = s.indexOf(footerMarker, idxModal);
if (idxModal < 0 || idxFooter < 0) throw new Error("modal markers missing");

const closeBeforeMain = "\n          </div>\n        </div>\n      </div>";
const idxClose = s.lastIndexOf(closeBeforeMain, idxFooter);
if (idxClose < 0 || idxClose <= idxModal) throw new Error("modal close not found");

const fourPanelsRaw = s.slice(idxModal + 1, idxClose).trimEnd() + "\n";

function addIndent(block, spaces) {
  const pad = " ".repeat(spaces);
  return block
    .split("\n")
    .map((line) => (line.length ? pad + line : line))
    .join("\n");
}

const fourPanelsPage = addIndent(fourPanelsRaw, 4);

const pageStart =
  "\n                <div class=\"equip-detail-panel\" data-modal-detail-panel=\"related\" hidden>";
const pageEndMarker =
  "\n              </div>\n\n            </div>\n          </div>\n\n        <div id=\"page-maintenance-info\"";
const ps = s.indexOf(pageStart);
const pe = s.indexOf(pageEndMarker, ps);
if (ps < 0 || pe < 0) throw new Error("page markers missing");

const before = s.slice(0, ps + 1);
const after = s.slice(pe);
const pageMerged = before + fourPanelsPage + after;

const idxModal2 = pageMerged.indexOf(modalStart);
const idxFooter2 = pageMerged.indexOf(footerMarker, idxModal2);
const idxClose2 = pageMerged.lastIndexOf(closeBeforeMain, idxFooter2);
if (idxModal2 < 0 || idxClose2 < 0) throw new Error("modal region lost after page merge");

const modalMerged = pageMerged.slice(0, idxModal2 + 1) + pageMerged.slice(idxClose2);

fs.writeFileSync(idxPath, modalMerged, "utf8");
console.log("OK synced four panels; removed duplicate from modal");
