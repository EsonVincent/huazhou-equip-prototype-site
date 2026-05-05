const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

console.log('开始删除自修修理结束弹窗中的费用、工时、执行维修记录...');

// ========== 1. 删除执行维修记录字段 ==========
content = content.replace(
  /<div class="repair-audit-field"[^>]*>\s*<label class="repair-audit-label"[^>]*>执行维修记录.*?<\/label>\s*<textarea[^>]*>.*?<\/textarea>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除执行维修记录字段');

// ========== 2. 删除工时字段 ==========
content = content.replace(
  /<div class="repair-audit-field">\s*<label class="repair-audit-label"[^>]*>工时.*?<\/label>\s*<input[^>]*>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除工时字段');

// ========== 3. 删除费用字段 ==========
content = content.replace(
  /<div class="repair-audit-field">\s*<label class="repair-audit-label"[^>]*>费用[^<]*<\/label>\s*<input[^>]*>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除费用字段');

// 保存修改
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✓ 自修修理结束弹窗字段已删除！');
console.log('文件大小:', content.length, '字符');
