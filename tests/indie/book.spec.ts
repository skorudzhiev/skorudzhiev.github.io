import { expect, test, type Page } from "@playwright/test";

const active = ".book-mount > .book-page:not([inert])";

async function animated(page: Page, name: string) {
  const view = page.locator(active);
  await expect(view).toHaveAttribute("data-label", name);
  await expect(view).toHaveAttribute("data-ready", "animated");
  await expect(view.locator("canvas.live")).toBeVisible();
  await expect(page.locator(".turn-leaf")).toHaveCount(0);
}

test("turns chapters and opens a deep-linked project in the shared theme", async ({ page }) => {
  await page.goto("/indie/");
  await animated(page, "The Workshop");
  await page.getByLabel("Next chapter").click();
  await animated(page, "The Arcade");
  await page.keyboard.press("ArrowLeft");
  await animated(page, "The Workshop");
  await page.getByLabel("Read Continuum").click();
  await animated(page, "Continuum");
  await page.locator(".prose summary").click();
  await expect(page.locator(".prose dd")).toHaveCount(4);
  await page.locator(".theme-toggle").click();
  await animated(page, "Continuum");
  await expect(page.locator(".prose details")).toHaveAttribute("open", "");
  await page.reload();
  await animated(page, "Continuum");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("ArrowRight");
  await animated(page, "SubKeep");
  await page.goBack();
  await animated(page, "Continuum");
  await page.keyboard.press("Escape");
  await animated(page, "The Workshop");
  await expect(page.locator(".poster")).toHaveAttribute("src", /workshop-night/);
});

test("each project has its own illustration, story, and policy-safe log", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/indie/#book-index");
  const entries = await page
    .locator('.book-group a[href^="#note-"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
  expect(new Set(entries).size).toBe(15);
  for (const hash of entries) {
    const id = hash.slice(6);
    const record = page.locator("#project-" + id);
    const name = await record.locator("h3").innerText();
    await page.locator('.book-group a[href="' + hash + '"]').click();
    await animated(page, name);
    await expect(page.locator(".model")).toHaveAttribute("src", "/assets/images/indie/book/" + id + ".webp");
    await expect(page.locator(".prose p")).toHaveCount(3);
    await expect(page.locator(".prose dd")).not.toHaveCount(0);
    await expect(page.locator(".binding .motion-switch")).toHaveAttribute("aria-pressed", "false");
    const destinations = await record
      .locator("a.project-link")
      .evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    expect(
      await page
        .locator(".binding a[target=_blank]")
        .evaluateAll((links) => links.map((a) => a.getAttribute("href"))),
    ).toEqual(destinations);
    expect(await page.locator("#journal").evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(
      0,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(
      1,
    );
    await page.locator(".verso a[href='#book-index']").click();
  }
});

test("touch drags turn the entire portrait leaf, cancel and allow vertical scroll", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "Portrait gesture check");
  await page.goto("/indie/");
  await animated(page, "The Workshop");
  const cdp = await page.context().newCDPSession(page);
  const touch = async (type: "touchStart" | "touchMove" | "touchEnd", x = 0, y = 300) => {
    await cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  };
  await touch("touchStart", 306);
  await touch("touchMove", 155);
  await expect(page.locator(".chapter[inert]")).toHaveCount(1);
  await touch("touchMove", 303);
  await touch("touchEnd");
  await expect(page.locator(".chapter[inert]")).toHaveCount(0);
  await animated(page, "The Workshop");
  await touch("touchStart", 316, 430);
  // Give the browser a swipe with measurable velocity across frames.
  for (let step = 1; step <= 6; step++) {
    await page.waitForTimeout(20);
    await touch("touchMove", 316 - step * 37, 430);
  }
  await touch("touchEnd");
  await animated(page, "The Arcade");
  const tumbleworks = page.locator(active).locator('.pocket-list a[href="#note-dropstead"]');
  await expect(tumbleworks).toBeInViewport();
  await tumbleworks.tap();
  await animated(page, "Tumbleworks");
  await touch("touchStart", 158, 355);
  // Dispatch a continuous vertical drag across several compositor frames.
  for (let step = 1; step <= 8; step++) {
    await page.waitForTimeout(20);
    await touch("touchMove", 158 + step / 2, 355 - step * 31);
  }
  await touch("touchEnd");
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  await animated(page, "Tumbleworks");
  await page.locator(".section-menu").tap();
  await page.locator('.index-links a[href="#ledger"]').tap();
  await expect(page.locator(".section-menu")).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#ledger-title")).toBeInViewport();
});

test("loads just the opening chapter and pauses the canvas until resumed", async ({ page }) => {
  await page.goto("/indie/");
  await animated(page, "The Workshop");
  const requested = await page.evaluate(() =>
    performance.getEntriesByType("resource").map((resource) => resource.name),
  );
  expect(requested.some((url) => url.endsWith("/book/workshop-day.webp"))).toBe(true);
  expect(requested.some((url) => /\/book\/(arcade-day|workshop-night|continuum)\.webp/.test(url))).toBe(false);

  const control = page.locator(".book-tools .motion-switch");
  const frame = () => page.locator("canvas.live").evaluate((el: HTMLCanvasElement) => {
    const sample = document.createElement("canvas");
    sample.width = 160;
    sample.height = 100;
    sample.getContext("2d")!.drawImage(el, 0, 0, 160, 100);
    return sample.toDataURL();
  });
  await control.click();
  const frozen = await frame();
  await page.waitForTimeout(180);
  expect(await frame()).toEqual(frozen);
  await control.click();
  await expect.poll(async () => (await frame()) !== frozen).toBe(true);
});
