import type { Metadata } from "next";

export const metadata: Metadata = { title: "Impressum" };

export default function Legal() {
  return (
    <main id="main" className="section legal-page">
      <div id="top" />
      <span className="eyebrow">Transparenz</span>
      <h1>Impressum</h1>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Frau Parmis Paschaei
        <br />
        Inhaberin von Digital Vision
        <br />
        Erfurter Straße 16
        <br />
        41069 Mönchengladbach
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon:
        <br />
        E-Mail:
      </p>

      <h2>Umsatzsteuer</h2>
      <p>
        Gemäß § 19 UStG wird keine Umsatzsteuer berechnet
        (Kleinunternehmerregelung).
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        Frau Parmis Paschaei
        <br />
        Erfurter Straße 16
        <br />
        41069 Mönchengladbach
      </p>

      <h2>EU-Streitschlichtung</h2>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit:{" "}
        <a
          href="https://ec.europa.eu/consumers/odr/"
          target="_blank"
          rel="noreferrer"
        >
          https://ec.europa.eu/consumers/odr/
        </a>
        . Wir sind nicht verpflichtet und nicht bereit, an einem
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>
    </main>
  );
}
