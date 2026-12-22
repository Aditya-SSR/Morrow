"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUp, ArrowUpRight, Check } from "lucide-react";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Footer — Minimalist architectural closing with interactive field dispatch
 * subscription, live U.S. chapter clocks, and an oversized interactive
 * wordmark calibrated to cursor proximity and scroll.
 */
export default function Footer({ chapters = [], navLinks = [] }) {
  const rootRef = useRef(null);
  const wordmarkRef = useRef(null);
  const letterRefs = useRef([]);
  const [email, setEmail] = useState("");
  const [selectedCity, setSelectedCity] = useState("Boston, MA");
  const [submitted, setSubmitted] = useState(false);
  const [clocks, setClocks] = useState({});

  // Live local time per U.S. chapter
  useEffect(() => {
    const updateClocks = () => {
      const next = {};
      chapters.forEach((ch) => {
        try {
          next[ch.id] = new Intl.DateTimeFormat("en-US", {
            timeZone: ch.timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date());
        } catch {
          next[ch.id] = "--:--";
        }
      });
      setClocks(next);
    };
    updateClocks();
    const id = setInterval(updateClocks, 30000);
    return () => clearInterval(id);
  }, [chapters]);

  // Creative scroll + pointer-reactive oversized typographic finale
  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion() || !wordmarkRef.current) return;

      const letters = letterRefs.current.filter(Boolean);
      if (letters.length === 0) return;

      gsap.fromTo(
        letters,
        { y: 48, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.9,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "filter",
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );

      const yTrackers = letters.map((el) =>
        gsap.quickTo(el, "y", { duration: 0.55, ease: "power3.out" })
      );

      const onMove = contextSafe((e) => {
        letters.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const dist = Math.abs(e.clientX - cx);
          const influence = Math.max(0, 1 - dist / 280);
          yTrackers[i](-influence * 18);
        });
      });

      const onLeave = contextSafe(() => {
        yTrackers.forEach((fn) => fn(0));
      });

      const wrap = wordmarkRef.current;
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      return () => {
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: rootRef }
  );

  const handleDispatchSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  const scrollTo = (target) => {
    if (target === "top") {
      if (window.__morrowLenis) {
        window.__morrowLenis.scrollTo(0, { duration: 1.3 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.querySelector(target);
    if (el && window.__morrowLenis) {
      window.__morrowLenis.scrollTo(el, { offset: -24, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="partner"
      ref={rootRef}
      className="hairline-t bg-background px-6 pt-24 pb-8 sm:px-10 sm:pt-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Top collaboration & dispatch row */}
        <div className="grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              06 / Partner & Visit
            </RevealText>
            <RevealText
              as="h2"
              delay={0.05}
              className="mt-3 max-w-xl font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Walk into any commons after five, or help us open the next block.
            </RevealText>
            <RevealText
              as="p"
              delay={0.12}
              stagger={0.02}
              className="mt-5 max-w-md font-body text-[15px] leading-relaxed text-ink-secondary"
            >
              We publish quarterly field notes from our five chapters — plain
              dispatches on elder care homes, youth scholarships, and clean
              water commissions.
            </RevealText>
          </div>

          <div className="lg:col-span-6 lg:flex lg:flex-col lg:justify-end">
            <div className="rounded-2xl border border-black/8 bg-surface p-6 sm:p-8">
              <RevealText
                as="h3"
                className="font-display text-lg font-medium text-ink"
              >
                Quarterly field dispatch
              </RevealText>
              <RevealText
                as="p"
                delay={0.04}
                className="mt-1 font-body text-sm text-ink-secondary"
              >
                Select your nearest chapter for local volunteering and open hours.
              </RevealText>

              <div className="mt-5 flex flex-wrap gap-2">
                {chapters.map((ch) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      setSelectedCity(ch.city);
                      setSubmitted(false);
                    }}
                    className={`rounded-lg px-3 py-1.5 font-body text-xs transition-colors duration-150 ${
                      selectedCity === ch.city
                        ? "bg-ink text-white"
                        : "border border-black/10 bg-white text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {ch.city}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleDispatchSubmit}
                className="mt-5 flex flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="morrow-dispatch-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="morrow-dispatch-email"
                  type="email"
                  required
                  suppressHydrationWarning
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="you@domain.org"
                  className="h-11 flex-1 rounded-lg border border-black/12 bg-white px-4 font-body text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-ink px-5 font-body text-sm font-medium text-white transition-colors duration-150 hover:bg-accent active:scale-[0.98]"
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.5} />
                      <span>Recorded for {selectedCity.split(",")[0]}</span>
                    </>
                  ) : (
                    <>
                      <span>Join dispatch</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Directory columns */}
        <div className="hairline-t grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Chapters with live local clocks */}
          <div className="lg:col-span-6">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              Chapters & Local Time
            </RevealText>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {chapters.map((ch) => (
                <div
                  key={ch.id}
                  className="flex items-baseline justify-between border-b border-black/6 pb-3"
                >
                  <div>
                    <RevealText
                      as="p"
                      className="font-display text-sm font-medium text-ink"
                    >
                      {ch.city}
                    </RevealText>
                    <RevealText
                      as="p"
                      className="mt-0.5 font-body text-xs text-ink-muted"
                    >
                      {ch.address}
                    </RevealText>
                  </div>
                  <span className="font-body text-xs text-ink-secondary tabular-nums">
                    {clocks[ch.id] || "--:--"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Index links */}
          <div className="lg:col-span-3">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              Index
            </RevealText>
            <ul className="mt-5 flex flex-col gap-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="font-body text-sm text-ink-secondary transition-colors duration-150 hover:text-ink"
                  >
                    <RevealText as="span">{item.label}</RevealText>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & direct contact */}
          <div className="lg:col-span-3">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              Foundation
            </RevealText>
            <div className="mt-5 flex flex-col gap-2.5 font-body text-sm text-ink-secondary">
              <a
                href="mailto:hello@morrowfoundation.org"
                className="transition-colors duration-150 hover:text-ink"
              >
                <RevealText as="span">hello@morrowfoundation.org</RevealText>
              </a>
              <RevealText as="p" className="text-xs text-ink-muted tabular-nums">
                IRS 501(c)(3) EIN 84-3910482
              </RevealText>
              <RevealText as="p" className="text-xs text-ink-muted">
                Headquartered in Boston, Massachusetts
              </RevealText>
              <button
                type="button"
                onClick={() => scrollTo("top")}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg border border-black/10 px-3 py-1.5 text-xs text-ink transition-colors duration-150 hover:bg-surface active:scale-[0.97]"
              >
                <span>Back to top</span>
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Oversized interactive architectural wordmark */}
        <div
          ref={wordmarkRef}
          aria-label="morrow"
          className="hairline-t pt-8 pb-4 select-none overflow-hidden"
        >
          <div className="flex w-full items-baseline justify-center gap-[0.04em] font-display text-[clamp(5rem,24vw,22rem)] leading-[0.82] font-medium tracking-[-0.055em] text-ink">
            {"morrow".split("").map((char, idx) => (
              <span
                key={idx}
                ref={(el) => (letterRefs.current[idx] = el)}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col justify-between gap-2 text-xs text-ink-muted sm:flex-row sm:items-center">
            <RevealText as="span">
              Morrow Humanitarian Trust · Elder Care, Children&apos;s Homes & Clean Water
            </RevealText>
            <RevealText as="span">
              All public field records open under CC BY 4.0
            </RevealText>
          </div>
        </div>
      </div>
    </footer>
  );
}
