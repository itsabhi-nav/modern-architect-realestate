import Image from "next/image";
import Link from "next/link";
import { AutoVideo } from "@/components/auto-video";
import { BriefBuilder } from "@/components/brief-builder";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { ProcessTrack } from "@/components/process-track";
import { media, process, services, site } from "@/lib/content";

const serviceFilms = [media.hero, media.interior, media.steel, media.drawing];


export default function Home() {
  return (
    <>
      <section className="hero on-ink" aria-labelledby="home-title">
        <AutoVideo className="hero-video" src={media.interior.src} poster={media.interior.poster} label={media.interior.alt} priority />
        <div className="hero-scrim" />
        <div className="wrap hero-inner home-hero-inner">
          <div className="hero-stage">
            <div className="hero-main">
              <h1 id="home-title"><span className="rise" style={{ ["--d" as string]: "100ms" }}>Planning a home</span><span className="rise hero-title-last" style={{ ["--d" as string]: "220ms" }}>in Bareilly?</span></h1>
              <div className="hero-copy rise" style={{ ["--d" as string]: "360ms" }}>
              <p>Architecture, interiors, construction and material guidance for homes and businesses.</p>
              <div className="hero-actions">
                  <Link href="/contact#brief" className="btn btn-signal">Discuss your project <ArrowRight /></Link>
                  <a href="#services" className="hero-scroll-link">Explore services <span>↓</span></a>
                </div>
                <a className="hero-proof" href={site.mapsUrl} target="_blank" rel="noreferrer" aria-label={`${site.rating.value} out of 5 on Google, ${site.rating.count} reviews. Open studio listing.`}>
                  <span className="hero-proof-score">{site.rating.value}<span aria-hidden="true">★</span></span>
                  <span>{site.rating.count} Google reviews</span>
                  <ArrowUpRight />
                </a>
              </div>
            </div>
            <nav className="hero-service-index" aria-label="Project services">
              <span className="hero-index-label">Start with what you need</span>
              {services.map((service, index) => (
                <Link key={service.id} href={`/services#${service.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{service.name}</strong>
                  <ArrowUpRight />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="service-index on-bone" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="service-index-head" data-reveal>
            <div><span className="eyebrow">Services / Bareilly</span><h2 id="services-title">One brief. Four ways to shape it.</h2></div>
            <p>Explore the part of your project you need help with. Each service page explains its scope and next steps.</p>
          </div>
          <div className="service-card-grid">
              {services.map((service, index) => {
                const film = serviceFilms[index];
                return (
              <Link href={`/services#${service.id}`} className="service-card" key={service.id} style={{ ["--i" as string]: index % 2 }}>
                <span className="service-card-media">
                  <AutoVideo src={film.src} poster={film.poster} label={film.alt} />
                </span>
                <span className="service-card-shade" />
                <span className="service-card-content">
                  <span className="service-card-meta">{String(index + 1).padStart(2, "0")} / {service.name}</span>
                  <strong>{service.line}</strong>
                  <span className="service-card-link">View service <ArrowUpRight /></span>
                </span>
              </Link>
                );
              })}
          </div>
        </div>
      </section>

      <section className="home-editorial on-ink" aria-labelledby="editorial-title">
        <div className="wrap editorial-intro">
          <span className="eyebrow" data-reveal>Before the first drawing</span>
          <h2 id="editorial-title" data-reveal>Start with the site<br />and the brief.</h2>
          <p data-reveal style={{ ["--i" as string]: 1 }}>Plot location, approximate size, intended use and budget range help the studio understand the project. A survey or reference images are useful if you already have them.</p>
        </div>
        <div className="editorial-image">
          <Image src={media.home.src} alt={media.home.alt} fill sizes="100vw" />
          <span className="editorial-caption">A contemporary Indian residence · independent visual reference</span>
          <span className="editorial-index">A—01</span>
        </div>
      </section>

      <section className="onsite on-bone" aria-labelledby="onsite-title">
        <div className="wrap onsite-inner">
          <figure className="onsite-image">
            <Image src={media.street.src} alt={media.street.alt} fill sizes="(max-width: 800px) 100vw, 48vw" />
            <figcaption>Independent residential reference · not a studio project</figcaption>
          </figure>
          <div className="onsite-copy">
            <span className="eyebrow">Construction / before work begins</span>
            <h2 id="onsite-title">Plan the work before the site starts.</h2>
            <p>Agree what the construction scope includes: drawings, material supply, trade coordination and site supervision.</p>
            <ul className="onsite-checks">
              <li>Which drawings guide the work?</li>
              <li>Who supplies the materials?</li>
              <li>What site supervision is included?</li>
            </ul>
            <Link href="/services#construction" className="text-link">See construction service details <ArrowUpRight /></Link>
          </div>
        </div>
      </section>

      <ProcessTrack steps={process} />

      <section className="home-gallery on-bone" aria-labelledby="gallery-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div><span className="eyebrow">Visual references</span><h2 id="gallery-title">Architecture and interiors.</h2></div>
            <Link href="/projects" className="text-link">Explore the reference library <ArrowUpRight /></Link>
          </div>
          <div className="home-gallery-grid">
            <figure className="home-gallery-item home-gallery-large">
              <Image src={media.modernHome.src} alt={media.modernHome.alt} fill sizes="(max-width: 800px) 100vw, 58vw" />
              <figcaption><span>01 / EXTERIORS</span><span>{media.modernHome.title}</span></figcaption>
            </figure>
            <figure className="home-gallery-item home-gallery-small">
              <Image src={media.livingRoom.src} alt={media.livingRoom.alt} fill sizes="(max-width: 800px) 100vw, 36vw" />
              <figcaption><span>02 / INTERIORS</span><span>{media.livingRoom.title}</span></figcaption>
            </figure>
          </div>
          <p className="gallery-honesty">Independent visual references · not studio projects.</p>
        </div>
      </section>

      <section className="section on-ink brief-section" id="brief" aria-labelledby="brief-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div><span className="eyebrow">Project enquiry</span><h2 id="brief-title">Share the basics.</h2></div>
            <p>Tell us what you need, where the project is and what stage you are at. You can add detail later.</p>
          </div>
          <BriefBuilder />
        </div>
      </section>

      <section className="section on-bone visit" aria-labelledby="visit-title">
        <div className="wrap visit-grid">
          <div data-reveal>
            <span className="eyebrow">BAREILLY · UTTAR PRADESH</span>
            <h2 id="visit-title">Visit the studio.</h2>
            <address>{site.address}</address>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="text-link">Open the studio listing <ArrowUpRight /></a>
            <div className="rating"><strong>{site.rating.value}</strong><p>Google Maps rating</p></div>
          </div>
          <div className="map-frame" data-reveal style={{ ["--i" as string]: 1 }}>
            <iframe title="Map showing Modern Architects in Bareilly" src={site.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>
    </>
  );
}
