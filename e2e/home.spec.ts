import { expect, test } from "@playwright/test";

test("home page answers", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "PifCash" })).toBeVisible();
});
