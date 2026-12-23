import { expect, test } from "@playwright/test";

test("admin still shows public chrome", async ({ page }) => {
  const response = await page.goto("/admin");
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator("body")).toContainText(/Sayagaki/i);
  await expect(page.locator("#login")).toBeAttached();
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
});
