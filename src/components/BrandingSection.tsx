import React from "react";

export function BrandingSection() {
  return (
    <section
      id="branding"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0A] py-24 sm:py-32 md:py-40 px-6 overflow-hidden flex flex-col items-center justify-center select-none"
    >
      {/* Editorial lockup container */}
      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        {/* Top row: EST · [9F Monogram Badge] · 2016 */}
        <div className="flex items-center justify-center gap-5 sm:gap-8 md:gap-12 mb-6 sm:mb-8 md:mb-10">
          <span className="font-sans text-[11px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.42em] uppercase text-[#111111] font-medium">
            EST
          </span>

          <div className="relative flex items-center justify-center">
            <img
              src="https://res.cloudinary.com/cbi5mcab/image/upload/v1793673179/Bold_9F_Monogram_Badge_bm2n0e.webp"
              alt="90's Frame Monogram Emblem"
              crossOrigin="anonymous"
              loading="lazy"
              className="w-13 h-13 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain drop-shadow-xs transition-transform duration-500 hover:scale-105"
            />
          </div>

          <span className="font-sans text-[11px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.42em] text-[#111111] font-medium">
            2016
          </span>
        </div>

        {/* Main Headline: 90'S FRAME using the site's main brand Didone font */}
        <h2 className="font-masthead text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-[104px] font-normal leading-[0.95] tracking-tight text-[#0A0A0A] mb-4 sm:mb-6 md:mb-7">
          90&apos;S FRAME
        </h2>

        {/* Descriptor: WEDDING FILMS & VISUAL STORIES */}
        <p className="font-sans text-[9px] xs:text-[10px] sm:text-xs md:text-[13px] tracking-[0.28em] sm:tracking-[0.38em] md:tracking-[0.46em] uppercase text-[#222222] font-normal mb-7 sm:mb-9 md:mb-11">
          WEDDING FILMS &amp; VISUAL STORIES
        </p>

        {/* Bottom Tagline: Filmed with (underlined) + Intention (both in cursive script, with Filmed with a little bit smaller) */}
        <div className="inline-flex items-baseline justify-center gap-2 sm:gap-2.5 md:gap-3">
          <span className="font-script text-lg sm:text-xl md:text-2xl lg:text-[28px] text-[#0A0A0A] font-normal border-b border-[#0A0A0A] pb-0.5 sm:pb-1">
            Filmed with
          </span>
          <span className="font-script text-2xl sm:text-3xl md:text-4xl lg:text-[42px] text-[#0A0A0A] font-normal tracking-wide">
            Intention
          </span>
        </div>
      </div>
    </section>
  );
}
