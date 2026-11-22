import React from "react";

const VOGUE_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1776868855/VOGUE_2_-Photoroom_e0bxv3.png";
const WEDDING_SUTRA_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1794589279/Intertwined_Black_WS_Calligraphy_jzvpor.webp";
const NYT_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1795231490/new_york_times_logo_transparent_hq_ln7oxr.webp";
const HINDUSTAN_TIMES_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1795231485/hindustan_times_logo_transparent_hq_ion5ed.webp";
const SABYASACHI_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1795231485/sabyasachi_logo_hq_transparent_incifh.webp";
const TIMES_LOGO =
  "https://res.cloudinary.com/drszur4wl/image/upload/v1776868875/times_of_india-Photoroom_wtd0eu.png";

export function AsSeenIn() {
  return (
    <section
      id="press"
      aria-label="As Featured In"
      className="relative w-full bg-[#FAF7F0] text-[#141210] py-20 sm:py-24 md:py-32 px-6 sm:px-10 md:px-12 overflow-hidden select-none"
    >
      <div className="mx-auto max-w-[1040px]">
        {/* Understated Editorial Heading */}
        <header className="text-center mb-14 sm:mb-16 md:mb-20">
          <h2 className="font-sans text-[11px] sm:text-[12px] font-normal uppercase tracking-[0.36em] sm:tracking-[0.44em] text-[#141210]/65">
            As Featured In
          </h2>
        </header>

        {/* Luxury Publication Gallery: 2x3 on mobile, 3x2 on desktop — zero borders, zero cards, original brand colors */}
        <div className="grid grid-cols-2 md:grid-cols-3 items-center justify-items-center gap-x-8 gap-y-12 sm:gap-x-12 sm:gap-y-16 md:gap-x-16 md:gap-y-20">
          {/* 1. Vogue India (tight optical crop to visible 803x327 mark) */}
          <div className="w-full flex items-center justify-center">
            <div
              className="relative overflow-hidden max-w-full aspect-[803/327] transition-transform duration-500 ease-out hover:scale-[1.03]"
              style={{ height: "clamp(38px, 4.6vw, 56px)" }}
            >
              <img
                src={VOGUE_LOGO}
                alt="Vogue India"
                crossOrigin="anonymous"
                loading="lazy"
                className="absolute max-w-none"
                style={{
                  width: "127.52%",
                  height: "234.86%",
                  left: "-13.57%",
                  top: "-79.20%",
                }}
              />
            </div>
          </div>

          {/* 2. Wedding Sutra (original calligraphy monogram + serif wordmark) */}
          <div className="w-full flex items-center justify-center">
            <div className="flex flex-col items-center justify-center transition-transform duration-500 ease-out hover:scale-[1.03]">
              <div
                className="relative overflow-hidden aspect-[789/385]"
                style={{ height: "clamp(26px, 3.2vw, 38px)" }}
              >
                <img
                  src={WEDDING_SUTRA_LOGO}
                  alt="Wedding Sutra"
                  crossOrigin="anonymous"
                  loading="lazy"
                  className="absolute max-w-none"
                  style={{
                    width: "215.21%",
                    height: "240.52%",
                    left: "-57.67%",
                    top: "-61.56%",
                  }}
                />
              </div>
              <span
                className="font-display text-[#141210] leading-none mt-1.5 whitespace-nowrap"
                style={{
                  fontWeight: 600,
                  fontSize: "clamp(16px, 2vw, 23px)",
                  letterSpacing: "0.04em",
                }}
              >
                Wedding Sutra
              </span>
            </div>
          </div>

          {/* 3. The New York Times (compact stacked 1.23:1 emblem) */}
          <div className="w-full flex items-center justify-center">
            <img
              src={NYT_LOGO}
              alt="The New York Times"
              crossOrigin="anonymous"
              loading="lazy"
              className="object-contain max-w-full w-auto transition-transform duration-500 ease-out hover:scale-[1.03]"
              style={{ height: "clamp(54px, 6.4vw, 78px)" }}
            />
          </div>

          {/* 4. Hindustan Times (original cyan emblem & blackletter masthead) */}
          <div className="w-full flex items-center justify-center">
            <img
              src={HINDUSTAN_TIMES_LOGO}
              alt="Hindustan Times"
              crossOrigin="anonymous"
              loading="lazy"
              className="object-contain max-w-full w-auto transition-transform duration-500 ease-out hover:scale-[1.03]"
              style={{ height: "clamp(50px, 6vw, 72px)" }}
            />
          </div>

          {/* 5. Sabyasachi (wide 4:1 metallic gold wordmark & Royal Bengal Tiger) */}
          <div className="w-full flex items-center justify-center">
            <img
              src={SABYASACHI_LOGO}
              alt="Sabyasachi"
              crossOrigin="anonymous"
              loading="lazy"
              className="object-contain max-w-full w-auto transition-transform duration-500 ease-out hover:scale-[1.03]"
              style={{ height: "clamp(34px, 4.2vw, 52px)" }}
            />
          </div>

          {/* 6. Times of India (tight optical crop to visible 917x473 mark) */}
          <div className="w-full flex items-center justify-center">
            <div
              className="relative overflow-hidden max-w-full aspect-[917/473] transition-transform duration-500 ease-out hover:scale-[1.03]"
              style={{ height: "clamp(44px, 5.2vw, 64px)" }}
            >
              <img
                src={TIMES_LOGO}
                alt="Times of India"
                crossOrigin="anonymous"
                loading="lazy"
                className="absolute max-w-none"
                style={{
                  width: "111.67%",
                  height: "162.37%",
                  left: "-5.67%",
                  top: "-38.69%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
