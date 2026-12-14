"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Drobná vrstva pohybu nad statickým webem. Bez JS (nebo s omezeným pohybem) zůstává
// všechno viditelné — skript jen přidává:
//   • html[data-top]      → průhledná hlavička, dokud je stránka úplně nahoře
//   • [data-reveal]       → plynulé vynoření prvků při scrollu
//   • .glow               → zlatý odlesk na kartě, který sleduje kurzor
//   • .hero --px / --py   → jemná paralaxa úvodní scény
//   • [data-paused]       → animace bloků mimo obrazovku stojí
// bloky s nekonečnými animacemi
const LOOPS = ".hero__scene, .marquee, .power__ornament, .ai__ornament, .cta__ornament, .avatars, .mock-wrap, .price--premium";

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onScroll = () => root.toggleAttribute("data-top", window.scrollY < 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let io: IntersectionObserver | undefined;
    const timers: number[] = [];
    if (!reduce && "IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target as HTMLElement;
            el.classList.add("is-in");
            io?.unobserve(el);
            // po doběhnutí .reveal sundáme, aby karta zase měla své vlastní hover přechody
            const settle = () => {
              el.classList.remove("reveal");
              el.removeEventListener("transitionend", onEnd);
            };
            const onEnd = (t: TransitionEvent) => {
              if (t.target === el && t.propertyName === "transform") settle();
            };
            el.addEventListener("transitionend", onEnd);
            timers.push(window.setTimeout(settle, 2600));
          }
        },
        { rootMargin: "0px 0px -9% 0px" }
      );
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        // co je vidět hned po načtení, necháváme být — schovávají se jen prvky pod ohybem
        if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
          el.classList.add("reveal");
          io.observe(el);
        }
      }
    }

    // smyčky mimo obrazovku se pozastaví (šetří baterii); bez JS prostě běží dál
    let away: IntersectionObserver | undefined;
    if (!reduce && "IntersectionObserver" in window) {
      away = new IntersectionObserver(
        (entries) => {
          for (const e of entries) e.target.toggleAttribute("data-paused", !e.isIntersecting);
        },
        { rootMargin: "160px 0px" }
      );
      for (const el of document.querySelectorAll(LOOPS)) away.observe(el);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".glow");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    const hero = document.querySelector<HTMLElement>(".hero");
    let raf = 0;
    const onHero = (e: PointerEvent) => {
      if (!hero || e.pointerType !== "mouse") return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    if (hero && !reduce) hero.addEventListener("pointermove", onHero, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      hero?.removeEventListener("pointermove", onHero);
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      io?.disconnect();
      away?.disconnect();
    };
  }, [pathname]);

  return null;
}
