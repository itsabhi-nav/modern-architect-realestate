"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  srcMobile?: string;
  poster: string;
  label: string;
  className?: string;
  playing?: boolean;
  priority?: boolean;
};

export function AutoVideo({ src, srcMobile, poster, label, className, playing = true, priority = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [armed, setArmed] = useState(priority);

  // Do not attach a source until the card is close to the viewport. The poster
  // carries the visual, so the page paints immediately and the film loads only
  // when it is about to be seen.
  useEffect(() => {
    if (armed || !playing) return;
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setArmed(true);
        observer.disconnect();
      },
      { rootMargin: "320px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [armed, playing]);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (reduce.matches || !armed || !playing) {
        video.pause();
        return;
      }
      video.play().catch(() => undefined);
    };

    if (armed) video.load();
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, [armed, playing]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload={priority ? "auto" : "none"}
      aria-label={label}
      tabIndex={-1}
    >
      {armed && (
        <>
          {srcMobile && <source src={srcMobile} media="(max-width: 40rem)" type="video/mp4" />}
          <source src={src} type="video/mp4" />
        </>
      )}
    </video>
  );
}
