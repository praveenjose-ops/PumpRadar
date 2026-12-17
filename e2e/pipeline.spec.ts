import { expect, test } from "@playwright/test";

test("ingest, enrich, filter, alert, and brief", async ({ page }) => {
  await page.goto("/pipeline");
  await page.getByRole("button", { name: "Run fixture pipeline" }).click();
  await expect(page).toHaveURL(/\/feed/);
  await page.getByLabel("State").fill("Maharashtra");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("link").filter({ hasText: /Maharashtra|refinery|NTPC|LPG|dosing/i }).first()).toBeVisible();
  await page.goto("/alerts");
  await expect(page.getByRole("heading", { name: "Instant" })).toBeVisible();
  await page.goto("/briefs");
  await expect(page.getByRole("heading", { name: "Top tenders" })).toBeVisible();
  await expect(page.getByText("841320 is excluded")).toBeVisible();
});
