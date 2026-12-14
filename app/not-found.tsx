import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container container--narrow">
          <p className="kicker">404</p>
          <h1 className="section-title">
            Tahle stránka <em>neexistuje.</em>
          </h1>
          <p className="section-lead">
            <Link href="/" className="plain-link">
              Zpět na úvod
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
