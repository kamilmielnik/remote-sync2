import { expect, test } from "@playwright/test";

test("shows the number of movies from Pagila", async ({ page }) => {
  await page.goto("");

  const panel = page.getByRole("region", { name: "Number of movies" });

  await expect(panel).toBeVisible();
  await expect(panel.getByText(/^\d[\d,]*$/)).toBeVisible();
});
