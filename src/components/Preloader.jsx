"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { prefersReducedMotion } from "@/lib/motion";

gsap.registerPlugin(useGSAP, CustomEase);

const DEPTH_LAYERS = [
  { z: -6, color: "rgba(17,17,16,0.16)" },
  { z: -4.5, color: "rgba(17,17,16,0.26)" },
  { z: -3, color: "rgba(17,17,16,0.40)" },
  { z: -1.5, color: "rgba(17,17,16,0.58)" },
  { z: 0, color: "rgba(17,17,16,0.78)" },
  { z: 1.5, color: "rgba(17,17,16,0.90)" },
];

/**
 * Preloader — Pure white stage featuring a sculpted 3D "m" spinning with
 * designer easing while page fonts and hero film load. Once ready, the "m"
 * locks cleanly to 0deg and flattens into 2D while "orrow" reveals beside it
 * via blur-fade, then the mark dissolves and reveals the rising Hero stage.
 */
export default function Preloader({ onReveal, onDone }) {
  const rootRef = useRef(null);
  const groupRef = useRef(null);
  const mSpinRef = useRef(null);
  const depthRefs = useRef([]);
  const orrowRef = useRef(null);

  useGSAP(
    (_, contextSafe) => {
      if (prefersReducedMotion()) {
        gsap.set(rootRef.current, { autoAlpha: 0 });
        onReveal?.();
        onDone?.();
        return;
      }

      CustomEase.create("morrowSpin", "M0,0 C0.65,0 0.22,1 1,1");

      const group = groupRef.current;
      const mSpin = mSpinRef.current;
      const orrow = orrowRef.current;
      if (!group || !mSpin || !orrow) return;

      // Measure "orrow" width so the lone 3D "m" starts centered on screen
      const orrowWidth = orrow.getBoundingClientRect().width;
      gsap.set(group, { x: orrowWidth / 2, autoAlpha: 1 });
      gsap.set(orrow, { opacity: 0, filter: "blur(12px)", y: 6 });
      gsap.set(mSpin, { rotationY: 0, rotationX: 10 });

      let spinCount = 0;
      let isLoaded = false;
      let finishStarted = false;

      const finishSequence = contextSafe(() => {
        if (finishStarted) return;
        finishStarted = true;

        const targetAngle = Math.max(2, spinCount) * 360;
        const tl = gsap.timeline();

        // 1. Complete final revolution smoothly to front-facing 0deg and level 2D tilt
        tl.to(mSpin, {
          rotationY: targetAngle,
          rotationX: 0,
          duration: 0.78,
          ease: "power3.out",
        })
          // 2. Flatten 3D depth slices seamlessly into flat 2D typography
          .to(
            depthRefs.current.filter(Boolean),
            {
              z: 0,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
            },
            "<0.12"
          )
          // 3. Glide wordmark to true center and blur-reveal "orrow" beside "m"
          .to(
            group,
            {
              x: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "<"
          )
          .to(
            orrow,
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.68,
              ease: "power3.out",
              clearProps: "filter",
            },
            "<0.08"
          )
          // 4. Hold briefly on the complete 2D "morrow" mark, then dissolve
          .to(
            group,
            {
              opacity: 0,
              filter: "blur(10px)",
              y: -8,
              duration: 0.45,
              ease: "power2.in",
            },
            "+=0.45"
          )
          // 5. Fade white preloader away while Hero rises from bottom underneath
          .to(
            rootRef.current,
            {
              autoAlpha: 0,
              duration: 0.5,
              ease: "power2.inOut",
              onStart: () => onReveal?.(),
            },
            "-=0.15"
          )
          .eventCallback("onComplete", () => onDone?.());
      });

      const runSpinCycle = contextSafe(() => {
        if (finishStarted) return;
        spinCount += 1;
        gsap.to(mSpin, {
          rotationY: spinCount * 360,
          duration: 0.95,
          ease: "morrowSpin",
          onComplete: () => {
            if (isLoaded && spinCount >= 2) {
              finishSequence();
            } else {
              runSpinCycle();
            }
          },
        });
      });

      runSpinCycle();

      const waitFonts = document.fonts ? document.fonts.ready : Promise.resolve();
      const waitVideo = new Promise((resolve) => {
        const video = document.querySelector("video");
        if (!video || video.readyState >= 3) {
          resolve();
          return;
        }
        const done = () => {
          video.removeEventListener("canplay", done);
          video.removeEventListener("loadeddata", done);
          resolve();
        };
        video.addEventListener("canplay", done, { once: true });
        video.addEventListener("loadeddata", done, { once: true });
        setTimeout(resolve, 2200);
      });

      const safetyCap = setTimeout(() => {
        isLoaded = true;
      }, 2800);

      Promise.all([waitFonts, waitVideo]).then(() => {
        isLoaded = true;
        clearTimeout(safetyCap);
      });

      return () => {
        clearTimeout(safetyCap);
      };
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background select-none"
    >
      <div
        ref={groupRef}
        style={{ perspective: "900px", visibility: "hidden" }}
        className="relative flex items-baseline font-display text-[clamp(2.5rem,5vw,3.9rem)] font-medium tracking-[-0.04em] text-ink"
      >
        {/* 3D extruded "m" */}
        <span
          ref={mSpinRef}
          style={{ transformStyle: "preserve-3d" }}
          className="relative inline-block will-change-transform"
        >
          {DEPTH_LAYERS.map((layer, idx) => (
            <span
              key={idx}
              ref={(el) => (depthRefs.current[idx] = el)}
              aria-hidden="true"
              style={{
                transform: `translateZ(${layer.z}px)`,
                color: layer.color,
              }}
              className="pointer-events-none absolute inset-0"
            >
              m
            </span>
          ))}
          <span
            style={{ transform: "translateZ(3px)" }}
            className="relative inline-block text-ink"
          >
            m
          </span>
        </span>

        {/* "orrow" — hidden at SSR, blur-reveals beside "m" as it flattens to 2D */}
        <span
          ref={orrowRef}
          style={{ opacity: 0, filter: "blur(12px)" }}
          className="inline-block will-change-transform"
        >
          orrow
        </span>
      </div>
    </div>
  );
}
