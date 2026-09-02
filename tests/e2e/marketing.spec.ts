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
  const sources = await page.locator("img").evaluateAll((nodes) =>
    Array.from(
      new Set(
        nodes
          .map((node) => (node instanceof HTMLImageElement ? node.currentSrc || node.src : ""))
          .filter(Boolean),
      ),
    ),
  );

  for (const source of sources) {
    const loaded = await page.evaluate(async (src) => {
      const probe = new Image();

      return await new Promise<boolean>((resolve) => {
        const timeout = window.setTimeout(() => resolve(false), 10_000);

        probe.onload = () => {
          window.clearTimeout(timeout);
          resolve(probe.naturalWidth > 0);
        };
        probe.onerror = () => {
          window.clearTimeout(timeout);
          resolve(false);
        };
        probe.src = src;
      });
    }, source);

    expect(loaded, `Image failed to load: ${source} on ${page.url()}`).toBe(true);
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
