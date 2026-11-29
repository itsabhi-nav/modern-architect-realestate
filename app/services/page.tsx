import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AutoVideo } from "@/components/auto-video";
import { ArrowUpRight } from "@/components/icons";
import { media, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Architecture, interior design, construction and building materials from one studio in Bareilly.",
};

export default function Services() {
  return (
    <>
      <section className="page-hero on-ink">
          <Image className="page-hero-image" src={media.modernHome.src} alt="" fill sizes="100vw" priority />
        <div className="hero-scrim" />
        <div className="wrap page-hero-inner">
          <h1 className="rise">Services for your project.</h1>
          <p className="rise" style={{ ["--d" as string]: "120ms" }}>
            Architecture, interiors, construction and building materials. Review the scope, then tell us what you need.
          </p>
          <nav className="jump rise" style={{ ["--d" as string]: "220ms" }} aria-label="Services">
            {services.map((service) => (
              <a key={service.id} href={`#${service.id}`}>{service.name}</a>
            ))}
          </nav>
          <span className="page-hero-credit">Independent residential reference · not a studio project</span>
        </div>
      </section>

      {services.map((service, index) => {
        const tone = index % 2 === 0 ? "on-bone" : "on-ink";
        return (
          <section key={service.id} id={service.id} className={`section service ${tone}`} aria-labelledby={`${service.id}-title`}>
            <div className="wrap service-grid" data-flip={index % 2 === 1}>
              <div className="service-visual" data-reveal>
                <div className="frame marks">
                  {service.media.kind === "video" ? (
                    <AutoVideo src={service.media.src} poster={service.media.poster} label={service.media.alt} />
                  ) : (
                    <Image src={service.media.src} alt={service.media.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
                  )}
                </div>
                <p className="caption">{service.media.title}. Independent reference, not a studio project.</p>
              </div>

              <div className="service-copy" data-reveal style={{ ["--i" as string]: 1 }}>
                <span className="service-num">{String(index + 1).padStart(2, "0")}</span>
                <h2 id={`${service.id}-title`}>{service.name}</h2>
                <p className="service-line">{service.line}</p>
                <p>{service.intro}</p>

                <div className="service-cols">
                  <div>
                    <h3>What it covers</h3>
                    <ul className="tick-list">
                      {service.covers.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h3>What to expect</h3>
                    <ul className="tick-list">
                      {service.expect.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>

                <dl className="suits">
                  <div><dt>For homes</dt><dd>{service.residential}</dd></div>
                  <div><dt>For businesses</dt><dd>{service.commercial}</dd></div>
                </dl>

                <Link href={`/contact?type=${service.typeKey}#brief`} className="btn btn-signal">
                  Brief us on {service.name.toLowerCase()} <ArrowUpRight />
                </Link>
              </div>
            </div>
          </section>
        );
      })}

      <section className="section on-ink note-band">
        <div className="wrap">
          <p>Each project is different. The scope, timeline and cost of any service are agreed with the studio for your project before work begins.</p>
        </div>
      </section>
    </>
  );
}
