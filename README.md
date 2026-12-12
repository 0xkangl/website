# Mason Kang · 0xkangl

React、TypeScript 和 Vite 构建的中文个人网站。展示自我介绍、浏览器工具、AI 编程项目和联系方式。默认深色，切换主题后在浏览器中保存偏好。页面不依赖后端服务。

## 本地运行

使用 Node.js 26、npm 和 Make，在仓库根目录运行下列命令。

```sh
make install
make dev
```

只需预览开发页面时可以直接用 `npm ci` 安装依赖，再执行 `make dev`。访问终端输出的本地地址。

- `make check` 做格式、静态分析、类型检查和构建，再用 Playwright 在生产产物上跑浏览器测试。
- `make build` 生成 `dist/`。执行 `npm run preview` 可单独预览产物。
- `make release-check` 追加 npm 漏洞审计和 Wrangler 试运行。不会部署。
- `make help` 列出所有命令。

## 更新内容

- [主页和联系信息](src/App.tsx)参考 [GitHub 个人资料](https://github.com/0xkangl)。
- [产品信息](src/Projects.tsx)包含产品名称、描述、分类和地址。[产品插图](src/ProjectArt.tsx)使用内联 SVG。
- 原始头像和工作台插图位于 [src/assets](src/assets)。站标和浏览器图标位于 [public](public)。

[部署与回滚](docs/deployment.md) · [工程约定](AGENTS.md) · [进度](ROADMAP.md)
