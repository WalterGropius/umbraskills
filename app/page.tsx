import type { CSSProperties } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroScene from "@/components/HeroScene";
import Landscape, { LandscapeSprite } from "@/components/Landscape";
import Rosette from "@/components/Rosette";
import Icon from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import {
  site,
  areas,
  groups,
  groupsInArea,
  structure,
  aiRoles,
  sessionUses,
  avatars,
  benefits,
  steps,
  tiers,
  credentials,
  faq,
  introCallHref,
} from "@/lib/content";

const sessionIcons = ["doc", "bulb", "chat", "list", "dumbbell"];
const roleIcons = ["chat", "people", "book", "shield", "target"];
const benefitIcons = ["shield", "people", "compass", "heart"];

const heroFacts = [
  { icon: "people", text: "1–3 účastníci" },
  { icon: "cap", text: "Vede odborník" },
  { icon: "spark", text: "AI podpora" },
  { icon: "video", text: "Online" },
];

// pomalu běžící pás: podtitulky skupin (bez obecného „Podpůrná skupina“)
const phrases = groups.map((g) => g.subtitle).filter((s) => s !== "Podpůrná skupina");

/** Pořadí prvku pro postupné vynořování (viz .reveal v globals.css). */
const d = (i: number) => ({ "--d": i }) as CSSProperties;

export default function Home() {
  return (
    <>
      <LandscapeSprite scenes={["lake", ...areas.map((a) => a.scene), ...groups.map((g) => g.scene)]} />
      <Header />
      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="hero">
          <HeroScene />
          <div className="container hero__inner">
            <div className="hero__text">
              <p className="kicker">Hlubší porozumění / Větší síla / Lepší vztahy</p>
              <h1 className="hero__title">
                Vnitřní síla začíná
                <br />
                <em>porozuměním sám&nbsp;sobě.</em>
              </h1>
              <p className="hero__lead">
                Uzavřené online skupiny pro osobní rozvoj, emoční odolnost a&nbsp;zdravé vztahy.
                Malá skupina, odborník a&nbsp;AI jako další člen podpory — bezpečný prostor pro
                skutečnou změnu.
              </p>
              <div className="hero__actions">
                <a className="btn btn--gold" href="#skupiny">
                  Vybrat skupinu <Icon name="arrow" size={18} />
                </a>
                <a className="btn btn--ghost" href={introCallHref}>
                  Úvodní hovor 15 min zdarma
                </a>
              </div>
              <ul className="hero__facts">
                {heroFacts.map((f) => (
                  <li key={f.text}>
                    <Icon name={f.icon} size={17} />
                    {f.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- Rozcestník (4 oblasti) ---------------- */}
        <section className="section section--wants" aria-labelledby="want-title">
          <div className="container">
            <h2 id="want-title" className="visually-hidden">
              S čím vám pomůžeme
            </h2>
            <div className="wants">
              {areas.map((a, i) => (
                <a key={a.id} className="want glow" href={`#${a.id}`} data-reveal style={d(i)}>
                  <div className="want__band">
                    <Landscape shared scene={a.scene} className="art" />
                    <span className="want__icon">
                      <Icon name={a.icon} size={22} />
                    </span>
                  </div>
                  <div className="want__body">
                    <h3>{a.short}</h3>
                    <p>{a.want}</p>
                    <span className="want__cta">
                      {a.cta} <Icon name="arrow" size={16} />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Běžící pás ---------------- */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((k) => (
              <div key={k} className="marquee__group">
                {phrases.map((p) => (
                  <span key={p}>{p}</span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ---------------- Síla skupiny ---------------- */}
        <section className="power" aria-labelledby="power-title">
          <div className="power__ornament" aria-hidden="true">
            <Rosette className="spin-slow" n={26} rx={490} ry={170} />
            <Rosette className="spin-slow spin-slow--rev" n={18} rx={460} ry={290} />
          </div>
          <div className="container power__grid">
            <div data-reveal>
              <h2 id="power-title" className="power__title">
                Síla skupiny.
                <br />
                Podpora AI.
                <br />
                <em>Skutečná změna.</em>
              </h2>
              <p className="power__lead">
                Malé uzavřené skupiny (1–3 účastníci) s&nbsp;moderátorem-odborníkem a&nbsp;AI jako
                dalším členem podpory. Lidská zkušenost a&nbsp;moderní nástroje na jednom místě.
              </p>
            </div>
            <ul className="power__list glow" data-reveal style={d(1)}>
              {structure.map((s) => (
                <li key={s.title}>
                  <span className="ring-icon">
                    <Icon name={s.icon} size={22} />
                  </span>
                  <div>
                    <strong>{s.title}</strong>
                    <span>{s.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- Skupiny ---------------- */}
        <section id="skupiny" className="section" aria-labelledby="groups-title">
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">Naše základní oblasti</p>
              <h2 id="groups-title" className="section-title">
                Vyberte oblast, která nejlépe odpovídá <em>vaší situaci</em>
              </h2>
              <p className="section-lead">
                Každá oblast má dvě skupiny. Společně jich je osm — a&nbsp;další přibývají podle
                toho, co potřebujete.
              </p>
            </header>

            <div className="areas">
              {areas.map((a, i) => (
                <article key={a.id} id={a.id} className="area glow" data-reveal style={d(i % 2)}>
                  <div className="area__band">
                    <Landscape shared scene={a.scene} className="art" />
                    <span className="area__icon">
                      <Icon name={a.icon} size={28} />
                    </span>
                  </div>
                  <div className="area__body">
                    <div className="area__head">
                      <h3>{a.title}</h3>
                      <span className="pill">Doporučení: {a.recommended}</span>
                    </div>
                    <p className="area__lead">{a.lead}</p>
                    <div className="area__groups">
                      {groupsInArea(a.id).map((g) => (
                        <Link key={g.id} href={`/skupiny/${g.id}`} className="gcard">
                          <span className="gcard__img">
                            <Landscape shared scene={g.scene} className="art" />
                          </span>
                          <span className="gcard__text">
                            <strong>{g.title}</strong>
                            <span>{g.subtitle}</span>
                            <em className={`tier tier--${g.tier}`}>{tiers[g.tier].price} Kč / setkání</em>
                          </span>
                          <span className="gcard__go" aria-hidden="true">
                            <Icon name="arrow" size={16} />
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Jak to funguje ---------------- */}
        <section id="jak-to-funguje" className="section section--paper" aria-labelledby="how-title">
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">Jak to funguje</p>
              <h2 id="how-title" className="section-title">
                Od prvního hovoru ke <em>skutečné změně</em>
              </h2>
            </header>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.n} className="step" data-reveal style={d(i)}>
                  <span className="step__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- AI ---------------- */}
        <section id="ai" className="ai" aria-labelledby="ai-title">
          <div className="ai__ornament" aria-hidden="true">
            <Rosette className="spin-slow" n={20} rx={480} ry={240} />
            <Rosette className="spin-slow spin-slow--rev" n={28} rx={492} ry={150} />
          </div>
          <div className="container">
            <header className="section-head section-head--dark" data-reveal>
              <p className="kicker">AI podpora</p>
              <h2 id="ai-title" className="section-title">
                AI jako další člen skupiny. <em>Člověk vede.</em>
              </h2>
              <p className="section-lead">
                Setkání vždy vede odborník. AI pomáhá s&nbsp;otázkami, různými pohledy, shrnutím
                a&nbsp;cvičeními — tak, aby z&nbsp;každého setkání zůstalo víc.
              </p>
            </header>

            <div className="ai__grid">
              <div className="panel glow" data-reveal>
                <h3 className="panel__title">Role AI ve skupině</h3>
                <ul className="feature-list">
                  {aiRoles.map((r, i) => (
                    <li key={r.title}>
                      <Icon name={roleIcons[i]} size={26} />
                      <div>
                        <strong>{r.title}</strong>
                        <span>{r.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="panel panel--light glow" data-reveal style={d(1)}>
                <h3 className="panel__title">Konkrétně během setkání</h3>
                <ul className="feature-list">
                  {sessionUses.map((r, i) => (
                    <li key={r.title}>
                      <Icon name={sessionIcons[i]} size={26} />
                      <div>
                        <strong>{r.title}</strong>
                        <span>{r.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="ai__sub" data-reveal>
              Tři podoby AI podpory
            </h3>
            <div className="avatars">
              {avatars.map((a, i) => (
                <div key={a.name} className={`avatar avatar--${a.tone} glow`} data-reveal style={d(i)}>
                  <div className="avatar__orb" aria-hidden="true">
                    <i />
                    <i />
                    <LogoMark size={60} />
                  </div>
                  <h4>{a.name}</h4>
                  <ul>
                    {a.traits.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="summary">
              <div className="summary__text" data-reveal>
                <h3 className="ai__sub ai__sub--left">Po každém setkání</h3>
                <p>
                  Dostanete stručné shrnutí: hlavní témata, vaše uvědomění a&nbsp;doporučení na
                  další týden. Časem uvidíte, jak se posouváte. Vidíte je jen vy.
                </p>
                <ul className="checks">
                  <li>Shrnutí a akční kroky</li>
                  <li>Sledování pokroku v čase</li>
                  <li>Doporučení cvičení a zdrojů na míru</li>
                </ul>
              </div>
              <div className="mock-wrap" data-reveal style={d(1)}>
                <div className="mock" role="figure" aria-label="Ukázka shrnutí setkání">
                  <div className="mock__bar">
                    <span />
                    <span />
                    <span />
                    <em>Ukázka</em>
                  </div>
                  <div className="mock__body">
                    <p className="mock__title">Shrnutí setkání</p>
                    <p className="mock__date">Skupina: Zdravá komunikace a asertivita · 3. setkání</p>
                    <p className="mock__h">Hlavní témata</p>
                    <ul>
                      <li>pracovní stres a hranice</li>
                      <li>náročná komunikace s kolegou</li>
                    </ul>
                    <p className="mock__h">Uvědomění</p>
                    <blockquote>„Když pojmenuji, co cítím, získám víc klidu a jasnosti v rozhovoru.“</blockquote>
                    <p className="mock__h">Na příští týden</p>
                    <ul className="mock__todo">
                      <li>5 minut vědomého dechu denně</li>
                      <li>zapsat si situace, kdy říkám „ne“</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Ceník ---------------- */}
        <section id="cenik" className="section" aria-labelledby="price-title">
          <div className="container">
            <header className="section-head" data-reveal>
              <p className="kicker">Ceník</p>
              <h2 id="price-title" className="section-title">
                Investujte <em>do sebe.</em>
              </h2>
            </header>
            <div className="prices">
              {(Object.keys(tiers) as (keyof typeof tiers)[]).map((t, i) => (
                <div key={t} className={`price price--${t}${t === "premium" ? "" : " glow"}`} data-reveal style={d(i)}>
                  <p className="price__label">{tiers[t].label}</p>
                  <p className="price__num">
                    {tiers[t].price}&nbsp;Kč <span>/ setkání</span>
                  </p>
                  <p className="price__text">{tiers[t].text}</p>
                  <ul>
                    {groups
                      .filter((g) => g.tier === t)
                      .map((g) => (
                        <li key={g.id}>
                          <Link href={`/skupiny/${g.id}`}>{g.title}</Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div className="price price--solo glow" data-reveal style={d(2)}>
                <p className="price__label">Individuálně</p>
                <p className="price__num">
                  od 1&nbsp;500&nbsp;Kč <span>/ 60 min</span>
                </p>
                <p className="price__text">Konzultace na míru, diskrétně a online.</p>
                <p className="price__free">
                  <strong>Úvodní hovor 15 minut zdarma.</strong> Dostanete rychlou podporu
                  a&nbsp;společně vybereme, co vám pomůže nejvíc.
                </p>
                <a className="btn btn--gold btn--block" href={introCallHref}>
                  Domluvit hovor zdarma
                </a>
              </div>
            </div>
            <p className="prices__note">
              Pro pravidelné účastníky připravujeme zvýhodněný balíček 10&nbsp;setkání.
            </p>

            <div className="benefits">
              {benefits.map((b, i) => (
                <div key={b.title} className="benefit" data-reveal style={d(i)}>
                  <span className="ring-icon">
                    <Icon name={benefitIcons[i]} size={22} />
                  </span>
                  <strong>{b.title}</strong>
                  <span>{b.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- O nás ---------------- */}
        <section id="o-nas" className="section section--paper" aria-labelledby="about-title">
          <div className="container about">
            <div data-reveal>
              <p className="kicker">Kdo za tím stojí</p>
              <h2 id="about-title" className="section-title">
                Odbornost, která má <em>lidskou tvář</em>
              </h2>
              <p className="section-lead">
                umbraskills připravují Míša a&nbsp;Martin. Skupiny vede{" "}
                <strong>{site.operator}</strong> — přes 20 let praxe v&nbsp;krizové intervenci,
                poradenství a&nbsp;vzdělávání.
              </p>
              <ul className="checks">
                {credentials.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <aside className="notice glow" data-reveal style={d(1)}>
              <span className="ring-icon">
                <Icon name="shield" size={22} />
              </span>
              <h3>Nejde o terapii</h3>
              <p>
                Skupiny jsou edukační, rozvojové a&nbsp;podpůrné. Učíme dovednosti, které vám
                pomohou pomoci si sami. Když je potřeba víc, doporučíme ověřené terapeuty z&nbsp;naší
                sítě.
              </p>
            </aside>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section className="section" aria-labelledby="faq-title">
          <div className="container container--narrow">
            <header className="section-head" data-reveal>
              <p className="kicker">Časté otázky</p>
              <h2 id="faq-title" className="section-title">
                Než se <em>přihlásíte</em>
              </h2>
            </header>
            <div className="faq" data-reveal>
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- CTA ---------------- */}
        <section id="kontakt" className="cta">
          <Landscape shared scene="lake" className="cta__art" />
          <div className="cta__shade" aria-hidden="true" />
          <div className="cta__ornament" aria-hidden="true">
            <Rosette className="spin-slow" n={24} rx={490} ry={180} />
            <Rosette className="spin-slow spin-slow--rev" n={16} rx={450} ry={300} />
          </div>
          <div className="container cta__inner" data-reveal>
            <h2 className="cta__title">
              Investujte do sebe.
              <br />
              <em>Je to ta nejjistější investice.</em>
            </h2>
            <div className="cta__actions">
              <a className="btn btn--gold" href={introCallHref}>
                Úvodní hovor 15 min zdarma <Icon name="arrow" size={18} />
              </a>
              <a className="cta__link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <a className="cta__link" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
