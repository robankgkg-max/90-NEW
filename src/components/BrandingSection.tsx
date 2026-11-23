import React from "react";

export function BrandingSection() {
  return (
    <section
      id="branding"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0A] py-24 sm:py-32 md:py-40 px-6 overflow-hidden flex flex-col items-center justify-center select-none"
    >
      {/* Editorial lockup container */}
      <div className="relative z-10 max-w-4xl w-full mx-auto flex flex-col items-center text-center">
        {/* Top row: EST 2016 joined in exact vertical position (center emblem removed) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 h-13 sm:h-16 md:h-20 mb-6 sm:mb-8 md:mb-10">
          <span className="font-sans text-[11px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.42em] uppercase text-[#111111] font-medium">
            EST
          </span>
          <span className="font-sans text-[11px] sm:text-xs md:text-sm tracking-[0.35em] sm:tracking-[0.42em] text-[#111111] font-medium">
            2016
          </span>
        </div>

        {/* Main Headline: Exact Hero Wordmark Typography with uppercase FRAME */}
        <h2 className="font-wordmark inline-flex items-start text-[12vw] sm:text-[62px] md:text-[76px] lg:text-[88px] font-light leading-none tracking-[0.005em] whitespace-nowrap text-[#0A0A0A] mb-4 sm:mb-6 md:mb-7">
          <span>90&apos;s FRAME</span>
          <sup className="text-[0.22em] font-medium leading-none tracking-[0.02em] ml-[0.03em] mt-[0.12em] top-0">
            TM
          </sup>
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
