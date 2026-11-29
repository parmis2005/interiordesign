import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/content";
import { ContactBand } from "@/components/chrome";
export const metadata: Metadata = { title: "Das Journal" };
export default function Journal() {
  return (
    <main id="main">
      <div id="top" />
      <section className="section page-intro journal-intro">
        <span className="eyebrow">Das Persian Interior Journal</span>
        <h1>
          Ein neuer Blick.
          <br />
          <em>Auf dein Zuhause.</em>
        </h1>
        <p>
          Gedanken über Räume, ehrliche Materialien und die kleinen Dinge, die
          ein großes Gefühl ausmachen.
        </p>
      </section>
      <section className="section journal-list">
        <div className="journal-grid">
          {articles.map((a) => (
            <Link
              href={`/journal/${a.slug}`}
              key={a.slug}
              className="journal-card"
            >
              <div className="journal-image">
                <img
                  src={`/images/${a.image}`}
                  alt={a.title}
                  width="800"
                  height="700"
                />
              </div>
              <div className="journal-meta">
                {a.category}
                <span>{a.time}</span>
              </div>
              <h2>{a.title}</h2>
              <p>{a.intro}</p>
              <span className="text-link">
                Artikel lesen <span aria-hidden="true">+</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
