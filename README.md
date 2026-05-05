# 华舟海洋 · 设备管理原型

单页应用原型，**可直接双击打开 `index.html`**（`file://`），样式与脚本已拆分为独立文件；第三方图表库使用本地 `vendor`，无需联网即可加载脚本。

## 目录说明

| 路径 | 说明 |
|------|------|
| `index.html` | 页面结构（HTML 骨架） |
| `css/main.css` | 全局与组件样式 |
| `js/main.js` | 交互与业务逻辑（原内联脚本） |
| `vendor/chart.umd.min.js` | Chart.js 4.4.1（本地副本，离线可用） |
| `assets/` | 静态资源目录；`logo-huazhou.png` 请放置于此（顶栏 Logo 引用路径） |
| `prd/screenshots/` | PRD 配图占位（SVG） |
| `PRD-设备信息管理.md` | 设备信息模块需求说明 |
| `server.ps1` | 可选：本机 HTTP 预览（已支持 css/js/png 等 MIME） |

## 本地预览方式

1. **直接打开**：资源管理器中双击 `index.html`（推荐 Chrome / Edge）。
2. **本地服务**：在项目根目录执行 `powershell -File .\server.ps1`，浏览器访问 `http://localhost:8000/`。

## 还原说明

拆分前的完整单文件备份为 `index.html.backup`（如需对照可保留，确认无误后可删除）。
