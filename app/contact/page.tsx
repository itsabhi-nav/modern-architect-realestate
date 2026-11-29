import type { Metadata } from "next";
import { BriefBuilder } from "@/components/brief-builder";
import { ArrowUpRight } from "@/components/icons";
import { typeKeys } from "@/lib/brief";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project brief with Modern Architects in Bareilly, or find the studio on Google Maps.",
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initialType = type ? (typeKeys[type] ?? "") : "";

  return (
    <>
      <section className="page-hero page-hero-plain on-ink">
        <div className="wrap page-hero-inner">
          <h1 className="rise">Start a project enquiry.</h1>
          <p className="rise" style={{ ["--d" as string]: "120ms" }}>
            Tell us the location, project type and stage. Add a rough size or budget range if you know it.
          </p>
        </div>
      </section>

      <section className="section on-ink brief-section" id="brief" aria-labelledby="contact-brief">
        <div className="wrap">
          <h2 id="contact-brief" className="visually-hidden">Project brief</h2>
          <BriefBuilder initialType={initialType} />
        </div>
      </section>

      <section className="section on-bone visit" aria-labelledby="find-title">
        <div className="wrap visit-grid">
          <div data-reveal>
            <h2 id="find-title">Find the studio.</h2>
            <address>{site.address}</address>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="text-link">Open in Google Maps <ArrowUpRight /></a>
            <p className="fine">The listing and map link are provided here so you can confirm the studio location before visiting.</p>
          </div>
          <div className="map-frame" data-reveal style={{ ["--i" as string]: 1 }}>
            <iframe title="Map showing the Modern Architects studio in Bareilly" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <section className="section on-ink" aria-labelledby="faq-title">
        <div className="wrap faq">
          <h2 id="faq-title" data-reveal>Before you write.</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
