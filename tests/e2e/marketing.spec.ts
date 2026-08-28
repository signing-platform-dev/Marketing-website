import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { withBasePath } from "../../lib/routing";

async function expectNoHorizontalOverflow(page: import("@playwright/test").Page) {
  const overflow = await page.evaluate(() => ({
    viewport: window.innerWidth,
    document: document.documentElement.scrollWidth,
  }));

  expect(overflow.document).toBeLessThanOrEqual(overflow.viewport + 1);
}

async function expectAllImagesLoaded(page: import("@playwright/test").Page) {
  const images = page.locator("img");
  const count = await images.count();

  for (let index = 0; index < count; index += 1) {
    const image = images.nth(index);
    await expect
      .poll(() => image.evaluate((node) => node instanceof HTMLImageElement && node.complete && node.naturalWidth > 0))
      .toBe(true);
  }
}

test("marketing app is isolated under its base path", async ({ page }) => {
  const rootResponse = await page.goto("/");
  expect(rootResponse?.status()).toBe(404);

  const marketingResponse = await page.goto(withBasePath("/"));
  expect(marketingResponse?.ok()).toBe(true);
  await expect(page).toHaveTitle(/Signy/);
});

test("marketing images resolve under the marketing base path", async ({ page }) => {
  for (const path of [
    "/",
    "/how-it-works",
    "/platform",
    "/trust",
    "/solutions/banking",
    "/solutions/healthcare",
    "/use-cases/service-confirmation",
  ]) {
    await page.goto(withBasePath(path));
    await expectAllImagesLoaded(page);
  }
});

test("desktop header exposes the primary CTA without the mobile menu", async ({ page }) => {
  await page.goto(withBasePath("/"));

  await expect(page.getByTestId("desktop-demo-cta")).toBeVisible();
  await expect(page.getByTestId("mobile-menu-button")).toBeHidden();
  await expectNoHorizontalOverflow(page);
});

test("mobile header collapses the CTA into an accessible menu", async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 932 });
  await page.goto(withBasePath("/"));

  await expect(page.getByTestId("desktop-demo-cta")).toBeHidden();
  await expect(page.getByTestId("mobile-menu-button")).toBeVisible();

  await page.getByTestId("mobile-menu-button").click();

  await expect(page.getByTestId("mobile-navigation")).toBeVisible();
  await expect(page.getByTestId("mobile-demo-cta")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("key marketing pages have no serious or critical automated accessibility violations", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const path of ["/", "/how-it-works", "/trust", "/request-demo"]) {
    await page.goto(withBasePath(path));

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
      .analyze();

    const blocking = results.violations.filter(
      (violation) => violation.impact === "serious" || violation.impact === "critical",
    );

    expect(blocking, `${withBasePath(path)} has blocking accessibility violations`).toEqual([]);
  }
});
