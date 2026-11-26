import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="section not-found">
      <div id="top" />
      <span className="eyebrow">Hier ist noch Raum für Neues</span>
      <h1>
        Ein kleiner Umweg.
        <br />
        <em>Zurück nach Hause.</em>
      </h1>
      <p>Diese Seite gibt es nicht. Unsere Wohnwelten warten gleich nebenan.</p>
      <Link href="/" className="button">
        Zur Startseite
      </Link>
    </main>
  );
}
