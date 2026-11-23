import React from "react";

const INSTAGRAM_URL =
  "https://www.instagram.com/90sframe__?utm_source=ig_web_button_share_sheet&lqvp=ZDNlZDc0MzIxNw==";

export interface InstagramPhotoItem {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

// Six curated wedding photographs — replace any `src` here to swap a grid image cleanly
export const INSTAGRAM_PHOTOS: [
  InstagramPhotoItem,
  InstagramPhotoItem,
  InstagramPhotoItem,
  InstagramPhotoItem,
  InstagramPhotoItem,
  InstagramPhotoItem,
] = [
  {
    id: "photo-1",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg",
    alt: "90s Frames bridal portrait in crimson and gold",
    objectPosition: "50% 22%",
  },
  {
    id: "photo-2",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_682117137_18100818932051532_82501271114918916_n_apyckk.jpg",
    alt: "90s Frames wedding portrait in warm champagne sunlight",
    objectPosition: "50% 24%",
  },
  {
    id: "photo-3",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_632648246_18092819237051532_7974760865679486695_n_m1b73t.jpg",
    alt: "90s Frames wedding ceremony beneath rose petals and golden light",
    objectPosition: "50% 28%",
  },
  {
    id: "photo-4",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530494/SaveClip.App_655225516_18072272105560922_1543333015940641887_n_mpbjew.jpg",
    alt: "90s Frames intimate bridal portrait with heirloom jewelry",
    objectPosition: "50% 24%",
  },
  {
    id: "photo-5",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg",
    alt: "90s Frames luminous bridal veil in natural daylight",
    objectPosition: "50% 22%",
  },
  {
    id: "photo-6",
    src: "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_536178175_18370959979194905_1446308312635802891_n_rvm4ao.jpg",
    alt: "90s Frames warm candlelit wedding preparation",
    objectPosition: "50% 26%",
  },
];

type GridCell =
  | { kind: "photo"; photo: InstagramPhotoItem }
  | { kind: "text"; id: string; title: string; description: string };

// 3 rows x 9 cells: 6 photo cells and 3 alternating editorial text cells
const GRID_CELLS: GridCell[] = [
  // Row 1
  { kind: "photo", photo: INSTAGRAM_PHOTOS[0] },
  {
    kind: "text",
    id: "every-frame",
    title: "Every Frame",
    description: "A moment that will outlive the day itself — held still, held forever.",
  },
  { kind: "photo", photo: INSTAGRAM_PHOTOS[1] },
  // Row 2
  {
    kind: "text",
    id: "where-love-lives",
    title: "Where Love Lives",
    description: "In the glance before the vows. In the quiet after the chaos.",
  },
  { kind: "photo", photo: INSTAGRAM_PHOTOS[2] },
  { kind: "photo", photo: INSTAGRAM_PHOTOS[3] },
  // Row 3
  { kind: "photo", photo: INSTAGRAM_PHOTOS[4] },
  { kind: "photo", photo: INSTAGRAM_PHOTOS[5] },
  {
    kind: "text",
    id: "rare-frames",
    title: "Rare Frames",
    description: "Photographs your children will hold and still feel something.",
  },
];

function InstagramRingIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="w-10 h-10 sm:w-12 sm:h-12 mx-auto block"
    >
      <defs>
        <linearGradient
          id="ig-ring-gradient"
          x1="12%"
          y1="88%"
          x2="88%"
          y2="12%"
        >
          <stop offset="0%" stopColor="#FEDA75" />
          <stop offset="28%" stopColor="#FA7E1E" />
          <stop offset="56%" stopColor="#D62976" />
          <stop offset="82%" stopColor="#962FBF" />
          <stop offset="100%" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>

      {/* Outer thin multicolor rounded-square frame */}
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="11"
        fill="none"
        stroke="url(#ig-ring-gradient)"
        strokeWidth="2.2"
      />

      {/* Inner recognizable Instagram camera mark */}
      <rect
        x="11.5"
        y="11.5"
        width="25"
        height="25"
        rx="6.8"
        fill="none"
        stroke="url(#ig-ring-gradient)"
        strokeWidth="2.1"
      />
      <circle
        cx="24"
        cy="24"
        r="5.6"
        fill="none"
        stroke="url(#ig-ring-gradient)"
        strokeWidth="2.1"
      />
      <circle cx="30.8" cy="17.2" r="1.45" fill="url(#ig-ring-gradient)" />
    </svg>
  );
}

export function InstagramSection() {
  return (
    <section
      id="instagram"
      aria-labelledby="instagram-heading"
      className="w-full bg-[#FDFAF6] text-[#4E0000] py-14 sm:py-20 md:py-24 overflow-x-hidden"
    >
      <div className="w-full max-w-[820px] mx-auto px-[10px] sm:px-6">
        {/* Centered Editorial Header */}
        <header className="text-center mb-8 sm:mb-11">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow 90s Frames on Instagram"
            className="inline-block focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4E0000]/60 focus-visible:outline-offset-4"
          >
            <InstagramRingIcon />
          </a>

          <p className="mt-3.5 sm:mt-4 font-display text-[9.5px] sm:text-[11px] tracking-[0.28em] sm:tracking-[0.34em] uppercase text-[#4E0000]/55">
            FOLLOW US ON INSTAGRAM
          </p>

          <h2
            id="instagram-heading"
            className="mt-2 sm:mt-2.5 font-masthead font-normal text-[#4E0000] text-[34px] sm:text-[46px] md:text-[52px] leading-[1.1] tracking-[0.01em]"
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4E0000]/60 focus-visible:outline-offset-4"
            >
              90s Frames
            </a>
          </h2>

          <p className="mt-2.5 sm:mt-3 font-display italic font-normal text-[#4E0000]/60 text-[13.5px] sm:text-[15.5px] md:text-[16.5px] leading-[1.45]">
            Captured in the Moment. Remembered Forever.
          </p>

          <div
            aria-hidden="true"
            className="mt-5 sm:mt-6 w-9 sm:w-11 h-[1px] bg-[#4E0000]/25 mx-auto"
          />
        </header>

        {/* Compact Edge-to-Edge 3x3 Editorial Grid (6 Photos + 3 Text Panels) */}
        <div className="grid grid-cols-3 gap-[4px] sm:gap-[6px]">
          {GRID_CELLS.map((cell) => {
            if (cell.kind === "photo") {
              return (
                <div
                  key={cell.photo.id}
                  className="relative aspect-square w-full overflow-hidden bg-[#F5EFE6]"
                >
                  <img
                    src={cell.photo.src}
                    alt={cell.photo.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    style={{
                      objectPosition: cell.photo.objectPosition ?? "50% 25%",
                    }}
                    className="w-full h-full object-cover block"
                  />
                </div>
              );
            }

            return (
              <div
                key={cell.id}
                className="aspect-square w-full bg-[#F5EFE6] border border-[#4E0000]/14 flex flex-col justify-center items-start text-left p-2 min-[400px]:p-2.5 sm:p-5 md:p-7 overflow-hidden"
              >
                <h3 className="font-display italic font-medium text-[#4E0000] text-[11px] min-[400px]:text-[12.5px] sm:text-[17px] md:text-[20px] leading-[1.18]">
                  {cell.title}
                </h3>
                <p className="mt-1 sm:mt-2.5 font-display italic font-normal text-[#4E0000]/65 text-[9px] min-[400px]:text-[10.5px] sm:text-[13.5px] md:text-[15px] leading-[1.28] sm:leading-[1.48]">
                  {cell.description}
                </p>
                <span
                  aria-hidden="true"
                  className="mt-1.5 sm:mt-3.5 block w-4 sm:w-6 h-[1px] bg-[#4E0000]/30 shrink-0"
                />
              </div>
            );
          })}
        </div>

        {/* Centered Rectangular Instagram Link Button */}
        <div className="mt-8 sm:mt-11 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-transparent border border-[#4E0000]/35 hover:border-[#4E0000]/75 rounded-none px-6 py-2.5 sm:px-10 sm:py-3.5 font-display text-[9.5px] sm:text-[11.5px] tracking-[0.24em] sm:tracking-[0.3em] uppercase text-[#4E0000] transition-colors duration-200 whitespace-nowrap focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#4E0000]/60 focus-visible:outline-offset-4"
          >
            FOLLOW ON INSTAGRAM
          </a>
        </div>

        {/* Subtle Divider & Editorial Colophon Footer */}
        <footer className="mt-9 sm:mt-12 pt-5 sm:pt-6 border-t border-[#4E0000]/12">
          <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:items-center sm:justify-between font-display text-[9.5px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#4E0000]/55 text-center sm:text-left">
            <span>&copy; 90s Frames &middot; MMXXVI</span>
            <span>Photographed across India &middot; Worldwide</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
