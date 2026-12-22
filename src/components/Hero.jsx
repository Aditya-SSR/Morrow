"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ArrowDownRight } from "lucide-react";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, CustomEase);

/**
 * Hero — Full-viewport documentary field film that rises cleanly from below,
 * pauses, zooms to fit the screen, and reveals only the bottom-left tagline
 * and bottom-right narrative + Discover our story CTA.
 */
export default function Hero({ ready, heroMedia, onStageSettled }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const videoElRef = useRef(null);
  const ctaRef = useRef(null);
  const [textReady, setTextReady] = useState(false);

  useGSAP(
    (_, contextSafe) => {
      if (!ready) return;

      if (prefersReducedMotion()) {
        gsap.set(stageRef.current, {
          autoAlpha: 1,
          yPercent: 0,
          scale: 1,
          borderRadius: "0px",
        });
        setTextReady(true);
        onStageSettled?.();
        return;
      }

      CustomEase.create("heroRise", "M0,0 C0.16,1 0.3,1 1,1");
      CustomEase.create("heroFit", "M0,0 C0.76,0 0.18,1 1,1");

      const tl = gsap.timeline();

      // Stage 1: Rises slowly from the bottom and settles to a poised hover
      tl.fromTo(
        stageRef.current,
        {
          autoAlpha: 0,
          yPercent: 26,
          scale: 0.82,
          borderRadius: "28px",
        },
        {
          autoAlpha: 1,
          yPercent: 0,
          scale: 0.87,
          borderRadius: "20px",
          duration: 0.95,
          ease: "heroRise",
        }
      )
        // Stage 2: Poised stop, then zoom smoothly to fit the entire screen
        .to(
          stageRef.current,
          {
            scale: 1,
            borderRadius: "0px",
            duration: 0.95,
            ease: "heroFit",
          },
          "+=0.14"
        )
        // Stage 3: Trigger Hero & Navbar text reveals as the frame fits full-screen
        .add(
          contextSafe(() => {
            setTextReady(true);
            onStageSettled?.();
          }),
          "-=0.22"
        );

      if (videoElRef.current) {
        tl.fromTo(
          videoElRef.current,
          { scale: 1.08 },
          { scale: 1, duration: 1.85, ease: "power3.out" },
          0
        );
      }
    },
    { scope: rootRef, dependencies: [ready] }
  );

  useGSAP(
    () => {
      if (!textReady || !ctaRef.current || prefersReducedMotion()) return;
      gsap.fromTo(
        ctaRef.current,
        { autoAlpha: 0, y: 8, filter: "blur(10px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.72,
          ease: "power3.out",
          clearProps: "filter",
        }
      );
    },
    { scope: rootRef, dependencies: [textReady] }
  );

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el && window.__morrowLenis) {
      window.__morrowLenis.scrollTo(el, { offset: -24, duration: 1.2 });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-background"
    >
      <div
        ref={stageRef}
        style={{ visibility: "hidden" }}
        className="relative min-h-[100svh] w-full overflow-hidden bg-ink text-white will-change-transform"
      >
        {/* Full-screen documentary video */}
        <div className="absolute inset-0 overflow-hidden">
          {heroMedia?.videoSrc ? (
            <video
              ref={videoElRef}
              src={heroMedia.videoSrc}
              poster={heroMedia.posterSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="h-full w-full object-cover will-change-transform"
            />
          ) : (
            heroMedia?.posterSrc && (
              <img
                src={heroMedia.posterSrc}
                alt={heroMedia.caption || "Morrow field dispatch"}
                className="h-full w-full object-cover"
              />
            )
          )}

          {/* Subtle top & bottom gradient scrim for clean legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/75"
          />
        </div>

        {/* Minimalist Bottom-Left Tagline + Bottom-Right Rectangular Wrapped Lockup */}
        <div
          style={{ opacity: textReady ? 1 : 0 }}
          className="relative z-10 flex min-h-[100svh] w-full flex-col justify-end px-5 pt-20 pb-6 transition-opacity duration-500 sm:px-7 sm:pb-7"
        >
          <div className="flex w-full flex-col justify-between gap-6 lg:flex-row lg:items-end">
            {/* Bottom left extreme — Tagline */}
            <div className="max-w-xl">
              <h1 className="font-display text-[clamp(2.2rem,4.6vw,4.35rem)] leading-[1.02] font-medium tracking-[-0.03em] text-white">
                <RevealText as="span" mode="hero" ready={textReady}>
                  A world where everyone belongs.
                </RevealText>
              </h1>
            </div>

            {/* Bottom right extreme — Rectangular box where text wraps around button after line 1 */}
            <div className="w-full max-w-[27rem] text-left">
              <p className="font-body text-[14px] leading-[1.6] text-white/88">
                <RevealText as="span" mode="hero" ready={textReady}>
                  Headquartered in Boston, Massachusetts, Morrow
                </RevealText>{" "}
                <a
                  ref={ctaRef}
                  href="#mission"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#mission");
                  }}
                  style={{ visibility: "hidden" }}
                  className="group float-right mt-1 mb-1 ml-3 inline-flex h-8 items-center gap-1.5 rounded-full bg-white px-4 font-body text-xs font-medium text-ink transition-colors duration-200 hover:bg-surface active:scale-[0.98]"
                >
                  <RevealText as="span" mode="hero" ready={textReady}>
                    Discover our story
                  </RevealText>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </a>
                <RevealText as="span" mode="hero" ready={textReady}>
                  operates free elder care houses and children&apos;s homes
                  across America alongside solar boreholes, rural clinics, and
                  orphanage schools in East Africa.
                </RevealText>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
