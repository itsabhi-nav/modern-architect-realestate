import Link from "next/link";
import { AutoVideo } from "@/components/auto-video";
import { ArrowUpRight } from "@/components/icons";
import { media, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer on-ink">
      <div className="footer-cta">
        <AutoVideo className="hero-video" src={media.aerial.src} poster={media.aerial.poster} label={media.aerial.alt} />
        <div className="hero-scrim" />
        <div className="wrap footer-cta-inner">
          <h2>Planning a project in Bareilly?</h2>
          <Link href="/contact" className="btn btn-signal">
            Start your brief <ArrowUpRight />
          </Link>
        </div>
      </div>

      <div className="wrap">
        <div className="footer-grid">
          <div>
            <h3>Visit us</h3>
            <p>{site.address}</p>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="text-link">
              Open in Google Maps <ArrowUpRight />
            </a>
          </div>
          <div>
            <h3>Explore</h3>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/projects">Gallery</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li><Link href="/services#architecture">Architecture</Link></li>
              <li><Link href="/services#interiors">Interiors</Link></li>
              <li><Link href="/services#construction">Construction</Link></li>
              <li><Link href="/services#materials">Materials</Link></li>
            </ul>
          </div>
        </div>

        <p className="footer-word" aria-hidden="true">Modern Architects</p>

        <div className="footer-base">
          <span>© {new Date().getFullYear()} Modern Architects, Bareilly</span>
          <span>Architecture, interiors and construction · Bareilly</span>
        </div>
      </div>
    </footer>
  );
}
