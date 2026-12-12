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
          0xkangl。我习惯从自己的工作里找产品灵感。比如，调试时经常要看一段 JSON 或查一个
          SQLite 文件，我就做了两个可以在浏览器里直接用的工具，让数据留在本机。
        </p>
        <p>
          最近我在试着让 Codex 和 Claude Code
          共用一套工程约定，看看它们能不能分工写代码、做测试，再互相检查结果。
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
