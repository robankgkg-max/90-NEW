import React, { useState, useEffect, useRef, useMemo } from "react";
import { ArrowRight } from "lucide-react";

// 25 unique curated vertical wedding portraits from the 90s Frame archive
export const GALLERY_IMAGES = [
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_682117137_18100818932051532_82501271114918916_n_apyckk.jpg", // 0: Champagne sunlight & white marble
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg", // 1: Luminous bridal veil in daylight
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_587271515_18085700834051532_6665946415540074906_n_i26efd.jpg", // 2: Palace florals & warm ivory
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_632648246_18092819237051532_7974760865679486695_n_m1b73t.jpg", // 3: Rose petals & golden confetti vows
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_659157232_18370678381163540_4981756466289784067_n_bblrfh.jpg", // 4: Sunset pillars & architectural glow
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_584402441_18085700930051532_5469778593455009691_n_atfeae.jpg", // 5: Champagne floral mandap portrait
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_629810452_18092656958051532_4086002264840058429_n_wx2iyv.jpg", // 6: Golden marigold candid glow
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_476771928_18057097388051532_4815103551200357126_n_qgt5rm.jpg", // 7: Golden hour stroll with flowing veil
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg", // 8: Rich crimson & gold bridal lehenga
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530494/SaveClip.App_655225516_18072272105560922_1543333015940641887_n_mpbjew.jpg", // 9: Ruby jewelry & intimate portrait
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_682343631_18100818980051532_651495144061608480_n_exire0.jpg", // 10: Amber lanterns evening celebration
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_536178175_18370959979194905_1446308312635802891_n_rvm4ao.jpg", // 11: Candlelit earthen bridal prep
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_670434094_18099583265051532_6260582873733206962_n_bxumkj.jpg", // 12: Deep night ceremony & fairy lights
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_655067125_18097380287490205_1228138623719848547_n_ewj5bf.jpg", // 13: Courtyard stone & quiet bride
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_655221706_18066917405317663_8681492170389806903_n_i2eaox.jpg", // 14: Soft neutral couple glance
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_482892634_18059694896051532_2865967810498506561_n_vvgjpl.jpg", // 15: Ivory & silver modern reception
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041923_18094097555029531_274722007664879048_n_qglouw.jpg", // 16: Soft overcast slate & greenery
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_481961255_18058809998051532_8853448781837818096_n_t7ekoj.jpg", // 17: Fine-grain monochrome portrait
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_473937558_18054746999051532_5488758224033619568_n_mrdhpb.jpg", // 18: Timeless monochrome stolen glance
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_534241926_18074875448051532_2167000237927142710_n_xxuaul.jpg", // 19: Emotional monochrome holding hands
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_652770075_18095493143037880_1360462484436504111_n_ne91rk.jpg", // 20: Deep shadow corridor candid
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541160778_18075933560051532_8566422457726393378_n_g1rtjr.jpg", // 21: Moody noir bridal silhouette
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618665/SaveClip.App_652769734_18083088554578893_5811308157775306843_n_lng3rx.jpg", // 22: Deep emerald foliage garden vows
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_646041741_17944259484134829_729453406910433037_n_brtevb.jpg", // 23: Ocean blue gown horizon vows
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1794541607/Neha_Jeffry__nehsi_ahmed_jeffry_dubai_dubaiphotography_coupleshoot_lovestory_weddingph_heq91u.jpg", // 24: Dubai editorial couple portrait
];

// 6 user-supplied 3:2 landscape wedding frames (Frames 15 & 34 use the premier pair)
export const LANDSCAPE_IMAGES = [
  "https://res.cloudinary.com/drszur4wl/image/upload/v1776500994/Taachi_--_Rishi__________________________Call_us_-_91_8111805288___________________________enga_vhlqaw.jpg",
  "https://res.cloudinary.com/drszur4wl/image/upload/v1776759672/Juveria_-_Shajaz_________________________________Call_us_-_91_8111805288Make_up_sajida_harisa1_phwtzf.jpg",
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1794469373/image_2_zoj43e.webp",
  "https://res.cloudinary.com/immtrf1e/image/upload/v1790236041/look_2_17.webp",
  "https://res.cloudinary.com/immtrf1e/image/upload/v1790235201/90_s_Frame__47.webp",
  "https://res.cloudinary.com/immtrf1e/image/upload/v1790022025/DSC05595.jpg.webp",
];

type SpreadKind =
  | "triple-2-18"
  | "single-7"
  | "image-intro-1"
  | "double-2-7"
  | "triple-2-19";

interface FrameSpec {
  src: string;
  orientation: "portrait" | "landscape";
  position?: string;
}

interface SpreadSpec {
  id: number;
  kind: SpreadKind;
  frames: FrameSpec[];
}

const p = (idx: number, position = "50% 25%"): FrameSpec => ({
  src: GALLERY_IMAGES[idx % GALLERY_IMAGES.length],
  orientation: "portrait",
  position,
});

const l = (idx: number, position = "50% 50%"): FrameSpec => ({
  src: LANDSCAPE_IMAGES[idx % LANDSCAPE_IMAGES.length],
  orientation: "landscape",
  position,
});

// Exact 18-spread, 37-frame editorial sequence matching reference portfolio (Spreads 1–18)
const SPREADS: SpreadSpec[] = [
  { id: 1, kind: "triple-2-18", frames: [p(0), p(1), p(2)] }, // Frames 1–3
  { id: 2, kind: "single-7", frames: [p(4)] }, // Frame 4
  { id: 3, kind: "triple-2-18", frames: [p(5), p(6), p(7)] }, // Frames 5–7
  { id: 4, kind: "image-intro-1", frames: [p(8), p(9)] }, // Frames 8–9
  { id: 5, kind: "single-7", frames: [p(10)] }, // Frame 10
  { id: 6, kind: "triple-2-18", frames: [p(11), p(12), p(13)] }, // Frames 11–13
  { id: 7, kind: "double-2-7", frames: [p(14), l(0)] }, // Frames 14–15 (Landscape #1)
  { id: 8, kind: "single-7", frames: [p(15)] }, // Frame 16
  { id: 9, kind: "triple-2-18", frames: [p(16), p(17), p(18)] }, // Frames 17–19
  { id: 10, kind: "image-intro-1", frames: [p(19), p(20)] }, // Frames 20–21
  { id: 11, kind: "triple-2-18", frames: [p(21), p(22), p(23)] }, // Frames 22–24
  { id: 12, kind: "single-7", frames: [p(24)] }, // Frame 25
  { id: 13, kind: "triple-2-18", frames: [p(0), p(5), p(1)] }, // Frames 26–28
  { id: 14, kind: "image-intro-1", frames: [p(6), p(7)] }, // Frames 29–30
  { id: 15, kind: "single-7", frames: [p(8)] }, // Frame 31
  { id: 16, kind: "triple-2-19", frames: [p(13), p(15), l(1)] }, // Frames 32–34 (Landscape #2)
  { id: 17, kind: "image-intro-1", frames: [p(2), p(4)] }, // Frames 35–36
  { id: 18, kind: "single-7", frames: [p(3)] }, // Frame 37 (Solo Portrait Finale)
];

interface IndexedSpread extends SpreadSpec {
  startIndex: number;
}

function FrameTile({
  frame,
  slotClass,
  globalIndex,
  onOpen,
}: {
  frame: FrameSpec;
  slotClass: string;
  globalIndex: number;
  onOpen: (index: number) => void;
}) {
  const aspectClass =
    frame.orientation === "landscape"
      ? "rl-aspect-landscape"
      : "rl-aspect-portrait";

  return (
    <figure
      onClick={() => onOpen(globalIndex)}
      className={`rl-frame ${aspectClass} ${slotClass} group`}
    >
      <img
        src={frame.src}
        alt={`90s Frame wedding portfolio frame ${globalIndex + 1}`}
        crossOrigin="anonymous"
        loading={globalIndex < 4 ? "eager" : "lazy"}
        style={{ objectPosition: frame.position ?? "50% 25%" }}
        className="transition-transform duration-[1100ms] ease-out group-hover:scale-[1.025]"
      />
    </figure>
  );
}

interface GalleryProps {
  onOpenStoryPage?: () => void;
  onOpenStoryTwoPage?: () => void;
}

export function Gallery({ onOpenStoryPage, onOpenStoryTwoPage }: GalleryProps) {
  const { indexedSpreads, photoList } = useMemo(() => {
    const list: string[] = [];
    const spreads: IndexedSpread[] = SPREADS.map((spread) => {
      const startIndex = list.length;
      spread.frames.forEach((f) => list.push(f.src));
      return { ...spread, startIndex };
    });
    return { indexedSpreads: spreads, photoList: list };
  }, []);

  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({
    open: false,
    index: 0,
  });

  const openLightbox = (index: number) => setLightbox({ open: true, index });
  const closeLightbox = () => setLightbox((l) => ({ ...l, open: false }));
  const next = () =>
    setLightbox((l) => ({ ...l, index: (l.index + 1) % photoList.length }));
  const prev = () =>
    setLightbox((l) => ({
      ...l,
      index: (l.index - 1 + photoList.length) % photoList.length,
    }));

  // Preload adjacent frames when lightbox is open
  useEffect(() => {
    if (!lightbox.open || photoList.length === 0) return;
    const nextIdx = (lightbox.index + 1) % photoList.length;
    const prevIdx = (lightbox.index - 1 + photoList.length) % photoList.length;
    const imgNext = new Image();
    imgNext.src = photoList[nextIdx];
    const imgPrev = new Image();
    imgPrev.src = photoList[prevIdx];
  }, [lightbox.open, lightbox.index, photoList]);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    if (!lightbox.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox.open, photoList.length]);

  // Mobile touch swipe navigation
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diffX) > 50) {
      if (diffX < 0) {
        next();
      } else {
        prev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="gallery"
      className="relative w-full bg-[#FFFFFF] text-[#080808] pt-16 sm:pt-24 md:pt-32 pb-16 sm:pb-24 md:pb-32 overflow-x-clip"
    >
      {/* Left-to-Right Editorial Section Header */}
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8 xl:px-0 mb-8 sm:mb-12 md:mb-14">
        <div className="border-b border-[#080808]/12 pb-7 sm:pb-9 md:pb-11 text-left">
          <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#080808]/55 mb-4 sm:mb-5">
            Selected Works
          </p>

          <h2 className="font-vogue font-normal text-[6.5vw] sm:text-[38px] md:text-[44px] lg:text-[44px] xl:text-[50px] uppercase tracking-[0.025em] leading-[1.05] text-[#080808]">
            <span className="block whitespace-nowrap">The Frames That</span>
            <span className="block whitespace-nowrap">Felt Like Breathing</span>
          </h2>
        </div>
      </div>

      {/* Exact 18-Spread / 37-Frame Asymmetric Editorial Stage */}
      <div className="rl-gallery-stage">
        {indexedSpreads.map((spread) => {
          const base = spread.startIndex;

          if (spread.kind === "triple-2-18") {
            return (
              <div key={spread.id} className="rl-spread-triple-18">
                <div className="rl-inner">
                  <FrameTile
                    frame={spread.frames[0]}
                    slotClass="rl-slot-1"
                    globalIndex={base}
                    onOpen={openLightbox}
                  />
                  <FrameTile
                    frame={spread.frames[1]}
                    slotClass="rl-slot-2"
                    globalIndex={base + 1}
                    onOpen={openLightbox}
                  />
                  <FrameTile
                    frame={spread.frames[2]}
                    slotClass="rl-slot-3"
                    globalIndex={base + 2}
                    onOpen={openLightbox}
                  />
                </div>
              </div>
            );
          }

          if (spread.kind === "single-7") {
            return (
              <div key={spread.id} className="rl-spread-single-7">
                <div className="rl-inner">
                  <FrameTile
                    frame={spread.frames[0]}
                    slotClass="rl-slot-1"
                    globalIndex={base}
                    onOpen={openLightbox}
                  />
                </div>
              </div>
            );
          }

          if (spread.kind === "image-intro-1") {
            return (
              <div key={spread.id} className="rl-spread-diptych">
                <FrameTile
                  frame={spread.frames[0]}
                  slotClass="rl-slot-1"
                  globalIndex={base}
                  onOpen={openLightbox}
                />
                <FrameTile
                  frame={spread.frames[1]}
                  slotClass="rl-slot-2"
                  globalIndex={base + 1}
                  onOpen={openLightbox}
                />
              </div>
            );
          }

          if (spread.kind === "double-2-7") {
            return (
              <div key={spread.id} className="rl-spread-double-7">
                <div className="rl-inner">
                  <FrameTile
                    frame={spread.frames[0]}
                    slotClass="rl-slot-1"
                    globalIndex={base}
                    onOpen={openLightbox}
                  />
                  <FrameTile
                    frame={spread.frames[1]}
                    slotClass="rl-slot-2"
                    globalIndex={base + 1}
                    onOpen={openLightbox}
                  />
                </div>
              </div>
            );
          }

          // triple-2-19
          return (
            <div key={spread.id} className="rl-spread-triple-19">
              <div className="rl-inner">
                <FrameTile
                  frame={spread.frames[0]}
                  slotClass="rl-slot-1"
                  globalIndex={base}
                  onOpen={openLightbox}
                />
                <FrameTile
                  frame={spread.frames[1]}
                  slotClass="rl-slot-2"
                  globalIndex={base + 1}
                  onOpen={openLightbox}
                />
                <FrameTile
                  frame={spread.frames[2]}
                  slotClass="rl-slot-3"
                  globalIndex={base + 2}
                  onOpen={openLightbox}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Wedding Story Pages Entry */}
      {(onOpenStoryPage || onOpenStoryTwoPage) && (
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8 xl:px-0 mt-12 sm:mt-16 flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {onOpenStoryPage && (
            <button
              type="button"
              onClick={onOpenStoryPage}
              className="group inline-flex items-center gap-3 pb-2 border-b border-[#080808]/35 hover:border-[#080808] font-sans text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#080808]/80 hover:text-[#080808] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Wedding Story I</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
          {onOpenStoryTwoPage && (
            <button
              type="button"
              onClick={onOpenStoryTwoPage}
              className="group inline-flex items-center gap-3 pb-2 border-b border-[#080808]/35 hover:border-[#080808] font-sans text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#080808]/80 hover:text-[#080808] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Wedding Story II</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      )}

      {/* Warm Editorial Fullscreen Lightbox (#F5F1ED) */}
      {lightbox.open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen gallery viewer"
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#F5F1ED]"
          style={{ animation: "lbFade 0.3s ease" }}
        >
          {/* Main Lightbox Image */}
          <img
            key={lightbox.index}
            src={photoList[lightbox.index]}
            alt={`90s Frame wedding portfolio fullscreen preview ${lightbox.index + 1}`}
            crossOrigin="anonymous"
            onClick={(e) => e.stopPropagation()}
            className="block max-w-[90vw] max-h-[86vh] object-contain select-none"
            style={{ animation: "lbFade 0.35s ease" }}
          />

          {/* Close (X) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close fullscreen view"
            className="fixed top-4 right-4 md:top-10 md:right-10 w-10 h-10 md:w-11 md:h-11 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="fixed top-1/2 -translate-y-1/2 left-2 md:left-6 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="fixed top-1/2 -translate-y-1/2 right-2 md:right-6 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-[#333333] hover:text-[#080808] hover:bg-black/[0.06] cursor-pointer transition-colors duration-300"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
