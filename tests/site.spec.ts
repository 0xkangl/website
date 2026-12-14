import { expect, test } from "@playwright/test";

test("首屏介绍 Mason Kang，查看作品跳转到作品区", async ({ page }) => {
  await page.goto("/");
  const projects = page.getByRole("link", { name: "查看作品" });

  await expect(
    page.getByRole("heading", { level: 1, name: /Mason Kang/ }),
  ).toBeInViewport();
  await expect(page.getByText(/独立开发者/).first()).toBeVisible();
  await expect(projects).toHaveAttribute("href", "#projects");

  await projects.click();

  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
});

test("站内导航可到达每个区块并返回首页", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation");

  for (const id of ["projects", "about", "contact", "home"]) {
    await navigation.locator(`a[href="#${id}"]:visible`).first().click();

    await expect(page).toHaveURL(`/#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
});

test("作品链接指向官网或源码，按类别筛选后可恢复全部", async ({ page }) => {
  const projects = page.locator("#projects");
  const entries = [
    ["OmniKit", "https://omnikit.run", "浏览器工具"],
    ["SQLite Lens", "https://sqlite.omnikit.run", "浏览器工具"],
    ["Preflight", "https://preflight.omnikit.run", "浏览器工具"],
    ["TabStation", "https://tabstation.omnikit.run", "浏览器工具"],
    ["AGENTS", "https://github.com/0xkangl/AGENTS", "AI 编程"],
    ["SKILLS", "https://github.com/0xkangl/SKILLS", "AI 编程"],
  ] as const;

  await page.goto("/#projects");

  for (const [name, url] of entries) {
    await expect(projects.getByText(name, { exact: true }).first()).toBeVisible();
    await expect(
      projects.locator(`a[href="${url}"], a[href="${url}/"]`).first(),
    ).toBeVisible();
  }

  for (const category of ["浏览器工具", "AI 编程", "全部"]) {
    await projects.getByRole("button", { name: category, exact: true }).click();

    for (const [name, , group] of entries) {
      await expect(projects.getByText(name, { exact: true }).first()).toBeVisible({
        visible: category === "全部" || category === group,
      });
    }
  }
});

test("可通过 GitHub、X 或邮件联系作者", async ({ page }) => {
  await page.goto("/");

  for (const url of ["https://github.com/0xkangl", "https://x.com/0xkangl"]) {
    await expect(
      page.locator(`a[href="${url}"]:visible, a[href="${url}/"]:visible`).first(),
    ).toBeVisible();
  }
  await expect(
    page.locator('a[href="mailto:contact@0xkangl.com"]:visible').first(),
  ).toBeVisible();
});

test("默认深色，切换浅色后刷新仍生效并可切回深色", async ({ page }) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveCSS("color-scheme", "dark");

  await page.getByRole("button", { name: "切换到浅色模式" }).click();

  await expect(root).toHaveCSS("color-scheme", "light");

  await page.reload();

  await expect(root).toHaveCSS("color-scheme", "light");

  await page.getByRole("button", { name: "切换到深色模式" }).click();

  await expect(root).toHaveCSS("color-scheme", "dark");
});

test("浏览器禁止访问本地存储时仍可切换主题", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Access denied", "SecurityError");
      },
    });
  });
  await page.goto("/");

  await page.getByRole("button", { name: "切换到浅色模式" }).click();

  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
  await expect(page.getByRole("button", { name: "切换到深色模式" })).toBeVisible();
});

test("手机竖屏可浏览作品且页面没有横向溢出", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: "查看作品" }).click();
  await expect(page.locator("#projects")).toBeInViewport();

  const overflow = await page.evaluate(async () => {
    await document.fonts.ready;
    const root = document.documentElement;
    return root.scrollWidth - root.clientWidth;
  });

  expect(overflow).toBeLessThanOrEqual(0);
});
