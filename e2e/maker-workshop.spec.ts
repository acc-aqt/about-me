import { expect, test } from "@playwright/test";
import { facingStatus, fastTravel, openGameWithKeyboard, pointOfInterest, tapKeys, tapsTo, walkTimeout } from "./walk";

for (const { id, text } of [
  { id: "calculix-models", text: "NAFEMS" },
  { id: "track-back", text: "Music party game" },
]) {
  test(`walking up to ${id} in the Maker workshop photographs it`, async ({ page }) => {
    await openGameWithKeyboard(page);
    const poi = pointOfInterest(id);
    const landing = await fastTravel(page, "maker-workshop");

    const taps = tapsTo(landing, poi.placement, { face: true });
    await tapKeys(page, taps);
    await expect(page.getByRole("status")).toHaveText(facingStatus(poi.title), { timeout: walkTimeout(taps) });
    await page.keyboard.press("Space");

    await expect(page.getByRole("dialog", { name: poi.title })).toBeVisible();
    await expect(page.getByRole("dialog", { name: poi.title })).toContainText(text);
  });
}
