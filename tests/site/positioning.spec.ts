import { expect, test, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test("leads with senior Android experience and keeps MCP as a supporting capability", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Senior Android engineer");
  await expect(page.getByText("AI-assisted engineering & MCP", { exact: true })).toBeVisible();
  await expect(page.locator(".experience-strip li")).toHaveCount(5);
  await expect(page.getByRole("link", { name: /View my CV/ })).toHaveAttribute("href", "/cv/");
  const articleCard = page.locator(".writing-card").filter({
    hasText: "A better reading order is a better job for AI",
  });
  await expect(articleCard.getByRole("link", { name: "Read the article" })).toHaveAttribute(
    "href",
    "/writing/a-better-reading-order-is-a-better-job-for-ai/",
  );
  await expect(page.getByRole("link", { name: "Bluesky ↗", exact: true })).toHaveAttribute(
    "href",
    "https://bsky.app/profile/skorudzhiev.bsky.social",
  );
  const socialLinkBoxes = await page
    .getByLabel("Social links")
    .getByRole("link")
    .evaluateAll((links) =>
      links.map((link) => {
        const box = link.getBoundingClientRect();
        return { left: box.left, height: box.height };
      }),
    );
  expect(socialLinkBoxes).toHaveLength(4);
  expect(new Set(socialLinkBoxes.map(({ left }) => Math.round(left))).size).toBe(1);
  expect(Math.max(...socialLinkBoxes.map(({ height }) => height))).toBeLessThanOrEqual(24);
  await expectNoHorizontalOverflow(page);
});

test("publishes a printable CV with current and past roles", async ({ page }) => {
  await page.goto("/cv/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stoyan Korudzhiev");
  for (const company of ["Pollard Digital Solutions", "Roller Gaming", "Clue", "Xapo Bank", "SumUp"]) {
    await expect(page.locator(".cv-company").filter({ hasText: company })).toHaveCount(1);
  }
  const currentRole = page.locator(".cv-role").filter({ hasText: "Pollard Digital Solutions" });
  await expect(currentRole.getByText(/white-label Android app.*Kotlin/)).toBeVisible();
  const frontendTerms = /front[ -]?end|\b(Vue|Phaser|TypeScript|React|Svelte|Next\.js)\b/i;
  await expect(page.locator("body")).not.toContainText(frontendTerms);
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute("content", frontendTerms);
  await expect(page.locator('script[type="application/ld+json"]')).not.toContainText(frontendTerms);
  await expect(page.getByRole("button", { name: "Save as PDF" })).toBeVisible();
  await expect(page.getByRole("img", { name: "Portrait of Stoyan Korudzhiev" })).toBeVisible();
  // The primary navigation is collapsed behind the menu button on mobile, so match the link without requiring visibility.
  await expect(page.locator('#site-navigation a[href="/cv/"]')).toHaveText("CV");
  await expectNoHorizontalOverflow(page);
});

test("keeps the contact form short with optional budget and timing", async ({ page }) => {
  await page.goto("/start/", { waitUntil: "domcontentloaded" });

  await expect(page.locator("#topic")).toHaveAttribute("required", "");
  await expect(page.locator("#budget")).not.toHaveAttribute("required");
  await expect(page.locator("#timing")).not.toHaveAttribute("required");
  await expectNoHorizontalOverflow(page);
});

test("gives every writing card a short article preview", async ({ page }) => {
  await page.goto("/writing/", { waitUntil: "domcontentloaded" });

  const cards = page.locator(".writing-card");
  await expect(cards).toHaveCount(11);
  await expect(cards.locator(".writing-preview")).toHaveCount(11);

  const previews = await cards.locator(".writing-preview").allTextContents();
  expect(previews.every((preview) => preview.trim().length > 0)).toBe(true);
  expect(previews.every((preview) => preview.trim().length <= 90)).toBe(true);
  expect(previews.every((preview) => preview.trim().endsWith("."))).toBe(true);
  await expectNoHorizontalOverflow(page);
});

test("shows the bounded service claim and two implementation examples", async ({ page }) => {
  await page.goto("/services/", { waitUntil: "domcontentloaded" });

  const section = page.locator("#context-systems");
  await expect(section.getByRole("heading", { name: "Give AI the right context. Keep the boundary visible." })).toBeVisible();
  await expect(section.getByText("Continuum", { exact: true })).toBeVisible();
  await expect(section.getByText("Postiz Chat Bridge", { exact: true })).toBeVisible();
  await expect(section.getByRole("link", { name: "Read the field note" })).toHaveAttribute(
    "href",
    "/writing/mcp-project-brains/",
  );
  await expect(section).toContainText("built these integrations for my own products");
  await expectNoHorizontalOverflow(page);
});

test("publishes the first-party field note with a clear evidence boundary", async ({ page }) => {
  await page.goto("/writing/mcp-project-brains/", { waitUntil: "domcontentloaded" });

  await expect(page).toHaveTitle(/MCP and Project Brains/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://skorudzhiev.github.io/writing/mcp-project-brains/",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "MCP and Project Brains",
  );
  await expect(page.getByRole("heading", { name: "Two products, two different boundaries" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "The marketable unit is an outcome" })).toBeVisible();
  await expect(page.getByText("Continuum: stage the change, let the product approve it")).toBeVisible();
  await expect(page.getByText("Postiz Chat Bridge: context, operations, and guarded external actions")).toBeVisible();

  const articleNavigator = page.getByLabel("Article navigation");
  await expect(articleNavigator).toBeVisible();
  expect(await articleNavigator.evaluate((element) => getComputedStyle(element).position)).toBe("fixed");
  await articleNavigator.locator("summary").click();
  await articleNavigator.getByRole("link", { name: /Two products, two different boundaries/ }).click();
  await expect(page).toHaveURL(/#two-products-two-different-boundaries$/);
  await expect(articleNavigator.locator('[aria-current="location"]')).toContainText(
    "Two products, two different boundaries",
  );
  await expectNoHorizontalOverflow(page);
});

test("persists the two-state theme across the personal site and Indie Log", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.evaluate(() => localStorage.removeItem("stoyan-theme"));
  await page.reload({ waitUntil: "domcontentloaded" });

  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#151715");

  await page.goto("/indie/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute("content", "#eee7d8");
  await expectNoHorizontalOverflow(page);
});

test("opens the coding agent field note from Writing", async ({ page }) => {
  const title = "When is a second coding agent worth it?";
  const route = "/writing/when-is-a-second-coding-agent-worth-it/";
  await page.goto("/writing/", { waitUntil: "domcontentloaded" });
  const card = page.locator(".writing-card").filter({ hasText: title });
  await card.getByRole("link", { name: "Read the article" }).click();
  await expect(page).toHaveURL(new RegExp(route + "$"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://skorudzhiev.github.io" + route);
  await expect(page.getByRole("heading", { name: "When I’d keep one owner" })).toBeVisible();
  await expectNoHorizontalOverflow(page);
});
