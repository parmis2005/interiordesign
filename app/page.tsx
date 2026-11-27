import Link from "next/link";
import { Check, Leaf, Shapes, Sun } from "lucide-react";
import { Hero } from "@/components/hero";
import { ProjectGrid } from "@/components/project-grid";
import { FAQ } from "@/components/faq";
import { ContactBand } from "@/components/chrome";
import { articles } from "@/lib/content";
export default function Home() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <div className="values-strip">
        <span>
          <Shapes /> Individuell statt austauschbar
        </span>
        <span>
          <Leaf /> Natürliche Materialien
        </span>
        <span>
          <Sun /> Räume zum Ankommen
        </span>
      </div>
      <section id="philosophie" className="section intro">
        <div className="eyebrow">Räume sind persönlich. Wir auch.</div>
        <div>
          <h2>
            Es geht nicht um einen Stil.
            <br />
            Es geht um <em>dein Gefühl.</em>
          </h2>
          <div className="intro-bottom">
            <p>
              Der erste Kaffee im Morgenlicht. Ein Lieblingsplatz am Fenster.
              Ein Abend, der einfach bleiben darf. Wir glauben an Räume, die das
              Leben schöner machen – mit Klarheit, Wärme und einer ganz eigenen
              Seele.
            </p>
            <Link className="text-link" href="#atelier">
              Lerne VÉRUNE kennen <PlusMark />
            </Link>
          </div>
        </div>
      </section>
      <section id="projekte" className="section projects-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Ausgewählte Wohnwelten</span>
            <h2>
              So unterschiedlich wie du.
              <br />
              <em>So stimmig wie ein Zuhause.</em>
            </h2>
          </div>
          <Link className="text-link" href="/projekte">
            Alle Projekte ansehen <PlusMark />
          </Link>
        </div>
        <ProjectGrid featured />
        <p className="section-footnote">
          Erfundene Wohnwelten. Eigens für VÉRUNE visualisiert.
        </p>
      </section>
      <section id="leistungen" className="services-section section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              Von der ersten Idee bis zum Ankommen
            </span>
            <h2>
              Dein Raum. Dein Tempo.
              <br />
              <em>Unsere Expertise.</em>
            </h2>
          </div>
          <p>
            Manchmal braucht es einen neuen Blick.
            <br />
            Manchmal einen ganz neuen Anfang.
            <br />
            Wir begleiten dich auf deinem Weg.
          </p>
        </div>
        <div className="services-grid">
          {[
            {
              title: "Der erste Impuls",
              name: "Interior Beratung",
              price: "190",
              suffix: " / Beratung",
              text: "Neue Perspektiven für dein Zuhause. Gemeinsam finden wir heraus, was dein Raum braucht.",
              features: [
                "90 Minuten persönliche Beratung",
                "Farb- und Materialimpulse",
                "Konkrete Ideen zum Weiterdenken",
              ],
              type: "beratung",
            },
            {
              title: "Ein Raum, ein Gefühl",
              name: "Raumkonzept",
              price: "890",
              suffix: " / Raum",
              text: "Aus deinen Wünschen wird ein stimmiges Ganzes. Individuell geplant, bis ins Detail.",
              features: [
                "Persönliches Stil- & Raumbedürfnis",
                "Moodboard, Grundriss & 3D-Ansichten",
                "Kuratierte Möbel- & Materialauswahl",
              ],
              type: "raumkonzept",
            },
            {
              title: "Alles fügt sich zusammen",
              name: "Ganzheitliches Wohnen",
              price: "2.900",
              suffix: " / Konzept",
              text: "Eine gemeinsame Handschrift für dein ganzes Zuhause. Vom ersten Gespräch bis zur letzten Textur.",
              features: [
                "Raumübergreifendes Designkonzept",
                "Licht-, Farb- & Materialplanung",
                "Begleitung der kreativen Umsetzung",
              ],
              type: "ganzheitlich",
            },
          ].map((s, i) => (
            <article
              key={s.name}
              className={`service ${i === 1 ? "service-featured" : ""}`}
            >
              <span className="eyebrow">{s.title}</span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
              <ul>
                {s.features.map((f) => (
                  <li key={f}>
                    <Check size={15} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="service-price">
                <span>ab</span> {s.price} € <small>{s.suffix}</small>
              </div>
              <Link
                className={`button ${i === 1 ? "button-light" : "button-outline"}`}
                href={`/kontakt?leistung=${s.type}`}
              >
                Mehr Raum für deine Ideen
              </Link>
            </article>
          ))}
        </div>
        <p className="section-footnote">
          Fiktive Beispielpreise inkl. MwSt. · Möbel und Umsetzung separat ·
          Dein Angebot wird individuell abgestimmt.
        </p>
      </section>
      <section className="atelier-section" id="atelier">
        <div className="atelier-image">
          <img
            src="/images/materials.webp"
            alt="Kreativatelier mit Leinen, Naturstein, Holzmustern und Interior-Skizzen"
            loading="lazy"
            width="1200"
            height="1400"
          />
          <span className="image-note">
            Wo aus einem Gefühl ein Konzept wird.
          </span>
        </div>
        <div className="atelier-copy">
          <span className="eyebrow">Das Atelier VÉRUNE</span>
          <h2>
            Ein gutes Zuhause
            <br />
            beginnt mit
            <br />
            <em>gutem Zuhören.</em>
          </h2>
          <p>
            Wir mögen Räume mit Charakter. Materialien, die man spüren möchte.
            Und Ideen, die nicht laut sein müssen, um etwas zu verändern.
          </p>
          <p>
            VÉRUNE ist unser Gedanke von persönlichem Interior Design:
            neugierig, feinfühlig und mit einem klaren Blick für das
            Wesentliche. Wir übersetzen deine Geschichte in Räume, in denen du
            dich wiederfindest.
          </p>
          <span className="signature">Mit Gefühl. Mit VÉRUNE.</span>
          <Link className="text-link" href="/kontakt">
            Lass uns kennenlernen <PlusMark />
          </Link>
        </div>
      </section>
      <section className="section process-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Gemeinsam zu deinem Zuhause</span>
            <h2>
              Von „Was wäre, wenn …“
              <br />
              <em>zu „Genau so.“</em>
            </h2>
          </div>
          <p>
            Ein klarer Weg. Ein offener Austausch.
            <br />
            Und Vorfreude mit jedem Schritt.
          </p>
        </div>
        <div className="process-grid">
          {[
            [
              "Kennenlernen",
              "Wir hören zu. Deinen Wünschen, deinen Ideen und dem, was sich verändern darf.",
            ],
            [
              "Gefühl entwickeln",
              "Farben, Formen und Materialien finden zusammen. Dein persönliches Konzept wird sichtbar.",
            ],
            [
              "Ins Detail gehen",
              "Aus Ideen werden Pläne. Wir stimmen Möbel, Licht und Proportionen aufeinander ab.",
            ],
            [
              "Zuhause ankommen",
              "Alles findet seinen Platz. Und aus einem Raum wird dein ganz persönlicher Lieblingsort.",
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <span className="process-dot" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="quiet-quote">
        <img
          src="/images/dining.webp"
          alt="Warmer Essbereich mit natürlichen Materialien und sanftem Tageslicht"
          loading="lazy"
          width="1600"
          height="900"
        />
        <div>
          <span className="eyebrow">Unsere Haltung</span>
          <blockquote>
            „Die schönsten Räume sind die,
            <br />
            in denen wir ganz <em>wir selbst</em> sind.“
          </blockquote>
          <span>VÉRUNE INTERIOR ATELIER</span>
        </div>
      </section>
      <section className="section journal-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Das VÉRUNE Journal</span>
            <h2>
              Gedanken, die bleiben.
              <br />
              <em>Ideen, die einziehen.</em>
            </h2>
          </div>
          <Link href="/journal" className="text-link">
            Zum Journal <PlusMark />
          </Link>
        </div>
        <div className="journal-grid">
          {articles.map((a) => (
            <Link
              href={`/journal/${a.slug}`}
              key={a.slug}
              className="journal-card"
            >
              <div className="journal-image">
                <img
                  src={`/images/${a.image}`}
                  alt={a.title}
                  loading="lazy"
                  width="800"
                  height="600"
                />
              </div>
              <div className="journal-meta">
                {a.category}
                <span>{a.time}</span>
              </div>
              <h3>{a.title}</h3>
              <span className="text-link">
                Weiterlesen <PlusMark />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="section faq-section">
        <div>
          <span className="eyebrow">Gut zu wissen</span>
          <h2>
            Ein paar Fragen.
            <br />
            <em>Klare Antworten.</em>
          </h2>
          <p>Deine Frage ist noch offen?</p>
          <Link href="/kontakt" className="text-link">
            Sprich mit uns <PlusMark />
          </Link>
        </div>
        <FAQ />
      </section>
      <ContactBand />
    </main>
  );
}
function PlusMark() {
  return (
    <span className="plus-mark" aria-hidden="true">
      +
    </span>
  );
}
