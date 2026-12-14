import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo size={34} />
          <p className="footer__tag">{site.tagline}</p>
        </div>
        <div className="footer__cols">
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
          </p>
          <p>
            Provozuje {site.operator}
            <br />
            <Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů a AI</Link>
          </p>
        </div>
      </div>
      <div className="container footer__note">
        Skupiny mají edukační, rozvojový a podpůrný charakter a nenahrazují psychoterapii ani
        lékařskou péči. V akutní krizi volejte Linku první psychické pomoci 116 123 nebo 155.
      </div>
      <p className="footer__mark" aria-hidden="true">
        umbraskills
      </p>
    </footer>
  );
}
