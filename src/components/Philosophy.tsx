import React from "react";

// Replaceable photography sources from the 90s FRAME archive
export const PHILOSOPHY_PHOTOS = {
  // Primary portrait (left portrait on desktop, upper-left portrait on mobile & tablet)
  primaryPortrait:
    "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_584402441_18085700930051532_5469778593455009691_n_atfeae.jpg",
  // Secondary portrait photograph (right tall portrait on desktop)
  secondaryDesktopPortrait:
    "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg",
  // Secondary photograph (overlapping lower-right frame on mobile & tablet)
  secondaryMobileLandscape:
    "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg",
};

const BODY_PARAGRAPHS = [
  "India’s weddings are woven with traditions, gestures and emotions that carry generations of meaning. We believe they deserve to be seen with the same reverence, yet through a perspective that feels distinctly our own.",
  "At 90s FRAME, we bring together the richness of Indian wedding heritage and a contemporary approach to photography and filmmaking. From the intimacy of age-old rituals to the spontaneity of moments unfolding around them, we look beyond the expected to create imagery that feels considered, honest and visually compelling.",
  "Never letting trends overshadow what matters, we create work that honours where you come from while reflecting who you are. Because tradition deserves more than documentation. It deserves an exceptional point of view.",
];

// Subtle handmade warm cotton-paper texture for desktop photo backing layers
const PAPER_SWATCH_STYLE: React.CSSProperties = {
  backgroundColor: "#DDD1BF",
  backgroundImage:
    "radial-gradient(rgba(120, 96, 68, 0.14) 0.75px, transparent 0.75px), linear-gradient(135deg, rgba(255, 250, 242, 0.42) 0%, rgba(196, 178, 152, 0.28) 100%)",
  backgroundSize: "6px 6px, 100% 100%",
};

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-label="Our Philosophy"
      className="relative w-full bg-[#FFFFFF] text-[#0A0A0A] overflow-x-clip selection:bg-[#0A0A0A] selection:text-[#FFFFFF]"
    >
      {/* ═══════════════════════════════════════════════════════════════════
          MOBILE & TABLET EDITORIAL COMPOSITION (< 1100px)
          Staggered diagonal typography + layered dual-photo editorial stage
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="block min-[1100px]:hidden mx-auto w-full max-w-[540px] sm:max-w-[620px] md:max-w-[740px] lg:max-w-[820px] px-6 sm:px-10 md:px-14 py-16 sm:py-22 md:py-28">
        {/* Top brand identifier & crisp horizontal rule */}
        <div className="flex items-center gap-8 sm:gap-12 md:gap-16 mb-10 sm:mb-12 md:mb-14">
          <span className="font-sans text-[11px] sm:text-[12.5px] md:text-[13.5px] tracking-[0.26em] uppercase text-[#0A0A0A] font-medium whitespace-nowrap shrink-0">
            90S FRAME
          </span>
          <div
            aria-hidden="true"
            className="h-[1px] flex-1 bg-[#0A0A0A]/85"
          />
        </div>

        {/* Staggered Diagonal Editorial Heading */}
        <h2 className="w-full text-[#0A0A0A] mb-10 sm:mb-12 md:mb-14">
          {/* Upper-left block */}
          <span className="block text-left font-editorial font-light uppercase text-[clamp(34px,9.6vw,46px)] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[1.02] tracking-[0.02em]">
            HONOURING
          </span>
          <span className="block text-left font-editorial font-light uppercase text-[clamp(34px,9.6vw,46px)] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[1.02] tracking-[0.02em]">
            TRADITION
          </span>

          {/* Diagonal Snell Roundhand bridge */}
          <span className="block text-center font-chancery font-normal lowercase text-[clamp(44px,12.2vw,60px)] sm:text-[66px] md:text-[76px] lg:text-[86px] leading-[1.08] tracking-[0.01em] my-1 sm:my-1.5 md:my-2 pr-[4%]">
            through a
          </span>

          {/* Lower-right block */}
          <span className="block text-right font-editorial font-light uppercase text-[clamp(34px,9.6vw,46px)] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[1.02] tracking-[0.02em]">
            MODERN
          </span>
          <span className="block text-right font-editorial font-light uppercase text-[clamp(34px,9.6vw,46px)] sm:text-[52px] md:text-[60px] lg:text-[68px] leading-[1.02] tracking-[0.02em]">
            APPROACH.
          </span>
        </h2>

        {/* Layered Dual-Photo Editorial Stage */}
        <div className="relative w-full">
          {/* Primary Portrait Photograph (Upper-Left) */}
          <figure className="relative z-0 w-[68%] sm:w-[66%] md:w-[64%] aspect-[4/4.65] border border-[#0A0A0A]/85 bg-[#F4F1EC] overflow-hidden">
            <img
              src={PHILOSOPHY_PHOTOS.primaryPortrait}
              alt="Indian bridal portrait captured by 90s FRAME"
              crossOrigin="anonymous"
              loading="lazy"
              className="w-full h-full object-cover object-[center_35%]"
            />
          </figure>

          {/* Secondary Landscape Photograph (Overlapping Lower-Right) */}
          <figure className="relative z-10 ml-auto -mt-[29%] sm:-mt-[28%] md:-mt-[27%] w-[64%] sm:w-[62%] md:w-[60%] aspect-[3/2] border border-[#0A0A0A]/90 bg-[#F4F1EC] overflow-hidden">
            <img
              src={PHILOSOPHY_PHOTOS.secondaryMobileLandscape}
              alt="Editorial wedding couple moment captured by 90s FRAME"
              crossOrigin="anonymous"
              loading="lazy"
              className="w-full h-full object-cover object-[center_20%]"
            />
          </figure>
        </div>

        {/* Fine Short Editorial Divider */}
        <div
          aria-hidden="true"
          className="w-11 sm:w-14 md:w-16 h-[1.25px] bg-[#0A0A0A] mt-10 sm:mt-12 md:mt-14 mb-6 sm:mb-8"
        />

        {/* Body Copy */}
        <div className="space-y-5 sm:space-y-6 md:space-y-7 max-w-[580px] md:max-w-[660px] text-left">
          {BODY_PARAGRAPHS.map((paragraph, index) => (
            <p
              key={index}
              className="font-display font-medium text-[18px] sm:text-[20px] md:text-[22px] leading-[1.6] text-[#141414]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════
          DESKTOP ASYMMETRIC THREE-COLUMN EDITORIAL COMPOSITION (>= 1100px)
          4px outer margins on left & right photos; editorial heading & copy
          contained harmoniously within the vertical frame of both portraits
         ═══════════════════════════════════════════════════════════════════ */}
      <div className="hidden min-[1100px]:block mx-auto w-full max-w-[1920px] px-[4px] py-20 xl:py-28">
        <div className="grid grid-cols-[26%_1fr_26%] xl:grid-cols-[25.5%_1fr_25.5%] items-start">
          {/* Left Column: Tall Portrait Photograph flush to 4px left margin, top aligned with the heading hairline */}
          <div className="relative mt-[clamp(90px,8.2vw,136px)]">
            {/* Subtle Warm Paper Texture Backing Layer (Upper Inner Corner) */}
            <div
              aria-hidden="true"
              style={PAPER_SWATCH_STYLE}
              className="absolute -top-4 -right-3.5 xl:-top-5 xl:-right-4 w-[44%] h-[40%] border border-[#0A0A0A]/[0.06] pointer-events-none"
            />

            <figure className="relative z-10 w-full aspect-[3/4.15] border border-[#0A0A0A]/15 bg-[#F4F1EC] overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.08)]">
              <img
                src={PHILOSOPHY_PHOTOS.primaryPortrait}
                alt="Indian bridal portrait captured by 90s FRAME"
                crossOrigin="anonymous"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </figure>
          </div>

          {/* Center Column: Two-Line Magazine Display Heading + Verbatim Body Copy */}
          <div className="px-8 xl:px-14 2xl:px-16 flex flex-col items-start justify-start text-left">
            <h2 className="text-[#0A0A0A] w-full">
              <span className="block font-editorial font-light uppercase text-[clamp(24px,2.55vw,44px)] leading-[1.12] tracking-[0.025em] whitespace-nowrap">
                HONOURING TRADITION
              </span>
              <span className="block leading-[1.12] mt-0.5 whitespace-nowrap">
                <span className="font-chancery font-normal lowercase text-[clamp(30px,3.15vw,55px)] tracking-[0.01em] mr-[0.26em]">
                  through a
                </span>
                <span className="font-editorial font-light uppercase text-[clamp(24px,2.55vw,44px)] tracking-[0.025em]">
                  MODERN APPROACH.
                </span>
              </span>
            </h2>

            {/* Fine Short Horizontal Hairline Rule */}
            <div
              aria-hidden="true"
              className="w-12 h-[1px] bg-[#0A0A0A]/45 my-5 xl:my-7"
            />

            {/* Clean Editorial Body Copy — balanced neatly within the vertical bounds of the photos */}
            <div className="space-y-4 xl:space-y-5 max-w-[540px] 2xl:max-w-[590px]">
              {BODY_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-display font-medium text-[16px] xl:text-[18px] 2xl:text-[19px] leading-[1.64] text-[#171717]/90"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Right Column: Tall Portrait Photograph flush to 4px right margin */}
          <div className="relative">
            {/* Subtle Warm Paper Texture Backing Layer (Lower Inner Corner) */}
            <div
              aria-hidden="true"
              style={PAPER_SWATCH_STYLE}
              className="absolute -bottom-4 -left-3.5 xl:-bottom-5 xl:-left-4 w-[46%] h-[38%] border border-[#0A0A0A]/[0.06] pointer-events-none"
            />

            <figure className="relative z-10 w-full aspect-[3/4.15] border border-[#0A0A0A]/15 bg-[#F4F1EC] overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.08)]">
              <img
                src={PHILOSOPHY_PHOTOS.secondaryDesktopPortrait}
                alt="Editorial Indian wedding couple captured by 90s FRAME"
                crossOrigin="anonymous"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
