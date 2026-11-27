"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Check, Download, RotateCcw } from "lucide-react";
type Brief = {
  service: string;
  room: string;
  budget: string;
  name: string;
  email: string;
  message: string;
};
const services = [
  ["beratung", "Interior Beratung"],
  ["raumkonzept", "Raumkonzept"],
  ["ganzheitlich", "Ganzheitliches Wohnen"],
];
export function ContactForm() {
  const search = useSearchParams();
  const chosen = search.get("leistung");
  const [brief, setBrief] = useState<Brief>({
    service: services.some((s) => s[0] === chosen) ? chosen! : "raumkonzept",
    room: "Wohnzimmer",
    budget: "Noch offen",
    name: "",
    email: "",
    message: "",
  });
  const [step, setStep] = useState(1);
  const [complete, setComplete] = useState(false);
  const [consent, setConsent] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  function change(key: keyof Brief, value: string) {
    setBrief({ ...brief, [key]: value });
  }
  function next() {
    setStep(2);
    setTimeout(() => heading.current?.focus(), 0);
  }
  function download() {
    const service = services.find((s) => s[0] === brief.service)?.[1];
    const text = `VÉRUNE — Dein persönlicher Projektbrief\n\nName: ${brief.name}\nE-Mail: ${brief.email}\nLeistung: ${service}\nRaum: ${brief.room}\nMöbelbudget: ${brief.budget}\n\nDeine Wünsche:\n${brief.message || "Noch keine weiteren Angaben."}\n\nFiktiver Kundenentwurf. Dieser Projektbrief wurde nur lokal erstellt. Es wurden keine Daten versendet und kein Termin gebucht.\n`;
    const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "VERUNE-Projektbrief.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  if (complete)
    return (
      <div className="form-success" role="status">
        <span className="success-icon">
          <Check />
        </span>
        <span className="eyebrow">Der erste Schritt ist gemacht</span>
        <h2>
          Deine Ideen.
          <br />
          <em>Gut festgehalten.</em>
        </h2>
        <p>
          Danke, {brief.name.split(" ")[0]}. Dein persönlicher Projektbrief ist
          bereit. Lade ihn herunter und bewahre deine Wünsche für das erste
          Gespräch auf.
        </p>
        <div className="brief-summary">
          <span>{services.find((s) => s[0] === brief.service)?.[1]}</span>
          <span>
            {brief.room} · {brief.budget}
          </span>
        </div>
        <button className="button" onClick={download}>
          <Download size={17} />
          Projektbrief herunterladen
        </button>
        <button
          className="text-link reset-link"
          onClick={() => setComplete(false)}
        >
          <RotateCcw size={14} /> Angaben bearbeiten
        </button>
        <p className="small muted">
          Dies ist ein Designentwurf. Deine Angaben wurden nicht versendet. Es
          wurde kein Termin gebucht.
        </p>
      </div>
    );
  return (
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (step === 1) {
          next();
        } else if (consent) {
          setComplete(true);
        }
      }}
    >
      <div className="form-progress">
        <span className={step === 1 ? "active" : ""}>Dein Vorhaben</span>
        <span />
        <span className={step === 2 ? "active" : ""}>Deine Wünsche</span>
      </div>
      <h2 ref={heading} tabIndex={-1}>
        {step === 1 ? "Wofür schlägt dein Herz?" : "Erzähl uns von dir."}
      </h2>
      {step === 1 ? (
        <>
          <fieldset>
            <legend>Wie dürfen wir dich begleiten?</legend>
            <div className="service-options">
              {services.map(([value, label]) => (
                <label
                  className={brief.service === value ? "selected" : ""}
                  key={value}
                >
                  <input
                    type="radio"
                    name="service"
                    value={value}
                    checked={brief.service === value}
                    onChange={() => change("service", value)}
                  />
                  <span>{label}</span>
                  <span className="radio-mark" />
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-row">
            <label>
              Dein Raum
              <select
                aria-label="Dein Raum"
                value={brief.room}
                onChange={(e) => change("room", e.target.value)}
              >
                {[
                  "Wohnzimmer",
                  "Schlafzimmer",
                  "Esszimmer & Küche",
                  "Badezimmer",
                  "Homeoffice",
                  "Außenbereich",
                  "Ganzes Zuhause",
                  "Ein anderer Raum",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Geplantes Möbelbudget
              <select
                aria-label="Geplantes Möbelbudget"
                value={brief.budget}
                onChange={(e) => change("budget", e.target.value)}
              >
                {[
                  "Noch offen",
                  "Bis 5.000 €",
                  "5.000 – 15.000 €",
                  "15.000 – 30.000 €",
                  "Über 30.000 €",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          </div>
          <button className="button" type="submit">
            Weiter zu deinen Wünschen
          </button>
          <p className="small muted">
            Ein erster Impuls genügt. Die Details finden wir gemeinsam.
          </p>
        </>
      ) : (
        <>
          <div className="form-row">
            <label>
              Dein Name *
              <input
                required
                name="name"
                autoComplete="name"
                placeholder="Vor- und Nachname"
                value={brief.name}
                maxLength={100}
                onChange={(e) => change("name", e.target.value)}
              />
            </label>
            <label>
              Deine E-Mail *
              <input
                required
                name="email"
                type="email"
                autoComplete="email"
                placeholder="du@beispiel.de"
                value={brief.email}
                maxLength={200}
                onChange={(e) => change("email", e.target.value)}
              />
            </label>
          </div>
          <label>
            Was wünschst du dir für dein Zuhause?
            <textarea
              rows={4}
              name="message"
              placeholder="Erzähl uns von deinen Räumen, deinen Ideen oder deinem Lieblingsgefühl …"
              value={brief.message}
              maxLength={3000}
              onChange={(e) => change("message", e.target.value)}
            />
          </label>
          <label className="checkbox-label">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            <span>
              Ich habe den{" "}
              <Link href="/datenschutz" target="_blank">
                Datenschutzhinweis
              </Link>{" "}
              gelesen. Meine Angaben werden nur für diesen lokalen Projektbrief
              verwendet. *
            </span>
          </label>
          <div className="form-actions">
            <button
              type="button"
              className="text-link"
              onClick={() => setStep(1)}
            >
              Zurück
            </button>
            <button className="button" type="submit">
              Projektbrief erstellen
            </button>
          </div>
          <p className="small muted">
            Vorführversion: kein Versand, keine Buchung. Bitte verwende
            Beispieldaten.
          </p>
        </>
      )}
    </form>
  );
}
