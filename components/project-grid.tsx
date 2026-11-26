"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import { projects } from "@/lib/content";
export function ProjectGrid({ filterable = false }: { filterable?: boolean }) {
  const [filter, setFilter] = useState("Alle Räume");
  const visible =
    filter === "Alle Räume"
      ? projects
      : projects.filter((p) => p.category === filter);
  return (
    <>
      {filterable && (
        <div className="filter-bar" aria-label="Projekte filtern">
          {["Alle Räume", "Wohnen", "Schlafen", "Essen"].map((f) => (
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
        {visible.map((p) => (
          <Link
            className="project-card"
            href={`/projekte/${p.slug}`}
            key={p.slug}
          >
            <div className="project-image">
              <img
                src={`/images/${p.image}`}
                alt={`${p.title}: ${p.subtitle}`}
                loading="lazy"
                width="1200"
                height="1400"
              />
              <span className="project-category">{p.category}</span>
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
      </div>
    </>
  );
}
