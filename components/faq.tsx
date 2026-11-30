"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const entries = [
  [
    "Wie beginnt unsere Zusammenarbeit?",
    "Mit einem unverbindlichen Kennenlernen. Wir sprechen über deine Räume, deine Wünsche und deinen Alltag. Danach erhältst du ein individuell abgestimmtes Angebot mit transparentem Leistungsumfang.",
  ],
  [
    "Kann ich auch nur einen Raum gestalten lassen?",
    "Ja. Ob dein Lieblingsplatz eine neue Richtung braucht oder ein ganzes Zuhause entstehen soll: Wir denken in Lösungen, die zu deinem Vorhaben passen. Unser Raumkonzept ist der ideale Einstieg für einzelne Räume.",
  ],
  [
    "Ist eine Zusammenarbeit auch digital möglich?",
    "Ja. Unsere Zusammenarbeit ist auch digital möglich, da wir international arbeiten. Für die Planung nutzen wir deinen Grundriss und Raumfotos und besprechen deine Wünsche gemeinsam in einem persönlichen Gespräch.",
  ],
  [
    "Wie lange dauert ein Interior-Konzept?",
    "Für einen einzelnen Raum planen wir im Entwurf etwa drei bis fünf Wochen ab dem gemeinsamen Briefing. Bei einem umfassenden Wohnkonzept hängen die Schritte von Umfang und Abstimmungen ab. Den Zeitplan legen wir zu Beginn gemeinsam fest.",
  ],
  [
    "Sind Möbel und Umsetzung im Preis enthalten?",
    "Die angegebenen Preise beziehen sich auf die jeweilige Designleistung. Möbel, Materialien, Lieferung und handwerkliche Umsetzung sind separat zu planen. Alle Preise werden individuell auf den jeweiligen Kundenentwurf abgestimmt.",
  ],
];
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq-list">
      {entries.map(([q, a], i) => (
        <div className="faq-item" key={q}>
          <h3>
            <button
              aria-expanded={open === i}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {q}
              {open === i ? <Minus size={18} /> : <Plus size={18} />}
            </button>
          </h3>
          <div id={`faq-${i}`} hidden={open !== i}>
            <p>{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
