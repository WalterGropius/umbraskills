import Link from "next/link";
export default function NotFound() {
  return (
    <main className="section"><div className="container container--narrow">
      <h1 className="section-title">Tahle stránka neexistuje.</h1>
      <p><Link href="/">Zpět na úvod</Link></p>
    </div></main>
  );
}
