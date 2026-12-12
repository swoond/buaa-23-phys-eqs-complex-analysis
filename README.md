# MathPhys Lab

**面向buaa本科生的中文数学物理方法学习平台。**

鉴于本课程在buaa尤其是学院路过于小众宝藏，因此很难找到相关的学习资料，况且关于这门课程的一些知识，尤其是数学物理方程的知识相对难以理解，因此尝试vibe garbage构建了一个可视化平台，至少还能在学知识点的同时看看一些如bessel函数之类的函数或者方程长什么样。不过需要强调的是，由于内容过于复杂和繁多，对一些较难的、不太涉及的章节没有进行进一步优化，比较重要的章节使用了*标注。而且受制于篇幅的原因，没有办法很详细的讲清楚，所以还是以课本上的一些内容为主，本项目能帮助你的，是总结了一部分相对关键的知识点以及一些课本上写的比较长、乱的推导过程（虽然这里面本身有的部分推导也比较麻烦），之后会对其内容进行进一步优化和维护

配合课本阅读，用关键推导、基础例题和交互实验，帮助理解数学工具为什么需要、公式为什么这样推导，以及怎样把方法用到具体问题中。

内置 **13 章、54 节基础讲义与交互实验**，支持浏览器学习、PWA 离线访问和 Windows 桌面运行。

**[下载 Windows x64 安装包](https://github.com/swoond/buaa-phys-eq-complex-analysis-/releases/latest/download/MathPhys-Lab-Windows-x64-Setup.exe)** · [查看版本记录](https://github.com/swoond/buaa-phys-eq-complex-analysis-/releases)

1. 下载并双击 `MathPhys-Lab-Windows-x64-Setup.exe`。
2. 按安装向导完成安装。在完成页面保留「运行 MathPhys Lab」选项，然后点击「完成」。
3. 之后可在 Windows 开始菜单搜索 **MathPhys Lab** 打开。

安装包已包含 WebView2 离线运行时。安装和使用均无需 BAT 或命令行。目前安装包未签名，Windows 可能显示发布者提示。

## 更新日志

### 2026-12-12

- 完善第 7—9 章讲义及第 9 章补充内容。
- 改进边界问题、特征线、分离变量和轴对称模态实验及图形。
- 更新课程规范、开发路线和测试；类型检查、lint、45 项单元测试及生产构建通过。

## 功能

- **对照课本理解推导**。从问题动机出发，说明符号、适用条件和求解依据，较长的证明与参考解答可以折叠查看。
- **用实验核对结论**。调整参数，观察复函数映射、模态衰减、边界响应、本征函数正交性及特殊函数的变化。
- **查找学习内容**。按课程目录阅读，搜索章节、术语和公式，通过本节目录定位推导。
- **保存学习记录**。收藏小节、记录笔记、标记完成进度，通过 JSON 导出和恢复。
- **离线学习**。教材、公式字体与实验资源随生产构建提供；浏览器完成缓存后可离线访问，Windows 桌面版内置课程资源。
- **导入自己的课程**。使用 Markdown 与 YAML 编写教材，通过本地课程包导入平台。

界面中的 **星号（*）表示较为重要内容**。目前标注第 4、5、6 章，以及 §7.2、§8.1、§9.4、§12.1、§12.2。

## 课程内容

| 篇章 | 章节 |
| --- | --- |
| 复变函数与积分变换 | 1. 复变函数 · 2. 复变函数的积分 · 3. 幂级数展开 |
| | 4. 留数定理 · 5. 傅里叶变换 · 6. 拉普拉斯变换 |
| 数学物理方程 | 7. 数学物理定解问题 · 8. 分离变数法 |
| | 9. 二阶常微分方程级数解法与本征值问题 |
| | 10. 球函数 · 11. 柱函数 · 12. 格林函数法 · 13. 积分变换法 |

例如，可以用热杆实验观察高频模态为何衰减更快，用边界实验比较固定端、自由端与弹性支承，用积分核对本征函数的正交性，再将这些结论与课本中的分离变数法联系起来。

## 快速开始

在仓库根目录执行以下命令。需要 **Node.js 22.12 或更新版本**和 **pnpm 11**，项目声明的 pnpm 版本为 11.25.0。

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

打开终端显示的本地地址即可阅读和调试。

### 浏览器生产版

~~~sh
pnpm build
pnpm preview
~~~

首次打开后，等待界面显示「离线可用」。生产 PWA 可在 HTTPS 站点或本机回环地址下使用离线缓存。

Windows 下也可以在完成构建后运行以下命令，打开已有的浏览器产物。

~~~powershell
.\Run-MathPhys-Lab.bat web
~~~

该命令使用 127.0.0.1:4173，关闭预览服务时在终端按 Ctrl+C。

### 从源码构建 Windows 桌面版

桌面版使用 Tauri 2。构建环境需要 Rust MSVC 工具链、Visual Studio C++ Build Tools、Windows SDK 和 WebView2，并已安装前端依赖。

首次生成桌面程序时执行以下命令。

~~~sh
pnpm desktop:build --no-bundle
~~~

构建完成后，双击根目录的 **Run-MathPhys-Lab.bat** 即可启动。BAT 直接复用 src-tauri/target/release/mathphys-lab.exe，日常启动无需重新构建。

教材与界面资源嵌入桌面 EXE。修改源码或教材后，需要再次执行上述构建命令，才能在桌面程序中看到更新。从 GitHub 获取源码后，也需要先完成构建，再使用 BAT。

需要调试桌面版或生成安装包时，可分别使用以下命令。

~~~sh
pnpm desktop:dev
pnpm desktop:build
~~~

安装包输出到 src-tauri/target/release/bundle/nsis/，配置包含 WebView2 离线安装运行时。工作区 EXE 与已安装的应用分别使用各自的程序文件，更新工作区构建后可通过根目录 BAT 打开新版。

## 本地数据与离线使用

学习进度、收藏和笔记保存在本机。浏览器版使用当前站点的 IndexedDB，桌面版使用自己的应用数据。两种运行方式的学习记录分别保存，可通过「离线资源」中的 JSON 备份与恢复功能迁移。

浏览器清除站点数据会同时清除本地学习记录与缓存。需要保留记录时，可先导出备份。桌面版的应用数据配置在程序目录下的 study-data 中。

本地课程包从「课程总览」导入。课程包中的教材需要另行保留原始 JSON，学习记录备份用于保存进度、收藏和笔记。

## 技术实现

| 部分 | 使用的技术 |
| --- | --- |
| 应用界面 | React、TypeScript、Vite |
| 教材与公式 | Markdown、YAML、Remark / Rehype、KaTeX |
| 数学计算与图表 | math.js、Plotly |
| 本地数据 | IndexedDB、Dexie、Zustand |
| 浏览器离线支持 | vite-plugin-pwa、Service Worker |
| Windows 桌面封装 | Tauri 2、Rust、WebView2 |

项目采用模块化单体结构。教材、数学计算、图形渲染和学习记录各自维护，通过内容加载器与实验注册表连接。

~~~text
content/courses/     课程目录、章节元数据与 Markdown 讲义
src/app/             应用页面、导航与离线状态
src/engines/         内容加载、校验与实验注册
src/experiments/     实验计算与图表组件
src/features/        教材阅读、课程导入与学习备份
src/storage/         本地课程及学习记录
src-tauri/           Windows 桌面程序与打包配置
tests/               单元测试与端到端测试
docs/                内容、数学、实验、离线与开发规范
~~~

## 验证

在根目录执行工程检查和生产构建。

~~~sh
pnpm check
pnpm lint
pnpm test
pnpm build
~~~

端到端测试访问生产预览页面，覆盖课程导航、公式、学习记录、备份恢复及断网阅读。首次使用 Playwright 时，可以安装 Chromium 后执行测试。

~~~sh
pnpm exec playwright install chromium
pnpm test:e2e
~~~

Windows 已安装 Microsoft Edge 时，也可以在 PowerShell 中指定系统浏览器。

~~~powershell
$env:MATHPHYS_BROWSER_CHANNEL = 'msedge'
pnpm test:e2e
~~~

当前测试集包含 39 项单元测试与 9 项端到端测试，其中包括断网后逐节加载 53 节教材和 27 个实验的检查。具体覆盖范围见[测试规范](docs/TESTING_STANDARD.md)。

## 当前进展

13 章、54 节基础讲义已开放阅读，交互实验已注册。教材仍在逐节完善，正式发布前需要继续人工审校数学表述、适用条件、例题与参考资料。

浏览器生产版和 Windows 桌面版已完成本机验证。Windows 离线安装还需在未预装 WebView2 的干净目标环境中完成验收。各阶段的目标与验收条件见[开发路线](docs/ROADMAP.md)。

## 继续开发

补充教材时，在对应小节中独立维护 lesson.md 与 metadata.yaml。新增实验需要注册输入范围、计算方法、误差说明，并用已知结论验证结果。

- [教材规范](docs/CONTENT_STANDARD.md)
- [数学正确性规范](docs/MATH_STANDARD.md)
- [实验规范](docs/EXPERIMENT_STANDARD.md)
- [架构说明](docs/ARCHITECTURE.md)
- [离线规范](docs/OFFLINE_STANDARD.md)

反馈问题时，可在仓库 Issue 中提供小节编号、复现步骤，以及预期结果与实际结果。涉及数学内容时，附上具体公式、适用条件或可核查的参考出处，便于复核。

特别鸣谢：\
Minimax M4\
Kimi k3.1pro\
以及某神秘模型（
