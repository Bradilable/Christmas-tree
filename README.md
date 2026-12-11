# Christmas-tree

点击圣诞树，答对量子力学题，从下往上挂五份礼物，点亮树顶的星星。题库含 20 道量子力学题，涉及双缝干涉、势阱束缚态和微扰理论，答错可以重试。进度保存在当前浏览器，完成后可重新装饰。

## 本地运行

使用 Node.js 24，依次执行：

```sh
npm ci
npm run dev
```

`npm test` 检查题库和进度规则。`npm run build` 运行 TypeScript 检查并生成可部署到静态服务器的 dist 目录。

React + TypeScript + SVG。题库、互动、游戏规则和树形绘制分别位于 src/content、src/interactions、src/game 和 src/tree。修改示例见 [贡献指南](CONTRIBUTING.md)。
