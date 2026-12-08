# Yiyao Ma’s Homepage

静态个人主页，无需安装依赖或构建。直接打开 `index.html`，或通过 GitHub Pages 访问。

## 新增论文

只需要编辑 **`publications-data.js`**。每个 `{ ... }` 是一篇独立的工作，条目之间用逗号分隔。

1. 把论文配图放进 `images/papers/`。
2. 在 `PUBLICATIONS` 数组顶部复制并填写下面这条。
3. 保存并刷新网页。首页与完整论文页会自动更新，不用修改两个页面的 HTML。

```js
  {
    "id": "my-new-paper-2027",
    "title": "Your Paper Title",
    "authors": "Yiyao Ma, Collaborator One, Collaborator Two.",
    "venue": "Conference Name (CONF), 2027.",
    "year": 2027,
    "image": "images/papers/my-new-paper.jpg",
    "selected": true,
    "links": [
      { "label": "Paper", "url": "https://example.com/paper" },
      { "label": "Project", "url": "https://example.com/project" }
    ]
  },
```

- `id`：每篇论文的唯一标识，不能重复。
- `selected: true`：出现在首页精选列表，也出现在完整列表。
- `selected: false`：只出现在 View all 完整列表。
- `award`：可选，例如 `"award": "Best Paper Runner-up",`。在会议或期刊名称下方单独显示为暗红色；无奖项时省略或留空即可。
- `year`：自动按年份倒序；同一年按数据文件中的顺序排列。
- `authors`：普通文字即可，`Yiyao Ma` 自动加粗。共同一作用 `*`，通讯作者用 `†`。
- `links`：没有 Project 就删掉对应条目；也可以添加 Code、Video 等链接。没有任何链接时填 `[]`。
- 文字内的英文双引号需写成 `\"`，或改用中文引号。
- 完整列表顶部的论文数量会自动更新。

## 文件结构

- `index.html`：个人简介、联系方式、经历与首页布局（已展开缩进）。
- `publications.html`：完整论文页布局。
- `publications-data.js`：所有论文的唯一数据来源，平时更新这里。
- `publications.js`：两个页面共用的显示逻辑，一般无需修改。
- `stylesheet.css`：样式与手机端适配（已展开为多行）。
- `images/papers/`：论文配图。

论文列表由浏览器 JavaScript 加载，不使用 fetch，因此也可以直接双击 HTML 文件预览。

## 在 VS Code 中预览

此项目不需要编译，也不需要 npm。按 F5，选择 `Preview homepage`，即可在 Chrome 中直接打开本地首页。
`.vscode/launch.json` 使用本地 `file` 路径，不依赖 localhost 服务器。

新增论文后保存文件，再刷新浏览器。`selected: false` 的论文只在 Publications / View all 中显示。
