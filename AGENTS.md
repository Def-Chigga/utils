# Repository Guidelines

## 当前状态

本仓库目前是占位骨架：只有 `README.md`（一句话说明这是通用 JavaScript 工具库）、MIT `LICENSE` 与 Node 通用 `.gitignore`，没有 `package.json`、源码、构建配置或测试。`git log` 只有一次 `Initial commit`，分支为 `main`。因此当前不存在可运行的命令，也没有可总结的目录、代码风格或提交历史约定。

## 结构约定（首次添加代码时）

在建立工具链之前，不要假设任何目录已经存在。首次加入代码时应同时创建 `package.json`，建议与本组织其他包保持一致：包名 `@defchigga/utils`、ESM、源码放在 `src/`、按功能拆分文件（如 `src/array.ts`、`src/string.ts`），并统一从 `src/index.ts` 导出。每个文件只负责一组相关工具，避免把无关函数堆在同一文件。

## 命令

当前无可运行命令，不要假设 `pnpm build`、`pnpm test` 可用。引入工具链后，`package.json` 至少应提供 `build`、`test`、`format`，并把单测运行方式补充到本文件；在脚本真实存在前不要写入虚构命令。

## 编码与测试约定

仓库尚无既有风格，建议沿用本组织其他仓库的 Prettier 配置：单引号、无分号、2 空格缩进、`printWidth: 100`，文件使用 LF 与 UTF-8。测试应覆盖空值、`NaN`、超大数组等边界输入，并验证函数不修改入参；确定测试框架后，在 `package.json` 中提供可运行单个测试文件的脚本。

## 提交

目前只有 `Initial commit`，无法从历史归纳约定。建议采用 Conventional Commits（`feat:`、`fix:`、`test:`、`docs:`、`chore:`），保持提交描述具体到改动的 API 或文件。
