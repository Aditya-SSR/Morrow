"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import gsap from "gsap";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Lightbox — Clean gallery modal for inspecting Field Archive photographs.
 */
export default function Lightbox({ item, onClose }) {
  const backdropRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    if (!item) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);

    if (!prefersReducedMotion() && backdropRef.current && frameRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        frameRef.current,
        { opacity: 0, y: 16, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
      );
    }

    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || "Archive photograph"}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-md sm:p-8"
    >
      <div
        ref={frameRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl flex-col gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-[0_12px_40px_rgba(0,0,0,0.06)] sm:p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <RevealText
              as="span"
              mode="manual"
              active={Boolean(item)}
              className="font-display text-sm font-medium text-ink"
            >
              {item.branch || "Morrow Archive"}
            </RevealText>
            <RevealText
              as="span"
              mode="manual"
              active={Boolean(item)}
              delay={0.05}
              className="font-body text-xs text-ink-muted"
            >
              {item.category || "Field work"}
            </RevealText>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-black/10 bg-surface text-ink transition-colors duration-150 hover:bg-surface-raised active:scale-[0.97]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="relative max-h-[72vh] w-full overflow-hidden rounded-xl bg-surface">
          <img
            src={item.img || item.src}
            alt={item.caption || "Morrow field photograph"}
            className="h-full max-h-[72vh] w-full object-contain"
          />
        </div>

        {item.caption && (
          <RevealText
            as="p"
            mode="manual"
            active={Boolean(item)}
            delay={0.08}
            className="font-body text-sm leading-relaxed text-ink-secondary"
          >
            {item.caption}
          </RevealText>
        )}
      </div>
    </div>
  );
}
