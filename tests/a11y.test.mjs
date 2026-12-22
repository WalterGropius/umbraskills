import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { launch, startSite } from "./helpers.mjs";

let site, browser, page;
before(async () => {
  site = await startSite();
  browser = await launch();
  page = await browser.newPage({ reducedMotion: "reduce" });
  await page.goto(site.url);
});
after(async () => {
  await browser?.close();
  site?.stop();
});

test("text v ukázce shrnutí má kontrast aspoň 4,5 : 1 (WCAG 1.4.3)", async () => {
  const ratios = await page.evaluate(() => {
    const lum = (rgb) => {
      const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map((v) => {
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const pair = (text, bg) => {
      const [a, b] = [
        lum(getComputedStyle(document.querySelector(text)).color),
        lum(getComputedStyle(document.querySelector(bg)).backgroundColor),
      ].sort((x, y) => y - x);
      return (a + 0.05) / (b + 0.05);
    };
    return {
      nadpisy: pair(".mock__h", ".mock"),
      datum: pair(".mock__date", ".mock"),
      ukazka: pair(".mock__bar em", ".mock__bar"),
    };
  });
  for (const [name, r] of Object.entries(ratios)) assert.ok(r >= 4.5, `${name}: ${r.toFixed(2)}`);
});

test("ukázka shrnutí má pro čtečky svůj název", async () => {
  assert.equal(await page.getByRole("figure", { name: "Ukázka shrnutí setkání" }).count(), 1);
});

test("název loga obsahuje jeho viditelný text (WCAG 2.5.3)", async () => {
  const logo = page.locator(".header__logo");
  const visible = (await logo.innerText()).trim();
  assert.ok((await logo.getAttribute("aria-label")).includes(visible), visible);
});
