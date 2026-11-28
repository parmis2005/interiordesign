"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const HERO_SOURCES = [
  "/video/hero.mp4?v=hero-01",
  "/video/outdoor-garden.mp4",
  "/video/outdoor-pool.mp4",
  "/video/bathroom-light.mp4",
  "/video/dining-light.mp4",
];

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [heroVideo, setHeroVideo] = useState(0);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (media.matches) {
        video.current?.pause();
      } else {
        video.current?.play().catch(() => {});
      }
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setHeroVideo((current) => (current + 1) % HERO_SOURCES.length);
    }, 18000);
    return () => window.clearTimeout(timer);
  }, [heroVideo]);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        key={HERO_SOURCES[heroVideo]}
        ref={video}
        className="hero-video"
        aria-label="Wohnwelten von Persian Essence"
        poster="/images/hero.webp"
        muted
        autoPlay
        playsInline
        preload="metadata"
        onLoadedData={() => video.current?.play().catch(() => {})}
        onEnded={() => setHeroVideo((current) => (current + 1) % HERO_SOURCES.length)}
        onError={() => setHeroVideo((current) => (current + 1) % HERO_SOURCES.length)}
      >
        <source src={HERO_SOURCES[heroVideo]} type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow">
          <span /> Interior Design mit Persönlichkeit
        </div>
        <h1 id="hero-title">
          Ein Zuhause.
          <br className="hero-title-break" />
          <em>Ganz bei dir.</em>
        </h1>
        <p>
          Wir gestalten Räume, die nicht nur schön aussehen.
          <br className="desktop-break" /> Sondern sich nach dir anfühlen.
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
