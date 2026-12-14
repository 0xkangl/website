import { useState } from "react";
import portrait from "./assets/mason-kang.jpg";
import desk from "./assets/workspace.png";
import { Icon } from "./Icon";
import { Projects } from "./Projects";

const links = [
  ["home", "首页"],
  ["projects", "产品集"],
  ["about", "关于我"],
  ["contact", "联系"],
] as const;

const email = "contact@0xkangl.com";

function ThemeButton() {
  const [light, setLight] = useState(document.documentElement.dataset.theme === "light");
  function handleToggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // 允许在禁止存储的环境中切换当前页面的主题。
    }
  }
  return (
    <button
      type="button"
      className="theme"
      onClick={handleToggle}
      aria-label={light ? "切换到深色模式" : "切换到浅色模式"}
    >
      <Icon name={light ? "moon" : "sun"} size={21} />
    </button>
  );
}

function Header() {
  return (
    <header id="home" className="wrap">
      <a className="brand" href="#home">
        <img src="/mark.svg" width="39" height="36" alt="" />
        0xkangl
      </a>
      <nav aria-label="主导航">
        {links.map(([id, name]) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={id === "home" ? "location" : undefined}
          >
            {name}
          </a>
        ))}
      </nav>
      <ThemeButton />
    </header>
  );
}

function Intro() {
  return (
    <div className="intro wrap">
      <div className="identity">
        <h1>
          <span>你好，我是</span>Mason Kang<span className="period">.</span>
        </h1>
        <p className="roles">
          独立开发者 <i /> AI 探索者 <i /> 产品创始人
        </p>
        <p>专注 AI 编程，做自己每天都用的开发工具。</p>
        <div className="actions">
          <a href="#projects" className="primary">
            查看作品 <Icon name="down" size={19} />
          </a>
          <a href="https://github.com/0xkangl" aria-label="GitHub">
            <Icon name="github" size={24} />
          </a>
          <a href="https://x.com/0xkangl" aria-label="X">
            <Icon name="x" />
          </a>
          <a href={`mailto:${email}`} aria-label="发送邮件">
            <Icon name="mail" size={24} />
          </a>
        </div>
      </div>
      <div className="portrait" aria-hidden="true">
        <img src={portrait} alt="" width="1254" height="1254" fetchPriority="high" />
        <span className="cross one" />
        <span className="cross two" />
        <span className="streaks" />
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="wrap">
      <div>
        <h2>关于我</h2>
        <p>
          我是 Mason Kang，在网上也叫
          0xkangl。我喜欢给自己做工具。以前找一篇刚看过的文档，得翻遍好几个浏览器窗口。现在用
          TabStation 一搜就能找到。排查网络问题时，我会先用 Preflight 检查出口 IP 和 DNS。
        </p>
        <p>
          和 AI
          一起写代码时，我也不想每次都重复交代同样的事。动手前先确认改动范围，改完后跑测试，这些习惯我都写进了
          Codex 和 Claude Code 共用的工程约定里。
        </p>
      </div>
      <img src={desk} alt="" width="2048" height="683" loading="lazy" />
    </section>
  );
}

export function App() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Projects />
        <About />
        <section id="contact" className="wrap">
          <h2>联系我</h2>
          <p>有产品想法、开源项目，或是用过我的工具？欢迎写信聊聊。</p>
          <a className="email" href={`mailto:${email}`}>
            {email} <Icon name="arrow" size={30} />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Mason Kang</span>
        <a href="#home">
          回到顶部 <Icon name="up" size={17} />
        </a>
      </footer>
    </>
  );
}
