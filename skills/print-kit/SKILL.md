---
name: print-kit
description: Design and export print-ready business cards, gift vouchers, leaflets and posters from HTML/CSS as PDFs with bleed plus PNG previews. Use when a client needs printed materials (vizitky, poukazy, letáky, plakáty) matching an existing web or brand style.
---

# Print kit: HTML → print-ready PDF

Build print materials as one HTML file with one `.sheet` per printed side, then render
with `scripts/render.js` (Playwright/Chromium). Texts stay vector, fonts are embedded,
and the brand CSS from the client's website can be reused directly.

## 1. Gather before designing

- Brand: colours, fonts, logo (SVG symbol if possible), photo set. Reuse the site's tokens.
- Exact contact data for every item: names with titles, phones, emails, web, socials.
  **Verify that each printed email or domain actually works.** Print can't be fixed later.
- Which photos may be printed. If children appear, run the `blur-children-faces` skill
  first, and prefer shots where kids are small or turned away.
- What the client explicitly asked for (e.g. "Christmas vouchers with the website on them").

## 2. Standard formats (trim size → sheet size with 3 mm bleed)

| Item | Trim | Sheet (`style`) |
| --- | --- | --- |
| Business card (CZ/EU) | 90 × 50 mm | `width:96mm;height:56mm` |
| Gift voucher, fits DL envelope | 210 × 99 mm | `width:216mm;height:105mm` |
| Leaflet A6 / A5 / A4 | 105×148 / 148×210 / 210×297 | +6 mm each side total |
| Square card | 148 × 148 mm | `width:154mm;height:154mm` |

## 3. Source conventions

```html
<style>
  @page { margin: 0 }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body.render { padding: 0; background: none; }
  body.render .sheet { display: none; }
  body.render .sheet.on { display: block; }
  .sheet { position: relative; overflow: hidden; }
  .safe { position: absolute; inset: calc(3mm + 4mm); } /* bleed + safe margin */
</style>

<div class="sheet" id="card-front" data-out="card-front"
     data-pdf="card-anna-90x50.pdf,card-petr-90x50.pdf" style="width:96mm;height:56mm">…</div>
<div class="sheet" id="card-anna" data-out="card-back-anna" data-pdf="card-anna-90x50.pdf" style="width:96mm;height:56mm">…</div>
```

- Size everything in `mm`/`pt`. Backgrounds and photos run to the sheet edge (into the
  bleed); text, logos and QR codes stay inside `.safe`.
- Minimum sizes: body text ≥ 6 pt, hairlines ≥ 0.25 mm, QR ≥ 15 mm with a quiet zone.
- QR code: `python3 -c "import qrcode, qrcode.image.svg as s; q=qrcode.QRCode(border=0,image_factory=s.SvgPathFillImage); q.add_data('https://example.cz'); q.make_image().save('qr.svg')"`
- Vouchers: front = emotional (photo + one line), back = hand-fill fields (for / from /
  for what / value / valid until / voucher no.) + "how to redeem" + contact + QR.
  Make a seasonal front and a year-round front that share one back.

## 4. Render and check

```bash
npx -p playwright node scripts/render.js path/to/print.html path/to/export 3
```

Then, every time:
1. Open the previews and look for decorations overlapping text, text near the trim,
   wrong crops, and blurred faces that dominate the composition.
2. Check the PDF page sizes: MediaBox in points = mm × 2.835 (96 mm ≈ 272 pt).
3. Write a short README for the client/printer: files, trim + bleed, paper
   suggestions (cards 350 g matt + soft-touch; vouchers 300–350 g uncoated-feel matt so
   they can be written on; leaflets 170 g matt), quantities, and an
   **"ověřit před tiskem" checklist** (mailbox exists, phone numbers, voucher terms).

Note for the client: output is RGB, and the printer converts to CMYK. Pastels shift slightly.
