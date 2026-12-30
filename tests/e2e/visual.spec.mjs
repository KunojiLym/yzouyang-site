import { test, expect } from "@playwright/test";

// CI compares Linux Chromium screenshots in visual.spec.mjs-snapshots.
// To refresh them on Linux, match the date used by the CI test build.
//
//   SITE_BASE_PATH="" SITE_BUILD_DATE=2026-12-30 uv run python scripts/build.py
//   npm run test:visual -- --update-snapshots
//
// Review the desktop and mobile diffs before committing any changed PNGs.
const ROUTES = ["/", "/systems/", "/notes/", "/credentials/"];

function slugFor(route) {
  const trimmed = route.replace(/^\/|\/$/g, "");
  return trimmed === "" ? "home" : trimmed.replace(/\//g, "-");
}

test.describe("visual regression", () => {
  for (const route of ROUTES) {
    test(`${route} matches baseline`, async ({ page }) => {
      await page.goto(route, { waitUntil: "networkidle" });
      // Freeze CSS animations/transitions so a timing difference doesn't
      // register as a false-positive visual diff.
      await expect(page).toHaveScreenshot(`${slugFor(route)}.png`, {
        fullPage: true,
        animations: "disabled",
      });
    });
  }
});
