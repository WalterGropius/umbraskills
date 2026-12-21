import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";
import { openGraphBase } from "@/lib/metadata";

const title = "Ochrana osobních údajů a AI";
export const metadata: Metadata = {
  title,
  openGraph: { ...openGraphBase, title, url: "/ochrana-osobnich-udaju" },
};

const sections: [string, string][] = [
  ["Správce", `Správcem osobních údajů je ${site.operator}, provozující projekt umbraskills (${site.domain}). IČO a sídlo: [doplnit]. Kontakt: ${site.email}.`],
  ["Jaké údaje zpracováváme", "Jméno, e-mail, telefon a údaje o platbách pro organizaci setkání. Obsah, který sdílíte ve skupině, může zahrnovat citlivé informace o vašem prožívání — proto s ním zacházíme s maximální opatrností a jen s vaším výslovným souhlasem."],
  ["AI podpora", "Ve skupinách používáme nástroje umělé inteligence (např. pro shrnutí setkání, otázky a cvičení). AI nikdy nerozhoduje o vás a nenahrazuje odborníka. Obsah setkání zpracovává AI jen tehdy, když s tím všichni účastníci souhlasí. Poskytovatele AI vybíráme tak, aby vaše data nepoužíval k trénování svých modelů. Seznam používaných nástrojů vám na požádání sdělíme."],
  ["Shrnutí a pokrok", "Shrnutí setkání a přehled pokroku jsou přístupné jen vám (a moderátorovi vaší skupiny). Pro zlepšování programů používáme pouze anonymizované a souhrnné údaje bez možnosti identifikace osob."],
  ["Nahrávání a mlčenlivost", "Setkání se nenahrávají. Všichni účastníci se zavazují k mlčenlivosti o tom, co ve skupině zazní."],
  ["Jak dlouho údaje uchováváme", "Po dobu poskytování služby a poté jen po dobu stanovenou zákonem (např. účetní doklady). Shrnutí setkání můžete kdykoli nechat smazat."],
  ["Vaše práva", "Máte právo na přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování, přenositelnost a právo odvolat souhlas. Můžete také podat stížnost u Úřadu pro ochranu osobních údajů (uoou.cz)."],
];

export default function Privacy() {
  return (
    <>
      <Header />
      <main className="section">
        <div className="container container--narrow legal">
          <p className="kicker">Ochrana osobních údajů</p>
          <h1 className="section-title">
            Vaše data, <em>vaše bezpečí</em>
          </h1>
          {sections.map(([h, t]) => (
            <section key={h}>
              <h2 className="h3">{h}</h2>
              <p>{t}</p>
            </section>
          ))}
          <p className="legal__note">Pracovní verze — před spuštěním plateb a AI nástrojů nechat zkontrolovat.</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
