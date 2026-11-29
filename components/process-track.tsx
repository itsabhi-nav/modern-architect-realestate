"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { media } from "@/lib/content";

type Step = { n: string; name: string; line: string; text: string; output: string };

const stageMedia = [media.street, media.blueprint, media.kitchen, media.steel, media.livingRoom];

export function ProcessTrack({ steps }: { steps: Step[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);

  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const [travel, setTravel] = useState(0);

  const pinnedRef = useRef(false);
  const travelRef = useRef(0);
  const shiftRef = useRef(0);
  const startRef = useRef(0);
  const activeRef = useRef(0);

  const commitActive = useCallback((index: number) => {
    if (activeRef.current === index) return;
    activeRef.current = index;
    setActive(index);
  }, []);

  const setProgress = useCallback((progress: number) => {
    sectionRef.current?.style.setProperty("--journey-p", String(Math.min(1, Math.max(0, progress))));
  }, []);

  const applyTransform = useCallback((progress: number) => {
    const track = trackRef.current;
    if (track) track.style.transform = `translate3d(${-progress * shiftRef.current}px, 0, 0)`;
  }, []);

  const measureNativeActive = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;
    const cards = Array.from(track.children) as HTMLElement[];
    if (!cards.length) return 0;
    const rect = track.getBoundingClientRect();
    const anchor = rect.left + track.clientWidth / 2;
    let next = 0;
    let distance = Infinity;
    cards.forEach((card, index) => {
      const box = card.getBoundingClientRect();
      const gap = Math.abs(box.left + box.width / 2 - anchor);
      if (gap < distance) {
        distance = gap;
        next = index;
      }
    });
    commitActive(next);
    return next;
  }, [commitActive]);

  const update = useCallback(() => {
    if (!pinnedRef.current) {
      const next = measureNativeActive();
      setProgress(steps.length > 1 ? next / (steps.length - 1) : 0);
      return;
    }
    const t = travelRef.current;
    if (!t) return;
    const progress = Math.min(1, Math.max(0, (window.scrollY - startRef.current) / t));
    applyTransform(progress);
    setProgress(progress);
    commitActive(Math.min(steps.length - 1, Math.round(progress * (steps.length - 1))));
  }, [applyTransform, commitActive, measureNativeActive, setProgress, steps.length]);

  const measureLayout = useCallback(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const shift = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const canPin =
      shift > 60 &&
      window.matchMedia("(min-width: 62rem) and (min-height: 720px) and (prefers-reduced-motion: no-preference)").matches;

    const header = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue("--header")) || 76;

    shiftRef.current = shift;
    pinnedRef.current = canPin;
    const nextTravel = canPin ? Math.round(shift * 1.05) : 0;
    travelRef.current = nextTravel;

    if (canPin) {
      const head = section.querySelector<HTMLElement>(".journey-head");
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      let pinTop = sectionTop;
      if (head) {
        const margin = parseFloat(window.getComputedStyle(head).marginBottom) || 0;
        pinTop = head.getBoundingClientRect().bottom + window.scrollY + margin;
      }
      startRef.current = pinTop - header;
    } else {
      track.style.transform = "";
      startRef.current = 0;
    }

    setPinned((prev) => (prev === canPin ? prev : canPin));
    setTravel((prev) => (prev === nextTravel ? prev : nextTravel));
    update();
  }, [update]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const onResize = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        measureLayout();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(onResize);
      if (viewportRef.current) observer.observe(viewportRef.current);
      if (trackRef.current) observer.observe(trackRef.current);
      const head = sectionRef.current?.querySelector(".journey-head");
      if (head) observer.observe(head);
    }

    measureLayout();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [measureLayout, update]);

  const goTo = (index: number) => {
    const i = Math.max(0, Math.min(steps.length - 1, index));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pinnedRef.current && travelRef.current) {
      const target = startRef.current + (i / Math.max(1, steps.length - 1)) * travelRef.current;
      window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (!card) return;
    const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
    const left =
      track.scrollLeft +
      (card.getBoundingClientRect().left - track.getBoundingClientRect().left) -
      padLeft;
    track.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  const total = String(steps.length).padStart(2, "0");

  return (
    <section
      className="journey"
      id="process"
      aria-labelledby="process-title"
      ref={sectionRef}
      data-pin={pinned ? "true" : "false"}
    >
      <div className="wrap">
        <header className="journey-head">
          <div className="journey-head-main">
            <span className="eyebrow">Project sequence</span>
            <h2 id="process-title">
              A clear route from <em>brief</em> to <em>build</em>.
            </h2>
          </div>
          <div className="journey-head-side">
            <p>Scope and timing are agreed with the studio for each project. These are the usual decision points.</p>
          </div>
        </header>
      </div>

      <div className="journey-pin" ref={pinRef}>
        <div className="wrap journey-pin-bar">
          <div className="journey-status">
            <p className="journey-now">
              <span>Now</span>
              {steps[active]?.name ?? steps[0]?.name}
            </p>
            <span className="journey-progress" aria-hidden="true">
              <i />
            </span>
          </div>
          <div className="journey-controls">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-label="Previous stage">
              <ArrowLeft />
            </button>
            <span aria-hidden="true">
              {String(active + 1).padStart(2, "0")} / {total}
            </span>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === steps.length - 1}
              aria-label="Next stage"
            >
              <ArrowRight />
            </button>
          </div>
        </div>

        <div className="journey-viewport" ref={viewportRef}>
          <ol
            className="journey-track"
            ref={trackRef}
            tabIndex={0}
            aria-label="Project stages"
            onKeyDown={onKeyDown}
          >
            {steps.map((step, index) => {
              const item = stageMedia[index] ?? media.modernHome;
              return (
                <li key={step.n} className="journey-card" data-active={index === active}>
                  <figure className="journey-media">
                    <Image
                      src={item.poster}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 40rem) 86vw, (max-width: 62rem) 78vw, 32vw"
                    />
                    <figcaption>
                      <span>Design reference</span>
                      <span>{item.title}</span>
                    </figcaption>
                  </figure>
                  <div className="journey-body">
                    <div className="journey-meta">
                      <span className="journey-num" aria-hidden="true">{step.n}</span>
                      <span className="journey-stage">Stage {index + 1} of {steps.length}</span>
                    </div>
                    <h3>{step.name}</h3>
                    <p className="journey-line">{step.line}</p>
                    <p className="journey-text">{step.text}</p>
                    <p className="journey-out">
                      <span>Typical output</span>
                      <strong>{step.output}</strong>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

      </div>

      {pinned && <div className="journey-travel" style={{ height: travel }} aria-hidden="true" />}
    </section>
  );
}
