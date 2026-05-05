import fs from "node:fs";
import { Document, Packer, Paragraph, HeadingLevel, TextRun, Table, TableRow, TableCell, WidthType } from "docx";

const DOC_FONT = "Microsoft YaHei";

function runText(text, extra = {}) {
  return new TextRun({ text, font: DOC_FONT, ...extra });
}

function makeParagraph(text, options = {}) {
  return new Paragraph({ ...options, children: [runText(text)] });
}

function normalizeHeadingNumber(text) {
  let t = String(text || "");
  // Drop top-level module title and rebase chapter numbers:
  // 4.1 -> 1, 4.1.x -> 1.x ; 4.2 -> 2, 4.2.x -> 2.x ; 4.3 -> 3 ...
  t = t.replace(/^4\.1((?:[.．]\d+)*)/, "1$1");
  t = t.replace(/^4\.2((?:[.．]\d+)*)/, "2$1");
  t = t.replace(/^4\.3((?:[.．]\d+)*)/, "3$1");
  t = t.replace(/^4((?:[.．]\d+){1,4})/, "1$1");
  t = t.replace(/^4、/, "1、");
  return t;
}

function parseTable(lines, start) {
  const rows = [];
  let i = start;
  while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
    rows.push(lines[i].trim());
    i += 1;
  }
  if (rows.length < 2) return { table: null, next: start };
  const header = rows[0].split("|").slice(1, -1).map((s) => s.trim());
  const bodyRows = rows.slice(2).map((r) => r.split("|").slice(1, -1).map((s) => s.trim()));
  const tableRows = [
    new TableRow({
      children: header.map((c) => new TableCell({
        children: [new Paragraph({ children: [runText(c, { bold: true })] })],
      })),
    }),
    ...bodyRows.map((br) => new TableRow({
      children: br.map((c) => new TableCell({
        children: [makeParagraph(c || "")],
      })),
    })),
  ];
  return {
    table: new Table({ rows: tableRows, width: { size: 100, type: WidthType.PERCENTAGE } }),
    next: i,
  };
}

function mdToDocx(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const children = [];
  let i = 0;
  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line) {
      children.push(makeParagraph(""));
      i += 1;
      continue;
    }

    if (/^\|.*\|$/.test(line) && i + 1 < lines.length && /^\|[-:\s|]+\|$/.test(lines[i + 1].trim())) {
      const { table, next } = parseTable(lines, i);
      if (table) {
        children.push(table);
        i = next;
        continue;
      }
    }

    if (line.startsWith("# ")) {
      const h = normalizeHeadingNumber(line.slice(2).trim());
      if (h === "1、设备管理模块（PC）PRD" || h === "4、设备管理模块（PC）PRD") {
        i += 1;
        continue;
      }
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [runText(h, { bold: true, size: 36 })] }));
    } else if (line.startsWith("## ")) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [runText(normalizeHeadingNumber(line.slice(3).trim()), { bold: true, size: 32 })] }));
    } else if (line.startsWith("### ")) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [runText(normalizeHeadingNumber(line.slice(4).trim()), { bold: true, size: 28 })] }));
    } else if (line.startsWith("#### ")) {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_4, children: [runText(normalizeHeadingNumber(line.slice(5).trim()), { bold: true, size: 26 })] }));
    } else if (/^\d+[、.,]\s*/.test(line) || line.startsWith("- ")) {
      // Keep numbered lines as-is so serial numbers remain explicit.
      children.push(makeParagraph(line));
    } else {
      children.push(makeParagraph(line));
    }
    i += 1;
  }
  return new Document({
    styles: {
      default: {
        document: {
          run: {
            font: DOC_FONT,
            size: 24,
          },
        },
      },
    },
    sections: [{ children }],
  });
}

async function run() {
  const input = process.argv[2];
  const output = process.argv[3];
  if (!input || !output) {
    console.error("Usage: node _md_to_docx.mjs <input.md> <output.docx>");
    process.exit(1);
  }
  const md = fs.readFileSync(input, "utf8");
  const doc = mdToDocx(md);
  const buf = await Packer.toBuffer(doc);
  fs.writeFileSync(output, buf);
  console.log(`Created: ${output}`);
}

run();
