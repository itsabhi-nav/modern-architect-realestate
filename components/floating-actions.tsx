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
        <svg className="floating-whatsapp-icon" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M25.6 6.4A13.3 13.3 0 0 0 4.9 22.5L3.5 28.5l6.15-1.61A13.34 13.34 0 1 0 25.6 6.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11.2 10.13c.33-.73.67-.74.96-.75h.82c.25 0 .54.1.7.47l1.18 2.75c.13.31.1.57-.07.8l-.58.75c-.18.22-.14.47.04.7.52.67 1.2 1.38 2.05 1.9.83.5 1.41.67 1.7.75.24.07.45.03.61-.16l.68-.8c.2-.24.44-.28.73-.17l2.54 1.2c.31.15.47.33.47.6 0 .43-.25 1.51-.86 2.11-.53.53-1.25.77-2.06.7-1.04-.08-2.4-.58-4.02-1.62-1.3-.84-2.42-1.94-3.4-3.34-.97-1.39-1.46-2.67-1.5-3.72-.03-.9.28-1.62.64-2.15Z" fill="currentColor" />
        </svg>
      </a>
      <button type="button" className="floating-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUpRight /></button>
    </div>
  );
}
