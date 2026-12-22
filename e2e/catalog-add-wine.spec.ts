import { expect, test } from "@playwright/test";

test("AC1 — un vin ajouté au catalogue y est toujours après rechargement", async ({ page }) => {
  const wineName = "Saint-Joseph 2022";
  await page.goto("/catalogue");

  const form = page.getByTestId("wine-form");
  await form.getByTestId("wine-name").fill(wineName);
  await form.getByTestId("wine-price").fill("18,50");
  await form.getByTestId("wine-stock").fill("6");
  await form.getByRole("button").click();
  await expect(page.getByTestId("wine-list")).toContainText(wineName);

  await page.reload();

  await expect(page.getByTestId("wine-list")).toContainText(wineName);
});
