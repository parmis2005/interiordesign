"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { galleryItems } from "@/lib/content";
export function ProjectGrid({
  filterable = false,
  featured = false,
}: {
  filterable?: boolean;
  featured?: boolean;
}) {
  const [filter, setFilter] = useState("Alle Räume");
  const allVisible =
    filter === "Alle Räume"
      ? galleryItems
      : galleryItems.filter((p) => p.category === filter);
  const visible = featured
    ? ["Wohnen", "Schlafen", "Essen", "Bad"].map((category) =>
        galleryItems.find((p) => p.category === category),
    ).filter((item): item is (typeof galleryItems)[number] => Boolean(item))
    : allVisible;
  return (
    <>
      {filterable && (
        <div className="filter-bar" aria-label="Projekte filtern">
          {["Alle Räume", "Wohnen", "Schlafen", "Essen", "Bad", "Arbeiten", "Außenbereich"].map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
              className={f === filter ? "active" : ""}
            >
              {f}
            </button>
          ))}
        </div>
      )}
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
              <span className="project-category">{p.category}</span>
              {(p as { video?: boolean }).video && <span className="project-video-label">● Film</span>}
              <span className="project-plus">
                <Plus size={23} />
              </span>
            </div>
            <div className="project-info">
              <h3>{p.title}</h3>
              <span>
                {p.category} · {p.area}
              </span>
            </div>
            <p>{p.subtitle}</p>
          </Link>
        ))}
        {filterable && (filter === "Arbeiten" || filter === "Außenbereich") && (
          <p className="gallery-empty">
            {filter === "Arbeiten" ? "Arbeitswelten folgen bald." : "Außenbereiche folgen bald."}
          </p>
        )}
      </div>
    </>
  );
}
