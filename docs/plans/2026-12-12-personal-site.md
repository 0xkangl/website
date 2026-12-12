# 中文个人网站

按[网站设计](../specs/personal-site.md)交付从静态页面到 Workers 的发布流程。

1. 从个人资料确认项目链接，独立编写浏览器验收用例，先在空站点验证缺口。
2. 整理素材，实现首页、产品筛选、主题和联系入口。用 Chromium 核对交互和窄屏排版，检查明暗主题截图。
3. 接入 GitHub Actions，复用本地检查和部署命令。确认 dist 资源、Wrangler 预检及发布文档，实际发布依赖 GitHub 仓库、Cloudflare 授权和目标配置。
