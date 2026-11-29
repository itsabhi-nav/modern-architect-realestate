"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Plus } from "@/components/icons";
import { AutoVideo } from "@/components/auto-video";
import type { Service } from "@/lib/content";

function Visual({ service, playing }: { service: Service; playing: boolean }) {
  const { media } = service;
  if (media.kind === "video") {
    return <AutoVideo src={media.src} poster={media.poster} label={media.alt} playing={playing} />;
  }
  return <Image src={media.src} alt={media.alt} fill sizes="(max-width: 900px) 100vw, 40vw" />;
}

export function DisciplineSwitcher({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="disciplines">
      <ul className="disc-list">
        {services.map((service, index) => {
          const open = index === active;
          return (
            <li key={service.id} data-open={open}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`disc-${service.id}`}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(index)}
                  onFocus={() => setActive(index)}
                >
                  <span className="disc-num">{String(index + 1).padStart(2, "0")}</span>
                  <span className="disc-name">{service.name}</span>
                  <Plus className="disc-icon" />
                </button>
              </h3>
              <div className="disc-body" id={`disc-${service.id}`} role="region" aria-label={service.name}>
                <div className="disc-body-inner">
                  <p className="disc-line">{service.line}</p>
                  <div className="disc-inline-media">{open && <Visual service={service} playing />}</div>
                  <p>{service.intro}</p>
                  <ul className="tick-list">
                    {service.covers.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link href={`/services#${service.id}`} className="text-link">
                    About {service.name.toLowerCase()} <ArrowUpRight />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="disc-stage" aria-hidden="true">
        <div className="frame marks">
          {services.map((service, index) => (
            <div key={service.id} className="disc-visual" data-on={index === active}>
              <Visual service={service} playing={index === active} />
            </div>
          ))}
        </div>
        <p className="disc-caption">{services[active].media.title}</p>
      </div>
    </div>
  );
}
