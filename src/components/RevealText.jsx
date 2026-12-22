"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { REVEAL_FROM, REVEAL_TO, prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

/**
 * RevealText — Unified word-by-word blur-fade typography reveal used
 * across every heading, paragraph, label, and link in Morrow.
 */
export default function RevealText({
  as: Tag = "p",
  children,
  className = "",
  mode = "scroll",
  ready = true,
  active = false,
  delay = 0,
  stagger = REVEAL_TO.stagger,
  duration = REVEAL_TO.duration,
  start = "top 88%",
  ...rest
}) {
  const elRef = useRef(null);

  useGSAP(
    (_, contextSafe) => {
      const el = elRef.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      if (mode === "hero" && !ready) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }

      if (mode === "manual" && !active) {
        gsap.set(el, { autoAlpha: 0 });
        return;
      }

      let split;

      const build = () => {
        if (!elRef.current) return;

        split = SplitText.create(el, {
          type: "words",
          wordsClass: "morrow-word",
          aria: "auto",
        });

        gsap.set(split.words, {
          ...REVEAL_FROM,
          display: "inline-block",
        });
        gsap.set(el, { autoAlpha: 1 });

        const toVars = {
          ...REVEAL_TO,
          duration,
          stagger,
          delay,
          clearProps: "filter",
        };

        if (mode === "scroll") {
          gsap.to(split.words, {
            ...toVars,
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          });
        } else {
          gsap.to(split.words, toVars);
        }
      };

      if (document.fonts && document.fonts.status !== "loaded") {
        document.fonts.ready.then(contextSafe(build));
      } else {
        build();
      }

      return () => {
        split?.revert();
      };
    },
    {
      scope: elRef,
      dependencies: [mode, ready, active, delay, stagger, duration, start],
      revertOnUpdate: true,
    }
  );

  return (
    <Tag
      ref={elRef}
      style={
        mode === "hero" || mode === "manual"
          ? { visibility: "hidden" }
          : undefined
      }
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  );
}
