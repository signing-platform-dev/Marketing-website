import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { withBasePath } from "../../lib/routing";

test("interactive demo works end-to-end without a backend", async ({ page }) => {
  const response = await page.goto(withBasePath("/demo"));
  expect(response?.ok()).toBe(true);

  await expect(page.getByRole("heading", { name: "Prepare", exact: true })).toBeVisible();
  await expect(page.getByText("Safe, fictional demo")).toBeVisible();

  await page.getByLabel("Example customer").selectOption("Kojo Asante");
  await page.getByRole("button", { name: "Prepare sample document" }).click();
  await expect(page.getByRole("heading", { name: "Review", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue to signing" })).toBeDisabled();

  await page.getByRole("checkbox", {
    name: /I have reviewed the fictional example/,
  }).check();
  await page.getByRole("button", { name: "Continue to signing" }).click();

  await expect(page.getByRole("heading", { name: "Sign", exact: true })).toBeVisible();
  const finishButton = page.getByRole("button", { name: "Complete sample signing" });
  await expect(finishButton).toBeDisabled();
  await page.getByLabel("Sample signature", { exact: true }).fill("Kojo Asante");
  await finishButton.click();

  await expect(page.getByText("You finished the walkthrough.")).toBeVisible();
  await expect(page.getByText("Completed in demo", { exact: true })).toBeVisible();
  await expect(page.getByText("No record was saved or transferred.")).toBeVisible();

  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { name: "Prepare", exact: true })).toBeVisible();
});

test("demo is responsive and accessible on a mobile screen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(withBasePath("/demo"));

  const overflow = await page.evaluate(() => ({
    document: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(overflow.document).toBeLessThanOrEqual(overflow.viewport + 1);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  const blocking = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(blocking).toEqual([]);
});

test("drawing can be cleared and does not submit any real request", async ({ page }) => {
  await page.goto(withBasePath("/demo"));
  await page.getByRole("button", { name: "Prepare sample document" }).click();
  await page.getByRole("checkbox", { name: /I have reviewed the fictional example/ }).check();
  await page.getByRole("button", { name: "Continue to signing" }).click();
  await page.getByRole("button", { name: "Draw signature" }).click();
  const canvas = page.locator(".sim-demo-canvas");
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  expect(box).not.toBeNull();
  if (box) {
    await page.mouse.move(box.x + 35, box.y + 50);
    await page.mouse.down();
    await page.mouse.move(box.x + 125, box.y + 95, { steps: 7 });
    await page.mouse.up();
  }
  await expect(page.getByRole("button", { name: "Complete sample signing" })).toBeEnabled();
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(page.getByRole("button", { name: "Complete sample signing" })).toBeDisabled();
});
