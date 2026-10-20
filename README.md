# @defchigga/def-util

一个基础通用的 JavaScript/TypeScript 工具库（A modern, common JavaScript utility library）。

## 目录结构

- `src/Array`：数组相关工具，如 `chunk`、`compact`、`uniq`、`uniqBy`
- `src/Function`：函数工具，如 `debounce`、`throttle`、`storage`
- `src/Hand`：手写实现练习，如 `myCall`、`myApply`、`myBind`、`myNew`、`myFlat`
- `src/Lang`：语言层工具，如 `clone`、`cloneDeep`
- `src/Polyfill`：Polyfill 实现
- `src/__tests__`：Jest 单元测试
- `src/index.ts`：统一出口

## 开发

```bash
pnpm install
pnpm start     # Parcel 开发模式
pnpm build     # Parcel 构建
pnpm watch     # 监听构建
```

单元测试基于 Jest 与 ts-jest，测试文件位于 `src/__tests__`。

## 许可

MIT
