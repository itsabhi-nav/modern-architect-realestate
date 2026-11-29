"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/content";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 560);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="floating-actions" data-visible={visible}>
      <a className="floating-whatsapp" href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`} target="_blank" rel="noreferrer" aria-label="Chat with Modern Architects on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.2 11.2 0 0 0 2.8 17L1.5 22.5 7.2 21A11.25 11.25 0 1 0 20.5 3.5Zm-8.47 17.2a9.24 9.24 0 0 1-4.7-1.28l-.34-.2-3.35.88.9-3.27-.22-.34A9.26 9.26 0 1 1 12.03 20.7Zm5.08-6.95c-.28-.14-1.66-.82-1.92-.91-.26-.1-.45-.14-.64.14-.19.28-.74.91-.9 1.1-.17.19-.33.21-.61.07-1.66-.83-2.75-1.48-3.85-3.36-.29-.5.29-.46.83-1.54.09-.19.05-.35-.02-.49-.07-.14-.64-1.55-.87-2.12-.23-.55-.47-.48-.64-.48h-.55c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.44 0 1.44 1.04 2.83 1.19 3.03.14.19 2.06 3.15 5 4.42.7.3 1.25.48 1.68.61.71.23 1.36.2 1.87.12.57-.09 1.66-.68 1.9-1.34.24-.66.24-1.22.17-1.34-.07-.12-.26-.19-.54-.33Z" /></svg>
      </a>
      <button type="button" className="floating-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUpRight /></button>
    </div>
  );
}
