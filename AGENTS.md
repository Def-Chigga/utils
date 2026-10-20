# Repository Guidelines

## 仓库状态

`def-util` 是一个 JavaScript/TypeScript 工具库，包名 `@defchigga/def-util`。源码来自原 Gitee 仓库 `def-util`，本仓库同时保留原有 GitHub 骨架历史。

## 结构

- `src/Array`：数组工具，包含 `chunk`、`compact`、`first`、`initial`、`intersection`、`last`、`nth`、`tail`、`uniq`、`uniqBy`
- `src/Function`：`debounce`、`throttle`、`storage`
- `src/Hand`：手写实现练习，包含 `myApply`、`myAssign`、`myBind`、`myCall`、`myFlat`、`myNew`
- `src/Lang`：`clone`、`cloneDeep` 等
- `src/Polyfill`：Polyfill 实现
- `src/__tests__`：Jest 测试，按模块分目录
- `src/index.ts`：统一导出入口
- `types`：类型定义

每个模块目录通过 `index.ts` 汇总导出，新工具按功能放入对应目录。

## 命令

- 安装依赖：`pnpm install`
- 开发构建：`pnpm start`
- 监听构建：`pnpm watch`
- 生产构建：`pnpm build`
- 运行构建产物：`pnpm serve`

测试文件使用 Jest + ts-jest。仓库当前未提供 `test` 脚本，运行前需要先补充 Jest 配置并在 `package.json` 注册命令，不要假设 `pnpm test` 可用。

## 编码约定

- TypeScript，源码位于 `src/`
- Prettier：单引号、无分号、2 空格缩进、`printWidth: 100`
- 工具函数不修改入参，测试覆盖空值、`NaN`、空数组等边界
- 新增导出必须同步更新对应目录的 `index.ts` 与 `src/index.ts`

## 提交

使用 Conventional Commits：`feat:`、`fix:`、`refactor:`、`test:`、`docs:`、`chore:`。一次提交只做一类改动。
