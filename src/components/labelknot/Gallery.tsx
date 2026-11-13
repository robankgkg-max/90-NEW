import { useState, useEffect, useRef } from "react";

// 24 unique wedding portfolio images curated tonally:
// Warm Gold & Champagne -> Sacred Crimson & Rose -> Soft Daylight Neutrals ->
// Fine-Art Monochrome -> Deep Emerald & Cool Twilight Ocean -> Golden Sunset Finale.

export const GALLERY_IMAGES = [
  // Phase 1: Luminous Warm Gold, Champagne & Soft Daylight
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_682117137_18100818932051532_82501271114918916_n_apyckk.jpg", // 0: Luminous champagne sunlight & white marble
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg", // 1: Luminous bridal veil in daylight
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_587271515_18085700834051532_6665946415540074906_n_i26efd.jpg", // 2: Palace florals and warm ivory
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_632648246_18092819237051532_7974760865679486695_n_m1b73t.jpg", // 3: Rose petals & golden confetti vows
  // [4: Interstitial - Pure Bliss]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_659157232_18370678381163540_4981756466289784067_n_bblrfh.jpg", // 5: Sunset pillars & warm architectural glow
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_584402441_18085700930051532_5469778593455009691_n_atfeae.jpg", // 6: Champagne floral mandap portrait
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_629810452_18092656958051532_4086002264840058429_n_wx2iyv.jpg", // 7: Haldi marigold joyful golden glow
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_476771928_18057097388051532_4815103551200357126_n_qgt5rm.jpg", // 8: Golden hour stroll with flowing veil

  // Phase 2: Warm Amber into Sacred Crimson, Vermillion & Rose Rituals
  // [9: Interstitial - Golden Hour]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg", // 10: Rich crimson & gold bridal lehenga
  // [11: Interstitial - Deep Promise]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530494/SaveClip.App_655225516_18072272105560922_1543333015940641887_n_mpbjew.jpg", // 12: Ruby jewelry & intimate portrait detail
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_682343631_18100818980051532_651495144061608480_n_exire0.jpg", // 13: Amber lanterns evening celebration
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_536178175_18370959979194905_1446308312635802891_n_rvm4ao.jpg", // 14: Candlelit warm earthen bridal preparations
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_670434094_18099583265051532_6260582873733206962_n_bxumkj.jpg", // 15: Deep night ceremony & fairy lights
  // [16: Interstitial - Soft Smiles]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_655067125_18097380287490205_1228138623719848547_n_ewj5bf.jpg", // 17: Muted warm courtyard stone & quiet bride

  // Phase 3: Soft Neutrals into Deep Shadows & Timeless Black and White Elegance
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_655221706_18066917405317663_8681492170389806903_n_i2eaox.jpg", // 18: Soft neutral couple glance
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_482892634_18059694896051532_2865967810498506561_n_vvgjpl.jpg", // 19: Ivory & silver modern reception
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041923_18094097555029531_274722007664879048_n_qglouw.jpg", // 20: Soft neutral overcast slate & greenery
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_481961255_18058809998051532_8853448781837818096_n_t7ekoj.jpg", // 21: Classic fine-grain monochrome portrait
  // [22: Interstitial - Just Us]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_473937558_18054746999051532_5488758224033619568_n_mrdhpb.jpg", // 23: Timeless monochrome stolen glance
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_534241926_18074875448051532_2167000237927142710_n_xxuaul.jpg", // 24: Emotional monochrome holding hands
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_652770075_18095493143037880_1360462484436504111_n_ne91rk.jpg", // 25: Deep shadow corridor candid
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541160778_18075933560051532_8566422457726393378_n_g1rtjr.jpg", // 26: Moody noir bridal silhouette

  // Phase 4: Quiet Noir into Deep Emerald Forest, Ocean Waters & Cool Twilight
  // [27: Interstitial - First Touch]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618665/SaveClip.App_652769734_18083088554578893_5811308157775306843_n_lng3rx.jpg", // 28: Deep emerald foliage garden vows
  // [29: Interstitial - Warm Hearts]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041923_18094097555029531_274722007664879048_n_qglouw.jpg", // 30: Serene cool water reflections
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_482892634_18059694896051532_2865967810498506561_n_vvgjpl.jpg", // 31: Soft pearl twilight reception
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_655221706_18066917405317663_8681492170389806903_n_i2eaox.jpg", // 32: Intimate evening whisper
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618661/SaveClip.App_656041312_18087858016969696_5253803630083893982_n_ns9w43.jpg", // 33: Twilight breeze veil portrait
  // [34: Interstitial - Sweet Tears]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_587271515_18085700834051532_6665946415540074906_n_i26efd.jpg", // 35: Warm ivory ambient light returning

  // Phase 5: Return to Golden Sunset, Royal Vows & Forever Celebration
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_632648246_18092819237051532_7974760865679486695_n_m1b73t.jpg", // 36: Rose petals & golden celebration
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_659157232_18370678381163540_4981756466289784067_n_bblrfh.jpg", // 37: Sunset archways & grand golden glow
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_646041741_17944259484134829_729453406910433037_n_brtevb.jpg", // 38: Ocean blue horizon deck vows
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_682117137_18100818932051532_82501271114918916_n_apyckk.jpg", // 39: Radiant champagne marble architecture
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_629810452_18092656958051532_4086002264840058429_n_wx2iyv.jpg", // 40: Joyful golden marigolds
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618664/SaveClip.App_476771928_18057097388051532_4815103551200357126_n_qgt5rm.jpg", // 41: Golden hour embrace
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_584402441_18085700930051532_5469778593455009691_n_atfeae.jpg", // 42: Champagne florals & mandap
  // [42: Interstitial - Always Yours]
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg", // 43: Heirloom crimson & gold vows
  // [44: Interstitial - Forever Now]
];

type Cell =
  | { kind: "img"; src: string; photoIndex: number }
  | { kind: "text"; line: string };

const INTERSTITIALS: Record<number, string> = {
  4: "Pure Bliss",
  9: "Golden Hour",
  11: "Deep Promise",
  16: "Soft Smiles",
  22: "Just Us",
  27: "First Touch",
  29: "Warm Hearts",
  34: "Sweet Tears",
  42: "Always Yours",
  44: "Forever Now",
};

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  let imgIndex = 0;
  let pIdx = 0;

  for (let i = 0; i < 45; i++) {
    if (INTERSTITIALS[i]) {
      cells.push({ kind: "text", line: INTERSTITIALS[i] });
    } else {
      cells.push({
        kind: "img",
        src: GALLERY_IMAGES[imgIndex % GALLERY_IMAGES.length],
        photoIndex: pIdx++,
      });
      imgIndex++;
    }
  }

  return cells;
}

function getPosition(i: number): string {
  const m = i % 9;
  if (m === 0) return "center 20%";
  if (m === 1) return "center 50%";
  if (m === 2) return "center 30%";
  if (m === 3) return "center 70%";
  if (m === 5) return "center 15%";
  if (m === 6) return "center 40%";
  if (m === 8) return "center 60%";
  return "center center";
}

export function Gallery() {
  const cells = buildCells();
  const photoList = cells
    .filter((c): c is { kind: "img"; src: string; photoIndex: number } => c.kind === "img")
    .map((c) => c.src);
  const [lightbox, setLightbox] = useState<{ open: boolean; index: number }>({ open: false, index: 0 });

  const closeLightbox = () => setLightbox((l) => ({ ...l, open: false }));
  const next = () => setLightbox((l) => ({ ...l, index: (l.index + 1) % photoList.length }));
  const prev = () => setLightbox((l) => ({ ...l, index: (l.index - 1 + photoList.length) % photoList.length }));

  // Preload neighbours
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

  // Touch swipe handling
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
      className="relative pt-32 md:pt-44 pb-[2px] bg-[#FAF7F0]"
      style={{ backgroundColor: "#FAF7F0" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 mb-14 md:mb-20 text-center">
        <h2
          className="font-vogue font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[52px] mx-auto max-w-4xl uppercase tracking-[0.035em] leading-[1.1] text-[#080808]"
          style={{ color: "#080808" }}
        >
          The Frames That Felt Like Breathing
        </h2>
        <p
          className="font-display italic mt-6 mx-auto max-w-2xl text-lg md:text-2xl text-[#080808]/80"
          style={{ color: "rgba(8, 8, 8, 0.8)" }}
        >
          Everything the eye almost missed — we were already watching before it happened.
        </p>
      </div>

      {/* Full bleed 3 col grid */}
      <div className="grid grid-cols-3 gap-[2px] bg-[#FAF7F0]">
        {cells.map((c, i) =>
          c.kind === "img" ? (
            <figure
              key={i}
              onClick={() => setLightbox({ open: true, index: c.photoIndex ?? photoList.indexOf(c.src) })}
              className="relative overflow-hidden group bg-[#FAF7F0] aspect-[4/5] cursor-pointer"
              style={{ cursor: "pointer" }}
            >
              <img
                src={c.src}
                alt={`90s Frame wedding portfolio frame ${i + 1}`}
                loading={i < 6 ? "eager" : "lazy"}
                style={{ objectPosition: getPosition(i) }}
                className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
              />
            </figure>
          ) : (
            <div
              key={i}
              className="aspect-[4/5] flex items-center justify-center select-none bg-[#FAF7F0]"
              style={{ backgroundColor: "#FAF7F0" }}
            >
              <p
                className="text-[21px] sm:text-[22px] md:text-[clamp(1.5rem,3.8vw,2.35rem)] text-center px-[8%] select-none text-[#080808]"
                style={{
                  fontFamily: '"Bodoni Moda", Didot, "Didot LT STD", Georgia, serif',
                  fontStyle: "italic",
                  lineHeight: 1.25,
                  color: "#080808",
                }}
              >
                {c.line}
              </p>
            </div>
          ),
        )}
      </div>

      {/* Fullscreen Lightbox Overlay */}
      {lightbox.open && (
        <div
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            animation: "lbFade 0.3s ease",
          }}
        >
          {/* Main Lightbox Image */}
          <img
            key={lightbox.index}
            src={photoList[lightbox.index]}
            alt={`90s Frame wedding portfolio fullscreen preview ${lightbox.index + 1}`}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "94vw",
              maxHeight: "88vh",
              objectFit: "contain",
              display: "block",
              animation: "lbFade 0.35s ease",
              userSelect: "none",
            }}
          />

          {/* Close (X): top-right, top: 20px; right: 20px, 44px circle (40px on mobile) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            aria-label="Close fullscreen view"
            className="fixed top-5 right-5 w-10 h-10 md:w-11 md:h-11 z-[1010] flex items-center justify-center rounded-full text-white cursor-pointer transition-colors duration-300 hover:bg-white/[0.22]"
            style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
          >
            <svg
              width="18"
              height="18"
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

          {/* Previous: vertically centred on the left, left: 16px, 48px circle (left: 8px, 40px on mobile) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="fixed top-1/2 -translate-y-1/2 left-2 md:left-4 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-white cursor-pointer transition-colors duration-300 hover:bg-white/[0.22]"
            style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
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

          {/* Next: vertically centred on the right, right: 16px, 48px circle (right: 8px, 40px on mobile) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="fixed top-1/2 -translate-y-1/2 right-2 md:right-4 w-10 h-10 md:w-12 md:h-12 z-[1010] flex items-center justify-center rounded-full text-white cursor-pointer transition-colors duration-300 hover:bg-white/[0.22]"
            style={{
              background: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.28)",
            }}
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

