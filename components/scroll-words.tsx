"use client";

import { useEffect, useRef } from "react";

export function ScrollWords({ text }: { text: string }) {
  const section = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    const spans = Array.from(node.querySelectorAll<HTMLElement>("[data-word]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches) {
        spans.forEach((span) => span.setAttribute("data-on", ""));
        return;
      }
      const rect = node.getBoundingClientRect();
      const offset = parseFloat(getComputedStyle(node.firstElementChild as HTMLElement).top) || 0;
      const travel = rect.height - window.innerHeight + offset;
      const progress = travel > 0 ? Math.min(1, Math.max(0, (offset - rect.top) / travel)) : 1;
      const lit = Math.round(progress * 1.1 * spans.length);
      spans.forEach((span, index) => {
        if (index < lit) span.setAttribute("data-on", "");
        else span.removeAttribute("data-on");
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} className="statement on-bone" aria-label="Our approach">
      <div className="statement-stick">
        <div className="wrap">
          <p className="statement-text">
            {words.map((word, index) => (
              <span key={index} data-word className="sw">
                {word}{" "}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
