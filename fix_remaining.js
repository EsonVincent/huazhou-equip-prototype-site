const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(filePath, 'utf-8');

console.log('开始补充修改...');
console.log('当前文件大小:', content.length, '字符');

// ========== 1. 删除所有设备状态相关字段（除了查询筛选区保留）==========

// 1.1 删除详情页中的设备状态字段
content = content.replace(
  /<td class="label">设备状态<\/td>\s*<td><span[^>]*><\/span><\/td>/gi,
  ''
);
console.log('✓ 删除详情页设备状态字段');

// 1.2 删除报修弹窗中的设备状态字段
content = content.replace(
  /<label class="repair-report-label"[^>]*>\s*<span[^>]*>\*<\/span>设备状态<\/label>\s*<select[^>]*>.*?<\/select>/gi,
  ''
);
console.log('✓ 删除报修弹窗设备状态字段');

// 1.3 删除表格中的设备状态列（除了查询区）
content = content.replace(
  /<th[^>]*>\s*设备状态\s*<span[^>]*>⇅<\/span>\s*<\/th>/gi,
  ''
);
console.log('✓ 删除列表设备状态表头');

// 1.4 删除设备机构维护中的设备状态字段
content = content.replace(
  /<div class="equip-org-field">\s*<label[^>]*>设备状态<\/label>\s*<input[^>]*>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除设备机构维护设备状态字段');

// 1.5 删除拖轮详情中的设备状态
content = content.replace(
  /<div class="equip-detail-tug-field">\s*<label[^>]*>设备状态<\/label>\s*<div[^>]*>.*?<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除拖轮详情设备状态字段');

// 1.6 删除维修报修列表中的设备状态列
content = content.replace(
  /<th>设备状态<\/th>/gi,
  ''
);
console.log('✓ 删除维修列表设备状态表头');

// 1.7 删除配置列中的设备状态选项
content = content.replace(
  /<tr data-col-key="devStatus"[^>]*>.*?<\/tr>/gi,
  ''
);
console.log('✓ 删除配置列设备状态选项');

// 1.8 删除新增船舶弹窗中的设备状态
content = content.replace(
  /<div class="ship-add-field">\s*<label[^>]*>\s*<span[^>]*>\*<\/span>设备状态<\/label>\s*<select[^>]*>.*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除新增船舶弹窗设备状态');

// 1.9 删除详情弹窗中的设备状态
content = content.replace(
  /<td class="label">设备状态<\/td>\s*<td><span id="equipModalDetailDevStatus"><\/span><\/td>/gi,
  ''
);
console.log('✓ 删除详情弹窗设备状态');

// 1.10 删除维修详情中的设备状态
content = content.replace(
  /<div class="repair-detail-kv">\s*<span class="repair-detail-lbl">设备状态<\/span>\s*<span[^>]*>.*?<\/span>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除维修详情设备状态');

// ========== 2. 删除故障等级相关字段 ==========

// 2.1 删除筛选区的故障等级
content = content.replace(
  /<label class="stock-adv-field"><span class="stock-adv-label">故障等级<\/span>\s*<select[^>]*>.*?<\/select><\/label>/gi,
  ''
);
console.log('✓ 删除筛选区故障等级');

// 2.2 删除列表中的故障等级表头
content = content.replace(
  /<th[^>]*>\s*故障等级\s*<span[^>]*>⇅<\/span>\s*<\/th>/gi,
  ''
);
console.log('✓ 删除列表故障等级表头');

// 2.3 删除报修弹窗中的故障等级
content = content.replace(
  /<label class="repair-report-label"[^>]*>\s*<span[^>]*>\*<\/span>故障等级<\/label>\s*<select[^>]*>.*?<\/select>/gi,
  ''
);
console.log('✓ 删除报修弹窗故障等级');

// 2.4 删除维修详情中的故障等级
content = content.replace(
  /<div class="repair-detail-kv">\s*<span class="repair-detail-lbl">故障等级<\/span>\s*<span[^>]*>.*?<\/span>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除维修详情故障等级');

// 2.5 删除故障等级占比统计卡片
content = content.replace(
  /<div class="repair-stats-card">\s*<div class="repair-stats-card-head">\s*<h3[^>]*>故障等级占比<\/h3>.*?<\/div>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除故障等级占比统计卡片');

// 2.6 删除维修报修列表中的故障等级
content = content.replace(
  /<th>故障等级<\/th>/gi,
  ''
);
console.log('✓ 删除维修报修列表故障等级');

// ========== 3. 删除故障原因相关字段 ==========

// 3.1 删除列表中的故障原因表头
content = content.replace(
  /<th[^>]*>\s*故障原因\s*<span[^>]*>⇅<\/span>\s*<\/th>/gi,
  ''
);
content = content.replace(
  /<th>故障原因<\/th>/gi,
  ''
);
console.log('✓ 删除故障原因表头');

// 3.2 删除报修弹窗中的故障原因
content = content.replace(
  /<div class="equip-modal-repair-list-field">\s*<span[^>]*>故障原因<\/span>\s*<select[^>]*>.*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除报修弹窗故障原因');

// ========== 4. 删除预防措施相关字段 ==========
content = content.replace(
  /<th[^>]*>\s*预防措施\s*<span[^>]*>⇅<\/span>\s*<\/th>/gi,
  ''
);
content = content.replace(
  /<th>预防措施<\/th>/gi,
  ''
);
console.log('✓ 删除预防措施表头');

// ========== 5. 删除处理内容相关字段 ==========
content = content.replace(
  /<th[^>]*>\s*处理内容\s*<span[^>]*>⇅<\/span>\s*<\/th>/gi,
  ''
);
content = content.replace(
  /<th>处理内容<\/th>/gi,
  ''
);
console.log('✓ 删除处理内容表头');

// ========== 6. 删除IMO号相关数据 ==========
// 删除表格中的IMO数据行
content = content.replace(
  /<td>IMO\d+<\/td>/gi,
  '<td>—</td>'
);
console.log('✓ 清空IMO号数据');

// ========== 7. 删除文档密级相关字段 ==========

// 7.1 删除文件上传中的文档密级
content = content.replace(
  /<div class="equip-file-upload-field[^"]*">\s*<label[^>]*>文档密级：<\/label>\s*<select[^>]*>.*?<\/select>\s*<\/div>/gi,
  ''
);
console.log('✓ 删除文件上传文档密级');

// 7.2 删除新增船舶弹窗中的文档密级表头
content = content.replace(
  /<th>文档密级<\/th>/gi,
  ''
);
console.log('✓ 删除新增船舶弹窗文档密级表头');

// ========== 8. 保存修改 ==========
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✓ 补充修改已保存！');
console.log('文件大小:', content.length, '字符');
