"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import RevealText from "@/components/RevealText";
import { prefersReducedMotion } from "@/lib/motion";

function locationToAngles(lat, lng) {
  return [
    -Math.PI / 2 - (lng * Math.PI) / 180,
    (lat * Math.PI) / 180 * 0.9,
  ];
}

function makeMarkers(chapters, idx) {
  return chapters
    .filter((ch) => ch.coords)
    .map((ch, i) => ({
      id: ch.id,
      location: ch.coords,
      size: i === idx ? 0.088 : 0.05,
      color: i === idx ? [0.17, 0.29, 0.24] : [0.07, 0.07, 0.06],
    }));
}

/**
 * ChaptersGlobe — Light-mode WebGL globe (shuding/cobe v2) marking Morrow's
 * five global chapters and connecting Boston HQ to Detroit, Savannah,
 * Nairobi, and Arusha via civic-pine arcs. Supports drag rotation and click-to-focus.
 */
export default function ChaptersGlobe({
  chapters = [],
  activeIndex = 0,
  onSelectChapter,
}) {
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const initialIndexRef = useRef(activeIndex);
  const pointerInteracting = useRef(null);
  const pointerOffset = useRef(0);
  const targetAngles = useRef(
    chapters[activeIndex]?.coords
      ? locationToAngles(...chapters[activeIndex].coords)
      : [-0.33, 0.66]
  );

  useEffect(() => {
    const ch = chapters[activeIndex];
    if (ch?.coords) {
      targetAngles.current = locationToAngles(...ch.coords);
    }
    if (globeRef.current) {
      globeRef.current.update({
        markers: makeMarkers(chapters, activeIndex),
      });
    }
  }, [activeIndex, chapters]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.offsetWidth || 440;
    const onResize = () => {
      if (canvas) width = canvas.offsetWidth || 440;
    };
    window.addEventListener("resize", onResize);

    let currentPhi = targetAngles.current[0];
    let currentTheta = targetAngles.current[1];
    let rafId = 0;
    const reduced = prefersReducedMotion();

    const hqCoords = chapters[0]?.coords || [42.3601, -71.0589];
    const arcs = chapters
      .slice(1)
      .filter((ch) => ch.coords)
      .map((ch) => ({
        id: `arc-${ch.id}`,
        from: hqCoords,
        to: ch.coords,
        color: [0.17, 0.29, 0.24],
      }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width: width * 2,
      height: width * 2,
      phi: currentPhi,
      theta: currentTheta,
      dark: 0,
      diffuse: 1.15,
      mapSamples: 14000,
      mapBrightness: 5.5,
      mapBaseBrightness: 0.04,
      baseColor: [0.97, 0.97, 0.96],
      markerColor: [0.17, 0.29, 0.24],
      glowColor: [0.95, 0.95, 0.94],
      arcColor: [0.17, 0.29, 0.24],
      arcWidth: 0.45,
      arcHeight: 0.18,
      markerElevation: 0.04,
      markers: makeMarkers(chapters, initialIndexRef.current),
      arcs,
    });
    globeRef.current = globe;

    const tick = () => {
      if (pointerInteracting.current === null) {
        const [tPhi, tTheta] = targetAngles.current;
        if (!reduced) {
          let dPhi =
            ((tPhi - currentPhi + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
          currentPhi += dPhi * 0.06;
          currentTheta += (tTheta - currentTheta) * 0.06;
        } else {
          currentPhi = tPhi;
          currentTheta = tTheta;
        }
      }

      globe.update({
        phi: currentPhi + pointerOffset.current,
        theta: currentTheta,
        width: width * 2,
        height: width * 2,
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      globe.destroy();
      globeRef.current = null;
    };
  }, [chapters]);

  return (
    <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-black/8 bg-surface p-6 sm:p-10 lg:grid-cols-12">
      {/* Left: Interactive Chapter Pin List */}
      <div className="lg:col-span-5">
        <RevealText as="p" className="font-body text-xs text-ink-muted">
          Global Footprint · Interactive Globe
        </RevealText>
        <RevealText
          as="h3"
          delay={0.04}
          className="mt-2 font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl"
        >
          From U.S. care houses to East African villages.
        </RevealText>
        <RevealText
          as="p"
          delay={0.08}
          className="mt-3 font-body text-sm leading-relaxed text-ink-secondary"
        >
          Select any chapter to rotate the globe to its coordinates, or drag the
          sphere directly.
        </RevealText>

        <div className="mt-6 flex flex-col">
          {chapters.map((ch, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onSelectChapter?.(idx)}
                className={`hairline-b first:hairline-t flex items-center justify-between gap-4 py-3.5 text-left transition-colors duration-150 ${
                  isSelected
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink-secondary"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                      isSelected ? "bg-accent" : "bg-black/20"
                    }`}
                  />
                  <span className="font-display text-base font-medium">
                    {ch.city}
                  </span>
                </div>
                <span className="font-body text-xs tabular-nums">
                  {ch.coordLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Cobe WebGL Globe */}
      <div className="flex items-center justify-center lg:col-span-7">
        <div className="relative aspect-square w-full max-w-[460px]">
          <canvas
            ref={canvasRef}
            onPointerDown={(e) => {
              pointerInteracting.current = e.clientX;
              e.currentTarget.style.cursor = "grabbing";
            }}
            onPointerUp={(e) => {
              if (pointerInteracting.current !== null) {
                targetAngles.current = [
                  targetAngles.current[0] + pointerOffset.current,
                  targetAngles.current[1],
                ];
                pointerOffset.current = 0;
                pointerInteracting.current = null;
              }
              e.currentTarget.style.cursor = "grab";
            }}
            onPointerLeave={(e) => {
              if (pointerInteracting.current !== null) {
                targetAngles.current = [
                  targetAngles.current[0] + pointerOffset.current,
                  targetAngles.current[1],
                ];
                pointerOffset.current = 0;
                pointerInteracting.current = null;
              }
              e.currentTarget.style.cursor = "grab";
            }}
            onPointerMove={(e) => {
              if (pointerInteracting.current !== null) {
                const delta = e.clientX - pointerInteracting.current;
                pointerOffset.current = delta * 0.008;
              }
            }}
            style={{
              width: "100%",
              height: "100%",
              cursor: "grab",
              contain: "layout paint size",
            }}
          />
        </div>
      </div>
    </div>
  );
}
