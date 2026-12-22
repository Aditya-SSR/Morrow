"use client";

import RevealText from "@/components/RevealText";
import ImageTrail from "@/components/reactbits/ImageTrail";

/**
 * InteractiveTrail — Calm editorial pause powered by React Bits' GSAP
 * ImageTrail. Moving the pointer across the white canvas trails documentary
 * field photographs behind the manifesto quote.
 */
export default function InteractiveTrail({ images = [] }) {
  return (
    <section className="hairline-t bg-background px-6 py-20 sm:px-10 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative h-[440px] w-full overflow-hidden rounded-2xl border border-black/8 bg-surface sm:h-[540px]">
          <ImageTrail
            items={images}
            variant={5}
            size={185}
            aspectRatio={1.15}
            radius={12}
            threshold={75}
            className="h-full w-full"
          />

          {/* Centered legible editorial quote layer */}
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
            <div className="max-w-3xl rounded-2xl bg-white/88 px-6 py-7 backdrop-blur-sm sm:px-10 sm:py-9">
              <RevealText
                as="p"
                className="font-body text-xs text-ink-muted"
              >
                Move pointer across the frame
              </RevealText>
              <RevealText
                as="blockquote"
                delay={0.06}
                stagger={0.04}
                className="mt-3 font-display text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-ink sm:text-4xl"
              >
                Opportunity is rarely abstract. Most often, it is a warm room,
                a quiet table, and someone who stays.
              </RevealText>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
