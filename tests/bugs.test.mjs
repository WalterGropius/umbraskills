import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { after, before, test } from "node:test";
import { launch, root, startSite } from "./helpers.mjs";

let site, browser;
before(async () => {
  site = await startSite();
  browser = await launch();
});
after(async () => {
  await browser?.close();
  site?.stop();
});

const meta = (html, prop) => html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1];

for (const path of ["/", "/skupiny/hsp", "/ochrana-osobnich-udaju"]) {
  test(`na displeji 320 px není nic uříznuté: ${path}`, async () => {
    const page = await browser.newPage({ viewport: { width: 320, height: 700 }, reducedMotion: "reduce" });
    await page.goto(site.url + path);
    await page.evaluate(() => document.fonts.ready);
    const cut = await page.evaluate(() => {
      const out = [];
      for (const el of document.querySelectorAll("header *, main *, footer *")) {
        if (el.closest("[aria-hidden=true], svg")) continue;
        const boxes = el.matches(".btn") ? [el.getBoundingClientRect()] : [];
        for (const n of el.childNodes) {
          if (n.nodeType !== Node.TEXT_NODE || !n.data.trim()) continue;
          const range = document.createRange();
          range.selectNodeContents(n);
          boxes.push(range.getBoundingClientRect());
        }
        if (boxes.some((b) => b.left < 0 || b.right > innerWidth)) out.push(el.textContent.trim().slice(0, 40));
      }
      return out;
    });
    await page.close();
    assert.deepEqual(cut, []);
  });
}

test("odkaz na oblast doskočí těsně pod hlavičku, stejně jako ostatní kotvy", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const top = {};
  for (const id of ["skupiny", "vztahy", "odolnost"]) {
    await page.goto("about:blank");
    await page.goto(`${site.url}/#${id}`);
    await page.waitForFunction(() => scrollY > 0);
    top[id] = await page.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
  }
  await page.close();
  assert.deepEqual(top, { skupiny: 92, vztahy: 92, odolnost: 92 });
});

test("při tisku jsou vidět i bloky, ke kterým se ještě nedoscrollovalo", async () => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(site.url);
  await page.waitForSelector(".reveal");
  await page.emulateMedia({ media: "print" });
  const hidden = await page.evaluate(
    () => [...document.querySelectorAll("[data-reveal]")].filter((e) => getComputedStyle(e).opacity !== "1").length
  );
  await page.close();
  assert.equal(hidden, 0);
});

test("náhled při sdílení odpovídá sdílené stránce, ne úvodu", async () => {
  const group = await (await fetch(`${site.url}/skupiny/hsp`)).text();
  assert.equal(meta(group, "og:title"), "Průvodce světem vysoce citlivých lidí (HSP)");
  assert.equal(meta(group, "og:url"), "https://umbraskills.com/skupiny/hsp");
  assert.match(meta(group, "og:description"), /^Slyšíte, že/);
  assert.equal(meta(group, "og:site_name"), "umbraskills");
  assert.equal(meta(group, "og:locale"), "cs_CZ");

  const privacy = await (await fetch(`${site.url}/ochrana-osobnich-udaju`)).text();
  assert.equal(meta(privacy, "og:title"), "Ochrana osobních údajů a AI");
  assert.equal(meta(privacy, "og:url"), "https://umbraskills.com/ochrana-osobnich-udaju");

  const home = await (await fetch(site.url)).text();
  assert.equal(meta(home, "og:url"), "https://umbraskills.com");
});

test("neznámá skupina vrátí 404 a nic se neukládá na server", async () => {
  const id = `neexistuje-${Date.now()}`;
  const res = await fetch(`${site.url}/skupiny/${id}`);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /Zpět na úvod/);
  await new Promise((r) => setTimeout(r, 300));
  assert.equal(existsSync(`${root}/.next/server/app/skupiny/${id}.html`), false);
});
