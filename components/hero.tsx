"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, Plus, X } from "lucide-react";
const FILM_SOURCE = "/video/hero.mp4?v=steady-60fps";
const HERO_SOURCES = [
  "/video/hero.mp4?v=hero-01",
  "/video/outdoor-garden.mp4",
  "/video/outdoor-pool.mp4",
  "/video/bathroom-light.mp4",
  "/video/dining-light.mp4",
];

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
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
  return (
    <section className="hero" aria-labelledby="hero-title">
      <video
        key={HERO_SOURCES[heroVideo]}
        ref={video}
        className="hero-video"
        aria-label="Wohnwelten von VÉRUNE"
        poster="/images/hero.webp"
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setHeroVideo((current) => (current + 1) % HERO_SOURCES.length)}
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
          <br />
          <em>Ganz bei dir.</em>
        </h1>
        <p>
          Wir gestalten Räume, die nicht nur schön aussehen.
          <br className="desktop-break" /> Sondern sich nach dir anfühlen.
        </p>
        <div className="hero-actions">
          <Link href="/projekte" className="button button-light">
            Unsere Projekte entdecken
          </Link>
          <button
            className="film-button"
            onClick={() => {
              dialog.current?.showModal();
              dialog.current
                ?.querySelector("video")
                ?.play()
                .catch(() => {});
            }}
          >
            <span>
              <Play size={14} fill="currentColor" />
            </span>
            Ein Gefühl von Zuhause
          </button>
        </div>
      </div>
      <div className="hero-bottom">
        <span>ZEITLOS. PERSÖNLICH. DURCHDACHT.</span>
        <span className="hero-caption">Wohnwelten — Ein Film von VÉRUNE</span>
        <button
          className="video-toggle"
          aria-label={
            playing
              ? "Hintergrundvideo pausieren"
              : "Hintergrundvideo abspielen"
          }
          onClick={() =>
            playing
              ? video.current?.pause()
              : video.current?.play().catch(() => {})
          }
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
      <a
        className="hero-discover"
        href="#philosophie"
        aria-label="Unsere Philosophie entdecken"
      >
        <Plus size={20} />
      </a>
      <dialog
        aria-label="Ein Gefühl von Zuhause – der VÉRUNE Film"
        ref={dialog}
        className="film-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onClose={() => dialog.current?.querySelector("video")?.pause()}
      >
        <div className="film-inner">
          <button
            className="dialog-close"
            aria-label="Film schließen"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <video
            controls
            playsInline
            loop
            preload="none"
            poster="/images/hero.webp"
            src={FILM_SOURCE}
          />
          <p>VÉRUNE · Ein Gefühl von Zuhause</p>
        </div>
      </dialog>
    </section>
  );
}
