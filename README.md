# umbraskills.com

Web pro **umbraskills**: malé uzavřené online skupiny (1–3 účastníci) s moderátorem-odborníkem
a AI jako dalším členem podpory. Projekt Míši a Martina (Myslím srdcem).
Next.js (App Router, TypeScript), plně statický, nasazení na Vercel.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Kde co je

- `lib/content.ts`: **všechny texty, ceny, skupiny a kontakty** (jediné místo k úpravám)
- `app/page.tsx`: úvodní stránka (oblasti, skupiny, AI podpora, ceník, O nás, FAQ)
- `app/skupiny/[id]`: detail každé z 8 skupin (generuje se ze `groups`)
- `app/ochrana-osobnich-udaju`: GDPR včetně zpracování dat AI (pracovní verze)
- `components/Landscape.tsx`: vlastní vektorové krajiny za soumraku (místo fotobanky);
  každá skupina má svou scénu (`scene` v `content.ts`). Až budou skutečné fotky,
  stačí je nahradit `next/image`.

## Před ostrým spuštěním

- [ ] e-mail na doméně (např. info@umbraskills.com). Teď vede kontakt na Míšin Gmail (`site.email`)
- [ ] IČO a sídlo provozovatele v zásadách ochrany osobních údajů
- [ ] cena balíčku 10 setkání (zatím „připravujeme“)
- [ ] rezervace a platby: teď tlačítka otevírají předvyplněný e-mail. Další krok je
      platební brána (Stripe/Comgate) + automatické zaslání odkazu do online místnosti
- [ ] výběr AI nástroje a zpracovatelská smlouva (data se nesmí používat k trénování)
- [ ] doména umbraskills.com → Vercel (A `@` → 76.76.21.21, CNAME `www` → cname.vercel-dns.com)
