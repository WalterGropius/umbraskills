import Link from "next/link";
import Logo from "./Logo";
import { introCallHref } from "@/lib/content";

const links = [
  { href: "/#skupiny", label: "Skupiny" },
  { href: "/#jak-to-funguje", label: "Jak to funguje" },
  { href: "/#ai", label: "AI podpora" },
  { href: "/#cenik", label: "Ceník" },
  { href: "/#o-nas", label: "O nás" },
];

export default function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="header__logo" aria-label="umbraskills.com — úvod">
          <Logo />
        </Link>
        <nav className="header__nav" aria-label="Hlavní navigace">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--dark btn--sm" href={introCallHref}>
          15 min zdarma
        </a>
      </div>
    </header>
  );
}
