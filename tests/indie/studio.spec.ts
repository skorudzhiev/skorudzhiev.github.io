import { expect, test, type Page } from "@playwright/test";

test("the display shares its motion control and opens the selected book spread", async ({ page }) => {
  await page.goto("/indie/#story-subkeep");
  await expect(page.locator("#story-subkeep canvas")).toHaveCount(2);
  await page.locator("#story-subkeep .motion-switch").click();
  await expect(page.locator(".book-tools .motion-switch")).toHaveAttribute("aria-pressed", "false");
  await page.locator('[aria-controls="story-gitglow"]').click();
  await expect(page.locator("#story-gitglow canvas")).toHaveCount(2);
  await expect(page.locator("#story-gitglow .motion-switch")).toHaveAttribute("aria-pressed", "false");
  await page.locator(".theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("#story-gitglow .read-note").click();
  await expect(page.locator(".book-mount .binding")).toHaveAttribute("data-label", "GitGlow");
  await expect(page.locator(".book-mount .binding")).toHaveAttribute("data-ready", "animated");
});

test("year stops and shelf selections reveal records even after filtering", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/indie/#overview");
  await page.locator('[data-collection="archive"]').click();
  await expect(page.locator("[data-project-card]:visible")).toHaveCount(2);
  const search = page.getByRole("searchbox");
  await search.fill("tEnD");
  await expect(page.locator("[data-project-card]:visible h3")).toHaveText("Tendli");
  await page.locator('[aria-controls="year-2024"]').click();
  await expect(page.locator("#year-2024")).toBeVisible();
  await page.locator('[aria-controls="year-2026"]').click();
  await page.locator('#year-2026 a[href="#project-continuum"]').click();
  await expect(page.locator("#project-continuum")).toBeInViewport();
  await expect(search).toHaveValue("");
  await page.locator('[data-filter="shipped"]').click();
  const shelf = page.locator(".shelves button");
  await expect(shelf).toHaveCount(9);
  for (const button of await shelf.all()) {
    await button.click();
    await expect(page.locator(".work-order:visible h3")).toHaveText((await button.innerText()).trim());
  }
  await page.locator(".work-order:visible .studio-links a:last-child").click();
  await expect(page.locator("#project-postiz-chat-bridge")).toBeInViewport();
  await expect(page.locator(".ledger-card:visible")).toHaveCount(15);
});

function locomotiveX(page: Page) {
  const train = page.locator(".express");
  return train.evaluate((canvas: HTMLCanvasElement) => {
    // Find the left edge of the red boiler, independently of the track lights.
    const { data } = canvas.getContext("2d")!.getImageData(0, 200, canvas.width, 25);
    for (let x = 0; x < canvas.width; x++) {
      let red = 0;
      for (let y = 0; y < 25; y++) {
        const k = (y * canvas.width + x) * 4;
        if (data[k] > 100 && data[k] > data[k + 1] * 2 && data[k + 3] > 180) red++;
      }
      if (red > 9) return x;
    }
    return -1;
  });
}

test("the train travels between stops and page motion pauses it and the active miniature", async ({
  page,
}) => {
  await page.goto("/indie/#timeline");
  const train = page.locator(".express");
  await expect(train).toBeInViewport();
  const engine = () => locomotiveX(page);
  const control = page.locator(".motion-icon");
  await page.locator('[aria-controls="year-2024"]').click();
  await expect.poll(engine).toBeLessThan(990);
  await expect.poll(engine).toBeGreaterThan(660);
  await page.locator('[aria-controls="year-2026"]').click();
  // The mobile 2025 stop is around x=1323. Pass it before pausing
  // so choosing 2025 must move the train back on both layouts.
  await expect.poll(engine).toBeGreaterThan(1450);
  await control.click();
  const position = await engine();
  await page.waitForTimeout(240);
  expect(await engine()).toBe(position);
  await page.locator('[aria-controls="year-2025"]').click();
  const middle = await engine();
  expect(middle).toBeGreaterThan(1000);
  expect(middle).toBeLessThan(position);
  await page.locator("#bench").evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
  const crane = page.locator('[aria-controls="bench-dropstead"]');
  await crane.focus();
  const model = crane.locator("canvas");
  await expect(model).toBeVisible();
  // Focus previews a mechanism. Commit it before focus goes to the pause button.
  await crane.press("Enter");
  await expect(crane).toHaveAttribute("aria-pressed", "true");
  const frame = () => model.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  const still = await frame();
  await page.waitForTimeout(200);
  expect((await frame()) === still).toBe(true);
  await control.click();
  await expect.poll(async () => (await frame()) !== still).toBe(true);
  await crane.click();
  await expect(page.locator("#bench-dropstead")).toBeVisible();
  await expect(page.locator(".shelves canvas")).toHaveCount(1);
});

test("reduced motion gives each stop an immediate stationary train", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/indie/#timeline");
  await expect(page.locator(".motion-icon")).toHaveAttribute("aria-pressed", "false");
  const image = () => page.locator(".express").evaluate((el: HTMLCanvasElement) => el.toDataURL());
  const initial = await image();
  await page.locator('[aria-controls="year-2024"]').click();
  const stopped = await image();
  expect(stopped === initial).toBe(false);
  await page.waitForTimeout(220);
  expect((await image()) === stopped).toBe(true);
});

test("the train follows the scroll in both directions and holds when scrolling stops", async ({ page }) => {
  await page.goto("/indie/#timeline");
  await expect(page.locator(".valley")).toHaveAttribute("data-fold", "open");
  const scrub = (fraction: number) =>
    page.locator(".railway").evaluate((el, p) => {
      const rect = el.getBoundingClientRect();
      const bridge = rect.top + (rect.height * 550) / 724;
      window.scrollBy({ top: bridge - innerHeight + p * (innerHeight - 55), behavior: "instant" });
    }, fraction);
  await scrub(0.25);
  await expect.poll(() => locomotiveX(page)).toBeGreaterThan(1540);
  const start = await locomotiveX(page);
  await page.waitForTimeout(300);
  expect(await locomotiveX(page)).toBe(start);
  await scrub(0.73);
  await expect.poll(() => locomotiveX(page)).toBeLessThan(1040);
  expect(await locomotiveX(page)).toBeGreaterThan(800);
  await scrub(0.25);
  await expect.poll(async () => Math.abs((await locomotiveX(page)) - start)).toBeLessThan(4);
  await page.locator(".motion-icon").click();
  const frozen = await locomotiveX(page);
  await scrub(0.55);
  await page.waitForTimeout(220);
  expect(await locomotiveX(page)).toBe(frozen);
});

test("shelf hinges rise in sequence on entry and rearm only once offscreen", async ({ page }) => {
  await page.goto("/indie/");
  const shelf = page.locator(".shelves");
  const folded = shelf.locator('[data-fold="ready"]');
  await expect(folded).toHaveCount(9);
  await shelf.evaluate((el) => {
    el.addEventListener("animationstart", (event) => {
      if ((event as AnimationEvent).animationName === "unfold-model") {
        el.dataset.count = String(Number(el.dataset.count || 0) + 1);
      }
    });
  });
  const reveal = () => shelf.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  await reveal();
  await expect(shelf).toHaveAttribute("data-count", "9");
  await expect(shelf.locator('[data-fold="open"]')).toHaveCount(9);
  const delay = await shelf
    .locator(".shelf-model")
    .evaluateAll((models) =>
      models.map((model) => parseFloat(getComputedStyle(model).getPropertyValue("--fold-delay"))),
    );
  expect(delay[2]).toBeGreaterThan(delay[0]);
  await page.evaluate(() => window.scrollBy({ top: 20, behavior: "instant" }));
  await expect(shelf.locator('[data-fold="open"]')).toHaveCount(9);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(folded).toHaveCount(9);
  await reveal();
  await expect(shelf).toHaveAttribute("data-count", "18");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("[data-fold]")).toHaveCount(0);
  await expect(shelf.locator(".shelf-model").first()).toHaveCSS("opacity", "1");
});
