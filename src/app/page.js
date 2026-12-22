"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ChaptersGallery from "@/components/ChaptersGallery";
import FieldArchive from "@/components/FieldArchive";
import InteractiveTrail from "@/components/InteractiveTrail";
import ImpactLedger from "@/components/ImpactLedger";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import {
  MORROW_ARCHIVE_ITEMS,
  MORROW_CHAPTERS,
  MORROW_CIRCULAR_ITEMS,
  MORROW_HERO_MEDIA,
  MORROW_LEADERSHIP,
  MORROW_LEDGER,
  MORROW_MENU_ITEMS,
  MORROW_PROGRAMS,
  MORROW_STORY,
  MORROW_TRAIL_IMAGES,
} from "@/data/morrowData";

export default function Home() {
  const [revealed, setRevealed] = useState(false);
  const [heroSettled, setHeroSettled] = useState(false);
  const [done, setDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <SmoothScroll locked={!done || menuOpen || Boolean(lightboxItem)}>
      <Navbar
        menuItems={MORROW_MENU_ITEMS}
        open={menuOpen}
        onOpenChange={setMenuOpen}
        ready={heroSettled}
      />

      <main className="bg-background text-ink">
        <Hero
          ready={revealed}
          heroMedia={MORROW_HERO_MEDIA}
          onStageSettled={() => setHeroSettled(true)}
        />
        <AboutSection
          story={MORROW_STORY}
          leadership={MORROW_LEADERSHIP}
          programs={MORROW_PROGRAMS}
        />
        <ChaptersGallery
          galleryItems={MORROW_CIRCULAR_ITEMS}
          onSelectImage={setLightboxItem}
        />
        <FieldArchive
          items={MORROW_ARCHIVE_ITEMS}
          onSelectImage={setLightboxItem}
        />
        <InteractiveTrail images={MORROW_TRAIL_IMAGES} />
        <ImpactLedger ledger={MORROW_LEDGER} chapters={MORROW_CHAPTERS} />
      </main>

      <Footer chapters={MORROW_CHAPTERS} navLinks={MORROW_MENU_ITEMS} />

      {!done && (
        <Preloader
          onReveal={() => setRevealed(true)}
          onDone={() => setDone(true)}
        />
      )}

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </SmoothScroll>
  );
}
