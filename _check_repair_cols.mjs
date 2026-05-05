import fs from "node:fs";

const html = fs.readFileSync("d:/盐田国际项目/华舟海洋-设备管理原型/index.html", "utf8");
const panelMatch = html.match(/<div class="repair-panel" data-repair-panel="workorder">[\s\S]*?<\/table>/);
if (!panelMatch) {
  console.log("workorder table not found");
  process.exit(0);
}
const table = panelMatch[0];
const thCount = (table.match(/<thead>[\s\S]*?<\/thead>/)?.[0].match(/<th\b/g) || []).length;
const headers = [...(table.match(/<thead>[\s\S]*?<\/thead>/)?.[0].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g) || [])]
  .map((m) => m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());
const body = table.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0] || "";
const rows = [...body.matchAll(/<tr>[\s\S]*?<\/tr>/g)].map((m) => m[0]);
console.log("thCount=", thCount, "rows=", rows.length);
rows.forEach((r, i) => {
  const tdCount = (r.match(/<td\b/g) || []).length;
  if (tdCount !== thCount) {
    const seq = (r.match(/<td>\s*(\d+)\s*<\/td>/) || [])[1] || "?";
    console.log(`row#${i + 1} seq=${seq} tdCount=${tdCount}`);
    const cells = [...r.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map((m) =>
      m[1].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
    );
    headers.forEach((h, idx) => {
      console.log(`${idx + 1}. ${h} => ${cells[idx] ?? "[MISSING]"}`);
    });
  }
});
