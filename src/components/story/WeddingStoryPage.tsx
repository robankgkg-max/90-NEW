import React, { useState, useEffect, useRef, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GALLERY_IMAGES, LANDSCAPE_IMAGES } from "../labelknot/Gallery.tsx";
import { CinemaVideoPlayer } from "../film/CinemaVideoPlayer.tsx";
import { StoryComments } from "./StoryComments.tsx";

interface PhotoFrame {
  src: string;
  ar: number;
  position?: string;
  alt: string;
}

type StoryBlock =
  | { kind: "row"; id: number; items: [PhotoFrame, PhotoFrame] }
  | { kind: "single"; id: number; item: PhotoFrame }
  | { kind: "editorial-story-1"; id: number }
  | { kind: "editorial-story-2"; id: number };

const p = (idx: number, ar: number, position = "50% 25%", alt = "90's Frame wedding portrait"): PhotoFrame => ({
  src: GALLERY_IMAGES[idx % GALLERY_IMAGES.length],
  ar,
  position,
  alt,
});

const l = (idx: number, ar = 1.5, position = "50% 45%", alt = "90's Frame wedding landscape"): PhotoFrame => ({
  src: LANDSCAPE_IMAGES[idx % LANDSCAPE_IMAGES.length],
  ar,
  position,
  alt,
});

// Exact 36-block sequence replicated 1:1 from houseontheclouds.com/photography/sangeeta-jake-france-wedding
// Every container pair ratio (0.667/0.8, 0.667/0.667, 0.8/0.667, 0.8/0.8), solo frame (1.5, 0.8, 0.667),
// and both editorial story feature breaks (Blocks 05 & 09) match the reference layout identically.
const STORY_BLOCKS: StoryBlock[] = [
  // Block 01: H-ROW [0.667, 0.8]
  { kind: "row", id: 1, items: [p(0, 0.667, "50% 22%", "Morning marble terrace portrait"), p(1, 0.8, "50% 22%", "Luminous bridal veil in morning light")] },
  // Block 02: SINGLE [1.5]
  { kind: "single", id: 2, item: l(0, 1.5, "50% 35%", "Wide editorial couple moment") },
  // Block 03: H-ROW [0.667, 0.8]
  { kind: "row", id: 3, items: [p(2, 0.667, "50% 25%", "Palace florals and ivory styling"), p(5, 0.8, "50% 25%", "Champagne floral mandap portrait")] },
  // Block 04: SINGLE [0.8]
  { kind: "single", id: 4, item: p(3, 0.8, "50% 22%", "Rose petals and golden confetti celebration") },

  // Block 05: EDITORIAL STORY FEATURE #1 (Centered Bazaar Magazine Print Style)
  { kind: "editorial-story-1", id: 5 },

  // Block 06: H-ROW [0.667, 0.667]
  { kind: "row", id: 6, items: [p(6, 0.667, "50% 25%", "Golden marigold candid glow"), p(7, 0.667, "50% 25%", "Golden hour stroll with flowing veil")] },
  // Block 07: H-ROW [0.667, 0.667]
  { kind: "row", id: 7, items: [p(8, 0.667, "50% 20%", "Crimson and gold bridal lehenga"), p(9, 0.667, "50% 22%", "Intimate bridal jewelry portrait")] },
  // Block 08: SINGLE [0.8]
  { kind: "single", id: 8, item: p(4, 0.8, "50% 25%", "Sunset architectural pillars and warm glow") },

  // Block 09: EDITORIAL STORY FEATURE #2 (Asymmetric Two-Column Editorial Alignment with Drop Cap)
  { kind: "editorial-story-2", id: 9 },

  // Block 10: SINGLE [0.8]
  { kind: "single", id: 10, item: p(14, 0.8, "50% 24%", "Soft neutral couple glance") },
  // Block 11: SINGLE [1.5]
  { kind: "single", id: 11, item: l(1, 1.5, "50% 35%", "Wide ceremony celebration frame") },
  // Block 12: H-ROW [0.8, 0.667]
  { kind: "row", id: 12, items: [p(13, 0.8, "50% 22%", "Courtyard stone quiet bridal moment"), p(15, 0.667, "50% 22%", "Ivory and silver modern reception portrait")] },
  // Block 13: SINGLE [1.5]
  { kind: "single", id: 13, item: l(2, 1.5, "50% 45%", "Editorial portrait composition") },
  // Block 14: H-ROW [0.667, 0.667]
  { kind: "row", id: 14, items: [p(16, 0.667, "50% 22%", "Soft slate courtyard greenery"), p(22, 0.667, "50% 24%", "Deep emerald garden vows")] },
  // Block 15: SINGLE [1.5]
  { kind: "single", id: 15, item: l(3, 1.5, "50% 40%", "Cinematic wide celebration") },
  // Block 16: H-ROW [0.667, 0.667]
  { kind: "row", id: 16, items: [p(17, 0.667, "50% 24%", "Fine-grain monochrome portrait"), p(18, 0.667, "50% 24%", "Timeless monochrome stolen glance")] },
  // Block 17: SINGLE [0.8]
  { kind: "single", id: 17, item: p(19, 0.8, "50% 30%", "Emotional monochrome holding hands") },
  // Block 18: SINGLE [0.8]
  { kind: "single", id: 18, item: p(24, 0.8, "50% 24%", "Editorial destination couple portrait") },
  // Block 19: SINGLE [0.8]
  { kind: "single", id: 19, item: p(23, 0.8, "50% 24%", "Horizon vows in flowing gown") },
  // Block 20: H-ROW [0.667, 0.8]
  { kind: "row", id: 20, items: [p(10, 0.667, "50% 24%", "Amber lanterns evening celebration"), p(11, 0.8, "50% 22%", "Candlelit earthen bridal preparation")] },
  // Block 21: SINGLE [0.667]
  { kind: "single", id: 21, item: p(12, 0.667, "50% 25%", "Deep night ceremony under fairy lights") },
  // Block 22: SINGLE [1.5]
  { kind: "single", id: 22, item: l(4, 1.5, "50% 40%", "Evening wide architectural frame") },
  // Block 23: H-ROW [0.8, 0.667]
  { kind: "row", id: 23, items: [p(20, 0.8, "50% 24%", "Shadow corridor candid moment"), p(21, 0.667, "50% 24%", "Moody noir bridal silhouette")] },
  // Block 24: SINGLE [1.5]
  { kind: "single", id: 24, item: l(5, 1.5, "50% 42%", "Wide golden reception frame") },
  // Block 25: SINGLE [0.8]
  { kind: "single", id: 25, item: p(0, 0.8, "50% 24%", "Sunlit terrace stillness") },
  // Block 26: SINGLE [1.5]
  { kind: "single", id: 26, item: l(0, 1.5, "50% 40%", "Intimate couple wide shot") },
  // Block 27: H-ROW [0.667, 0.667]
  { kind: "row", id: 27, items: [p(3, 0.667, "50% 22%", "Petal shower joy"), p(8, 0.667, "50% 20%", "Rich crimson lehenga detail")] },
  // Block 28: SINGLE [1.5]
  { kind: "single", id: 28, item: l(1, 1.5, "50% 42%", "Wide family celebration") },
  // Block 29: SINGLE [1.5]
  { kind: "single", id: 29, item: l(2, 1.5, "50% 42%", "Evening architectural courtyard") },
  // Block 30: H-ROW [0.667, 0.8]
  { kind: "row", id: 30, items: [p(5, 0.667, "50% 26%", "Floral canopy portrait"), p(1, 0.8, "50% 24%", "Soft daylight bridal portrait")] },
  // Block 31: SINGLE [0.8]
  { kind: "single", id: 31, item: p(9, 0.8, "50% 22%", "Heirloom bridal poise") },
  // Block 32: H-ROW [0.8, 0.8]
  { kind: "row", id: 32, items: [p(10, 0.8, "50% 24%", "Evening lantern warmth"), p(12, 0.8, "50% 24%", "Starlit celebration portrait")] },
  // Block 33: SINGLE [1.5]
  { kind: "single", id: 33, item: l(3, 1.5, "50% 45%", "Wide reception toast") },
  // Block 34: SINGLE [0.8]
  { kind: "single", id: 34, item: p(18, 0.8, "50% 24%", "Monochrome timeless embrace") },
  // Block 35: SINGLE [1.5]
  { kind: "single", id: 35, item: l(4, 1.5, "50% 40%", "Night celebration finale frame") },
  // Block 36: SINGLE [0.8]
  { kind: "single", id: 36, item: p(21, 0.8, "50% 24%", "Closing silhouette portrait") },
];

const WEDDING_CREDITS = [
  { role: "Photography & Cinema", value: "@90sframe" },
  { role: "Location", value: "Dubai Downtown" },
  { role: "Bridal Couture", value: "House of Shibaah & Deme love" },
  { role: "Hair style", value: "ektha brides official" },
  { role: "Bride Makeover", value: "Shibaah Makeover" },
];

interface WeddingStoryPageProps {
  onBackHome: () => void;
  onOpenFilmsPage: () => void;
  onOpenStoryTwo?: () => void;
}

export function WeddingStoryPage({
  onBackHome,
  onOpenFilmsPage,
  onOpenStoryTwo,
}: WeddingStoryPageProps) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Flatten all photo frames for seamless fullscreen lightbox browsing
  const { photoList, blockPhotoOffsets } = useMemo(() => {
    const list: PhotoFrame[] = [];
    const offsets = new Map<number, number>();
    STORY_BLOCKS.forEach((block) => {
      offsets.set(block.id, list.length);
      if (block.kind === "single") {
        list.push(block.item);
      } else if (block.kind === "row") {
        list.push(block.items[0], block.items[1]);
      }
    });
    return { photoList: list, blockPhotoOffsets: offsets };
  }, []);

  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({
    open: false,
    index: 0,
  });

  const openLightbox = (index: number) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox((prev) => ({ ...prev, open: false }));
  const nextPhoto = () =>
    setLightbox((prev) => ({ ...prev, index: (prev.index + 1) % photoList.length }));
  const prevPhoto = () =>
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + photoList.length) % photoList.length,
    }));

  // Preload adjacent frames in lightbox
  useEffect(() => {
    if (!lightbox.open || photoList.length === 0) return;
    const nextImg = new Image();
    nextImg.src = photoList[(lightbox.index + 1) % photoList.length].src;
    const prevImg = new Image();
    prevImg.src = photoList[(lightbox.index - 1 + photoList.length) % photoList.length].src;
  }, [lightbox.open, lightbox.index, photoList]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextPhoto();
      if (e.key === "ArrowLeft") prevPhoto();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox.open, photoList.length]);

  const touchStartX = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diffX) > 50) {
      if (diffX < 0) nextPhoto();
      else prevPhoto();
    }
    touchStartX.current = null;
  };

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] text-[#111111] selection:bg-[#111111] selection:text-[#FFFFFF]">
      {/* Minimal Editorial Top Bar */}
      <header className="w-full border-b border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Return to 90's Frame home"
            className="font-wordmark inline-flex items-start text-[20px] sm:text-[24px] font-light leading-none tracking-[0.005em] text-[#0E0E0E] cursor-pointer select-none"
          >
            <span>90&apos;s Frame</span>
            <sup className="text-[0.26em] font-medium leading-none tracking-[0.02em] ml-[0.04em] mt-[0.12em] top-0">
              TM
            </sup>
          </button>

          <button
            type="button"
            onClick={onOpenFilmsPage}
            className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            Film Section
          </button>
        </div>
      </header>

      {/* Main 10-Column Centered Editorial Canvas (Exact House On The Clouds Proportions) */}
      <article className="max-w-[1060px] mx-auto px-4 sm:px-8 lg:px-10 pt-14 sm:pt-20 pb-24 sm:pb-32">
        {/* Quiet Story Layout Switcher */}
        {onOpenStoryTwo && (
          <div className="flex items-center justify-center gap-3 font-sans text-[10px] tracking-[0.26em] uppercase text-[#111111]/55 mb-6">
            <span className="text-[#111111] border-b border-[#111111] pb-0.5 whitespace-nowrap">
              Story I
            </span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={onOpenStoryTwo}
              className="hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
            >
              Story II
            </button>
          </div>
        )}

        {/* Top Meta & Couple Headline */}
        <header className="text-center mb-10 sm:mb-14">
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#111111]/55 mb-4">
            Destination &nbsp;·&nbsp; Editorial Journal
          </p>

          <h1 className="font-editorial font-light text-[27px] sm:text-[45px] md:text-[53px] min-[1100px]:text-[56px] leading-[1.08] tracking-[0.015em] text-[#0E0E0E]">
            Shimnaz and Adhil
          </h1>

          {/* Vendor & Credits Stack (exact reference top block under heading) */}
          <div className="mt-7 sm:mt-9 space-y-1 font-display text-[15px] sm:text-[16px] leading-[1.65] text-[#1A1A1A]/85">
            {WEDDING_CREDITS.map((credit) => (
              <p key={credit.role}>
                <span className="text-[#1A1A1A]/65">{credit.role}:</span>{" "}
                <span className="font-medium text-[#111111]">{credit.value}</span>
              </p>
            ))}
          </div>
        </header>

        {/* Exact 36-Block Narrative Photo Essay Sequence with 10px Gutters */}
        <div className="flex flex-col gap-[8px] sm:gap-[10px]">
          {STORY_BLOCKS.map((block) => {
            const baseIndex = blockPhotoOffsets.get(block.id) ?? 0;

            /* ── EDITORIAL STORY BLOCK #1 (Block 05) ──
               Centered Harper's Bazaar print plate: stacked Didone display heading,
               large serif lead deck with inline italic byline, and centered ~185-word story */
            if (block.kind === "editorial-story-1") {
              return (
                <section
                  key={block.id}
                  aria-label="Wedding story part one"
                  className="my-2 sm:my-3 w-full bg-[#FFFFFF] text-[#0A0A0A] px-6 sm:px-14 md:px-20 py-14 sm:py-20 md:py-24 text-center"
                >
                  <div className="max-w-[590px] mx-auto">
                    <h2 className="font-editorial font-light uppercase text-[38px] sm:text-[54px] md:text-[64px] leading-[0.96] tracking-[0.02em] text-[#0A0A0A]">
                      <span className="block">WHERE SILENCE</span>
                      <span className="block">MEETS FOREVER</span>
                    </h2>

                    <p className="mt-6 sm:mt-8 font-display font-normal text-[21px] sm:text-[26px] md:text-[29px] leading-[1.32] tracking-[-0.005em] text-[#111111]">
                      Sunlit rituals, effortless couture, and unhurried joy in the heart of Dubai
                      Downtown.{" "}
                      <span className="italic text-[0.76em] tracking-[0.01em] ml-1">By</span>{" "}
                      <span className="font-editorial text-[0.68em] tracking-[0.08em] uppercase">
                        90S FRAME EDITORIAL
                      </span>
                    </p>

                    <p className="mt-7 sm:mt-9 font-display font-medium text-[16.5px] sm:text-[18.5px] md:text-[19.5px] leading-[1.66] text-[#141414]">
                      It took Shimnaz and Adhil months of dreaming to imagine a celebration that
                      felt less like a schedule and more like a memory unfolding in real time.
                      Drawn to architectural calm, glowing skyline horizons, and the warmth of
                      late-afternoon light, they envisioned a wedding in Dubai Downtown where deep
                      family heritage could breathe alongside a refined contemporary spirit. Guests
                      travelled from across cities to gather for days that never once felt rushed
                      or rehearsed. Soft daylight poured across heirloom fabrics and delicate
                      florals while loved ones traded quiet stories between laughter and warm
                      embraces. Every detail carried personal intention—from couture silhouettes
                      chosen with understated grace to intimate moments shared away from the crowd.
                      Rather than chasing grand spectacle, Shimnaz and Adhil chose presence: long
                      conversations at dusk, handwritten promises kept close, and frames that
                      belonged completely to the people in the room. What remained was something
                      rarer than perfection—an honest, luminous beginning.{" "}
                      <span aria-hidden="true" className="inline-block ml-1 text-[0.82em] align-baseline">
                        □
                      </span>
                    </p>
                  </div>
                </section>
              );
            }

            /* ── EDITORIAL STORY BLOCK #2 (Block 09) ──
               Contrasting Asymmetric Two-Column / Left-Aligned Print Spread with Drop Cap */
            if (block.kind === "editorial-story-2") {
              return (
                <section
                  key={block.id}
                  aria-label="Wedding story part two"
                  className="my-2 sm:my-3 w-full bg-[#FAFAFA] text-[#0A0A0A] px-6 sm:px-12 md:px-16 py-14 sm:py-20 md:py-24 text-left"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
                    {/* Left Editorial Column: Minimal Heading + Hairline + Journal Credit */}
                    <div className="md:col-span-5 flex flex-col items-start">
                      <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#0A0A0A]/55 mb-4">
                        Part II &nbsp;·&nbsp; The Evening Celebration
                      </p>

                      <h2 className="font-editorial font-light text-[30px] sm:text-[38px] md:text-[42px] leading-[1.08] tracking-[0.01em] text-[#0A0A0A]">
                        <span className="block">When Night</span>
                        <span className="block italic text-[#0A0A0A]/85">Turned Gold</span>
                      </h2>

                      <div
                        aria-hidden="true"
                        className="w-10 h-[1px] bg-[#0A0A0A]/35 my-5"
                      />

                      <p className="font-editorial text-[11.5px] tracking-[0.16em] uppercase text-[#1A1A1A]/70">
                        90S FRAME JOURNAL
                      </p>
                    </div>

                    {/* Right Editorial Column: Left-Aligned Feature Story with Magazine Drop Cap */}
                    <div className="md:col-span-7 md:pt-7">
                      <p className="font-display font-medium text-[16.5px] sm:text-[18.5px] leading-[1.7] text-[#141414]">
                        <span className="float-left font-editorial font-light text-[56px] sm:text-[64px] leading-[0.82] pr-3 pt-1 text-[#0A0A0A]">
                          T
                        </span>
                        he shift from afternoon serenity to evening radiance happened almost
                        without notice. As amber lights flickered to life across Dubai Downtown,
                        the celebration transformed into an intimate theatre of gold, warmth, and
                        shadow. Shimnaz walked in with quiet poise and luminous grace while Adhil
                        waited at the far end of the aisle, unable to hide a smile that broke every
                        trace of ceremony formality. Joyful music echoed across the room, blending
                        seamlessly with warm strings as friends and elders circled the couple in
                        celebration. Nothing was staged for the camera; the finest frames happened
                        in the margins—a loved one wiping away quiet tears, stolen glances between
                        dances, and the gentle exhale the two shared once the last toast faded into
                        the night air. Long after the music slowed to a whisper, warm candlelight
                        still lingered across glowing tables and scattered petals, holding onto the
                        pulse of a night neither of them—nor anyone fortunate enough to witness
                        it—would ever forget.{" "}
                        <span aria-hidden="true" className="inline-block ml-1 text-[0.82em] align-baseline">
                          □
                        </span>
                      </p>
                    </div>
                  </div>
                </section>
              );
            }

            /* ── SINGLE FULL-WIDTH IMAGE BLOCK (1.5 landscape, 0.8 or 0.667 portrait) ── */
            if (block.kind === "single") {
              return (
                <figure
                  key={block.id}
                  onClick={() => openLightbox(baseIndex)}
                  style={{ aspectRatio: String(block.item.ar) }}
                  className="relative w-full overflow-hidden bg-[#F3F3F3] cursor-pointer group"
                >
                  <img
                    src={block.item.src}
                    alt={block.item.alt}
                    crossOrigin="anonymous"
                    loading={baseIndex < 4 ? "eager" : "lazy"}
                    style={{ objectPosition: block.item.position ?? "50% 25%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
              );
            }

            /* ── HORIZONTAL 2-IMAGE ROW (Equal-Height Proportional Flex Geometry, 10px Gutter) ── */
            const [leftItem, rightItem] = block.items;
            return (
              <div key={block.id} className="flex flex-row w-full gap-[8px] sm:gap-[10px]">
                <figure
                  onClick={() => openLightbox(baseIndex)}
                  style={{ flex: leftItem.ar, aspectRatio: String(leftItem.ar) }}
                  className="relative min-w-0 overflow-hidden bg-[#F3F3F3] cursor-pointer group"
                >
                  <img
                    src={leftItem.src}
                    alt={leftItem.alt}
                    crossOrigin="anonymous"
                    loading={baseIndex < 4 ? "eager" : "lazy"}
                    style={{ objectPosition: leftItem.position ?? "50% 25%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
                <figure
                  onClick={() => openLightbox(baseIndex + 1)}
                  style={{ flex: rightItem.ar, aspectRatio: String(rightItem.ar) }}
                  className="relative min-w-0 overflow-hidden bg-[#F3F3F3] cursor-pointer group"
                >
                  <img
                    src={rightItem.src}
                    alt={rightItem.alt}
                    crossOrigin="anonymous"
                    loading={baseIndex < 4 ? "eager" : "lazy"}
                    style={{ objectPosition: rightItem.position ?? "50% 25%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
              </div>
            );
          })}
        </div>

        {/* Closing Embedded Wedding Film Block (Exact Finale Video Block from Reference Page) */}
        <section aria-label="Wedding film finale" className="mt-12 sm:mt-16">
          <div className="text-center mb-6 sm:mb-8">
            <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#111111]/55 mb-2">
              The Wedding Film
            </p>
            <h2 className="font-editorial font-light text-2xl sm:text-3xl tracking-[0.02em] text-[#0E0E0E]">
              Relive the Celebration in Motion
            </h2>
          </div>

          <CinemaVideoPlayer
            id="story-finale-film"
            youtubeId="4qDQ-gkU1Js"
            poster="https://img.youtube.com/vi/4qDQ-gkU1Js/maxresdefault.jpg"
            title="SHIMNAZ and ADHIL — 90's Frame Wedding Film"
            isPlaying={isVideoPlaying}
            onTogglePlay={() => setIsVideoPlaying((prev) => !prev)}
            variant="theater"
          />
        </section>

        {/* Editorial Guest Comments (Thread: story-1) */}
        <StoryComments storyId="story-1" />

        {/* Bottom Editorial Navigation Bar */}
        <footer className="mt-16 sm:mt-24 pt-8 border-t border-[#111111]/12 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-sans text-[10.5px] tracking-[0.26em] uppercase text-[#111111]/75 hover:text-[#111111] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Back to Home</span>
          </button>

          <span className="font-editorial italic text-base sm:text-lg text-[#111111]/75">
            Photographed by 90&apos;s Frame
          </span>

          <button
            type="button"
            onClick={onOpenFilmsPage}
            className="inline-flex items-center gap-2 font-sans text-[10.5px] tracking-[0.26em] uppercase text-[#111111]/75 hover:text-[#111111] transition-colors cursor-pointer"
          >
            <span>Explore Film Section</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>
        </footer>
      </article>

      {/* Warm Editorial Fullscreen Lightbox */}
      {lightbox.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen story photo viewer"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#FFFFFF]"
          style={{ animation: "lbFade 0.3s ease" }}
        >
          <img
            key={lightbox.index}
            src={photoList[lightbox.index].src}
            alt={photoList[lightbox.index].alt}
            crossOrigin="anonymous"
            onClick={(e) => e.stopPropagation()}
            className="block max-w-[90vw] max-h-[86vh] object-contain select-none"
            style={{ animation: "lbFade 0.35s ease" }}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close fullscreen view"
            className="fixed top-4 right-4 md:top-10 md:right-10 w-10 h-10 md:w-11 md:h-11 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevPhoto();
            }}
            aria-label="Previous photo"
            className="fixed top-1/2 -translate-y-1/2 left-2 md:left-6 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextPhoto();
            }}
            aria-label="Next photo"
            className="fixed top-1/2 -translate-y-1/2 right-2 md:right-6 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
