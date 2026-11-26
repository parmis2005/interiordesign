import type { Metadata } from "next";
export const metadata: Metadata = { title: "Impressum · Entwurfshinweis" };
export default function Legal() {
  return (
    <main id="main" className="section legal-page">
      <div id="top" />
      <span className="eyebrow">Transparenz</span>
      <h1>Impressum</h1>
      <h2>Ein fiktives Atelier. Ein vollständiger Designentwurf.</h2>
      <p>
        Diese Website ist ein gestalterischer Kundenentwurf und stellt kein
        tatsächlich existierendes Unternehmen dar. VÉRUNE Interior Atelier,
        sämtliche Namen, Unternehmensangaben, Projektorte, Leistungen und Preise
        wurden für diese Präsentation erfunden. Es werden keine verbindlichen
        Angebote abgegeben oder Verträge geschlossen.
      </p>
      <h2>Erfundene Unternehmensdaten</h2>
      <p>
        VÉRUNE Interior Atelier
        <br />
        Leinenbogen 12
        <br />
        00000 Lichtenau am See
        <br />
        bonjour@verune.example
      </p>
      <p>
        Die Adresse und die E-Mail-Adresse sind absichtlich nicht als reale
        Kontaktmöglichkeiten nutzbar. Die Domain .example ist für Beispiele
        vorgesehen.
      </p>
      <h2>Bildwelt und Inhalte</h2>
      <p>
        Die Interior-Bilder wurden mithilfe generativer KI eigens für diesen
        Entwurf erstellt. Der Hero-Film wurde aus diesen Bildern als animierte
        Filmsequenz komponiert. Abgebildete Räume sind Visualisierungen, keine
        dokumentierten Kundenprojekte. Texte, Gestaltung und Projektgeschichten
        wurden für diese Präsentation entwickelt.
      </p>
      <h2>Vor einem echten Geschäftsbetrieb</h2>
      <p>
        Dieser Entwurf ist kein rechtliches Impressum für ein aktives
        Unternehmen. Vor einem kommerziellen Einsatz müssen die Angaben durch
        die tatsächlich verantwortliche Person und die für das konkrete
        Unternehmen erforderlichen Informationen ersetzt werden.
      </p>
    </main>
  );
}
