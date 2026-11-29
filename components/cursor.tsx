"use client";

import { useEffect, useRef } from "react";

export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const node = ring.current;
    const text = label.current;
    if (!node || !text || !fine.matches || reduce.matches) return;

    let x = -100;
    let y = -100;
    let cx = x;
    let cy = y;
    let frame = 0;

    const loop = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      node.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    const move = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      node.dataset.ready = "true";
      const target = (event.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        text.textContent = target.dataset.cursor ?? "";
        node.dataset.active = "true";
      } else {
        node.dataset.active = "false";
      }
    };

    const leave = () => {
      node.dataset.ready = "false";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ring} className="cursor" aria-hidden="true" data-ready="false" data-active="false">
      <span ref={label} className="cursor-label" />
    </div>
  );
}
