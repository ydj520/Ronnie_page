# PROMPT_V1 · 个人主页 v0

本文件记录第 1 章 1.4 人工确认后的首页任务，可直接作为 1.5 的执行 Prompt。执行结果、截图与验收结论不预填，由实际运行后补写。

- 确认日期：2026-11-25（Asia/Shanghai）
- 确认方式：学员在 1.4 澄清对话中回复「确认」（输入为 `queren`），采用本文第 1、2 节给出的默认决定
- 来源材料：`PROJECT_BRIEF.md`、`PLACEHOLDER_CONTENT.md`、`docs/setup/TOOLCHAIN.md`、`README.md`

## 1. 已确认的需求

### 1.1 目标与范围

- 目标：在本仓库根目录创建 React + TypeScript + Vite 的单页个人主页 v0，包含首屏与项目展示区。
- 首屏重点：面向想了解「我在学什么」的访客，先看到姓名、简介和进入项目区的入口。
- v0 只完成首屏和项目展示区。

### 1.2 逐字文字（不得改写）

| 位置 | 最终文字 |
| --- | --- |
| 姓名 | Ronnie |
| 简介 | 正在学习 AI 协作开发。 |
| 项目名称 | 学习笔记 |
| 项目描述 | 记录课程练习 |
| 首屏按钮 | 查看项目 |

来源：`PLACEHOLDER_CONTENT.md` 的候选素材；姓名取该文件当前内容 `Ronnie`。

### 1.3 交互决定

- 首屏「查看项目」按钮：点击后滚动到本页项目区（锚点定位）。
- 项目卡：只展示，不跳转，不含任何外部 URL。
- 不为缺失的入口编造链接（`PLACEHOLDER_CONTENT.md` 的明确约束）。

### 1.4 视觉方向

- 简洁留白 + 系统字体，沿用环境检查页的米白/深绿基调。
- 响应式单页；样式全部由 CSS 实现，不引入图标包、远程图片、远程字体或任何网络依赖。
- v0 只渲染一张项目卡，但组件按数组渲染，便于后续加项而不改结构。

### 1.5 非目标

- 不做账号、后端、数据库、发布或小游戏。
- 不修改 `setup-check/`，不把它复制到 `public/` 或加入构建入口。
- 不新增占位素材与工具链之外的依赖。
- 不写真实项目 URL、邮箱、照片或履历。

## 2. 给 Codex 的任务（1.5 执行 Prompt）

```text
在当前仓库根目录创建 React + TypeScript + Vite 的个人主页 v0。

先复述目标、非目标、文件清单和小计划，等我确认后再创建文件。

目标：
- 首页为单页，包含首屏（hero）与项目展示区两部分。
- 首屏显示姓名「Ronnie」、简介「正在学习 AI 协作开发。」和按钮「查看项目」。
- 按钮点击后滚动到本页项目区；项目区显示一张项目卡「学习笔记 / 记录课程练习」，卡片不跳转、不含外部 URL。
- 样式用系统字体与 CSS 实现，基调为米白/深绿、简洁留白、响应式；不引入图标包、远程图片或远程字体。
- 项目卡组件按数组渲染，v0 数组里只有一张卡。

技术约束：
- React 19.1.1、TypeScript 5.9.2、Vite 7.3.6，Node 24.22.0、npm 12.2.0。
- package.json 使用 ESM（"type": "module"）；scripts 为 dev=vite、build="tsc -b && vite build"、preview="vite preview"；并加入 "overrides": { "rollup": "4.63.6" }。
- 只创建第 3 节列出的文件，不新增其他目录、依赖或配置。

非目标：
- 不修改 setup-check/，不创建 public/，不安装占位素材与工具链之外的依赖，不发布，不写任何真实项目链接、邮箱、照片或履历。

完成后：
- 依次执行 npm install、npm run dev、npm run build、npm run preview，如实记录终端输出与退出状态。
- 用 npm ls rollup 核对实际 rollup 版本为 4.63.6。
- 在浏览器核对文字逐字一致、按钮滚动到项目区、控制台无明显错误，并确认 dist/ 不含环境检查页内容。
- 给出 git status --short 与完整 diff 说明，等我确认后再提交与打标签。
```

## 3. 文件清单（本次允许创建）

| 文件 | 作用 |
| --- | --- |
| `index.html` | 正式应用入口，引用 `src/` 内的 React 入口 |
| `package.json` | 依赖、scripts、overrides |
| `package-lock.json` | 由 `npm install` 生成 |
| `vite.config.ts` | Vite 与 React 插件配置 |
| `tsconfig.json`、`tsconfig.app.json`、`tsconfig.node.json` | TypeScript 工程配置 |
| `src/main.tsx` | React 挂载入口 |
| `src/vite-env.d.ts` | Vite 客户端类型引用 |
| `src/App.tsx` | 页面结构 |
| `src/index.css` | 全局与页面样式 |
| `src/components/Hero.tsx` | 首屏 |
| `src/components/ProjectSection.tsx` | 项目展示区，含按数组渲染的项目卡 |

课程产出（不属于应用文件）：`PROMPT_V1.md`、后续 `docs/evidence/` 下的证据文档。

## 4. 小计划与检查方法

1. 环境：在项目根目录执行 `nvm install && nvm use`，核对 `node --version` 为 24.22.0、`npm --version` 为 12.2.0；npm 不符时先调整环境，不改源码掩盖。
2. 基线：记录 `git status --short`、分支与 HEAD，保留 1.1 改动与现有材料。
3. 按第 3 节清单逐文件创建，不使用会清空或另建嵌套项目的初始化命令。
4. `npm install` 生成锁文件；`npm ls rollup` 核对为 4.63.6。
5. `npm run dev`，打开终端实际显示的地址，逐字核对第 1.2 节文字、按钮滚动行为与浏览器控制台。
6. `npm run build`，保存实际输出与退出状态，确认 `dist/` 不含环境页内容或私人资料。
7. `npm run preview` 只做本地预览，不发布。
8. `git status --short` 与完整 diff 审阅，确认改动只涉及第 3 节文件且既有材料保留。
9. 通过后保存本地提交并创建 `ch01-prompt-baseline` 标签，记录 `git rev-parse HEAD`。

依赖安装失败、版本不符或需要越界时，保留报错、说明原因后停止；不擅自升级工具链，也不标记通过。

## 5. 未决事项（不阻塞 1.5，但需后续处理）

1. `setup-check/index.html` 当前欢迎语为「你好，欢迎来到Ronnie  Vibe Coding ！」，与 `TASK_01_01.md` 的目标「你好，欢迎来到 Vibe Coding 课堂！」以及 `docs/evidence/CH01_ENVIRONMENT_AND_FIRST_LOOP.md` 的记录不一致；属 1.1 范围，本次不修改。
2. 1.1 证据文档的浏览器人工核对与前后截图、`docs/setup/ENVIRONMENT.md` 检查单各项、Review 结论待补。
3. 当前仓库 `origin` 指向课程仓库 `prompt-to-harness/course-starter`；1.5 在本目录继续，2.4 发布前需确认发布目标仓库。
4. `README.md` 末尾的多余空行与「000」一行属 1.1 之前的既有改动，本次不动。
