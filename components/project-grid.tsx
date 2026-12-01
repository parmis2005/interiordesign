"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { galleryItems } from "@/lib/content";

const homeRoomFilters = [
  ["Wohnzimmer", "Wohnen"],
  ["Schlafzimmer", "Schlafen"],
  ["Esszimmer", "Essen"],
  ["Badezimmer", "Bad"],
  ["Arbeitszimmer", "Arbeiten"],
  ["Außenbereich", "Außenbereich"],
] as const;

const categoryLabels: Record<string, string> = {
  Wohnen: "Wohnzimmer",
  Schlafen: "Schlafzimmer",
  Essen: "Esszimmer",
  Bad: "Badezimmer",
  Arbeiten: "Arbeitszimmer",
};

export function ProjectGrid({
  filterable = false,
  featured = false,
  initialFilter = "Alle Räume",
}: {
  filterable?: boolean;
  featured?: boolean;
  initialFilter?: string;
}) {
  const [filter, setFilter] = useState(initialFilter);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [homeMenuOpen, setHomeMenuOpen] = useState(
    initialFilter !== "Alle Räume" &&
      initialFilter !== "Wohnen" &&
      initialFilter !== "Hotel" &&
      initialFilter !== "Café",
  );
  const isHotelItem = (item: (typeof galleryItems)[number]) =>
    item.image.startsWith("generated/hotel/");
  const isCafeItem = (item: (typeof galleryItems)[number]) =>
    item.category === "Café";
  const allVisible =
    filter === "Alle Räume"
      ? galleryItems
      : filter === "Wohnen"
        ? galleryItems.filter((item) => !isHotelItem(item) && !isCafeItem(item))
      : filter === "Hotel"
        ? galleryItems.filter(isHotelItem)
        : filter === "Café"
          ? galleryItems.filter(isCafeItem)
          : galleryItems.filter(
              (p) => p.category === filter && !isHotelItem(p) && !isCafeItem(p),
            );
  const visible = featured
    ? ["Wohnen", "Schlafen", "Essen", "Bad"].map((category) =>
        galleryItems.find((p) => p.category === category),
    ).filter((item): item is (typeof galleryItems)[number] => Boolean(item))
    : allVisible;

  if (filterable && !portfolioOpen) {
    return (
      <button
        type="button"
        className="portfolio-entry"
        onClick={() => setPortfolioOpen(true)}
        aria-expanded="false"
      >
        <span>Entdecke unsere Räumlichkeiten mit Stil</span>
      </button>
    );
  }

  return (
    <>
      {filterable && (
        <div className="filter-bar" aria-label="Projekte filtern">
          {homeMenuOpen ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setHomeMenuOpen(false);
                  setFilter("Wohnen");
                }}
              >
                ← Zurück
              </button>
              {homeRoomFilters.map(([label, value]) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={value === filter && value !== "Wohnen"}
                  onClick={() => {
                    setFilter(value);
                    setHomeMenuOpen(false);
                  }}
                  className={value === filter && value !== "Wohnen" ? "active" : ""}
                >
                  {label}
                </button>
              ))}
            </>
          ) : (
            ["Wohnen", "Hotel", "Café"].map((f) => (
              <button
                type="button"
                key={f}
                aria-pressed={f === filter}
                onClick={() => {
                  setFilter(f);
                  setHomeMenuOpen(f === "Wohnen");
                }}
                className={f === filter ? "active" : ""}
              >
                {f}
              </button>
            ))
          )}
        </div>
      )}
      {!homeMenuOpen && (
        <div
          className={`project-grid ${filterable ? "project-grid-full" : ""}`}
          aria-live="polite"
        >
          {visible.map((p, index) => (
          <Link
            className="project-card"
            href={`/kontakt?projekt=${encodeURIComponent(p.title)}`}
            key={`${p.slug}-${index}`}
          >
            <div className="project-image">
              {(p as { video?: boolean }).video ? (
                <video src="/video/hero.mp4" autoPlay muted loop playsInline aria-label={p.title} />
              ) : (
                <img src={`/images/${p.image}`} alt={`${p.title}: ${p.subtitle}`} loading="lazy" width="1122" height="1402" />
              )}
              <span className="project-category">
                {categoryLabels[p.category] ?? p.category}
              </span>
              {(p as { video?: boolean }).video && <span className="project-video-label">● Film</span>}
              <span className="project-plus">
                <Plus size={23} />
              </span>
            </div>
            <div className="project-info">
              <h3>{p.title}</h3>
            </div>
            <p>{p.subtitle}</p>
          </Link>
          ))}
          {filterable && filter === "Arbeiten" && (
            <p className="gallery-empty">Arbeitswelten folgen bald.</p>
          )}
        </div>
      )}
    </>
  );
}
