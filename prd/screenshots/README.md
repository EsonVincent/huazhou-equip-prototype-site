# PRD 截图目录

本目录中的 **SVG** 为文档占位图，可在浏览器中打开查看版式。

## 替换为真实截图（推荐）

1. 本地打开原型：在 `index.html` 所在目录执行 `python -m http.server 8080` 或 `npx serve`，浏览器访问 `http://127.0.0.1:8080/index.html`。
2. 按 `PRD-设备信息管理.md` 中「页面功能与截图说明」各小节，切换到对应界面。
3. 使用浏览器或系统截图工具保存为 **PNG**，文件名与 PRD 中引用一致（如 `02-equipment-list.png`），放入本目录。
4. 将 PRD 内对应图片链接从 `.svg` 改为 `.png`（或保留 svg 作为备份）。

## 文件对照

| 文件 | 场景 |
|------|------|
| `00-app-shell.svg` | 整体布局（侧栏+主区） |
| `01-workbench.svg` | 我的工作台 |
| `02-equipment-list.svg` | 设备列表 |
| `03-equipment-facility.svg` | 设施列表 |
| `04-modal-columns.svg` | 配置列弹窗 |
| `05-modal-add-equipment.svg` | 新增/编辑设备弹窗 |
| `06-modal-equipment-detail.svg` | 设备详情弹窗 |
| `07-maintenance-page.svg` | 设备保养管理页 |
| `08-ship-info-page.svg` | 船舶信息管理页 |
