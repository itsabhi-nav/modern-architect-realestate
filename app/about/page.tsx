import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { media, process } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Modern Architects",
  description: "How Modern Architects thinks about architecture, interiors and building, and how a project moves from brief to handover.",
};

const beliefs = [
  { n: "01", t: "Start with the site", p: "Size, orientation, access, light and neighbours decide more than any style. We begin there, then fit your brief to it." },
  { n: "02", t: "Design for daily life", p: "A room is judged by how it is used on an ordinary Tuesday. Layouts, storage and light are tested against real routines." },
  { n: "03", t: "Build what was drawn", p: "Detail decided early means fewer surprises later. The aim is simple: what you approved is what gets built." },
];

export default function About() {
  return (
    <>
      <section className="page-hero on-ink">
        <Image className="page-hero-image" src={media.openPlan.src} alt="" fill sizes="100vw" priority />
        <div className="hero-scrim" />
        <div className="wrap page-hero-inner">
          <h1 className="rise">Design and delivery, kept together.</h1>
          <p className="rise" style={{ ["--d" as string]: "120ms" }}>
            Modern Architects is a Bareilly studio for architecture, interiors, construction and building materials.
          </p>
          <span className="page-hero-credit">Independent interior reference · not a studio project</span>
        </div>
      </section>

      <section className="section on-bone" aria-labelledby="beliefs-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 id="beliefs-title">How we think<br />about a building.</h2>
            <p>Questions to discuss when you are planning a new build, renovation or interior.</p>
          </div>
          <ol className="beliefs">
            {beliefs.map((item, index) => (
              <li key={item.n} data-reveal style={{ ["--i" as string]: index }}>
                <span>{item.n}</span>
                <h3>{item.t}</h3>
                <p>{item.p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section on-ink" aria-labelledby="two-title">
        <div className="wrap two-col">
          <div data-reveal>
            <h2 id="two-title">One project.<br />Several decisions.</h2>
          </div>
          <div className="two-copy" data-reveal style={{ ["--i" as string]: 1 }}>
            <div>
              <h3>Architecture</h3>
              <p>Plot dimensions, access, orientation and local requirements inform the building layout. The design brief and scope are agreed with the studio.</p>
            </div>
            <div>
              <h3>Interiors</h3>
              <p>Room layouts, furniture, lighting, finishes and storage can be considered together, whether the project is a new build or an existing space.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-visual-section on-bone" aria-label="Interior design reference">
        <div className="wrap">
          <figure className="about-feature" data-reveal>
            <Image src={media.openPlan.src} alt={media.openPlan.alt} fill sizes="100vw" />
            <figcaption><span>SPACE / LIGHT / MATERIAL</span><span>Independent reference image · not a studio project</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="section on-bone" aria-labelledby="route-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <h2 id="route-title">A project takes shape.</h2>
            <p>These are discussion stages, not a fixed timeline. Scope and sequence depend on the project.</p>
          </div>
          <ol className="route">
            {process.map((step, index) => (
              <li key={step.n} data-reveal style={{ ["--i" as string]: index % 3 }}>
                <span>{step.n}</span>
                <h3>{step.name}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section on-ink note-band">
        <div className="wrap note-row">
          <p>For a useful first discussion, share the project location, approximate size, intended use and any drawings or references you have.</p>
          <Link href="/contact" className="btn btn-signal">Start a conversation <ArrowUpRight /></Link>
        </div>
      </section>
    </>
  );
}
