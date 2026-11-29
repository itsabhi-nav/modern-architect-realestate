import type { Metadata } from "next";
import Image from "next/image";
import { Library } from "@/components/library";
import { library, media } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A reference library of architecture, interiors and construction imagery that shows the kinds of space the studio discusses.",
};

export default function Projects() {
  return (
    <>
      <section className="page-hero page-hero-plain on-ink">
        <Image className="page-hero-image" src={media.modernHome.src} alt="" fill sizes="100vw" priority />
        <div className="hero-scrim" />
        <div className="wrap page-hero-inner">
          <h1 className="rise">Design references.</h1>
          <p className="rise" style={{ ["--d" as string]: "120ms" }}>
            A small visual library for discussing houses, interiors and construction materials.
          </p>
          <span className="page-hero-credit">Independent architectural reference · not a studio project</span>
        </div>
      </section>

      <section className="section on-bone" aria-labelledby="library-title">
        <div className="wrap">
          <div className="notice" data-reveal>
            <h2 id="library-title">A library for looking closely.</h2>
            <p>These independently licensed images highlight light, proportion, material and setting. They are visual references, not projects completed by Modern Architects.</p>
          </div>
          <Library items={library} />
        </div>
      </section>
    </>
  );
}
