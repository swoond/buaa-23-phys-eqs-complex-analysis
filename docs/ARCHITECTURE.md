# 架构

应用采用 React、TypeScript、Vite 和 pnpm。页面用 React Router 的哈希路由，静态部署和离线重载沿用同一入口。Tailwind 提供基础样式，阅读版式在应用样式表中维护。

- **教材**保存在 content，构建时通过 Vite 纳入模块。YAML 由 Zod 校验，Markdown 通过 Remark、Rehype 和 KaTeX 渲染。按课程、章和节 ID 导航，通过本地索引检索。
- **实验**由统一注册表提供参数、计算函数和说明。数学模块调用 math.js，适配层将结果转为数据向量，Plotly 绘制图形。
- **本地记录**由 Dexie 写入 IndexedDB，Zustand 维护界面状态。按课程、章和节存储，事务合并单个记录的更新。
- **离线**由 vite-plugin-pwa 生成静态资源清单和 Service Worker，公式字体和延迟加载的图表也纳入缓存。
- **本地课程包**用带版本的 JSON 包装 Markdown 和 YAML，使用同一套目录校验。导入包保存在独立的 IndexedDB 数据库。导入教材的外部图片显示为替代文字，实验只能引用已内置的注册项。
- **桌面封装**使用 Tauri 2 和单独的前端构建目录。素材由应用内置，本地学习功能与 PWA 共用。PWA 和桌面使用各自的本地数据，可手动迁移学习记录。
