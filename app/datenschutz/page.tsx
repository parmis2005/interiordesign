import type { Metadata } from "next";
export const metadata: Metadata = { title: "Datenschutz · Entwurfshinweis" };
export default function Privacy() {
  return (
    <main id="main" className="section legal-page">
      <div id="top" />
      <span className="eyebrow">Deine Daten</span>
      <h1>Datenschutzhinweis</h1>
      <h2>Über diesen Designentwurf</h2>
      <p>
        VÉRUNE ist ein fiktiver Kundenentwurf. Dieser Hinweis beschreibt die
        Funktionen der vorliegenden Website und ersetzt keine auf einen echten
        Geschäftsbetrieb abgestimmte Datenschutzerklärung.
      </p>
      <h2>Projektbrief und Formulare</h2>
      <p>
        Die Angaben im Projektformular werden ausschließlich im Arbeitsspeicher
        deines Browsers verarbeitet. Sie werden nicht an ein Unternehmen, einen
        E-Mail-Dienst oder einen Formularserver übermittelt und nicht im Browser
        dauerhaft gespeichert. Beim Neuladen der Seite gehen die Angaben
        verloren. Bitte nutze zur Vorführung erfundene Beispieldaten.
      </p>
      <p>
        Wenn du „Projektbrief herunterladen“ auswählst, erstellt dein Browser
        eine Textdatei mit deinen Angaben. Die Datei wird auf deinem Gerät
        gespeichert und bleibt dort, bis du sie selbst löschst. Es findet
        dadurch kein Versand statt.
      </p>
      <h2>Cookies, Analyse und externe Inhalte</h2>
      <p>
        Die Anwendung setzt keine Analyse- oder Werbe-Cookies ein und verwendet
        keine Tracking-Dienste. Schriftarten, Fotos und Videos werden zusammen
        mit der Website ausgeliefert. Es werden keine externen Video- oder
        Social-Media-Player eingebettet.
      </p>
      <h2>Technische Bereitstellung</h2>
      <p>
        Beim Aufruf einer gehosteten Website erhält der jeweilige
        Hosting-Anbieter technisch notwendige Verbindungsdaten, zum Beispiel die
        IP-Adresse und den Zeitpunkt des Aufrufs. Die konkrete Verarbeitung
        hängt von der gewählten Hosting-Umgebung ab. Bei lokaler Ausführung wird
        die Website auf deinem Rechner bereitgestellt.
      </p>
      <h2>Vor einer kommerziellen Veröffentlichung</h2>
      <p>
        Für einen echten Geschäftsbetrieb müssen insbesondere die
        verantwortliche Stelle, eingesetzte Dienstleister, Rechtsgrundlagen,
        Speicherfristen und Betroffenenrechte passend zur tatsächlichen
        Verarbeitung ergänzt werden. Die Beispieladresse bonjour@verune.example
        ist nicht erreichbar.
      </p>
    </main>
  );
}
