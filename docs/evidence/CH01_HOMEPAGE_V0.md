# 1.5 首页 v0 · 证据记录

本文件记录 2026-11-25 在本练习仓库实际执行的 1.5 小节操作。凡由学员本人判断的部分保留待填，未预先写结论。

## 1. 请求与人工确认

- 学员请求：1.4 澄清后回复「确认」（输入为 `queren`），并指示「按已确认的计划实现个人主页，只改批准的文件；遇到缺材料、额外依赖或清单外的改动，先停下来说明」。
- 执行依据：`PROMPT_V1.md` 中 1.4 人工确认的需求、文件清单与小计划。
- 人工确认（确认时间 / 确认人）：待学员填写

## 2. 环境状态

- 日期：2026-11-25（Asia/Shanghai）
- 仓库路径 / 顶层目录：`/home/ronnie/project/lessons/vibe_coding/course-starter`
- 分支：`main`；操作前 HEAD：`31d9639e269c8902ee563349f5bb9ba672582105`
- 操作前工作树：`M PLACEHOLDER_CONTENT.md`、`M README.md`、`M setup-check/index.html`、`?? docs/evidence/`（均为 1.1 与材料既有改动，本次未触碰）

### 工具链核对与调整

| 阶段 | node | npm | 说明 |
| --- | --- | --- | --- |
| 操作前 | v22.23.5 | 10.9.9 | 与 `docs/setup/TOOLCHAIN.md` 表定版本不符 |
| `nvm install 24.22.0` 后 | v24.22.0 | 11.19.1 | Node 自带 npm 未必等于表定版本 |
| 全局安装 `npm@12.2.0` 后 | v24.22.0 | 12.2.0 | 符合表定版本，未改项目源码掩盖 |

网络：沙箱内 DNS 解析失败（`getaddrinfo`），`nvm install`、`npm install`、`npm audit` 均在人工授权后联网完成。

## 3. 创建的文件

按 `PROMPT_V1.md` 第 3 节清单逐文件创建，未使用初始化命令，未清空仓库：

| 文件 | 作用 |
| --- | --- |
| `index.html` | 正式应用入口，引用 `/src/main.tsx` |
| `package.json` | ESM、scripts、依赖、`overrides.rollup = 4.63.6` |
| `package-lock.json` | `npm install` 生成 |
| `vite.config.ts` | Vite + React 插件 |
| `tsconfig.json`、`tsconfig.app.json`、`tsconfig.node.json` | TypeScript 工程配置 |
| `src/main.tsx`、`src/vite-env.d.ts`、`src/App.tsx`、`src/index.css` | 入口、类型引用、页面结构、样式 |
| `src/components/Hero.tsx`、`src/components/ProjectSection.tsx` | 首屏、项目展示区 |

另创建课程产出：`PROMPT_V1.md`（1.4）、本文件（1.5 证据）。未创建 `public/`，未修改 `setup-check/`。

清单外改动说明：`tsc -b` 默认在根目录生成 `tsconfig.*.tsbuildinfo`，属清单外文件。改为在两个已批准的 tsconfig 内指定 `tsBuildInfoFile` 指向 `node_modules/.tmp/`，未新增文件、未改动 `.gitignore`。

## 4. 依赖与版本核对

- `npm install`：`added 69 packages, and audited 70 packages in 3m`，退出状态 0。
- `npm ls rollup`：`vite@7.3.6 → rollup@4.63.6 overridden`，符合 `overrides` 固定值。
- 安装提示：`esbuild@0.28.2` 的 postinstall 被 npm 12.2.0 的 install-scripts 策略拦截；`@esbuild/linux-x64` 自带二进制，`vite build` 正常完成，未修改全局审批设置。
- `npm audit`：1 项 high，来源为 `vite 7.0.0 - 7.3.6`（表定固定版本）。修复需 `vite@7.3.8`，超出工具链表定范围，未执行 `npm audit fix --force`，留作未决事项。

## 5. 运行与构建输出

| 命令 | 实际输出 | 退出状态 |
| --- | --- | --- |
| `npm run dev` | `VITE v7.3.6 ready in 72 ms`，`Local: http://localhost:5173/` | 0 |
| `curl http://localhost:5173/` | `http=200`，返回含 `<title>Ronnie · 个人主页</title>` 与 `/src/main.tsx` 的入口页 | 0 |
| `npm run build` | `tsc -b && vite build`；`31 modules transformed`；`built in 349ms`；产物 `dist/index.html 0.41 kB`、`dist/assets/index-DAwbJaRA.css 1.64 kB`、`dist/assets/index-2MDsUiJ1.js 187.10 kB` | 0 |
| `npm run preview` | `Local: http://localhost:4173/`；`curl` 返回 `http=200` 且引用已构建的 js/css | 0 |

`tsc -b` 无类型错误。`tsconfig.node.json` 未引入 `@types/node`（清单外依赖），`vite.config.ts` 未使用 Node API。

## 6. 机器可验证的渲染检查

用项目已安装的 `react-dom/server` 对真实 `App` 组件树做静态渲染（esbuild 打包到 `/tmp`，未向仓库添加文件），再对渲染结果逐项比对：

| 检查项 | 结果 |
| --- | --- |
| 文本「Ronnie」 | PASS |
| 文本「正在学习 AI 协作开发。」 | PASS |
| 文本「查看项目」 | PASS |
| 文本「学习笔记」 | PASS |
| 文本「记录课程练习」 | PASS |
| 首屏按钮为 `<a href="#projects">查看项目</a>`（页内锚点） | PASS |
| 项目卡数量 = 1 | PASS |
| 页面锚点总数 = 1（仅首屏按钮） | PASS |
| 无 `http` 外链或外链资源 | PASS |

渲染结果（节选）：

```html
<header class="hero"><div class="hero__inner">
<p class="hero__eyebrow">个人主页</p>
<h1 class="hero__name">Ronnie</h1>
<p class="hero__intro">正在学习 AI 协作开发。</p>
<a class="hero__action" href="#projects">查看项目</a>
</div></header>
<section class="projects" id="projects" ...>
<h2 class="projects__title" id="projects-title">项目</h2>
<ul class="projects__list"><li class="project-card">
<h3 class="project-card__name">学习笔记</h3>
<p class="project-card__description">记录课程练习</p>
</li></ul></section>
```

## 7. 构建产物检查

- `dist/` 仅含 `index.html`、`assets/index-*.css`、`assets/index-*.js`。
- 检索 `dist/` 中的「环境检查」「welcome-message」「setup-check」「练习页面」：无命中。
- 产物内含已确认文字「Ronnie」「正在学习 AI 协作开发。」「查看项目」「学习笔记」「记录课程练习」。

## 8. 浏览器人工检查（待补）

- 待学员完成：打开 `npm run dev` 输出的地址，逐字核对文案；点击「查看项目」确认滚动到项目区；查看浏览器控制台无明显错误；保存前后截图。
- 自动截图尝试未成功：系统 Firefox 为 snap 包，且存在用户正在运行的 Firefox 实例，snap 单实例机制拒绝以独立 profile 启动 headless 实例（`Firefox is already running, but is not responding`）。未终止用户进程，未安装额外浏览器工具。

## 9. Git 状态

`git status --short`：

```
 M PLACEHOLDER_CONTENT.md
 M README.md
 M setup-check/index.html
?? PROMPT_V1.md
?? docs/evidence/
?? index.html
?? package-lock.json
?? package.json
?? src/
?? tsconfig.app.json
?? tsconfig.json
?? tsconfig.node.json
?? vite.config.ts
```

- 已跟踪文件的改动仍只有 1.1 与材料的既有三项；本次未修改任何已跟踪文件。
- `setup-check/index.html` 按要求保持未提交状态，内容未改动。
- 新增文件与 `PROMPT_V1.md` 第 3 节批准清单一致；`node_modules/`、`dist/` 由 `.gitignore` 排除。
- 尚未提交，尚未创建 `ch01-prompt-baseline` 标签（按 `PROMPT_V1.md` 第 2 节，等人工确认后再执行）。

## 10. Review 结论与剩余问题

- Review 结论：待学员填写
- 剩余问题：
  1. 浏览器人工核对与截图待完成；自动截图受 snap Firefox 单实例限制阻塞。
  2. 页面除已确认文字外，另有结构性标签「个人主页」（首屏眉标）与「项目」（项目区标题），请人工确认保留或去掉。
  3. `npm audit` 高危项对应 `vite@7.3.6`（表定版本），修复需升级到 7.3.8，未擅自升级，待课程侧确认。
  4. `setup-check/index.html` 欢迎语与 `TASK_01_01.md` 目标及 1.1 证据记录仍不一致；`docs/setup/ENVIRONMENT.md` 检查单各项与 1.1 Review 结论待补。
  5. 提交与 `ch01-prompt-baseline` 标签待人工确认后创建。
