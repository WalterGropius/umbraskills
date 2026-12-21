import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Landscape from "@/components/Landscape";
import Icon from "@/components/Icon";
import { openGraphBase } from "@/lib/metadata";
import { areas, groups, groupById, groupHref, introCallHref, tiers } from "@/lib/content";

// Skupiny jsou jen ty z content.ts; cokoli jiného je rovnou 404 (jinak by server každou
// vymyšlenou adresu vykreslil a natrvalo uložil do cache).
export const dynamicParams = false;

export function generateStaticParams() {
  return groups.map((g) => ({ id: g.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const g = groupById((await params).id);
  if (!g) return {};
  return {
    title: g.title,
    description: g.hook,
    openGraph: { ...openGraphBase, title: g.title, description: g.hook, url: `/skupiny/${g.id}` },
  };
}

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const g = groupById((await params).id);
  if (!g) notFound();
  const area = areas.find((a) => a.id === g.area)!;
  const sibling = groups.find((x) => x.area === g.area && x.id !== g.id);
  const tier = tiers[g.tier];

  return (
    <>
      <Header />
      <main>
        <section className="ghero">
          <Landscape scene={g.scene} className="ghero__art" />
          <div className="ghero__shade" aria-hidden="true" />
          <div className="container ghero__inner">
            <Link href={`/#${area.id}`} className="crumb">
              ← {area.title}
            </Link>
            <h1>{g.title}</h1>
            <p className="ghero__sub">{g.subtitle}</p>
          </div>
        </section>

        <section className="section">
          <div className="container gdetail">
            <div data-reveal>
              <p className="gdetail__hook">{g.hook}</p>
              <h2 className="h3">Co se naučíte</h2>
              <ul className="checks">
                {g.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <h2 className="h3">Jaké změny si odnesete</h2>
              <ul className="checks">
                {g.changes.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <h2 className="h3">Jak skupina probíhá</h2>
              <ul className="facts">
                <li><Icon name="people" size={22} /> 1–3 účastníci, uzavřená skupina</li>
                <li><Icon name="cap" size={22} /> vede odborník-moderátor</li>
                <li><Icon name="spark" size={22} /> AI podpora: otázky, shrnutí, cvičení</li>
                <li><Icon name="video" size={22} /> online, 1× týdně</li>
                <li><Icon name="doc" size={22} /> po absolvování osvědčení</li>
              </ul>
            </div>
            <aside className="booking glow">
              <p className="price__label">{tier.label}</p>
              <p className="price__num">
                {tier.price}&nbsp;Kč <span>/ setkání</span>
              </p>
              <a className="btn btn--gold btn--block" href={groupHref(g.title)}>
                {g.cta}
              </a>
              <a className="btn btn--ghost btn--block" href={introCallHref}>
                Nejdřív 15 min zdarma
              </a>
              <p className="booking__note">
                Ozveme se s volnými termíny. Nejde o terapii — jde o rozvoj a podporu.
              </p>
            </aside>
          </div>
        </section>

        {sibling && (
          <section className="section section--paper">
            <div className="container">
              <p className="kicker">Ve stejné oblasti</p>
              <Link href={`/skupiny/${sibling.id}`} className="gcard gcard--wide" data-reveal>
                <span className="gcard__img">
                  <Landscape scene={sibling.scene} className="art" />
                </span>
                <span className="gcard__text">
                  <strong>{sibling.title}</strong>
                  <span>{sibling.subtitle}</span>
                </span>
                <span className="gcard__go" aria-hidden="true">
                  <Icon name="arrow" size={16} />
                </span>
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
