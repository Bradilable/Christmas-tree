# 贡献指南

使用 Node.js 24，先运行 `npm ci`，再运行 `npm run dev`。

- **换一道题**：编辑 `src/content/questions.json`。保留已有题目的稳定 id，填写 subject、prompt、options 和 answer。answer 必须精确匹配其中一个选项。题库当前约定20 道量子力学单选题。
- **移动一个挂点**：在 `src/tree/Tree.tsx` 的 hooks 中修改一对坐标，例如第一个点 [119,365]。坐标基于 420 × 470 的 SVG，从左上角开始，数组顺序就是挂礼物的顺序。
- **调整规则**：`src/game/progress.ts` 负责进度和通关上限；改变礼物个数时同步调整挂点和界面文案。
- **替换互动**：`src/interactions/Quiz.tsx` 负责出题和判题。新互动只需在成功时通知主界面，并提供稳定且唯一的任务 id。若替换题库来源，同步修改主界面用于恢复进度的有效 id。
- **改配色和布局**：编辑 `src/style.css`，树形与礼物图案在 Tree.tsx 中。

提交前运行 `npm test` 和 `npm run build`，并在手机宽度试答一道题。
