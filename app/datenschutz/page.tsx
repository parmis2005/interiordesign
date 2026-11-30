import type { Metadata } from "next";

export const metadata: Metadata = { title: "Datenschutzerklärung" };

const Section = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <>
    <h2>{title}</h2>
    {children}
  </>
);

export default function Privacy() {
  return (
    <main id="main" className="section legal-page privacy-page">
      <div id="top" />
      <span className="eyebrow">Deine Daten</span>
      <h1>Datenschutzerklärung</h1>

      <Section title="1. Verantwortlicher">
        <p>
          Frau Parmis Paschaei
          <br />Erfurter Straße 16
          <br />41069 Mönchengladbach
          <br />Telefon: +49 178 8324883
          <br />E-Mail: info@digitalvision.site
        </p>
      </Section>

      <Section title="2. Überblick der Verarbeitung">
        <p>
          Im Folgenden geben wir dir einen Überblick, welche Daten beim Besuch
          dieser Website und bei Nutzung des Kontaktformulars
          verarbeitet werden, zu welchem Zweck dies geschieht und wie lange die
          Daten gespeichert bleiben. Diese Website richtet sich an Interessenten
          in Deutschland und wird als Kleingewerbe im Sinne des § 19 UStG
          betrieben.
        </p>
      </Section>

      <Section title="3. Hosting">
        <p>
          Diese Website wird bei Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA
          91789, USA, gehostet. Beim Aufruf der Website verarbeitet Vercel
          automatisch technische Daten (sogenannte Server-Logfiles), die dein
          Browser übermittelt, u. a. IP-Adresse, Datum und Uhrzeit der Anfrage,
          aufgerufene Seite, verwendeter Browsertyp, Betriebssystem und die zuvor
          besuchte Seite (Referrer). Diese Daten sind technisch erforderlich, um
          die Website auszuliefern und ihre Stabilität und Sicherheit zu
          gewährleisten; sie werden nicht mit anderen Datenquellen
          zusammengeführt und nicht zu Analyse- oder Marketingzwecken
          ausgewertet. Rechtsgrundlage ist unser berechtigtes Interesse an einem
          sicheren und störungsfreien Betrieb der Website (Art. 6 Abs. 1 lit. f
          DSGVO). Die Server-Logfiles werden nach kurzer Zeit automatisiert
          gelöscht, spätestens jedoch nach 30 Tagen.
        </p>
        <p>
          Da Vercel Inc. ein Unternehmen mit Sitz in den USA ist, kann es dabei
          zu einer Datenübermittlung in ein Drittland (USA) kommen. Vercel
          verweist hierzu auf geeignete Garantien nach Art. 46 DSGVO,
          insbesondere die von der EU-Kommission erlassenen
          Standardvertragsklauseln (SCC). Mit Vercel besteht ein Vertrag zur
          Auftragsverarbeitung nach Art. 28 DSGVO.
        </p>
      </Section>

      <Section title="4. SSL-/TLS-Verschlüsselung">
        <p>
          Diese Website nutzt aus Sicherheitsgründen und zum Schutz der
          Übertragung vertraulicher Inhalte eine SSL-/TLS-Verschlüsselung. Eine
          verschlüsselte Verbindung erkennst du daran, dass die Adresszeile deines
          Browsers von „http://“ auf „https://“ wechselt und an dem
          Schloss-Symbol in der Browserzeile.
        </p>
      </Section>

      <Section title="5. Kontaktformular und Projektbrief">
        <p>
          Über das Formular auf dieser Website kannst du eine Projektanfrage
          für dein Interior-Projekt stellen. Dabei werden folgende Daten
          verarbeitet:
        </p>
        <p>
          <strong>Angaben, die du direkt einträgst:</strong> Name,
          E-Mail-Adresse, die gewünschte Interior-Leistung, der zu gestaltende
          Raum, das geplante Möbelbudget sowie eine optionale Beschreibung deiner
          Wünsche und deines Vorhabens.
        </p>
        <p>
          <strong>Lokale Verarbeitung:</strong> Die Angaben werden zunächst
          ausschließlich im Arbeitsspeicher deines Browsers verarbeitet. Sie
          werden nicht an einen E-Mail-Dienst, eine Datenbank oder einen
          Formularserver übermittelt.
        </p>
        <p>
          Wenn du den persönlichen Projektbrief herunterlädst, erstellt dein
          Browser daraus eine Textdatei und speichert sie auf deinem Gerät. Es
          findet dadurch kein Versand an Persian Interior oder an Dritte statt.
        </p>
        <p>
          Rechtsgrundlage für die Verarbeitung ist Art. 6 Abs. 1 lit. b DSGVO,
          soweit die Angaben der Anbahnung eines Beratungs- oder
          Auftragsverhältnisses dienen. Die Checkbox zur Bestätigung der
          Datenschutzerklärung dient dazu, sicherzustellen, dass du vor dem
          Absenden von dieser Datenschutzerklärung Kenntnis genommen hast.
        </p>
        <p>
          <strong>Speicherdauer:</strong> Da die Angaben nicht an Persian
          Interior übermittelt werden, werden sie beim Neuladen oder Schließen
          der Seite aus dem Arbeitsspeicher des Browsers entfernt. Die
          heruntergeladene Textdatei bleibt auf deinem Gerät, bis du sie selbst
          löschst.
        </p>
      </Section>

      <Section title="6. Cookies und lokale Speicherung">
        <p>
          Diese Website setzt keine Cookies zu Analyse-, Marketing- oder
          Tracking-Zwecken ein und bindet keine Dienste Dritter (z. B.
          Webanalyse- oder Social-Media-Dienste) ein, die Cookies setzen würden.
          Es findet keine Erstellung von Nutzungsprofilen und kein Tracking über
          mehrere Websites hinweg statt.
        </p>
      </Section>

      <Section title="7. Keine automatisierte Entscheidungsfindung">
        <p>
          Die auf dieser Website angezeigten Beispielpreise dienen ausschließlich
          der unverbindlichen Orientierung und stellen keine automatisierte
          Entscheidungsfindung oder ein Profiling im Sinne von Art. 22 DSGVO dar.
          Es werden keine Entscheidungen getroffen, die dir gegenüber rechtliche
          Wirkung entfalten oder dich in ähnlicher Weise erheblich beeinträchtigen.
        </p>
      </Section>

      <Section title="8. Empfänger und Auftragsverarbeiter">
        <p>
          Im Rahmen der oben beschriebenen Verarbeitungen erhalten folgende
          Empfänger Zugriff auf personenbezogene Daten, jeweils im Rahmen einer
          Auftragsverarbeitung nach Art. 28 DSGVO bzw. auf Grundlage geeigneter
          Garantien für Drittlandübermittlungen:
        </p>
        <p>
          Vercel Inc. (Hosting der Website und Verarbeitung von Server-Logfiles).
          Eine Weitergabe deiner Formulareingaben an sonstige Dritte, ein Verkauf
          deiner Daten oder eine Nutzung zu Werbezwecken durch uns findet nicht
          statt.
        </p>
      </Section>

      <Section title="9. Deine Rechte als betroffene Person">
        <p>Dir stehen nach der DSGVO folgende Rechte gegenüber uns zu:</p>
        <p>
          <strong>Auskunftsrecht (Art. 15 DSGVO):</strong> Du kannst Auskunft
          darüber verlangen, ob und welche personenbezogenen Daten wir von dir
          verarbeiten.
        </p>
        <p>
          <strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Du kannst die
          Berichtigung unrichtiger oder die Vervollständigung unvollständiger
          dich betreffender Daten verlangen.
        </p>
        <p>
          <strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Du kannst die
          Löschung deiner bei uns gespeicherten Daten verlangen, soweit keine
          gesetzlichen Aufbewahrungspflichten oder sonstigen Ausnahmegründe
          entgegenstehen.
        </p>
        <p>
          <strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong>{" "}
          Du kannst unter bestimmten Voraussetzungen die Einschränkung der
          Verarbeitung deiner Daten verlangen, etwa solange die Richtigkeit
          bestrittener Daten überprüft wird.
        </p>
        <p>
          <strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Du
          kannst verlangen, dass wir dir die Daten, die du uns bereitgestellt
          hast, in einem strukturierten, gängigen und maschinenlesbaren Format
          aushändigen oder – soweit technisch machbar – an einen anderen
          Verantwortlichen übermitteln.
        </p>
        <p>
          <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Soweit wir Daten
          auf Grundlage eines berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO)
          verarbeiten, kannst du dieser Verarbeitung aus Gründen, die sich aus
          deiner besonderen Situation ergeben, jederzeit widersprechen.
        </p>
        <p>
          <strong>Widerruf einer Einwilligung (Art. 7 Abs. 3 DSGVO):</strong>{" "}
          Solltest du uns gegenüber eine Einwilligung erteilt haben, kannst du
          diese jederzeit mit Wirkung für die Zukunft widerrufen, ohne dass die
          Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung berührt wird.
        </p>
        <p>
          Zur Ausübung dieser Rechte kannst du dich jederzeit formlos unter den
          in Ziffer 1 genannten Kontaktdaten an uns wenden.
        </p>
      </Section>

      <Section title="10. Beschwerderecht bei einer Aufsichtsbehörde">
        <p>
          Unabhängig von anderen verwaltungsrechtlichen oder gerichtlichen
          Rechtsbehelfen hast du das Recht, dich bei einer Datenschutzaufsichts-
          behörde über die Verarbeitung deiner personenbezogenen Daten durch uns
          zu beschweren (Art. 77 DSGVO). Die für uns zuständige Aufsichtsbehörde
          ist:
        </p>
        <p>
          Landesbeauftragte für Datenschutz und Informationsfreiheit
          Nordrhein-Westfalen (LDI NRW)
          <br />Kavalleriestraße 2–4
          <br />40213 Düsseldorf
        </p>
      </Section>

      <Section title="11. Datensicherheit">
        <p>
          Wir treffen angemessene technische und organisatorische Maßnahmen, um
          deine Daten gegen zufällige oder vorsätzliche Manipulationen, Verlust,
          Zerstörung oder unberechtigten Zugriff zu schützen. Dazu zählen
          insbesondere die Verschlüsselung der Übertragung mittels SSL/TLS, der
          Einsatz von Auftragsverarbeitern mit vertraglich zugesicherten
          Sicherheitsmaßnahmen sowie eine Beschränkung des Datenzugriffs auf das
          für die Bearbeitung erforderliche Maß. Unsere Sicherheitsmaßnahmen
          werden entsprechend der technologischen Entwicklung fortlaufend
          verbessert.
        </p>
      </Section>

      <Section title="12. Aktualität und Änderung dieser Datenschutzerklärung">
        <p>
          Diese Datenschutzerklärung ist aktuell gültig. Durch die
          Weiterentwicklung unserer Website und Angebote oder aufgrund geänderter
          gesetzlicher bzw. behördlicher Vorgaben kann es notwendig werden, diese
          Datenschutzerklärung zu ändern. Die jeweils aktuelle
          Datenschutzerklärung findest du jederzeit auf dieser Seite.
        </p>
      </Section>
    </main>
  );
}
