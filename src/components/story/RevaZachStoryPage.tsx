import React, { useState, useEffect, useRef, useMemo } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { GALLERY_IMAGES, LANDSCAPE_IMAGES } from "../labelknot/Gallery.tsx";
import { StoryComments } from "./StoryComments.tsx";

interface PhotoFrame {
  src: string;
  ar: number;
  position?: string;
  alt: string;
  bordered?: boolean;
}

type RevaStoryBlock =
  | { kind: "single"; id: number; item: PhotoFrame }
  | { kind: "row"; id: number; items: [PhotoFrame, PhotoFrame] };

const p = (
  idx: number,
  ar: number,
  position = "50% 24%",
  alt = "90's Frame wedding portrait",
  bordered = false
): PhotoFrame => ({
  src: GALLERY_IMAGES[idx % GALLERY_IMAGES.length],
  ar,
  position,
  alt,
  bordered,
});

const l = (
  idx: number,
  ar = 1.5,
  position = "50% 42%",
  alt = "90's Frame wedding landscape"
): PhotoFrame => ({
  src: LANDSCAPE_IMAGES[idx % LANDSCAPE_IMAGES.length],
  ar,
  position,
  alt,
});

// Exact 24-block Narrative sequence replicated 1:1 from houseontheclouds.com/photography/reva-zach
// (post_id: dd464a38-daf7-4637-b9e3-c6bc5a3b0b2b, padding: 5px, centered 8-of-12 column container).
// Preserves all 18 solo frames and 6 equal-height horizontal diptychs with their exact aspect ratios.
const REVA_STORY_BLOCKS: RevaStoryBlock[] = [
  // Block 01: SINGLE [0.867]
  { kind: "single", id: 1, item: p(24, 0.867, "50% 22%", "Shimnaz and Adhil Dubai Downtown opening portrait") },
  // Block 02: SINGLE [0.909]
  { kind: "single", id: 2, item: p(0, 0.909, "50% 22%", "Champagne sunlight and marble terrace stillness") },
  // Block 03: SINGLE [0.872]
  { kind: "single", id: 3, item: p(1, 0.872, "50% 22%", "Luminous bridal veil caught in daylight") },
  // Block 04: H-ROW [0.667, 0.75]
  {
    kind: "row",
    id: 4,
    items: [
      p(2, 0.667, "50% 24%", "Palace florals and warm ivory styling"),
      p(5, 0.75, "50% 22%", "Floral mandap bridal portrait"),
    ],
  },
  // Block 05: SINGLE [0.935]
  { kind: "single", id: 5, item: p(3, 0.935, "50% 22%", "Rose petals and golden confetti celebration") },
  // Block 06: SINGLE [1.5]
  { kind: "single", id: 6, item: l(0, 1.5, "50% 36%", "Wide editorial couple portrait") },
  // Block 07: SINGLE [1.5]
  { kind: "single", id: 7, item: l(1, 1.5, "50% 36%", "Wide ceremony joy in natural light") },
  // Block 08: SINGLE [0.8]
  { kind: "single", id: 8, item: p(4, 0.8, "50% 24%", "Sunset architectural pillars and golden glow") },
  // Block 09: H-ROW [0.559, 0.676]
  {
    kind: "row",
    id: 9,
    items: [
      p(6, 0.559, "50% 24%", "Tall editorial candid in golden light"),
      p(7, 0.676, "50% 24%", "Golden hour stroll with flowing veil"),
    ],
  },
  // Block 10: SINGLE [0.8] (bordered editorial plate matching reference ZAFA5384 border)
  { kind: "single", id: 10, item: p(8, 0.8, "50% 20%", "Framed bridal couture portrait", true) },
  // Block 11: H-ROW [0.667, 0.667]
  {
    kind: "row",
    id: 11,
    items: [
      p(9, 0.667, "50% 22%", "Intimate heirloom bridal jewelry detail"),
      p(13, 0.667, "50% 22%", "Quiet courtyard bridal stillness"),
    ],
  },
  // Block 12: SINGLE [1.5]
  { kind: "single", id: 12, item: l(2, 1.5, "50% 42%", "Wide architectural editorial spread") },
  // Block 13: H-ROW [0.8, 0.667]
  {
    kind: "row",
    id: 13,
    items: [
      p(14, 0.8, "50% 24%", "Soft neutral couple glance"),
      p(15, 0.667, "50% 22%", "Ivory and silver modern reception styling"),
    ],
  },
  // Block 14: SINGLE [0.8]
  { kind: "single", id: 14, item: p(16, 0.8, "50% 24%", "Overcast greenery and quiet grace") },
  // Block 15: H-ROW [0.8, 0.526]
  {
    kind: "row",
    id: 15,
    items: [
      p(17, 0.8, "50% 24%", "Fine-grain monochrome portrait"),
      p(18, 0.526, "50% 22%", "Tall monochrome stolen glance"),
    ],
  },
  // Block 16: SINGLE [0.8]
  { kind: "single", id: 16, item: p(19, 0.8, "50% 28%", "Emotional monochrome holding hands") },
  // Block 17: SINGLE [0.8]
  { kind: "single", id: 17, item: p(10, 0.8, "50% 24%", "Amber lanterns evening celebration") },
  // Block 18: SINGLE [0.8]
  { kind: "single", id: 18, item: p(11, 0.8, "50% 22%", "Candlelit bridal preparation") },
  // Block 19: H-ROW [0.8, 0.8]
  {
    kind: "row",
    id: 19,
    items: [
      p(12, 0.8, "50% 24%", "Deep night ceremony under fairy lights"),
      p(20, 0.8, "50% 24%", "Shadow corridor candid frame"),
    ],
  },
  // Block 20: SINGLE [0.8]
  { kind: "single", id: 20, item: p(22, 0.8, "50% 24%", "Deep emerald garden vows") },
  // Block 21: SINGLE [1.5]
  { kind: "single", id: 21, item: l(3, 1.5, "50% 40%", "Cinematic wide evening reception") },
  // Block 22: SINGLE [0.8]
  { kind: "single", id: 22, item: p(23, 0.8, "50% 24%", "Horizon vows in flowing couture") },
  // Block 23: SINGLE [1.5]
  { kind: "single", id: 23, item: l(4, 1.5, "50% 40%", "Wide celebration finale under warm light") },
  // Block 24: SINGLE [0.8]
  { kind: "single", id: 24, item: p(21, 0.8, "50% 24%", "Closing noir bridal silhouette") },
];

const WEDDING_CREDITS = [
  { role: "Photography & Cinema", value: "@90sframe" },
  { role: "Location", value: "Dubai Downtown" },
  { role: "Bridal Couture", value: "House of Shibaah & Deme love" },
  { role: "Hair style", value: "ektha brides official" },
  { role: "Bride Makeover", value: "Shibaah Makeover" },
];

interface RevaZachStoryPageProps {
  onBackHome: () => void;
  onOpenFilmsPage: () => void;
  onOpenStoryOne: () => void;
}

export function RevaZachStoryPage({
  onBackHome,
  onOpenFilmsPage,
  onOpenStoryOne,
}: RevaZachStoryPageProps) {
  const { photoList, blockPhotoOffsets } = useMemo(() => {
    const list: PhotoFrame[] = [];
    const offsets = new Map<number, number>();
    REVA_STORY_BLOCKS.forEach((block) => {
      offsets.set(block.id, list.length);
      if (block.kind === "single") {
        list.push(block.item);
      } else {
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

  useEffect(() => {
    if (!lightbox.open || photoList.length === 0) return;
    const nextImg = new Image();
    nextImg.src = photoList[(lightbox.index + 1) % photoList.length].src;
    const prevImg = new Image();
    prevImg.src = photoList[(lightbox.index - 1 + photoList.length) % photoList.length].src;
  }, [lightbox.open, lightbox.index, photoList]);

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
    <div className="min-h-screen w-full bg-[#EFE9E1] text-[#111111] selection:bg-[#111111] selection:text-[#EFE9E1]">
      {/* Minimal Editorial Top Bar */}
      <header className="w-full border-b border-[#111111]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Return to 90's Frame home"
            className="font-wordmark inline-flex items-start text-[20px] sm:text-[24px] font-light leading-none tracking-[0.005em] text-[#0E0E0E] cursor-pointer select-none whitespace-nowrap shrink-0"
          >
            <span>90&apos;s Frame</span>
            <sup className="text-[0.26em] font-medium leading-none tracking-[0.02em] ml-[0.04em] mt-[0.12em] top-0">
              TM
            </sup>
          </button>

          <button
            type="button"
            onClick={onOpenFilmsPage}
            className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Film Section
          </button>
        </div>
      </header>

      {/* Main Centered 8-of-12 Column Canvas (Exact Reva & Zach Squarespace Proportions) */}
      <article className="max-w-[920px] mx-auto px-4 sm:px-8 lg:px-10 pt-14 sm:pt-20 pb-20 sm:pb-28">
        {/* Quiet Story Layout Switcher */}
        <div className="flex items-center justify-center gap-3 font-sans text-[10px] tracking-[0.26em] uppercase text-[#111111]/55 mb-6">
          <button
            type="button"
            onClick={onOpenStoryOne}
            className="hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            Story I
          </button>
          <span aria-hidden="true">·</span>
          <span className="text-[#111111] border-b border-[#111111] pb-0.5 whitespace-nowrap">
            Story II
          </span>
        </div>

        {/* Exact Reva & Zach 3-Block Centered Header: Scaled Title -> Intro Story -> Vendor Credits */}
        <header className="text-center mb-10 sm:mb-14">
          <h1 className="font-editorial font-light text-[31px] sm:text-[49px] md:text-[57px] min-[1100px]:text-[60px] leading-[1.06] tracking-[0.015em] text-[#0E0E0E] text-balance">
            Shimnaz and Adhil.
          </h1>

          {/* Centered Intro Narrative (Exact Block 2 position directly beneath title) */}
          <p className="mt-6 sm:mt-8 max-w-[700px] mx-auto font-display text-[16px] sm:text-[18px] leading-[1.72] text-[#1A1A1A]/90">
            Let&apos;s call this our celebration of quiet light and timeless grace. We spent an
            unforgettable weekend in Dubai Downtown with Shimnaz and Adhil, documenting every
            unhurried glance, heirloom detail, and candlelit celebration.
            <br />
            This was quite an experience for us and every family member and close friend who
            gathered under the skyline for their union.
          </p>

          {/* Centered Vendor Credits Stack (Exact Block 3 position directly above Narrative gallery) */}
          <div className="mt-6 sm:mt-8 space-y-0.5 font-display text-[15px] sm:text-[16px] leading-[1.68] text-[#1A1A1A]/85">
            {WEDDING_CREDITS.map((credit) => (
              <p key={credit.role}>
                <span className="text-[#1A1A1A]/65">{credit.role}:</span>{" "}
                <span className="font-medium text-[#111111]">{credit.value}</span>
              </p>
            ))}
          </div>
        </header>

        {/* Exact 24-Block Narrative Photo Essay Sequence with Exact 5px Gutters */}
        <div className="flex flex-col gap-[5px]">
          {REVA_STORY_BLOCKS.map((block) => {
            const baseIndex = blockPhotoOffsets.get(block.id) ?? 0;

            /* ── SINGLE FULL-WIDTH IMAGE BLOCK (0.867, 0.909, 0.872, 0.935, 1.5, 0.8) ── */
            if (block.kind === "single") {
              if (block.item.bordered) {
                return (
                  <figure
                    key={block.id}
                    onClick={() => openLightbox(baseIndex)}
                    style={{ aspectRatio: String(block.item.ar) }}
                    className="relative w-full bg-[#FFFFFF] p-4 sm:p-7 md:p-9 overflow-hidden cursor-pointer group"
                  >
                    <div className="w-full h-full overflow-hidden bg-[#E5DDD3]">
                      <img
                        src={block.item.src}
                        alt={block.item.alt}
                        referrerPolicy="no-referrer"
                        crossOrigin="anonymous"
                        loading={baseIndex < 3 ? "eager" : "lazy"}
                        style={{ objectPosition: block.item.position ?? "50% 24%" }}
                        className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </figure>
                );
              }

              return (
                <figure
                  key={block.id}
                  onClick={() => openLightbox(baseIndex)}
                  style={{ aspectRatio: String(block.item.ar) }}
                  className="relative w-full overflow-hidden bg-[#E5DDD3] cursor-pointer group"
                >
                  <img
                    src={block.item.src}
                    alt={block.item.alt}
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    loading={baseIndex < 3 ? "eager" : "lazy"}
                    style={{ objectPosition: block.item.position ?? "50% 24%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
              );
            }

            /* ── HORIZONTAL 2-IMAGE ROW (Equal-Height Proportional Flex Geometry, Exact 5px Gutter) ── */
            const [leftItem, rightItem] = block.items;
            return (
              <div key={block.id} className="flex flex-row w-full gap-[5px]">
                <figure
                  onClick={() => openLightbox(baseIndex)}
                  style={{ flex: leftItem.ar, aspectRatio: String(leftItem.ar) }}
                  className="relative min-w-0 overflow-hidden bg-[#E5DDD3] cursor-pointer group"
                >
                  <img
                    src={leftItem.src}
                    alt={leftItem.alt}
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    loading={baseIndex < 3 ? "eager" : "lazy"}
                    style={{ objectPosition: leftItem.position ?? "50% 24%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
                <figure
                  onClick={() => openLightbox(baseIndex + 1)}
                  style={{ flex: rightItem.ar, aspectRatio: String(rightItem.ar) }}
                  className="relative min-w-0 overflow-hidden bg-[#E5DDD3] cursor-pointer group"
                >
                  <img
                    src={rightItem.src}
                    alt={rightItem.alt}
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    loading={baseIndex < 3 ? "eager" : "lazy"}
                    style={{ objectPosition: rightItem.position ?? "50% 24%" }}
                    className="w-full h-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.02]"
                  />
                </figure>
              </div>
            );
          })}
        </div>

        {/* Editorial Guest Comments (Thread: story-2) */}
        <StoryComments storyId="story-2" />

        {/* Exact Bottom Previous / Next Story Pagination (Matching item-pagination--prev-next) */}
        <footer className="mt-16 sm:mt-24 pt-8 border-t border-[#111111]/12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onOpenStoryOne}
            className="inline-flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 stroke-[1.35] text-[#111111]/65 group-hover:text-[#111111] transition-colors shrink-0" />
            <div>
              <span className="block font-sans text-[9.5px] tracking-[0.26em] uppercase text-[#111111]/55">
                Previous
              </span>
              <span className="block font-editorial text-[16px] sm:text-[18px] text-[#0E0E0E] group-hover:opacity-75 transition-opacity">
                Story I · Editorial
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFilmsPage}
            className="inline-flex items-center gap-2.5 text-right group cursor-pointer"
          >
            <div>
              <span className="block font-sans text-[9.5px] tracking-[0.26em] uppercase text-[#111111]/55">
                Next
              </span>
              <span className="block font-editorial text-[16px] sm:text-[18px] text-[#0E0E0E] group-hover:opacity-75 transition-opacity">
                Film Section
              </span>
            </div>
            <ArrowRight className="w-4 h-4 stroke-[1.35] text-[#111111]/65 group-hover:text-[#111111] transition-colors shrink-0" />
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
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#EFE9E1]"
          style={{ animation: "lbFade 0.3s ease" }}
        >
          <img
            key={lightbox.index}
            src={photoList[lightbox.index].src}
            alt={photoList[lightbox.index].alt}
            referrerPolicy="no-referrer"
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
