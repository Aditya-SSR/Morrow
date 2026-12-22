"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/**
 * Navbar — Quiet minimalist header paired with a 4-column GSAP curtain
 * navigation overlay and live photographic aperture preview.
 * All menu typography shares the site-wide RevealText blur-rise word reveal.
 */
export default function Navbar({
  menuItems = [],
  open,
  onOpenChange,
  ready = true,
}) {
  const rootRef = useRef(null);
  const overlayRef = useRef(null);
  const panelsRef = useRef([]);
  const previewWrapRef = useRef(null);
  const lineTopRef = useRef(null);
  const lineBottomRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  // Scroll state: stay light-on-film while over the full-screen Hero, then
  // switch to dark-on-white backdrop once scrolling past the hero viewport.
  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(window.innerHeight - 72, 320);
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Escape closes menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onOpenChange?.(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // Morph menu lines + animate 4-panel curtain overlay
  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        gsap.set(overlayRef.current, { autoAlpha: open ? 1 : 0 });
        return;
      }

      if (open) {
        gsap.to(lineTopRef.current, {
          y: 3.5,
          rotation: 45,
          duration: 0.35,
          ease: "power3.out",
        });
        gsap.to(lineBottomRef.current, {
          y: -3.5,
          rotation: -45,
          duration: 0.35,
          ease: "power3.out",
        });

        const tl = gsap.timeline();
        tl.set(overlayRef.current, { autoAlpha: 1, pointerEvents: "auto" })
          .fromTo(
            panelsRef.current,
            { scaleY: 0, transformOrigin: "top" },
            {
              scaleY: 1,
              duration: 0.65,
              stagger: 0.045,
              ease: "power4.inOut",
            }
          )
          .fromTo(
            previewWrapRef.current,
            { autoAlpha: 0, y: 18, scale: 0.98 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power3.out",
            },
            "-=0.25"
          );
      } else {
        gsap.to(lineTopRef.current, {
          y: 0,
          rotation: 0,
          duration: 0.3,
          ease: "power3.out",
        });
        gsap.to(lineBottomRef.current, {
          y: 0,
          rotation: 0,
          duration: 0.3,
          ease: "power3.out",
        });

        const tl = gsap.timeline();
        tl.to(previewWrapRef.current, {
          autoAlpha: 0,
          y: 10,
          duration: 0.25,
          ease: "power2.in",
        })
          .to(
            panelsRef.current,
            {
              scaleY: 0,
              transformOrigin: "bottom",
              duration: 0.55,
              stagger: { each: 0.035, from: "end" },
              ease: "power4.inOut",
            },
            "-=0.1"
          )
          .set(overlayRef.current, { autoAlpha: 0, pointerEvents: "none" });
      }
    },
    { scope: rootRef, dependencies: [open] }
  );

  const navigateTo = (href) => {
    onOpenChange?.(false);
    if (!href) return;
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target && window.__morrowLenis) {
        window.__morrowLenis.scrollTo(target, { offset: -24, duration: 1.2 });
      } else if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 450);
  };

  const activeItem = menuItems[hoveredIdx] || menuItems[0] || {};
  const onHero = !scrolled && !open;

  return (
    <div ref={rootRef}>
      {/* Fixed quiet top navigation bar */}
      <header
        style={{ opacity: ready ? 1 : 0, pointerEvents: ready ? "auto" : "none" }}
        className={`fixed inset-x-0 top-0 z-40 transition-[opacity,background-color,border-color,backdrop-filter] duration-500 ${
          scrolled && !open
            ? "border-b border-black/8 bg-white/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-11 w-full items-center justify-between px-5 sm:px-7">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              if (open) onOpenChange?.(false);
              if (window.__morrowLenis) {
                window.__morrowLenis.scrollTo(0, { duration: 1.1 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className={`font-display text-[15px] font-medium tracking-[-0.02em] transition-colors duration-200 ${
              onHero ? "text-white" : "text-ink"
            }`}
          >
            morrow
          </a>

          <div className="flex items-center gap-4">
            <a
              href="#partner"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("#partner");
              }}
              className={`hidden items-center gap-1 font-body text-xs transition-colors duration-150 sm:inline-flex ${
                onHero
                  ? "text-white/85 hover:text-white"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <span>Partner with us</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => onOpenChange?.(!open)}
              aria-expanded={open}
              aria-controls="morrow-navigation-overlay"
              className={`inline-flex h-7 items-center gap-2 rounded-md border px-2.5 font-body text-[11px] font-medium transition-colors duration-150 active:scale-[0.98] ${
                onHero
                  ? "border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                  : "border-black/10 bg-white text-ink hover:bg-surface"
              }`}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative flex h-2.5 w-3 flex-col justify-center gap-[4px]">
                <span
                  ref={lineTopRef}
                  className={`block h-[1.5px] w-3 will-change-transform transition-colors duration-200 ${
                    onHero ? "bg-white" : "bg-ink"
                  }`}
                />
                <span
                  ref={lineBottomRef}
                  className={`block h-[1.5px] w-3 will-change-transform transition-colors duration-200 ${
                    onHero ? "bg-white" : "bg-ink"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen architectural 4-column GSAP curtain menu */}
      <nav
        id="morrow-navigation-overlay"
        ref={overlayRef}
        aria-label="Primary navigation"
        style={{ visibility: "hidden", pointerEvents: "none" }}
        className="fixed inset-0 z-30 flex flex-col justify-between overflow-hidden"
      >
        {/* 4 staggered vertical panels */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-4"
        >
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              ref={(el) => (panelsRef.current[idx] = el)}
              className="h-full border-r border-black/6 bg-white will-change-transform last:border-r-0"
              style={{ transform: "scaleY(0)" }}
            />
          ))}
        </div>

        {/* Overlay content */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-6 pt-24 pb-10 sm:px-10">
          <div className="grid flex-1 grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Editorial link index */}
            <ul className="flex flex-col lg:col-span-7">
              {menuItems.map((item, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <li
                    key={item.href}
                    className="hairline-b first:hairline-t"
                    onMouseEnter={() => setHoveredIdx(idx)}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.href);
                      }}
                      className={`group flex items-baseline justify-between py-4 transition-opacity duration-200 sm:py-5 ${
                        isHovered ? "opacity-100" : "opacity-55 hover:opacity-100"
                      }`}
                    >
                      <div className="flex items-baseline gap-5 transition-transform duration-300 group-hover:translate-x-2">
                        <span className="font-body text-xs text-ink-muted tabular-nums">
                          {item.index}
                        </span>
                        <RevealText
                          as="span"
                          mode="manual"
                          active={open}
                          delay={0.18 + idx * 0.04}
                          className="font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl"
                        >
                          {item.label}
                        </RevealText>
                      </div>
                      <span className="hidden font-body text-xs text-ink-muted sm:inline-block">
                        {item.note}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Framed photographic aperture preview */}
            <div
              ref={previewWrapRef}
              className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end"
            >
              <div className="w-full max-w-md overflow-hidden rounded-2xl border border-black/8 bg-surface p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-raised">
                  {activeItem.image && (
                    <img
                      key={activeItem.image}
                      src={activeItem.image}
                      alt={activeItem.label || "Morrow field work"}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                  )}
                </div>
                <div className="mt-3 flex items-baseline justify-between px-1">
                  <span className="font-display text-sm font-medium text-ink">
                    {activeItem.chapter || "Boston, MA"}
                  </span>
                  <span className="font-body text-xs text-ink-muted">
                    {activeItem.note}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Menu footer strip */}
          <div className="hairline-t flex flex-col justify-between gap-4 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
            <RevealText
              as="p"
              mode="manual"
              active={open}
              delay={0.35}
              className="font-body text-xs text-ink-secondary"
            >
              112 South St, Boston, MA 02111 · 501(c)(3) Humanitarian Trust
            </RevealText>
            <RevealText
              as="p"
              mode="manual"
              active={open}
              delay={0.4}
              className="font-body text-xs text-ink-muted"
            >
              Boston · Detroit · Savannah · Nairobi · Arusha
            </RevealText>
          </div>
        </div>
      </nav>
    </div>
  );
}
