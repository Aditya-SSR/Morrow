"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { REVEAL_FROM, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

const INITIAL_HIDDEN = { visibility: "hidden" };

/**
 * Navbar — Quiet minimalist header paired with a slim right-side drawer
 * over a softly blurred page backdrop. Renders only the 6 primary option names;
 * hovering or focusing any option blurs the remaining five using the site's
 * GSAP blur-ease language.
 */
export default function Navbar({
  menuItems = [],
  open,
  onOpenChange,
  ready = true,
}) {
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const drawerRef = useRef(null);
  const itemRefs = useRef([]);
  const lineTopRef = useRef(null);
  const lineBottomRef = useRef(null);
  const initializedRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scroll threshold past hero viewport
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

  // Escape closes drawer
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onOpenChange?.(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // Morph menu lines + animate backdrop blur and right-side drawer
  useGSAP(
    () => {
      const backdrop = backdropRef.current;
      const drawer = drawerRef.current;
      const items = itemRefs.current.filter(Boolean);
      if (!backdrop || !drawer) return;

      gsap.killTweensOf([backdrop, drawer, ...items]);

      // Set initial closed state cleanly without running a close animation on mount
      if (!initializedRef.current) {
        initializedRef.current = true;
        if (!open) {
          gsap.set(backdrop, { autoAlpha: 0, pointerEvents: "none" });
          gsap.set(drawer, {
            autoAlpha: 0,
            xPercent: 100,
            x: 0,
            pointerEvents: "none",
          });
          gsap.set(items, { opacity: 0 });
          return;
        }
      }

      if (prefersReducedMotion()) {
        gsap.set(backdrop, {
          autoAlpha: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
        });
        gsap.set(drawer, {
          autoAlpha: open ? 1 : 0,
          xPercent: open ? 0 : 100,
          x: 0,
          pointerEvents: open ? "auto" : "none",
        });
        gsap.set(items, { opacity: 1, y: 0, x: 0, filter: "none" });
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
        tl.set([backdrop, drawer], { pointerEvents: "auto" })
          .fromTo(
            backdrop,
            { autoAlpha: 0 },
            {
              autoAlpha: 1,
              duration: 0.45,
              ease: "power2.out",
            },
            0
          )
          .fromTo(
            drawer,
            { autoAlpha: 1, xPercent: 100, x: 0 },
            {
              autoAlpha: 1,
              xPercent: 0,
              x: 0,
              duration: 0.58,
              ease: "power4.out",
            },
            0
          )
          .fromTo(
            items,
            { ...REVEAL_FROM, x: 0 },
            {
              opacity: 1,
              y: 0,
              x: 0,
              filter: "blur(0px)",
              duration: 0.62,
              stagger: 0.045,
              ease: "power3.out",
              clearProps: "filter",
            },
            0.16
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
        tl.set([backdrop, drawer], { pointerEvents: "none" })
          .to(
            items,
            {
              opacity: 0,
              filter: "blur(8px)",
              duration: 0.2,
              ease: "power2.in",
            },
            0
          )
          .to(
            drawer,
            {
              xPercent: 100,
              x: 0,
              duration: 0.42,
              ease: "power3.inOut",
            },
            0.04
          )
          .to(
            backdrop,
            {
              autoAlpha: 0,
              duration: 0.38,
              ease: "power2.inOut",
            },
            0.06
          )
          .set(drawer, { autoAlpha: 0 });
      }
    },
    { scope: rootRef, dependencies: [open] }
  );

  // GSAP hover/focus blur across the 6 options
  const handleItemActive = (activeIdx) => {
    const items = itemRefs.current.filter(Boolean);
    if (!items.length) return;

    const reduced = prefersReducedMotion();
    items.forEach((el, idx) => {
      const isActive = idx === activeIdx;
      gsap.to(el, {
        opacity: isActive ? 1 : 0.28,
        x: isActive && !reduced ? 8 : 0,
        filter: reduced ? "none" : isActive ? "blur(0px)" : "blur(6px)",
        duration: isActive ? 0.34 : 0.42,
        ease: "power3.out",
        overwrite: "auto",
        onComplete:
          isActive && !reduced
            ? () => gsap.set(el, { clearProps: "filter" })
            : undefined,
      });
    });
  };

  const handleListReset = () => {
    const items = itemRefs.current.filter(Boolean);
    if (!items.length) return;

    const reduced = prefersReducedMotion();
    gsap.to(items, {
      opacity: 1,
      x: 0,
      filter: reduced ? "none" : "blur(0px)",
      duration: 0.36,
      ease: "power3.out",
      overwrite: "auto",
      clearProps: reduced ? undefined : "filter",
    });
  };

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
    }, 360);
  };

  // Left logo stays crisp over hero film even while backdrop is open;
  // right-side Close button always adopts dark-on-white inside the drawer.
  const leftOnHero = !scrolled;
  const rightOnHero = !scrolled && !open;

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
              leftOnHero ? "text-white" : "text-ink"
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
              className={`hidden items-center gap-1 font-body text-xs transition-[color,opacity] duration-200 sm:inline-flex ${
                open ? "pointer-events-none opacity-0" : "opacity-100"
              } ${
                rightOnHero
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
              aria-controls="morrow-navigation-drawer"
              className={`inline-flex h-7 items-center gap-2 rounded-md border px-2.5 font-body text-[11px] font-medium transition-colors duration-150 active:scale-[0.98] ${
                rightOnHero
                  ? "border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
                  : "border-black/10 bg-white text-ink hover:bg-surface"
              }`}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative flex h-2.5 w-3 flex-col justify-center gap-[4px]">
                <span
                  ref={lineTopRef}
                  className={`block h-[1.5px] w-3 will-change-transform transition-colors duration-200 ${
                    rightOnHero ? "bg-white" : "bg-ink"
                  }`}
                />
                <span
                  ref={lineBottomRef}
                  className={`block h-[1.5px] w-3 will-change-transform transition-colors duration-200 ${
                    rightOnHero ? "bg-white" : "bg-ink"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Soft blurred backdrop covering the page behind the drawer */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={() => onOpenChange?.(false)}
        style={INITIAL_HIDDEN}
        className="fixed inset-0 z-30 bg-black/16 backdrop-blur-[10px]"
      />

      {/* Slim right-side drawer containing only the 6 primary option names */}
      <nav
        id="morrow-navigation-drawer"
        ref={drawerRef}
        aria-label="Primary navigation"
        aria-hidden={!open}
        style={INITIAL_HIDDEN}
        className="fixed inset-y-0 right-0 z-[35] flex w-[min(86vw,390px)] flex-col justify-center border-l border-black/8 bg-white/95 px-8 pt-12 shadow-[-24px_0_64px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:w-[420px] sm:px-11"
      >
        <ul
          className="flex flex-col"
          onMouseLeave={handleListReset}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              handleListReset();
            }
          }}
        >
          {menuItems.map((item, idx) => (
            <li key={item.href} className="hairline-b first:hairline-t">
              <a
                ref={(el) => (itemRefs.current[idx] = el)}
                href={item.href}
                tabIndex={open ? 0 : -1}
                onMouseEnter={() => handleItemActive(idx)}
                onFocus={() => handleItemActive(idx)}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.href);
                }}
                className="block py-4 font-display text-[clamp(1.85rem,2.8vw,2.45rem)] leading-[1.12] font-medium tracking-[-0.03em] text-ink will-change-[transform,opacity,filter] sm:py-5"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
