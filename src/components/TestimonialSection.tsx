import React, { useState, useRef, useCallback } from "react";

export interface TestimonialData {
  id: string | number;
  quote: string;
  couple: string;
  details: string;
  polaroidPhoto: string;
  landscapePhoto: string;
  desktopObjectPosition?: string;
  mobileObjectPosition?: string;
}

export const TESTIMONIALS: TestimonialData[] = [
  {
    id: 1,
    quote: `“That day was everything we'd been looking forward to, and somehow, looking at these photographs takes us right back to it.

We can still remember the excitement, the happy tears, our families cheering around us and that little moment when he got down on one knee.

The team captured it all so naturally, and beautifully and exactly the way we wanted to remember it. I still get happy tears whenever I see that proposal photograph. And the editorial portraits they created for us? We honestly can't get over them.

These aren't just wedding photographs to us. They're memories we'll keep coming back to for the rest of our lives.”`,
    couple: "SHIMNAZ & ADHIL",
    details: "YACHT PROPOSAL · DUBAI",
    polaroidPhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_584402441_18085700930051532_5469778593455009691_n_atfeae.jpg",
    landscapePhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1794469373/image_2_zoj43e.webp",
    mobileObjectPosition: "55% center",
  },
  {
    id: 2,
    quote: `“We are both very camera shy. Before the shoot I told my fiancé we’d look stiff in everything. And for the first ten minutes, we did.

Then the team started guiding us so gently we didn’t even realise we were posing. It felt like they were directing us without us knowing. We laughed for real. And the poses they found actually felt like us.

Choosing one photo for our save the date was so hard.cause all of it felt like straight out of heaven for real. I never expected to see us look this ethereal and cute together.

One of the best decisions we made. So grateful to the entire 90s Frame team!”`,
    couple: "NEHA AND JEFFRY",
    details: "COUPLE SHOOT · DUBAI",
    polaroidPhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_629810452_18092656958051532_4086002264840058429_n_wx2iyv.jpg",
    landscapePhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1794541607/Neha_Jeffry__nehsi_ahmed_jeffry_dubai_dubaiphotography_coupleshoot_lovestory_weddingph_heq91u.jpg",
    desktopObjectPosition: "center 70%",
  },
  {
    id: 3,
    quote: `“Honestly I just wanted nice photos.

Then the album came and there was a pic of my dad outside the hall looking at us. We were doing our couple photos and he stopped to watch us. Just a small smile on his face.

I didn’t even know one of the team got that. But the second I saw his face, I knew exactly what he meant. I teared up, you know, happy tears.

Showed my mom and she went quiet.

Photos like this are the reason we open the album again and again. Thank you 90s Frame for the whole experience.”`,
    couple: "ANANYA & KABIR",
    details: "SUNSET CEREMONY · MMXXVI",
    polaroidPhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg",
    landscapePhoto:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_659157232_18370678381163540_4981756466289784067_n_bblrfh.jpg",
  },
];

const ARTWORK_DESK =
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1794468098/TEST_-DESK_s3lopr.webp";
const ARTWORK_MOB =
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1794468115/TEST-MOB_moqblh.webp";

interface TestimonialCardProps {
  data: TestimonialData;
  isActive?: boolean;
}

export function TestimonialCard({ data, isActive = true }: TestimonialCardProps) {
  const paragraphs = data.quote.split(/\n\n+/);
  const isLongQuote = data.quote.length > 260;

  return (
    <div
      aria-hidden={!isActive}
      className="relative w-full shrink-0 bg-[#000000] text-white pt-8 sm:pt-12 lg:pt-14 pb-4 sm:pb-6 lg:pb-8 px-0.5 sm:px-2 lg:px-4 flex items-center justify-center overflow-hidden select-none"
    >
      {/* ─── DESKTOP COMPOSITION (Large screens: >= 1024px) ─── */}
      {/* Extended vertically from 1536x1024 to 1536x1152 (+31% writing box height) */}
      <div className="hidden lg:block relative w-full max-w-[1280px] aspect-[1536/1152] mx-auto">
        {/* Layer 0: Photos locked to original 1536x1024 top artwork cutout coordinates */}
        <div className="absolute top-0 inset-x-0 aspect-[1536/1024]">
          {/* 1. Large landscape frame */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: "35.15%",
              top: "11.5%",
              width: "47.0%",
              height: "35.2%",
            }}
          >
            <img
              src={data.landscapePhoto}
              alt={`${data.couple} wedding film preview`}
              crossOrigin="anonymous"
              loading="eager"
              style={{ objectPosition: data.desktopObjectPosition || "center 35%" }}
              className="w-full h-full object-cover"
            />
          </div>

          {/* 2. Small tilted Polaroid frame */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: "23.4%",
              top: "23.5%",
              width: "17.5%",
              height: "27.5%",
              transform: "translate(-50%, -50%) rotate(-9.8deg)",
              transformOrigin: "center center",
            }}
          >
            <img
              src={data.polaroidPhoto}
              alt={`${data.couple} polaroid memory`}
              crossOrigin="anonymous"
              loading="eager"
              className="w-full h-full object-cover object-[center_30%]"
            />
          </div>
        </div>

        {/* Layer 1: 3-Slice Original Desktop Scrapbook Artwork Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {/* Slice 1 (Top 0..800px unscaled): Polaroid, Landscape Frame, Rings, White Lily */}
          <div
            className="absolute top-0 inset-x-0 overflow-hidden"
            style={{ height: "69.4444%" }}
          >
            <img
              src={ARTWORK_DESK}
              alt="90s Frame editorial notebook layout"
              crossOrigin="anonymous"
              loading="eager"
              className="w-full aspect-[1536/1024] block max-w-none"
            />
          </div>

          {/* Slice 2 (Middle extension): Seamless smooth paper band (75%..85% of original) */}
          <div
            className="absolute inset-x-0 overflow-hidden"
            style={{ top: "69.1%", bottom: "11.8%" }}
          >
            <img
              src={ARTWORK_DESK}
              alt=""
              aria-hidden="true"
              crossOrigin="anonymous"
              loading="eager"
              className="absolute left-0 w-full block max-w-none"
              style={{ height: "1000%", top: "-750%" }}
            />
          </div>

          {/* Slice 3 (Bottom 140px cap unscaled): Authentic bottom paper edge & drop shadow */}
          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden"
            style={{ height: "12.1528%" }}
          >
            <img
              src={ARTWORK_DESK}
              alt=""
              aria-hidden="true"
              crossOrigin="anonymous"
              loading="eager"
              className="absolute bottom-0 left-0 w-full aspect-[1536/1024] block max-w-none"
            />
          </div>
        </div>

        {/* Layer 2: Enlarged Editorial Testimonial Text on Extended Notebook Page */}
        <div
          className="absolute z-20 flex flex-col items-center justify-center text-center px-6 lg:px-10"
          style={{
            left: "11.2%",
            right: "13.2%",
            top: "49.0%",
            bottom: "5.4%",
          }}
        >
          <blockquote
            className={`font-display italic text-[#1F1914] select-text ${
              isLongQuote
                ? "text-[18px] xl:text-[22px] leading-[1.38] max-w-[820px] space-y-2 xl:space-y-2.5"
                : "text-[23px] xl:text-[28px] leading-[1.48] max-w-3xl"
            }`}
          >
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </blockquote>

          <div className="shrink-0 mt-5 xl:mt-7 flex flex-col items-center space-y-1 leading-tight">
            <p className="font-sans text-[12px] xl:text-[13px] tracking-[0.28em] uppercase text-[#2C241D] font-semibold select-text">
              {data.couple}
            </p>
            <p className="font-sans text-[10px] xl:text-[11px] tracking-[0.22em] uppercase text-[#6B5A49] select-text">
              {data.details}
            </p>
          </div>
        </div>
      </div>

      {/* ─── MOBILE & TABLET COMPOSITION (< 1024px) ─── */}
      {/* Extended vertically from 941x1672 to 941x1920 (+31% writing box height) */}
      <div className="block lg:hidden relative w-[106%] shrink-0 sm:w-[103%] md:w-full max-w-[800px] aspect-[941/1920]">
        {/* Layer 0: Photos locked to original 941x1672 top artwork cutout coordinates */}
        <div className="absolute top-0 inset-x-0 aspect-[941/1672]">
          {/* 1. Large top-right frame - vertical portrait with subtle left/right margins */}
          <div
            className="absolute overflow-hidden flex items-center justify-center bg-[#FAF7F0]"
            style={{
              left: "37.6%",
              top: "4.8%",
              width: "55.8%",
              height: "35.2%",
            }}
          >
            <img
              src={data.landscapePhoto}
              alt={`${data.couple} wedding film portrait`}
              crossOrigin="anonymous"
              loading="eager"
              style={
                data.mobileObjectPosition
                  ? { objectPosition: data.mobileObjectPosition }
                  : undefined
              }
              className="h-full w-auto max-w-none shrink-0 aspect-[4/5] object-cover"
            />
          </div>

          {/* 2. Small tilted Polaroid frame */}
          <div
            className="absolute overflow-hidden"
            style={{
              left: "23.2%",
              top: "17.3%",
              width: "26.5%",
              height: "15.2%",
              transform: "translate(-50%, -50%) rotate(-10.5deg)",
              transformOrigin: "center center",
            }}
          >
            <img
              src={data.polaroidPhoto}
              alt={`${data.couple} candid`}
              crossOrigin="anonymous"
              loading="eager"
              className="w-full h-full object-cover object-[center_30%]"
            />
          </div>
        </div>

        {/* Layer 1: 3-Slice Original Mobile Scrapbook Artwork Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {/* Slice 1 (Top 0..1240px unscaled): Polaroid, Portrait Frame, Rings, White Lily */}
          <div
            className="absolute top-0 inset-x-0 overflow-hidden"
            style={{ height: "64.5833%" }}
          >
            <img
              src={ARTWORK_MOB}
              alt="90s Frame editorial notebook layout mobile"
              crossOrigin="anonymous"
              loading="eager"
              className="w-full aspect-[941/1672] block max-w-none"
            />
          </div>

          {/* Slice 2 (Middle extension): Seamless smooth paper band (70%..80% of original) */}
          <div
            className="absolute inset-x-0 overflow-hidden"
            style={{ top: "64.25%", bottom: "10.1%" }}
          >
            <img
              src={ARTWORK_MOB}
              alt=""
              aria-hidden="true"
              crossOrigin="anonymous"
              loading="eager"
              className="absolute left-0 w-full block max-w-none"
              style={{ height: "1000%", top: "-700%" }}
            />
          </div>

          {/* Slice 3 (Bottom 200px cap unscaled): Authentic bottom paper edge & drop shadow */}
          <div
            className="absolute bottom-0 inset-x-0 overflow-hidden"
            style={{ height: "10.4167%" }}
          >
            <img
              src={ARTWORK_MOB}
              alt=""
              aria-hidden="true"
              crossOrigin="anonymous"
              loading="eager"
              className="absolute bottom-0 left-0 w-full aspect-[941/1672] block max-w-none"
            />
          </div>
        </div>

        {/* Layer 2: Enlarged Editorial Testimonial Text on Extended Notebook Page */}
        <div
          className="absolute z-20 flex flex-col items-center justify-center text-center px-2.5 sm:px-5"
          style={{
            left: "7.6%",
            right: "7.6%",
            top: "41.8%",
            bottom: "7.2%",
          }}
        >
          <blockquote
            className={`font-display italic text-[#1F1914] select-text ${
              isLongQuote
                ? "text-[clamp(16px,4.25vw,26.5px)] leading-[1.36] max-w-full space-y-2 sm:space-y-3"
                : "text-[clamp(18.5px,4.8vw,30px)] leading-[1.48] max-w-[92%]"
            }`}
          >
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </blockquote>

          <div className="shrink-0 mt-5 sm:mt-7 flex flex-col items-center space-y-1 leading-tight">
            <p className="font-sans text-[clamp(11px,2.8vw,15px)] tracking-[0.25em] uppercase text-[#2C241D] font-semibold select-text">
              {data.couple}
            </p>
            <p className="font-sans text-[clamp(9px,2.2vw,12px)] tracking-[0.2em] uppercase text-[#6B5A49] select-text">
              {data.details}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatCouplePreview(couple: string): string {
  return couple
    .replace(/\bAND\b/gi, "&")
    .split(" ")
    .map((word) =>
      word === "&"
        ? "&"
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
}

function HairlineArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-200 ease-out ${
        direction === "left"
          ? "group-hover/nav:-translate-x-0.5"
          : "group-hover/nav:translate-x-0.5"
      }`}
    >
      {direction === "left" ? (
        <>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="11 6 5 12 11 18" />
        </>
      ) : (
        <>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="13 6 19 12 13 18" />
        </>
      )}
    </svg>
  );
}


interface TestimonialSectionProps {
  items?: TestimonialData[];
}

export function TestimonialSection({ items = TESTIMONIALS }: TestimonialSectionProps) {
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const gestureRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startTime: number;
    lock: "none" | "horizontal" | "vertical";
    latestDx: number;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    lock: "none",
    latestDx: 0,
  });

  const scrollToStageIfNeeded = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    // If reader scrolled well down into a long mobile notebook, gently glide back to the top of the new card
    if (rect.top < -40) {
      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, []);

  const goTo = useCallback(
    (index: number, fromBottomDock = false) => {
      if (total <= 0) return;
      const wrapped = ((index % total) + total) % total;
      setActiveIndex(wrapped);
      setDragOffsetX(0);
      setIsDragging(false);
      if (fromBottomDock) {
        scrollToStageIfNeeded();
      }
    },
    [total, scrollToStageIfNeeded]
  );

  const goNext = useCallback(
    (fromBottomDock = false) => {
      goTo(activeIndex + 1, fromBottomDock);
    },
    [activeIndex, goTo]
  );

  const goPrev = useCallback(
    (fromBottomDock = false) => {
      goTo(activeIndex - 1, fromBottomDock);
    },
    [activeIndex, goTo]
  );

  // Touch gesture handlers with vertical-scroll intent locking
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    gestureRef.current = {
      active: true,
      startX: touch.clientX,
      startY: touch.clientY,
      startTime: Date.now(),
      lock: "none",
      latestDx: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const g = gestureRef.current;
    if (!g.active || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - g.startX;
    const dy = touch.clientY - g.startY;

    if (g.lock === "none") {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        g.lock = "horizontal";
        setIsDragging(true);
      } else if (Math.abs(dy) > 10) {
        g.lock = "vertical";
        return;
      } else {
        return;
      }
    }

    if (g.lock === "horizontal") {
      g.latestDx = dx;
      setDragOffsetX(dx);
    }
  };

  const finalizeGesture = () => {
    const g = gestureRef.current;
    if (!g.active) return;
    const wasHorizontal = g.lock === "horizontal";
    const dx = g.latestDx;
    const elapsed = Math.max(1, Date.now() - g.startTime);
    const velocity = Math.abs(dx) / elapsed;

    g.active = false;
    g.lock = "none";
    g.latestDx = 0;
    setIsDragging(false);
    setDragOffsetX(0);

    if (wasHorizontal) {
      const passedThreshold = Math.abs(dx) > 55 || (velocity > 0.35 && Math.abs(dx) > 24);
      if (passedThreshold) {
        if (dx < 0) {
          goNext(false);
        } else {
          goPrev(false);
        }
      }
    }
  };

  // Desktop mouse drag support (ignores drags starting on selectable quote text or buttons)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, blockquote, .select-text")) return;
    gestureRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startTime: Date.now(),
      lock: "none",
      latestDx: 0,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const g = gestureRef.current;
    if (!g.active) return;
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;

    if (g.lock === "none") {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        g.lock = "horizontal";
        setIsDragging(true);
      } else if (Math.abs(dy) > 10) {
        g.lock = "vertical";
        return;
      } else {
        return;
      }
    }

    if (g.lock === "horizontal") {
      g.latestDx = dx;
      setDragOffsetX(dx);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext(false);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev(false);
    }
  };

  if (total === 0) return null;

  const nextItem = items[(activeIndex + 1) % total];
  const currentNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative w-full bg-[#000000] pb-12 sm:pb-16 lg:pb-20 overflow-hidden focus:outline-none"
    >
      {/* Screen-reader live announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Testimonial {activeIndex + 1} of {total}: {items[activeIndex].couple}
      </div>

      {/* Carousel Viewport */}
      <div
        className={`relative w-full overflow-hidden touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab lg:cursor-default"
        }`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={finalizeGesture}
        onTouchCancel={finalizeGesture}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finalizeGesture}
        onMouseLeave={finalizeGesture}
      >
        {/* Horizontal Sliding Track */}
        <div
          className={`flex w-full will-change-transform ${
            isDragging
              ? "transition-none"
              : "transition-transform duration-[520ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          }`}
          style={{
            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetX}px), 0, 0)`,
          }}
        >
          {items.map((item, idx) => (
            <TestimonialCard
              key={item.id}
              data={item}
              isActive={idx === activeIndex}
            />
          ))}
        </div>
      </div>

      {/* ─── BOTTOM EDITORIAL FROSTED-GLASS DOCK ─── */}
      {total > 1 && (
        <div className="relative z-30 mt-3 sm:mt-4 px-4 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-[560px] rounded-full bg-white/[0.055] backdrop-blur-xl border border-white/[0.15] shadow-[0_14px_44px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.2)] p-1.5 sm:p-2 flex items-center justify-between gap-2 sm:gap-3">
            {/* Prev Glass Button */}
            <button
              type="button"
              onClick={() => goPrev(true)}
              aria-label="Previous testimonial"
              className="group/nav shrink-0 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.14] active:scale-[0.95] border border-white/[0.14] hover:border-white/[0.3] text-[#FDFBF0] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF0]/70"
            >
              <HairlineArrow direction="left" />
            </button>

            {/* Center Editorial Core: Counter + Hairline Progress + Next-Story Preview */}
            <div className="flex-1 min-w-0 flex items-center justify-center gap-3 sm:gap-5 px-1">
              {/* Counter + Clickable Hairline Segments */}
              <div className="flex flex-col items-center shrink-0">
                <span className="font-mono tabular-nums text-[11px] sm:text-xs tracking-[0.2em] text-[#FDFBF0]/90 leading-none">
                  {currentNum}
                  <span className="text-[#FDFBF0]/35 mx-1">/</span>
                  <span className="text-[#FDFBF0]/55">{totalNum}</span>
                </span>

                <div
                  className="flex items-center gap-1.5 mt-2"
                  role="tablist"
                  aria-label="Choose a testimonial"
                >
                  {items.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View testimonial ${idx + 1}: ${item.couple}`}
                        onClick={() => goTo(idx, true)}
                        className="py-1.5 -my-1.5 cursor-pointer focus-visible:outline-none group/seg"
                      >
                        <span
                          className={`block h-[2px] rounded-full transition-all duration-300 ${
                            isCurrent
                              ? "w-6 sm:w-7 bg-[#FDFBF0]"
                              : "w-3 sm:w-3.5 bg-white/25 group-hover/seg:bg-white/55"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fine Vertical Hairline Divider */}
              <div
                aria-hidden="true"
                className="h-7 w-[1px] bg-white/[0.14] shrink-0"
              />

              {/* Clickable Next-Story Preview Trigger */}
              <button
                type="button"
                onClick={() => goNext(true)}
                aria-label={`Read next story: ${nextItem.couple}`}
                className="group/next min-w-0 flex flex-col items-start text-left rounded-2xl px-2 py-1 hover:bg-white/[0.06] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF0]/70"
              >
                <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.24em] uppercase text-[#FDFBF0]/50 leading-none whitespace-nowrap">
                  Next Story
                </span>
                <span className="mt-1 flex items-center gap-1.5 max-w-full">
                  <span className="font-display italic text-[14px] sm:text-[16px] text-[#FDFBF0] leading-none truncate">
                    {formatCouplePreview(nextItem.couple)}
                  </span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="shrink-0 text-[#FDFBF0]/70 transition-transform duration-200 group-hover/next:translate-x-0.5"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </span>
              </button>
            </div>

            {/* Next Glass Button */}
            <button
              type="button"
              onClick={() => goNext(true)}
              aria-label="Next testimonial"
              className="group/nav shrink-0 w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.14] active:scale-[0.95] border border-white/[0.14] hover:border-white/[0.3] text-[#FDFBF0] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FDFBF0]/70"
            >
              <HairlineArrow direction="right" />
            </button>
          </div>

          {/* Subtle Unboxed Swipe & Tap Micro-Cue */}
          <p className="mt-3.5 font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#FDFBF0]/45 select-none">
            Swipe or tap to read next story
          </p>
        </div>
      )}
    </section>
  );
}
