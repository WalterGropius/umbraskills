# umbraskills.com

Web pro **umbraskills**: malé uzavřené online skupiny (1–3 účastníci) s moderátorem-odborníkem
a AI jako dalším členem podpory. Projekt Míši a Martina (Myslím srdcem).
Next.js (App Router, TypeScript), plně statický, nasazení na Vercel.

## Spuštění

Potřebujete Node.js 20 nebo novější (vyzkoušeno na 22). Žádné proměnné prostředí ani klíče
nejsou potřeba. Build si stahuje písma z Google Fonts, takže vyžaduje připojení k internetu;
hotový web už je servíruje sám.

```bash
npm ci
npm run dev                  # vývoj: http://localhost:3000
npm run build && npm start   # produkční verze
```

## Testy

Testy ověřují hotový build ve skutečném Chromiu, proto nejdřív `npm run build`:

```bash
npx playwright-core install chromium   # jen poprvé
npm run build && npm test
```

Vlastní prohlížeč lze zadat proměnnou `CHROMIUM_PATH=/cesta/k/chromium`.

- `tests/bugs.test.mjs`: úzké displeje, kotvy, tisk, náhledy při sdílení, 404
- `tests/a11y.test.mjs`: kontrast a názvy pro čtečky
- `tests/performance.test.mjs`: velikost úvodní stránky, krajiny bez duplicit

## Kde co je

- `lib/content.ts`: **skupiny, ceny skupin, kontakty, kroky, FAQ** a další opakované texty.
  Při změně ceny upravte `tiers` i odpověď „Kolik to stojí?“ ve `faq` (ceny jsou v ní vypsané)
- `app/page.tsx`: úvodní stránka (oblasti, skupiny, AI podpora, ceník, O nás, FAQ), včetně
  nadpisů a úvodních textů sekcí a ceny individuální konzultace
- `lib/metadata.ts`: společný základ náhledu při sdílení (Open Graph)
- `app/skupiny/[id]`: detail každé z 8 skupin (generuje se ze `groups`)
- `app/ochrana-osobnich-udaju`: GDPR včetně zpracování dat AI (pracovní verze)
- `components/Landscape.tsx`: vlastní vektorové krajiny za soumraku (místo fotobanky);
  scénu skupiny určuje `scene` v `content.ts`. Až budou skutečné fotky,
  stačí je nahradit `next/image`. Úvodní stránka má každou scénu v HTML jen jednou
  (`LandscapeSprite`) a karty se na ni odkazují přes `<Landscape shared>`.

## Vzhled a pohyb

Tmavý „eclipse“ vzhled: teplá čerň, zlato, nadpisy písmem Fraunces, texty Manrope.
Barvy, řez nadpisů a rádiusy jsou jako proměnné na začátku `app/globals.css`.

- `components/HeroScene.tsx`: úvodní scéna — zatmění s dýchající korónou (10 s = 4 s nádech,
  6 s výdech), dvě protiběžné růžice, rozpínající se kruhy, hřeben s postavou. Velikost a
  poloha se řídí proměnnými `--S`, `--ex`, `--ey` u `.hero`.
- `components/Rosette.tsx`: zlatá růžice z elips; používá ji hero i ornamenty sekcí.
- `components/Motion.tsx`: jediný klientský skript — vynořování při scrollu (`data-reveal`),
  odlesk na kartách (`.glow`), paralaxa hera a průhledná hlavička nahoře.

Všechny smyčky běží jen přes `transform`/`opacity`. Při `prefers-reduced-motion` se pohyb
vypne a obsah zůstane celý viditelný; bez JavaScriptu také.

## Před ostrým spuštěním

- [ ] e-mail na doméně (např. info@umbraskills.com). Teď vede kontakt na Míšin Gmail (`site.email`)
- [ ] IČO a sídlo provozovatele v zásadách ochrany osobních údajů
- [ ] cena balíčku 10 setkání (zatím „připravujeme“)
- [ ] rezervace a platby: teď tlačítka otevírají předvyplněný e-mail. Další krok je
      platební brána (Stripe/Comgate) + automatické zaslání odkazu do online místnosti
- [ ] výběr AI nástroje a zpracovatelská smlouva (data se nesmí používat k trénování)
- [ ] doména umbraskills.com → Vercel (A `@` → 76.76.21.21, CNAME `www` → cname.vercel-dns.com)
