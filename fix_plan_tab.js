const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

console.log('开始删除计划书/工程编制相关内容...');

// ========== 1. 删除计划书/工程编制tab ==========
content = content.replace(
  /<span[^>]*class="[^"]*repair-tab[^"]*"[^>]*data-repair-tab="applications"[^>]*>.*?计划书\/工程单编制.*?<\/span>/gi,
  ''
);
console.log('✓ 删除计划书/工程编制tab');

// ========== 2. 删除计划书/工程编制面板区域 ==========
content = content.replace(
  /<div class="repair-panel" data-repair-panel="applications" hidden>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除计划书/工程编制面板');

// ========== 3. 删除单据详情面板 ==========
content = content.replace(
  /<div class="repair-panel" data-repair-panel="plan-doc-detail" hidden>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除单据详情面板');

// ========== 4. 删除计划书/工程单相关弹窗 ==========
// 查找所有包含"repairPlan"的modal并删除
content = content.replace(
  /<div class="modal-overlay" id="repairPlan[^"]*"[^>]*>[\s\S]*?<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除计划书相关弹窗');

// ========== 5. 删除"已汇总"状态标签 ==========
content = content.replace(
  /<span[^>]*class="[^"]*repair-tag--chief[^"]*"[^>]*>已汇总<\/span>/gi,
  '<span class="repair-tag repair-tag--normal">已解决</span>'
);
console.log('✓ 修改已汇总状态为已解决');

// ========== 6. 删除"汇总生成"等汇总相关文字 ==========
content = content.replace(
  /<td>汇总生成<\/td>/gi,
  '<td>已解决</td>'
);
content = content.replace(
  /<td>汇总单.*?<\/td>/gi,
  '<td>—</td>'
);
console.log('✓ 修改汇总相关文字');

// ========== 7. 删除汇总按钮（repair-btn--summary）==========
content = content.replace(
  /<button[^>]*class="[^"]*repair-btn--summary[^"]*"[^>]*>.*?<\/button>/gi,
  ''
);
console.log('✓ 删除汇总按钮');

// ========== 8. 删除维修统计看板中的"汇总"文字 ==========
content = content.replace(
  /核心指标汇总/g,
  '核心指标统计'
);
console.log('✓ 修改统计看板文字');

// 保存修改
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✓ 计划书/工程编制相关内容已删除！');
console.log('文件大小:', content.length, '字符');
