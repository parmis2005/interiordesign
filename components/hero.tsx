"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
const HERO_IMAGES = [
  "/images/hero.webp",
  "/images/generated/living-full-04.png",
  "/images/generated/dining-full-01.png",
  "/images/generated/bath-full-01.png",
  "/images/generated/outdoor-full-03.png",
];

export function Hero() {
  const [heroImage, setHeroImage] = useState(0);
  useEffect(() => {
    let preloadTimer: number | undefined;
    const advance = () => {
      setHeroImage((current) => (current + 1) % HERO_IMAGES.length);
    };
    // Keep the initial render light. Preload the next slide shortly before
    // the first transition instead of downloading every hero image at once.
    preloadTimer = window.setTimeout(() => {
      const next = new Image();
      next.src = HERO_IMAGES[1];
    }, 2500);
    const firstTimer = window.setTimeout(advance, 5000);
    const timer = window.setInterval(advance, 10000);
    return () => {
      if (preloadTimer) window.clearTimeout(preloadTimer);
      window.clearTimeout(firstTimer);
      window.clearInterval(timer);
    };
  }, []);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-image is-active"
        src={HERO_IMAGES[heroImage]}
        alt=""
        fetchPriority="high"
      />
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <span /> Interior Design mit Persönlichkeit <span />
        </div>
        <h1 id="hero-title">
          Ein Zuhause.
          <br className="hero-title-break" />
          <em>Ganz bei dir.</em>
        </h1>
        <p>
          Wir gestalten Räume, die nicht nur schön aussehen.
          <br className="desktop-break" />{" "}
          <span className="hero-closing-line">Sondern sich nach dir anfühlen.</span>
        </p>
        <div className="hero-actions">
          <Link href="/projekte?filter=Wohnen" className="button button-light">
            Unsere Projekte entdecken
          </Link>
        </div>
      </div>
    </section>
  );
}
