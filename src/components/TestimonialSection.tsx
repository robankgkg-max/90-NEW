import React, { useState, useRef, useCallback } from "react";

export interface TestimonialData {
  id: string | number;
  quote: string;
  couple: string;
  details: string;
  locationTag: string;
  photo: string;
  objectPosition?: string;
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
    locationTag: "DUBAI · PROPOSAL",
    photo:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1794469373/image_2_zoj43e.webp",
    objectPosition: "58% 28%",
  },
  {
    id: 2,
    quote: `“We are both very camera shy. Before the shoot I told my fiancé we’d look stiff in everything. And for the first ten minutes, we did.

Then the team started guiding us so gently we didn’t even realise we were posing. It felt like they were directing us without us knowing. We laughed for real. And the poses they found actually felt like us.

Choosing one photo for our save the date was so hard, because all of it felt like straight out of heaven for real. I never expected to see us look this ethereal and cute together.

One of the best decisions we made. So grateful to the entire 90s Frame team!”`,
    couple: "NEHA & JEFFRY",
    details: "COUPLE SHOOT · DUBAI",
    locationTag: "DUBAI · EDITORIAL",
    photo:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1794541607/Neha_Jeffry__nehsi_ahmed_jeffry_dubai_dubaiphotography_coupleshoot_lovestory_weddingph_heq91u.jpg",
    objectPosition: "50% 25%",
  },
  {
    id: 3,
    quote: `“Honestly I just wanted nice photos.

Then the album came and there was a pic of my dad outside the hall looking at us. We were doing our couple photos and he stopped to watch us. Just a small smile on his face.

I didn’t even know one of the team got that. But the second I saw his face, I knew exactly what he meant. I teared up, you know, happy tears. Showed my mom and she went quiet.

Photos like this are the reason we open the album again and again. Thank you 90s Frame for the whole experience.”`,
    couple: "ANANYA & KABIR",
    details: "SUNSET CEREMONY · MMXXVI",
    locationTag: "INDIA · CEREMONY",
    photo:
      "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg",
    objectPosition: "50% 22%",
  },
];

interface TestimonialSectionProps {
  items?: TestimonialData[];
}

export function TestimonialSection({ items = TESTIMONIALS }: TestimonialSectionProps) {
  const total = items.length;
  const [activeIndex, setActiveIndex] = useState(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (total <= 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement | null;
    if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  if (total === 0) return null;

  const current = items[activeIndex];
  const paragraphs = current.quote.split(/\n\n+/);
  const currentNum = String(activeIndex + 1).padStart(2, "0");
  const totalNum = String(total).padStart(2, "0");

  return (
    <section
      id="testimonials"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#FAF7F0] text-[#141414] border-t border-[#141414]/10 py-14 sm:py-20 md:py-24 px-6 sm:px-10 md:px-14 lg:px-20 overflow-x-hidden focus:outline-none selection:bg-[#141414] selection:text-[#FAF7F0]"
    >
      {/* Screen-reader live announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Testimonial {activeIndex + 1} of {total}: {current.couple}
      </div>

      <div className="max-w-[1160px] mx-auto flex flex-col justify-between">
        {/* ─── TOP EDGE 3-WORD MONOGRAPH BAR (Left · Center · Right) ─── */}
        <header className="w-full grid grid-cols-3 items-center pb-12 sm:pb-16 md:pb-20 font-sans text-[10px] sm:text-[11px] tracking-[0.26em] sm:tracking-[0.3em] uppercase text-[#141414] font-medium select-none">
          <span className="justify-self-start">WORDS</span>
          <span className="justify-self-center">FROM</span>
          <span className="justify-self-end">COUPLES</span>
        </header>

        {/* ─── CENTER EDITORIAL MONOGRAPH STAGE ─── */}
        <div className="relative w-full flex flex-col items-center">
          {/* Quiet Aesthetic Border Annotations (Desktop Margins) */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-0 top-[130px] font-sans text-[10px] tracking-[0.26em] uppercase text-[#141414]/40 tabular-nums select-none"
          >
            STORY {currentNum}
          </span>
          <span
            aria-hidden="true"
            className="hidden lg:block absolute right-0 top-[130px] font-sans text-[10px] tracking-[0.26em] uppercase text-[#141414]/40 select-none"
          >
            {current.locationTag}
          </span>

          {/* Single Centered Square Portrait */}
          <figure className="w-[220px] sm:w-[260px] md:w-[290px] aspect-square overflow-hidden bg-[#EFEAE0]">
            <img
              key={current.id}
              src={current.photo}
              alt={`${current.couple} wedding portrait`}
              crossOrigin="anonymous"
              referrerPolicy="no-referrer"
              loading="eager"
              style={{ objectPosition: current.objectPosition ?? "50% 25%" }}
              className="w-full h-full object-cover block"
            />
          </figure>

          {/* Centered Clean, Highly Legible Testimonial Copy */}
          <blockquote className="mt-10 sm:mt-12 md:mt-14 max-w-[540px] mx-auto text-center font-reading font-normal text-[14.5px] sm:text-[15.5px] md:text-[16px] leading-[1.8] text-[#1A1A1A] space-y-4">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </blockquote>

          {/* Centered Parenthesized Couple Signature — Reference Style */}
          <div className="mt-12 sm:mt-16 md:mt-20 text-center">
            <p className="font-sans text-[12px] sm:text-[13px] tracking-[0.22em] uppercase text-[#141414] font-medium">
              ( {current.couple} )
            </p>
            <p className="mt-2 font-sans text-[9.5px] sm:text-[10px] tracking-[0.26em] uppercase text-[#141414]/45">
              {current.details}
            </p>
          </div>
        </div>

        {/* ─── BOTTOM BORDER BAR: Minimal 3-Column Navigation & Archive Index ─── */}
        {total > 1 && (
          <div className="mt-14 sm:mt-18 md:mt-20 pt-6 sm:pt-7 border-t border-[#141414]/10 grid grid-cols-3 items-center select-none">
            {/* Left: Previous */}
            <div className="justify-self-start">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="inline-flex items-center gap-2 min-h-[44px] pr-2 font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#141414]/65 hover:text-[#141414] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#141414]/60 focus-visible:outline-offset-2"
              >
                <span aria-hidden="true">&larr;</span>
                <span>PREV</span>
              </button>
            </div>

            {/* Center: Tabular Index + Subtle Hairline Selectors */}
            <div className="justify-self-center flex flex-col items-center gap-2">
              <span className="font-sans tabular-nums text-[10px] sm:text-[11px] tracking-[0.24em] text-[#141414]/75">
                {currentNum} / {totalNum}
              </span>
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Select testimonial"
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
                      onClick={() => goTo(idx)}
                      className="py-2 -my-2 cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`block h-[1.5px] transition-all duration-200 ${
                          isCurrent
                            ? "w-6 bg-[#141414]"
                            : "w-3 bg-[#141414]/25 hover:bg-[#141414]/55"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Next */}
            <div className="justify-self-end">
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="inline-flex items-center gap-2 min-h-[44px] pl-2 font-sans text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#141414]/65 hover:text-[#141414] transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#141414]/60 focus-visible:outline-offset-2"
              >
                <span>NEXT</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
