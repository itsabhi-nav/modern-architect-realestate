"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Close, Play } from "@/components/icons";
import type { MediaItem } from "@/lib/content";

const filters = ["All", "Exteriors", "Interiors", "Sites"] as const;

export function Library({ items }: { items: MediaItem[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = filter === "All" ? items : items.filter((item) => item.category === filter);
  const current = open !== null ? visible[open] : null;

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open !== null && !node.open) node.showModal();
    if (open === null && node.open) node.close();
  }, [open]);

  const step = useCallback(
    (direction: number) => {
      setOpen((index) => (index === null ? null : (index + direction + visible.length) % visible.length));
    },
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <>
      <div className="lib-bar">
        <div className="pill-row" role="group" aria-label="Filter the library">
          {filters.map((item) => (
            <button key={item} type="button" className="pill-button" aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}
            </button>
          ))}
        </div>
        <p>{visible.length} references</p>
      </div>

      <ul className="lib-grid">
        {visible.map((item, index) => (
          <li key={item.id} className={`lib-item lib-${index % 7}`}>
            <button type="button" onClick={() => setOpen(index)} data-cursor="View" aria-label={`Open ${item.title}`}>
              <span className="lib-frame">
                <Image src={item.poster} alt={item.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
                {item.kind === "video" && <span className="lib-play"><Play /></span>}
              </span>
              <span className="lib-meta">
                <strong>{item.title}</strong>
                <small>{item.category}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" onClose={() => setOpen(null)} aria-label={current ? current.title : "Reference"}>
        {current && (
          <div className="lightbox-inner">
            <div className="lightbox-bar">
              <p>{open! + 1} of {visible.length}</p>
              <button type="button" className="icon-button" onClick={() => setOpen(null)} aria-label="Close">
                <Close />
              </button>
            </div>
            <div className="lightbox-media">
              {current.kind === "video" ? (
                <video key={current.id} src={current.src} poster={current.poster} controls autoPlay muted loop playsInline aria-label={current.alt} />
              ) : (
                <Image key={current.id} src={current.src} alt={current.alt} fill sizes="100vw" />
              )}
            </div>
            <div className="lightbox-foot">
              <div>
                <h2>{current.title}</h2>
                <p>{current.note}</p>
              </div>
              <div>
                <p>Independent reference, not a Modern Architects project.</p>
                <a href={current.creditUrl} target="_blank" rel="noreferrer">{current.credit}</a>
              </div>
              <div className="lightbox-nav">
                <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Previous"><ArrowLeft /></button>
                <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next"><ArrowRight /></button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
