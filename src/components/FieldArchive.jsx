"use client";

import { useMemo, useState } from "react";
import RevealText from "@/components/RevealText";
import Masonry from "@/components/reactbits/Masonry";

const FILTERS = ["All", "Elder Care", "Orphanages", "Africa Aid", "Field Kitchens"];

/**
 * FieldArchive — Filterable documentary photography grid powered by React Bits'
 * GSAP Masonry layout, opening into Morrow's clean gallery Lightbox.
 */
export default function FieldArchive({ items = [], onSelectImage }) {
  const [filter, setFilter] = useState("All");

  const filteredItems = useMemo(() => {
    if (filter === "All") return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  return (
    <section
      id="archive"
      className="hairline-t bg-background px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <RevealText as="p" className="font-body text-xs text-ink-muted">
              04 / Field Archive
            </RevealText>
            <RevealText
              as="h2"
              delay={0.05}
              className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-ink sm:text-5xl"
            >
              Notes from the tables, workshops, and kitchens.
            </RevealText>
          </div>

          {/* Quiet hairline filter bar */}
          <div
            role="tablist"
            aria-label="Filter archive photographs"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`h-9 rounded-lg px-4 font-body text-xs font-medium transition-colors duration-150 ${
                    active
                      ? "bg-ink text-white"
                      : "border border-black/10 bg-white text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* React Bits GSAP Masonry Grid */}
        <div className="mt-12">
          <Masonry
            key={filter}
            items={filteredItems}
            columns="auto"
            columnWidth={290}
            gap={18}
            radius={12}
            animateFrom="bottom"
            stagger={0.04}
            duration={0.65}
            bounce={0.1}
            blurToFocus={true}
            revealOnScroll={true}
            hoverEffect="zoom"
            captions="hover"
            draggable={false}
            lightbox={false}
            onItemClick={(item) => onSelectImage?.(item)}
          />
        </div>
      </div>
    </section>
  );
}
