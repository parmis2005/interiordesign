"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  ["Kennenlernen", "Wir hören zu. Deinen Wünschen, deinen Ideen und dem, was sich verändern darf."],
  ["Gefühl entwickeln", "Farben, Formen und Materialien finden zusammen. Dein persönliches Konzept wird sichtbar."],
  ["Ins Detail gehen", "Aus Ideen werden Pläne. Wir stimmen Möbel, Licht und Proportionen aufeinander ab."],
  ["Zuhause ankommen", "Alles findet seinen Platz. Und aus einem Raum wird dein ganz persönlicher Lieblingsort."],
] as const;

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`process-grid ${isVisible ? "is-visible" : ""}`}>
      {steps.map(([title, text], index) => (
        <article key={title} style={{ "--process-delay": `${index * 160}ms` } as React.CSSProperties}>
          <span className="process-dot" />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}
