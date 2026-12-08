// Render print sheets from an HTML source into print-ready PDFs + trimmed PNG previews.
//
// Usage:  npx -p playwright node render.js <source.html> [outDir] [bleedMm=3]
//
// Source conventions (see ../SKILL.md):
//   <div class="sheet" id="card-front" data-out="card-front" data-pdf="card-90x50.pdf"
//        style="width:96mm;height:56mm">…</div>
// - width/height = trim size + 2 × bleed, set inline in mm
// - sheets sharing a data-pdf become pages of one PDF, in DOM order (a sheet may list
//   several PDFs, comma-separated, e.g. a shared back side)
// - every sheet also gets a PNG preview cropped to the trim (bleed removed)
// - the page must define `body.render .sheet{display:none} body.render .sheet.on{display:block}`

const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const src = path.resolve(process.argv[2] || "tiskoviny.html");
const out = path.resolve(process.argv[3] || path.join(path.dirname(src), "export"));
const BLEED = Number(process.argv[4] || 3);
const MM = 96 / 25.4;

(async () => {
  fs.mkdirSync(path.join(out, "pdf"), { recursive: true });
  fs.mkdirSync(path.join(out, "preview"), { recursive: true });
  const browser = await chromium.launch();
  const url = "file://" + src;

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const sheets = await page.$$eval(".sheet", (els) =>
    els.map((e) => ({ id: e.id, out: e.dataset.out || e.id, pdf: (e.dataset.pdf || "").split(",").map((s) => s.trim()).filter(Boolean), w: e.style.width, h: e.style.height }))
  );

  const pdfs = {};
  for (const s of sheets) for (const p of s.pdf) (pdfs[p] ||= []).push(s);

  for (const [file, group] of Object.entries(pdfs)) {
    const ids = group.map((s) => s.id);
    await page.evaluate(({ ids, w, h }) => {
      document.body.classList.add("render");
      document.querySelectorAll(".sheet").forEach((s) => s.classList.toggle("on", ids.includes(s.id)));
      let st = document.getElementById("__pagesize");
      if (!st) { st = document.createElement("style"); st.id = "__pagesize"; document.head.appendChild(st); }
      st.textContent = `@page{size:${w} ${h};margin:0} .sheet.on{break-after:page} .sheet.on:last-of-type{break-after:auto}`;
    }, { ids, w: group[0].w, h: group[0].h });
    await page.pdf({ path: path.join(out, "pdf", file), width: group[0].w, height: group[0].h, printBackground: true, preferCSSPageSize: true });
    console.log("✓ pdf/" + file + ` (${ids.length} pages)`);
  }

  const prev = await browser.newPage({ deviceScaleFactor: 3.2, viewport: { width: 1000, height: 1000 } });
  await prev.goto(url, { waitUntil: "networkidle" });
  await prev.evaluate(() => document.fonts.ready);
  const bl = BLEED * MM;
  for (const s of sheets) {
    const b = await prev.locator(`#${s.id}`).boundingBox();
    await prev.screenshot({
      path: path.join(out, "preview", s.out + ".png"),
      clip: { x: b.x + bl, y: b.y + bl, width: b.width - 2 * bl, height: b.height - 2 * bl },
      fullPage: true,
    });
    console.log("✓ preview/" + s.out + ".png");
  }
  await browser.close();
})();
