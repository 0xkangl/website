import { useState } from "react";
import { Icon } from "./Icon";
import { ProjectArt } from "./ProjectArt";

const categories = ["全部", "浏览器工具", "AI 编程"] as const;

const projects = [
  {
    name: "OmniKit",
    kind: "kit",
    group: "浏览器工具",
    url: "https://omnikit.run/",
    description: "在浏览器里格式化 JSON、转换 Base64、解析 JWT，输入内容留在本机。",
  },
  {
    name: "SQLite Lens",
    kind: "database",
    group: "浏览器工具",
    url: "https://sqlite.omnikit.run/",
    description: "拖入 SQLite 文件，查看表结构，运行只读 SQL，导出 CSV 或 JSON。",
  },
  {
    name: "Preflight",
    kind: "preflight",
    group: "浏览器工具",
    url: "https://preflight.omnikit.run/",
    description: "在网页或命令行检查出口 IP、DNS 和系统时区，找出网络环境中的异常。",
  },
  {
    name: "TabStation",
    kind: "tabs",
    group: "浏览器工具",
    url: "https://tabstation.omnikit.run/",
    description: "集中管理多个 Chrome 窗口的标签页，一键去重，保存并恢复整组标签页。",
  },
  {
    name: "RepoLens",
    kind: "repolens",
    group: "浏览器工具",
    url: "https://repolens.0xkangl.com/",
    description: "阅读开源项目精选日报，按条件查找项目，查看采用建议和动手验证步骤。",
  },
  {
    name: "AGENTS",
    kind: "agent",
    group: "AI 编程",
    url: "https://github.com/0xkangl/AGENTS",
    description: "让 Codex 和 Claude Code 用同一套规则划定改动范围、写测试和交接代码。",
  },
  {
    name: "SKILLS",
    kind: "layers",
    group: "AI 编程",
    url: "https://github.com/0xkangl/SKILLS",
    description: "把仓库初始化、代码审查和文档维护等流程整理成可按需加载的技能。",
  },
] as const;

export function Projects() {
  const [category, setCategory] = useState<(typeof categories)[number]>("全部");
  const visible = projects.filter(
    (project) => category === "全部" || category === project.group,
  );
  return (
    <section className="wrap" id="projects">
      <div className="section-head">
        <h2>产品集</h2>
        <div className="filters">
          {categories.map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="products" aria-live="polite">
        {visible.map(({ kind, name, url, description }) => (
          <a
            className={`project ${kind}`}
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ProjectArt kind={kind} />
            <h3>
              {name}
              <Icon name="arrow" size={19} />
            </h3>
            <p>{description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
