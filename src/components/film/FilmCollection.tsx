import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CinemaVideoPlayer } from "./CinemaVideoPlayer.tsx";

interface FilmItem {
  id: string;
  chapter: string;
  title: string[];
  mobileTitle?: string[];
  caption: string;
  couple: string;
  category: string;
  poster: string;
  youtubeId: string;
  videoUrl: string;
}

const FILMS: FilmItem[] = [
  {
    id: "film-01",
    chapter: "01",
    title: ["LOVE & VIBES", "STILL IN MOTION."],
    mobileTitle: ["LOVE & VIBES", "STILL IN MOTION."],
    caption: "Some moments always find their way back.",
    couple: "AKSHAY & SHRUTHI",
    category: "DESTINATION WEDDING",
    poster: "https://img.youtube.com/vi/4qDQ-gkU1Js/maxresdefault.jpg",
    youtubeId: "4qDQ-gkU1Js",
    videoUrl: "https://www.youtube.com/watch?v=4qDQ-gkU1Js",
  },
  {
    id: "film-02",
    chapter: "02",
    title: ["BACK TO THE WAY", "IT FELT."],
    caption:
      "The day may pass, but every time you press play, you’ll feel it all over again.",
    couple: "JASEEL & DUBY",
    category: "WAYANAD / 2024",
    poster: "https://img.youtube.com/vi/eo1xffzOptI/maxresdefault.jpg",
    youtubeId: "eo1xffzOptI",
    videoUrl: "https://www.youtube.com/watch?v=eo1xffzOptI",
  },
  {
    id: "film-03",
    chapter: "03",
    title: ["SOME DAY, THEY'LL BE", "THE MEMORIES."],
    caption:
      "“Years from now, when the day feels impossibly far away, let this bring you home.”",
    couple: "ASHLEY & SIMON",
    category: "LONDON · CINEMATIC LOVE FILM & PROPOSAL",
    poster: "https://img.youtube.com/vi/WyXWGsF9GiA/maxresdefault.jpg",
    youtubeId: "WyXWGsF9GiA",
    videoUrl: "https://www.youtube.com/watch?v=WyXWGsF9GiA",
  },
];

interface FilmCollectionProps {
  onOpenFilmsPage?: () => void;
}

export function FilmCollection({ onOpenFilmsPage }: FilmCollectionProps) {
  const [playingFilmId, setPlayingFilmId] = useState<string | null>(null);

  const togglePlay = (filmId: string) => {
    setPlayingFilmId((prev) => (prev === filmId ? null : filmId));
  };

  return (
    <section
      id="films"
      className="relative w-full bg-[#FAF7F0] text-[#080808] pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-28 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 selection:bg-[#080808] selection:text-[#FAF7F0]"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Top Sub-Header Bar */}
        <div className="w-full flex items-center pb-8 sm:pb-12 border-b border-[#080808]/15">
          <div className="w-full overflow-hidden flex items-center justify-center select-none">
            <span className="w-full font-sans text-[10px] sm:text-[11px] tracking-[0.26em] text-[#080808]/40 whitespace-nowrap overflow-hidden text-center">
              {"—".repeat(220)}
            </span>
          </div>
        </div>

        {/* Opening Editorial Masthead */}
        <div className="pt-10 sm:pt-14 md:pt-16 pb-8 sm:pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Big Headline & Editorial Stance */}
          <div className="lg:col-span-8 flex flex-col">
            <p className="font-sans text-[9.5px] sm:text-[11px] tracking-[0.28em] uppercase text-[#080808]/70 mb-4 sm:mb-6">
              EVERY FRAME, A MEMORY
            </p>
            <h2 className="font-vogue text-[7.5vw] sm:text-[5.5vw] md:text-[4.2vw] lg:text-[48px] xl:text-[56px] leading-[1.04] tracking-[0.025em] font-normal text-[#080808] uppercase">
              WE CAPTURE IT AS IT HAPPENS.
              <br />
              SO YOU CAN FEEL IT FOREVER.
            </h2>
            <p className="mt-5 sm:mt-7 font-editorial italic text-xl sm:text-2xl md:text-[28px] text-[#080808]/85 tracking-wide">
              Wedding stories, preserved in motion.
            </p>
          </div>

          {/* Right Column: Editorial Note & Categories in one line */}
          <div className="lg:col-span-4 flex flex-col justify-start pt-1 sm:pt-2 lg:pt-4">
            <p className="font-sans font-light text-xs sm:text-sm md:text-[14px] leading-[1.8] text-[#080808]/75 max-w-[320px]">
              A collection of real people, real celebrations and the moments that still feel
              alive.
            </p>

            {/* One-line category list placed directly under the subheading with generous spacing */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-6 sm:gap-7 font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#080808]/70">
              <span className="hover:text-[#080808] cursor-pointer transition-colors">LOVE</span>
              <span className="hover:text-[#080808] cursor-pointer transition-colors">PEOPLE</span>
              <span className="hover:text-[#080808] cursor-pointer transition-colors">PLACES</span>
              <button
                type="button"
                onClick={onOpenFilmsPage}
                className="hover:text-[#080808] cursor-pointer transition-colors uppercase tracking-[0.28em]"
              >
                FILMS
              </button>
            </div>
          </div>
        </div>

        {/* Hairline Divider with balanced margin */}
        <div className="w-full h-[1px] bg-[#080808]/15 mb-8 sm:mb-12 lg:mb-16" />

        {/* 3 Alternating Television Presentations */}
        <div className="space-y-24 sm:space-y-32 md:space-y-40">
          {FILMS.map((film, index) => {
            const isEven = index % 2 === 1; // Film 02 is reversed (TV on left, Text on right)
            const isRightAlignedOnMobile = film.id === "film-01" || film.id === "film-03";

            return (
              <div
                key={film.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center"
              >
                {/* Text Content Column */}
                <div
                  className={`flex flex-col ${
                    isEven
                      ? "lg:col-span-5 lg:order-2 lg:pl-6"
                      : "lg:col-span-5 lg:order-1 lg:pr-6"
                  } ${
                    isRightAlignedOnMobile
                      ? "items-end text-right self-end ml-auto lg:items-start lg:text-left lg:self-auto lg:ml-0"
                      : ""
                  }`}
                >
                  {/* Chapter number and fine horizontal rule */}
                  <div
                    className={`flex items-center gap-4 mb-6 sm:mb-8 ${
                      isRightAlignedOnMobile
                        ? "justify-end lg:justify-start"
                        : ""
                    }`}
                  >
                    <span className="font-mono text-xs sm:text-sm text-[#080808]/70 tracking-wider">
                      {film.chapter}
                    </span>
                    <div className="hidden lg:block h-[1px] w-24 sm:w-32 bg-[#080808]/25" />
                  </div>

                  {/* Headline */}
                  <h3 className="font-vogue text-2xl sm:text-3xl md:text-4xl lg:text-[40px] xl:text-[44px] leading-[1.05] tracking-[0.035em] font-normal text-[#080808] uppercase mb-4 sm:mb-6">
                    {film.mobileTitle ? (
                      <>
                        <div className="hidden lg:block">
                          {film.title.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </div>
                        <div className="block lg:hidden">
                          {film.mobileTitle.map((line, i) => (
                            <span key={i} className="block">
                              {line}
                            </span>
                          ))}
                        </div>
                      </>
                    ) : (
                      film.title.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))
                    )}
                  </h3>

                  {/* Caption */}
                  <p
                    className={`font-sans font-light text-sm sm:text-base leading-[1.8] text-[#080808]/80 max-w-md mb-6 sm:mb-8 ${
                      isRightAlignedOnMobile ? "text-right lg:text-left" : ""
                    }`}
                  >
                    {film.caption}
                  </p>

                  {/* Hairline separator dash */}
                  <div className="hidden lg:block w-8 h-[1px] bg-[#080808]/30 mb-5 sm:mb-6" />

                  {/* Metadata */}
                  <div
                    className={`space-y-1 font-sans text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#080808]/65 font-medium ${
                      isRightAlignedOnMobile ? "text-right lg:text-left" : ""
                    }`}
                  >
                    <p>{film.couple}</p>
                    <p>{film.category}</p>
                  </div>
                </div>

                {/* Television Column */}
                <div
                  className={`w-full ${
                    isEven
                      ? "lg:col-span-7 lg:order-1"
                      : "lg:col-span-7 lg:order-2"
                  }`}
                >
                  <CinemaVideoPlayer
                    id={film.id}
                    youtubeId={film.youtubeId}
                    poster={film.poster}
                    title={`${film.couple} Wedding Film`}
                    isPlaying={playingFilmId === film.id}
                    onTogglePlay={() => togglePlay(film.id)}
                    variant="framed"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Film Section Page Entry CTA */}
        {onOpenFilmsPage && (
          <div className="mt-20 sm:mt-28 flex justify-center">
            <button
              type="button"
              onClick={onOpenFilmsPage}
              className="group inline-flex items-center gap-3 pb-2 border-b border-[#080808]/40 hover:border-[#080808] font-sans text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#080808]/85 hover:text-[#080808] transition-colors cursor-pointer"
            >
              <span>Explore All Films</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        )}

        {/* Bottom Section Footer Divider */}
        <div className="w-full h-[1px] bg-[#080808]/15 mt-16 sm:mt-20 mb-8 sm:mb-12" />

        {/* Bottom Editorial Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#080808]/70">
            REAL STORIES
          </span>
          <p className="font-editorial italic text-base sm:text-lg text-[#080808]/85 tracking-wide">
            More than films. A feeling.
          </p>
          <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#080808]/70">
            BY 90S FILM
          </span>
        </div>
      </div>
    </section>
  );
}
