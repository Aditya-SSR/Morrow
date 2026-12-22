"use client";

import RevealText from "@/components/RevealText";
import CircularGallery from "@/components/reactbits/CircularGallery";

/**
 * ChaptersGallery — Curved WebGL2 field photography strip powered by React Bits'
 * CircularGallery, opening selected photographs into the Lightbox.
 */
export default function ChaptersGallery({
  galleryItems = [],
  onSelectImage,
}) {
  return (
    <section
      id="chapters"
      className="hairline-t bg-background px-6 py-20 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              03 / Field Strip
            </RevealText>
            <RevealText as="p" className="font-body text-xs text-ink-secondary">
              Drag or scroll across the strip
            </RevealText>
          </div>
          <RevealText
            as="span"
            className="font-body text-xs text-ink-muted tabular-nums"
          >
            {`${galleryItems.length} documented moments`}
          </RevealText>
        </div>

        <div className="h-[440px] w-full overflow-hidden rounded-2xl border border-black/8 bg-white sm:h-[520px]">
          <CircularGallery
            items={galleryItems}
            bend={2.2}
            textColor="#111110"
            borderRadius={0.05}
            scrollSpeed={1.8}
            scrollEase={0.055}
            itemSize={1.0}
            itemAspect={0.82}
            gap={0.28}
            fadeEdges={0.12}
            shadow={0.12}
            openOnClick={false}
            onItemClick={(item) => {
              if (onSelectImage) {
                onSelectImage({
                  img: item.image,
                  branch: item.branch || item.text,
                  category: item.category || "Field Work",
                  caption: item.caption || item.description || item.text,
                });
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}
