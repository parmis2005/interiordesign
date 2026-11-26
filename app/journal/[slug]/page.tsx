import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { articles } from "@/lib/content";
import { ContactBand } from "@/components/chrome";
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  return { title: a?.title ?? "Journal", description: a?.intro };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = articles.find((a) => a.slug === slug);
  if (!a) notFound();
  return (
    <main id="main">
      <div id="top" />
      <article>
        <header className="section article-heading">
          <Link className="text-link" href="/journal">
            Zurück zum Journal
          </Link>
          <span className="eyebrow">
            {a.category} · {a.time}
          </span>
          <h1>{a.title}</h1>
          <p>{a.intro}</p>
        </header>
        <div className="article-image">
          <img
            src={`/images/${a.image}`}
            alt={a.title}
            width="1672"
            height="941"
            fetchPriority="high"
          />
        </div>
        <div className="article-body">
          {a.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
          <div className="article-signoff">
            <span className="eyebrow">Gedanken aus dem Atelier</span>
            <p>Mit Gefühl. Mit VÉRUNE.</p>
            <Link href="/journal" className="text-link">
              Weitere Inspiration entdecken <span aria-hidden="true">+</span>
            </Link>
          </div>
        </div>
      </article>
      <ContactBand />
    </main>
  );
}
