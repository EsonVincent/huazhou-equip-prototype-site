/**
 * 设备信息页：移除「设施列表」子页签与左侧部门/位置/类别树，仅保留全宽设备列表。
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const indexPath = path.join(root, "index.html");

let s = fs.readFileSync(indexPath, "utf8");

// 1) 移除 设备列表/设施列表 子页签条
const vtabsStart = s.indexOf('<div class="equip-view-tabs"');
if (vtabsStart >= 0) {
  let depth = 0;
  let i = vtabsStart;
  const startTag = s.indexOf(">", vtabsStart);
  i = startTag + 1;
  depth = 1;
  while (i < s.length && depth > 0) {
    const nextOpen = s.indexOf("<div", i);
    const nextClose = s.indexOf("</div>", i);
    if (nextClose < 0) break;
    if (nextOpen >= 0 && nextOpen < nextClose) {
      depth++;
      i = nextOpen + 4;
    } else {
      depth--;
      i = nextClose + 6;
    }
  }
  s = s.slice(0, vtabsStart) + s.slice(i);
}

// 2) 移除 equip-list-with-sidebar … equip-list-right-col 开头，表格顶到 equip-sub-panel 下
const startSidebar = s.indexOf('<div class="equip-list-with-sidebar">');
const startRightCol = s.indexOf('<div class="equip-list-right-col">');
if (startSidebar < 0 || startRightCol < 0 || startRightCol < startSidebar) {
  console.error("sidebar markers not found", { startSidebar, startRightCol });
  process.exit(1);
}
const afterRightCol = startRightCol + '<div class="equip-list-right-col">'.length;
let j = afterRightCol;
while (j < s.length && /[\s\r\n]/.test(s[j])) j++;
s = s.slice(0, startSidebar) + s.slice(j);

// 3) pagination 之后三个 `</div>` 合并为一个（关闭 equip-sub-panel）
const facComment = "<!-- 设施列表子页签内容 -->";
let cpos = s.indexOf(facComment);
if (cpos < 0) {
  console.error("facility HTML comment not found");
  process.exit(1);
}
const head = s.slice(0, cpos);
const tail = s.slice(cpos);
const tripleEnd =
  "\n            </div>\n            </div>\n            </div>\n\n            " + facComment;
if (!head.endsWith(tripleEnd.replace(facComment, "").trimEnd())) {
  const idx = head.lastIndexOf("\n            </div>\n            </div>\n            </div>\n\n            ");
  if (idx < 0) {
    console.error("triple closing pattern before facility comment not found");
    process.exit(1);
  }
  s = s.slice(0, idx) + "\n            </div>\n\n            " + tail;
} else {
  s = head.replace(/\n            <\/div>\n            <\/div>\n            <\/div>\n\n\s*$/, "\n            </div>\n\n            ") + tail;
}

// 4) 删除设施列表 equip-sub-panel（到其结束的 </div> 为止）
const facStart = s.indexOf('<div class="equip-sub-panel" data-equip-sub-panel="facility"');
if (facStart < 0) {
  console.error("facility sub-panel not found");
  process.exit(1);
}
let depth = 0;
let k = facStart;
const openEnd = s.indexOf(">", facStart);
k = openEnd + 1;
depth = 1;
while (k < s.length && depth > 0) {
  const no = s.indexOf('<div', k);
  const nc = s.indexOf("</div>", k);
  if (nc < 0) break;
  if (no >= 0 && no < nc) {
    depth++;
    k = no + 4;
  } else {
    depth--;
    k = nc + 6;
  }
}
const before = s.slice(0, facStart);
const after = s.slice(k);
s = before.replace(/\s*$/, "\n") + after.replace(/^\s*/, "\n");

// 5) 注释
s = s.replace("<!-- 设施列表子页签内容 -->", "");
s = s.replace("<!-- 设备列表子页签内容 -->", "<!-- 设备列表 -->");

fs.writeFileSync(indexPath, s, "utf8");
console.log("OK:", indexPath);
