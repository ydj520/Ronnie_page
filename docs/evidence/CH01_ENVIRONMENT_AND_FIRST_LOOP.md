# 1.1 环境与首次闭环 · 证据记录

本文件记录 2026-11-22 在本练习仓库实际执行的 1.1 小节操作。凡由学员本人判断的部分保留待填，未预先写结论。

## 1. 环境状态

- 日期：2026-11-22（Asia/Shanghai）
- 仓库路径 / 顶层目录：`/home/ronnie/project/lessons/vibe_coding/course-starter`
- 分支：`main`
- 操作前 HEAD：`31d9639e269c8902ee563349f5bb9ba672582105`（"Align toolchain with Node 24.22.0"）
- 工具版本：git 2.34.1、node v22.23.5、npm 10.9.9、codex-cli 0.169.0、firefox（snap 包）
- Codex 配置：`model = "MiniMax-M3.1-Flash"`，`model_provider = "minimax"`，`base_url = https://api.minimax.cn/v1`

### 初始工作树状态及已有改动归属

操作前 `git status --short`：

```
 M README.md
```

`README.md` 的改动与本次 1.1 任务无关，为本次操作之前已存在的改动（末尾多出空行与一行 `000`）。按 1.1 的单文件授权范围未作处理，归属待学员确认。

## 2. 目标、非目标与计划（提交前复述）

- 目标：将 `setup-check/index.html` 中 `h1#welcome-message` 的文字由「你好，欢迎来到我的练习页面。」改为「你好，欢迎来到 Vibe Coding 课堂！」
- 非目标：不改页面标题、其余文案、HTML 结构、样式与布局；不修改其他文件；不安装依赖；不发布
- 计划：修改 1 行 → `git diff` 核对 → 逐字比对目标文案

人工确认：待学员填写（确认时间 / 确认人）

## 3. 修改前后

| | `h1#welcome-message` 文字 |
| --- | --- |
| 修改前 | 你好，欢迎来到我的练习页面。 |
| 修改后 | 你好，欢迎来到 Vibe Coding 课堂！ |

## 4. 实际 diff

```diff
diff --git a/setup-check/index.html b/setup-check/index.html
index 75f2748..98339fd 100644
--- a/setup-check/index.html
+++ b/setup-check/index.html
@@ -22,7 +22,7 @@
   <body>
     <main>
       <p class="eyebrow">第 1 章 · 1.1 环境检查</p>
-      <h1 id="welcome-message">你好，欢迎来到我的练习页面。</h1>
+      <h1 id="welcome-message">你好，欢迎来到 Vibe Coding 课堂！</h1>
       <p class="description">这是个人主页练习项目的环境检查页。我们将在这里完成一次小改动，并用浏览器结果和 Git diff 检查它。</p>
       <section class="scope" aria-labelledby="scope-title">
         <h2 id="scope-title">本次练习的位置</h2>
```

`git diff --stat` 全量结果：

```
 README.md              | 4 ++++
 setup-check/index.html | 2 +-
 2 files changed, 5 insertions(+), 1 deletion(-)
```

其中 `README.md` 一行属于初始工作树已有改动，非本次 1.1 产生。

## 5. 机器可验证的检查结果

| 检查项 | 方法 | 结果 |
| --- | --- | --- |
| 目标文案逐字一致 | 解析 HTML 取 `h1#welcome-message` 文本，与目标串比对 | 一致（23 字符全等） |
| diff 仅含必要修改 | `git diff -- setup-check/index.html` | 仅 1 行替换（1 增 1 删） |
| 其余内容与结构保留 | 检查 `<title>`、`class="description"`、`id="scope-title"`、`<style>` 块存在 | 全部存在 |
| 无其他意外修改 | `git status --short` | 仅 `README.md`（已有）与 `setup-check/index.html`（本次） |

## 6. 浏览器检查

待学员完成：直接用浏览器打开 `setup-check/index.html`，刷新后逐字核对标题文案，并确认标题、其余文字与基本布局未变。

截图记录：待补充（本次尝试用 headless Firefox 自动截图，因该机 Firefox 为 snap 包且受单实例机制限制未生成，需在学员本机浏览器手动截图）。

## 7. Review 结论与剩余问题

- Review 结论：待学员填写
- 剩余问题：
  1. 浏览器人工核对与前后截图待完成。
  2. `README.md` 末尾的 `000` 及多余空行未处理，超出 1.1 单文件授权范围。
  3. `docs/setup/ENVIRONMENT.md` 检查单中的浏览器、Git、Codex CLI、Node/npm、gh 及模型接入验证各项尚未填写。
  4. 尚未创建本地提交与 `ch01-prompt-baseline` 标签。
