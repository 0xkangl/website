.DEFAULT_GOAL := help

.PHONY: help install dev build fmt lint test check release-check deploy
help: ## 列出可用命令
	@awk 'BEGIN {FS = ":.*## "} /^[a-z-]+:.*## / {printf "  %-18s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## 安装锁定依赖和 Chromium
	npm ci
	npx playwright install chromium --only-shell

dev: ## 启动本地开发服务器
	npm run dev

build: ## 生成静态站点及版本标识
	npm run build
	git rev-parse HEAD > dist/revision.txt

fmt: ## 应用格式化
	npm run format

lint: ## 检查格式、代码和类型
	npm run lint

test: build ## 用 Chromium 验证页面和交互
	npm test

check: lint test ## 运行全部代码和交互检查

release-check: check ## 检查依赖、构建结果和 Workers 配置
	npm audit --audit-level=high
	npm run deploy:check

deploy: ## 发布已检查的 dist，不重新构建
	test -f dist/index.html && test "$$(cat dist/revision.txt)" = "$$(git rev-parse HEAD)"
	npm run deploy
