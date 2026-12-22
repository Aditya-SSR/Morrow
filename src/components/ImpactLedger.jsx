"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * ImpactLedger — Transparent 2025–2026 civic stewardship ledger showing
 * fund allocation and branch-level metrics in crisp tabular alignment.
 */
export default function ImpactLedger({ ledger, chapters = [] }) {
  const rootRef = useRef(null);
  const barRef = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !barRef.current) return;

      const segments = barRef.current.querySelectorAll("[data-segment]");
      gsap.fromTo(
        segments,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: barRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: rootRef }
  );

  return (
    <section
      id="ledger"
      ref={rootRef}
      className="hairline-t bg-background px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              05 / Civic Ledger · FY 2025–2026
            </RevealText>
            <RevealText
              as="h2"
              delay={0.05}
              className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Publicly audited stewardship across five active chapters.
            </RevealText>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <RevealText
              as="p"
              delay={0.1}
              stagger={0.02}
              className="font-body text-[15px] leading-relaxed text-ink-secondary"
            >
              Every dollar contributed to Morrow is tracked by chapter and
              reported quarterly. Ninety-one cents of every dollar funds direct
              elder homes, children&apos;s houses, clean water wells, and rural clinics.
            </RevealText>
          </div>
        </div>

        {/* Four primary figures */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-black/8 bg-black/8 lg:grid-cols-4">
          {ledger.metrics.map((m, i) => (
            <div key={m.label} className="bg-white p-6 sm:p-8">
              <RevealText
                as="p"
                delay={0.04 * i}
                className="font-display text-3xl font-medium tracking-[-0.03em] text-ink tabular-nums sm:text-4xl"
              >
                {m.value}
              </RevealText>
              <RevealText
                as="p"
                delay={0.06 * i + 0.05}
                className="mt-3 font-body text-sm text-ink-secondary"
              >
                {m.label}
              </RevealText>
              <RevealText
                as="p"
                delay={0.06 * i + 0.08}
                className="mt-1 font-body text-xs text-ink-muted tabular-nums"
              >
                {m.detail}
              </RevealText>
            </div>
          ))}
        </div>

        {/* Single horizontal fund allocation bar */}
        <div className="mt-12 rounded-2xl border border-black/8 bg-surface p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
            <RevealText
              as="h3"
              className="font-display text-base font-medium text-ink"
            >
              Fund allocation breakdown
            </RevealText>
            <RevealText
              as="span"
              className="font-body text-xs text-ink-muted tabular-nums"
            >
              Audited fiscal year ending June 30, 2026
            </RevealText>
          </div>

          <div
            ref={barRef}
            className="mt-5 flex h-3 w-full overflow-hidden rounded-full bg-surface-raised"
          >
            {ledger.allocation.map((item) => (
              <div
                key={item.label}
                data-segment
                style={{
                  width: `${item.percent}%`,
                  backgroundColor: item.color,
                }}
                className="h-full will-change-transform"
                title={`${item.label}: ${item.percent}%`}
              />
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ledger.allocation.map((item, i) => (
              <div key={item.label} className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex items-baseline gap-2">
                  <RevealText
                    as="span"
                    delay={0.05 * i}
                    className="font-display text-sm font-medium text-ink tabular-nums"
                  >
                    {`${item.percent}%`}
                  </RevealText>
                  <RevealText
                    as="span"
                    delay={0.05 * i + 0.03}
                    className="font-body text-xs text-ink-secondary"
                  >
                    {item.label}
                  </RevealText>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chapter operating directory table */}
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="hairline-b">
                <th className="py-3.5 pr-4 font-body text-xs font-normal text-ink-muted">
                  Chapter
                </th>
                <th className="py-3.5 px-4 font-body text-xs font-normal text-ink-muted">
                  Address
                </th>
                <th className="py-3.5 px-4 font-body text-xs font-normal text-ink-muted">
                  Primary focus
                </th>
                <th className="py-3.5 px-4 font-body text-xs font-normal text-ink-muted">
                  Commons hours
                </th>
                <th className="py-3.5 pl-4 text-right font-body text-xs font-normal text-ink-muted">
                  Est.
                </th>
              </tr>
            </thead>
            <tbody>
              {chapters.map((ch) => (
                <tr
                  key={ch.id}
                  className="hairline-b transition-colors duration-150 hover:bg-surface/70"
                >
                  <td className="py-5 pr-4">
                    <RevealText
                      as="span"
                      className="font-display text-base font-medium text-ink"
                    >
                      {ch.city}
                    </RevealText>
                  </td>
                  <td className="py-5 px-4">
                    <RevealText
                      as="span"
                      className="font-body text-sm text-ink-secondary"
                    >
                      {ch.address}
                    </RevealText>
                  </td>
                  <td className="py-5 px-4">
                    <RevealText
                      as="span"
                      className="font-body text-sm text-ink-secondary"
                    >
                      {ch.focus}
                    </RevealText>
                  </td>
                  <td className="py-5 px-4">
                    <RevealText
                      as="span"
                      className="font-body text-sm text-ink-muted tabular-nums"
                    >
                      {ch.hours}
                    </RevealText>
                  </td>
                  <td className="py-5 pl-4 text-right">
                    <RevealText
                      as="span"
                      className="font-body text-sm text-ink-muted tabular-nums"
                    >
                      {ch.established}
                    </RevealText>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
