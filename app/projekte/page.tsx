import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";
import { ContactBand } from "@/components/chrome";
export const metadata: Metadata = { title: "Unsere Wohnwelten" };
export default async function Projects({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const params = await searchParams;
  const filters = [
    "Wohnen",
    "Schlafen",
    "Essen",
    "Bad",
    "Arbeiten",
    "Außenbereich",
    "Hotel",
    "Café",
  ];
  const initialFilter = filters.includes(params.filter ?? "")
    ? params.filter ?? "Wohnen"
    : "Wohnen";
  return (
    <main id="main">
      <div id="top" />
      <section className="section page-intro">
        <span className="eyebrow">Das Portfolio · Fiktive Wohnkonzepte</span>
        <h1>
          Räume mit Charakter.
          <br />
          <em>Und einem Gefühl von dir.</em>
        </h1>
        <p>
          Jedes Zuhause erzählt eine andere Geschichte. Entdecke unsere
          Wohnwelten, Hotelräume und Café-Konzepte – von privaten Rückzugsorten
          bis zu Räumen für Begegnung.
        </p>
      </section>
      <section className="section portfolio-list">
        <ProjectGrid filterable initialFilter={initialFilter} />
      </section>
      <ContactBand />
    </main>
  );
}
