const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

console.log('开始最终补充修改...');

// ========== 1. 删除维修统计中的故障等级占比卡片（完整的卡片结构）==========
content = content.replace(
  /<div class="repair-stats-card">[\s\S]*?<h3[^>]*>故障等级占比<\/h3>[\s\S]*?<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除故障等级占比统计卡片');

// ========== 2. 删除报修弹窗中的设备状态 ==========
content = content.replace(
  /<div class="repair-report-field">\s*<label class="repair-report-label"[^>]*>\s*<span[^>]*>\*<\/span>设备状态<\/label>\s*<select[^>]*class="repair-report-input"[^>]*>[\s\S]*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除报修弹窗设备状态');

// ========== 3. 删除报修弹窗中的故障等级 ==========
content = content.replace(
  /<div class="repair-report-field">\s*<label class="repair-report-label"[^>]*>\s*<span[^>]*>\*<\/span>故障等级<\/label>\s*<select[^>]*class="repair-report-input"[^>]*>[\s\S]*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除报修弹窗故障等级');

// ========== 4. 删除文件上传中的文档密级 ==========
content = content.replace(
  /<div class="equip-file-upload-field[^"]*equip-file-upload-field--row[^"]*">\s*<label[^>]*>文档密级：<\/label>\s*<select[^>]*>[\s\S]*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除文件上传文档密级');

// ========== 5. 删除新增船舶弹窗中的设备状态 ==========
content = content.replace(
  /<div class="ship-add-field">\s*<label[^>]*>\s*<span[^>]*>\*<\/span>设备状态<\/label>\s*<select[^>]*>[\s\S]*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除新增船舶弹窗设备状态');

// ========== 6. 删除设备变更状态（整个变更状态区域）==========
// 注意：这个可能不应该删除，让我保留查询区的设备状态筛选

// ========== 7. 删除canvas故障等级占比图 ==========
content = content.replace(
  /<canvas[^>]*id="repairStatsChartLevel"[^>]*>[\s\S]*?<\/canvas>/gi,
  ''
);
console.log('✓ 删除故障等级占比canvas');

// ========== 8. 删除fault-level相关的script代码块 ==========
content = content.replace(
  /\/\/ 故障等级占比图[\s\S]*?repairStatsChartLevel[\s\S]*?\/\/[^\n]*故障等级[^\n]*/gi,
  ''
);
console.log('✓ 删除故障等级相关脚本');

// 保存修改
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✓ 最终补充修改已保存！');
console.log('文件大小:', content.length, '字符');
