import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "@/lib/content";
import { ContactBand } from "@/components/chrome";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return { title: p?.title ?? "Projekt", description: p?.description };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  const p = projects[index];
  if (!p) notFound();
  const next = projects[(index + 1) % projects.length];
  return (
    <main id="main">
      <div id="top" />
      <section className="detail-title section">
        <Link className="text-link" href="/projekte">
          Alle Wohnwelten
        </Link>
        <div>
          <span className="eyebrow">
            {p.category} · Konzeptionelles Interior Design
          </span>
          <h1>{p.title}</h1>
          <p>{p.subtitle}</p>
        </div>
      </section>
      <div className="detail-hero">
        <img
          src={`/images/${p.image}`}
          alt={p.subtitle}
          width="1672"
          height="941"
          fetchPriority="high"
        />
      </div>
      <section className="section project-story">
        <div className="project-facts">
          {[
            ["Ort", p.location],
            ["Fläche", p.area],
            ["Konzeptjahr", p.year],
            ["Materialwelt", p.materials],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="eyebrow">{label}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
        <div className="story-content">
          <h2>
            Ein Raum.
            <br />
            <em>Ein eigenes Lebensgefühl.</em>
          </h2>
          <p className="lead">{p.description}</p>
          <div className="story-columns">
            <div>
              <h3>Der Gedanke dahinter</h3>
              <p>{p.challenge}</p>
            </div>
            <div>
              <h3>Unsere Antwort</h3>
              <p>{p.solution}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="detail-gallery section">
        <img
          src={`/images/${p.slug === "casa-lume" ? "detail.webp" : "materials.webp"}`}
          alt="Detail der warmen Materialwelt des Wohnkonzepts"
          loading="lazy"
          width="1000"
          height="1100"
        />
        <div>
          <span className="eyebrow">Bis ins kleinste Detail</span>
          <h2>
            Was man sieht.
            <br />
            <em>Und was man fühlt.</em>
          </h2>
          <p>
            {p.materials} – eine bewusst reduzierte Materialpalette bringt Tiefe
            in den Raum. Licht, Textur und Proportionen dürfen für sich
            sprechen.
          </p>
          <p className="muted small">
            Dieses Projekt, seine Ortsangaben und die Visualisierungen sind
            eigens für den fiktiven Kundenentwurf entstanden.
          </p>
        </div>
      </section>
      <section className="next-project section">
        <span className="eyebrow">Die nächste Wohnwelt</span>
        <Link href={`/projekte/${next.slug}`}>
          <h2>
            {next.title} <span>+</span>
          </h2>
        </Link>
      </section>
      <ContactBand />
    </main>
  );
}
