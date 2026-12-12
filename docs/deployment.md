# 用 GitHub Actions 发布到 Cloudflare Workers

[工作流](../.github/workflows/site.yml)从仓库根目录读取 [Wrangler 配置](../wrangler.jsonc)。生产 Worker 名为 `0xkangl-website`，只发布 `dist/` 静态文件，使用默认 workers.dev 地址。没有配置自定义域名、DNS 或服务端脚本。

## 首次发布准备

1. 确认发布账户已启用 workers.dev 子域名，并确认同名 Worker 不存在或确实由本站管理。发布会创建或更新它。
2. 在目标 GitHub 仓库保护 `main`，在 Settings → Secrets and variables → Actions 设置下表中的值。无需给页面注入环境变量。

| 类型 | 名称 | 内容 |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | 仅限目标账户的 Workers Scripts 编辑权限令牌 |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare 账户 ID |
| Variable | `WORKERS_SUBDOMAIN` | 仅填写账户子域名，例如地址为 `0xkangl-website.example.workers.dev` 时填写 `example` |

## 发布与核验

- PR 只执行检查。推送到 `main` 或在 Actions 的 Site 工作流选择 `main` 手动运行会触发发布。其他分支手动运行只做检查。
- CI 用 Node.js 26 和 `npm ci` 安装锁定依赖，安装 Chromium，执行 `make release-check`。先校验代码并构建，再测试该产物，审计依赖并执行 `wrangler deploy --dry-run`。
- 检查通过且参数齐备后，`make deploy` 核对本地版本文件，调用 `npm run deploy` 发布同一份产物。凭据仅传给发布步骤。此命令会写入生产环境。
- 工作流重试读取首页和 `/revision.txt`，逐字节比对构建结果。失败时线上版本可能已变更，先核对部署记录。
- 发布者打开工作流输出的 URL，复查明暗切换、产品筛选和联系链接，观察至少五分钟的错误率和请求延迟。首次发布记录可用的版本 ID。

## 回滚

使用有权管理该 Worker 的本地 Wrangler 登录态，在项目根目录操作。先通过 `npx wrangler deployments list` 找到上一份已验证的版本 ID。确认目标和影响后执行 `npx wrangler rollback <version-id>`，再核对部署列表、线上版本文件和页面功能。首次上线无旧版本时应修复后重新发布。将修复同步到源码，防止下次发布重新引入问题。

[Workers 静态资源](https://developers.cloudflare.com/workers/static-assets/get-started/) · [GitHub Actions 部署](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) · [Workers 回滚](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/)
