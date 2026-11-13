import React from "react";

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
    quote: `“Honestly I just wanted nice photos.

Then the album came and there was one of my dad on the steps outside the hall. We were doing our couple photos and he stopped to watch us. Just a small smile on his face.

I didn’t even know one of the team got that. But the second I saw his face, I knew exactly what he meant. I teared up, happy tears.

Showed my mom and she went quiet.

Photos like this are the reason we open the album again and again. Thank you 90s Frame for the whole experience.”`,
    couple: "DUBY & JAZEEL",
    details: "DESTINATION WEDDING · MMXXV",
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

Best decision I made. Thank you 90s Frame.”`,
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
    quote:
      "“Every frame looks like a still from a classic cinema romance. The colors, the grain, the rhythm of the edit — it is pure poetry. They gave us back the most magical weekend of our lives.”",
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
  index: number;
}

export function TestimonialCard({ data, index }: TestimonialCardProps) {
  const paragraphs = data.quote.split(/\n\n+/);
  const isLongQuote = data.quote.length > 260;

  return (
    <div
      className={`relative w-full bg-[#000000] text-white py-8 sm:py-12 lg:py-16 px-0.5 sm:px-2 lg:px-4 flex items-center justify-center overflow-hidden select-none ${
        index > 0 ? "border-t border-neutral-900/60" : ""
      }`}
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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
              loading="lazy"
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

interface TestimonialSectionProps {
  items?: TestimonialData[];
}

export function TestimonialSection({ items = TESTIMONIALS }: TestimonialSectionProps) {
  return (
    <section id="testimonials" className="w-full bg-[#000000]">
      {items.map((item, idx) => (
        <TestimonialCard key={item.id} data={item} index={idx} />
      ))}
    </section>
  );
}
