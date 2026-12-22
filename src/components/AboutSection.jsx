"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * AboutSection — The Morrow story & three concrete civic programs.
 * Asymmetric 12-column editorial layout with sticky index + interactive
 * program rows revealing field photography.
 */
export default function AboutSection({ story, leadership, programs = [] }) {
  const rootRef = useRef(null);
  const leadershipWrapRef = useRef(null);
  const imageWrapRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      [leadershipWrapRef.current, imageWrapRef.current].forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { clipPath: "inset(8% 0% 0% 0% round 16px)", opacity: 0 },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    },
    { scope: rootRef }
  );

  const activeProgram = programs[activeIdx] || programs[0];

  return (
    <section
      id="mission"
      ref={rootRef}
      className="hairline-t bg-background px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Part 1: Founding Story */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <RevealText
                as="p"
                className="font-body text-xs text-ink-muted"
              >
                01 / Our Story
              </RevealText>
              <RevealText
                as="h2"
                delay={0.05}
                className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
              >
                {story.eyebrow}
              </RevealText>
              <RevealText
                as="p"
                delay={0.1}
                className="mt-3 font-body text-sm text-ink-muted tabular-nums"
              >
                {story.originMeta}
              </RevealText>
            </div>
          </div>

          <div className="lg:col-span-8">
            <RevealText
              as="p"
              stagger={0.03}
              className="font-display text-2xl leading-[1.3] font-normal tracking-[-0.02em] text-ink sm:text-4xl"
            >
              {story.headline}
            </RevealText>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {story.paragraphs.map((para, i) => (
                <RevealText
                  key={i}
                  as="p"
                  delay={0.06 * i}
                  stagger={0.02}
                  className="font-body text-[15px] leading-relaxed text-ink-secondary"
                >
                  {para}
                </RevealText>
              ))}
            </div>
          </div>
        </div>

        {/* Part 1b: Leadership & Chapter Directors Group */}
        {leadership && (
          <div className="mt-20 pt-14 hairline-t">
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <div
                  ref={leadershipWrapRef}
                  className="overflow-hidden rounded-2xl border border-black/8 bg-surface p-3"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-surface-raised">
                    <img
                      src={leadership.image}
                      alt={leadership.caption}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 px-1">
                    <RevealText
                      as="span"
                      className="font-body text-xs text-ink-secondary"
                    >
                      {leadership.caption}
                    </RevealText>
                    <RevealText
                      as="span"
                      className="font-body text-xs text-ink-muted"
                    >
                      Boston, MA
                    </RevealText>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4">
                <RevealText as="p" className="font-body text-xs text-ink-muted">
                  Stewardship & Directors
                </RevealText>
                <div className="mt-4 flex flex-col">
                  {leadership.members.map((member, i) => (
                    <div
                      key={member.name}
                      className="hairline-b first:hairline-t py-3.5"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <RevealText
                          as="span"
                          delay={0.03 * i}
                          className="font-display text-base font-medium text-ink"
                        >
                          {member.name}
                        </RevealText>
                        <RevealText
                          as="span"
                          delay={0.03 * i + 0.02}
                          className="font-body text-xs text-accent"
                        >
                          {member.city}
                        </RevealText>
                      </div>
                      <RevealText
                        as="p"
                        delay={0.03 * i + 0.04}
                        className="mt-0.5 font-body text-xs text-ink-muted"
                      >
                        {member.role}
                      </RevealText>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Part 2: Programs & Daily Craft */}
        <div id="programs" className="mt-24 pt-16 hairline-t">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <RevealText as="p" className="font-body text-xs text-ink-muted">
                02 / What We Build
              </RevealText>
              <RevealText
                as="h2"
                delay={0.06}
                className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-4xl"
              >
                Three lasting forms of neighborhood infrastructure.
              </RevealText>
            </div>
            <RevealText
              as="p"
              delay={0.1}
              className="max-w-sm font-body text-sm text-ink-secondary"
            >
              Every Morrow chapter operates the same three commitments, tailored to
              its block and climate.
            </RevealText>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Program rows */}
            <div className="lg:col-span-7">
              {programs.map((prog, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={prog.id}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`hairline-b first:hairline-t cursor-pointer py-7 transition-colors duration-200 ${
                      isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <RevealText
                          as="span"
                          className="font-body text-xs text-ink-muted tabular-nums"
                        >
                          {prog.number}
                        </RevealText>
                        <RevealText
                          as="h3"
                          className="font-display text-xl font-medium tracking-[-0.02em] text-ink sm:text-2xl"
                        >
                          {prog.title}
                        </RevealText>
                      </div>
                      <RevealText
                        as="span"
                        className="font-body text-xs text-accent tabular-nums"
                      >
                        {prog.stat}
                      </RevealText>
                    </div>

                    <RevealText
                      as="p"
                      stagger={0.02}
                      className="mt-3 max-w-xl pl-8 font-body text-[15px] leading-relaxed text-ink-secondary"
                    >
                      {prog.description}
                    </RevealText>
                  </div>
                );
              })}
            </div>

            {/* Active program photograph */}
            <div className="lg:col-span-5">
              <div
                ref={imageWrapRef}
                className="overflow-hidden rounded-2xl border border-black/8 bg-surface p-3"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface-raised">
                  {activeProgram?.image && (
                    <img
                      key={activeProgram.image}
                      src={activeProgram.image}
                      alt={activeProgram.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out"
                    />
                  )}
                </div>
                {activeProgram && (
                  <div className="mt-3 flex items-baseline justify-between gap-4 px-1">
                    <RevealText
                      key={activeProgram.id + "-cap"}
                      as="span"
                      mode="manual"
                      active={true}
                      className="font-body text-xs text-ink-secondary"
                    >
                      {activeProgram.caption}
                    </RevealText>
                    <span className="shrink-0 font-body text-xs text-ink-muted tabular-nums">
                      {activeProgram.number} / 03
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
