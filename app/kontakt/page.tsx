import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = { title: "Dein Projekt beginnt hier" };
export default function Contact() {
  return (
    <main id="main">
      <div id="top" />
      <section className="contact-page section">
        <div className="contact-intro">
          <span className="eyebrow">Lass uns kennenlernen</span>
          <h1>
            Große Ideen.
            <br />
            Kleine Wünsche.
            <br />
            <em>Wir hören zu.</em>
          </h1>
          <p>
            Ein neues Zuhause beginnt mit einem Gespräch. Erzähle uns, was dich
            bewegt – und lass uns gemeinsam Möglichkeiten entdecken.
          </p>
          <div className="contact-photo">
            <img
              src="/images/materials.webp"
              alt="Warme Materialmuster im Atelier Persian Interior"
              width="800"
              height="450"
            />
          </div>
          <div className="contact-note">
            <span className="eyebrow">Ganz persönlich</span>
            <p>bonjour@verune.example</p>
            <span className="small muted">
              Fiktive Kontaktdaten · Nicht für den Versand bestimmt
            </span>
          </div>
        </div>
        <Suspense
          fallback={
            <div className="contact-form">
              Dein Projektbrief wird vorbereitet …
            </div>
          }
        >
          <ContactForm />
        </Suspense>
      </section>
    </main>
  );
}
