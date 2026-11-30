import { expect, test } from "@playwright/test";
import { facingStatus, fastTravel, openGameWithKeyboard, pointOfInterest, tapKeys, tapsTo, walkTimeout } from "./walk";

test("walking up to CalculiX models in the Maker workshop photographs it", async ({ page }) => {
  await openGameWithKeyboard(page);
  const poi = pointOfInterest("calculix-models");
  const landing = await fastTravel(page, "maker-workshop");

  const taps = tapsTo(landing, poi.placement, { face: true });
  await tapKeys(page, taps);
  await expect(page.getByRole("status")).toHaveText(facingStatus(poi.title), { timeout: walkTimeout(taps) });
  await page.keyboard.press("Space");

  await expect(page.getByRole("dialog", { name: poi.title })).toBeVisible();
  await expect(page.getByRole("dialog", { name: poi.title })).toContainText("NAFEMS");
});

test("walking up to track-back in the Maker workshop photographs it", async ({ page }) => {
  await openGameWithKeyboard(page);
  const poi = pointOfInterest("track-back");
  const landing = await fastTravel(page, "maker-workshop");

  const taps = tapsTo(landing, poi.placement, { face: true });
  await tapKeys(page, taps);
  await expect(page.getByRole("status")).toHaveText(facingStatus(poi.title), { timeout: walkTimeout(taps) });
  await page.keyboard.press("Space");

  await expect(page.getByRole("dialog", { name: poi.title })).toBeVisible();
  await expect(page.getByRole("dialog", { name: poi.title })).toContainText("Music party game");
});
