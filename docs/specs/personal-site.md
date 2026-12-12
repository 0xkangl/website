# Mason Kang 个人网站

用 React、TypeScript、Vite 构建一个简体中文静态单页。资料依据 [GitHub 主页](https://github.com/0xkangl) 和 0xkangl-profile 中文 README，更新内容时随代码发布。

- 首屏展示 Mason Kang、独立开发者定位和提供的头像。导航可到首页、产品集、关于我和联系区。首屏可直接查看作品。
- 产品集默认列出 OmniKit、SQLite Lens、AGENTS 和 SKILLS。可按浏览器工具、AI 编程筛选并恢复全部，分别直达产品或仓库。
- 可访问 GitHub、X 主页，通过 mailto 联系 contact@0xkangl.com。不收集访客信息。
- 默认深色，支持切换浅色和深色。仅在本机记住主题，存储受限时仍可切换。桌面和手机均可操作，无横向溢出。
- 静态资源随站点分发，使用 GitHub Actions 校验和构建，向 Cloudflare Workers 发布 dist 目录。无运行时后端或第三方数据请求。
