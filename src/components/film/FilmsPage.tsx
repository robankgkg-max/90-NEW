import { useState, useEffect } from "react";
import { ArrowLeft, X } from "lucide-react";
import { CinemaVideoPlayer } from "./CinemaVideoPlayer.tsx";

export type FilmStyleCategory = "Classic Storytelling" | "New Age Modern";

export interface ArchiveFilm {
  id: string;
  youtubeId: string;
  poster: string;
  style: FilmStyleCategory;
  location: string;
  title: string;
  story: string;
}

export const ARCHIVE_FILMS: ArchiveFilm[] = [
  {
    id: "arshad-raniya",
    youtubeId: "BBQo8FYLrVo",
    poster: "https://img.youtube.com/vi/BBQo8FYLrVo/maxresdefault.jpg",
    style: "New Age Modern",
    location: "Kerala",
    title: "Arshad and Raniya, Kerala",
    story:
      "Fast heartbeats, warm night lights, and a celebration that never stood still. Arshad and Raniya’s Kerala wedding felt less like a schedule and more like running headfirst into forever.",
  },
  {
    id: "akshay-shruthi",
    youtubeId: "4qDQ-gkU1Js",
    poster: "https://img.youtube.com/vi/4qDQ-gkU1Js/maxresdefault.jpg",
    style: "Classic Storytelling",
    location: "Destination",
    title: "Akshay and Shruthi",
    story:
      "Some people don’t just cross paths — they arrive right on time. Watching Akshay and Shruthi together felt like seeing two souls finally recognize home.",
  },
  {
    id: "kanchana-arjun",
    youtubeId: "gZhYDHwG7mA",
    poster: "https://img.youtube.com/vi/gZhYDHwG7mA/maxresdefault.jpg",
    style: "Classic Storytelling",
    location: "Kerala",
    title: "Kanchana and Arjun",
    story:
      "Quiet rituals, soft morning light, and the kind of calm you only feel when everything is right. This was the day Kanchana and Arjun’s forever quietly began.",
  },
  {
    id: "zeeshan-simran",
    youtubeId: "SCQnB6SQpyM",
    poster: "https://img.youtube.com/vi/SCQnB6SQpyM/maxresdefault.jpg",
    style: "New Age Modern",
    location: "Goa",
    title: "Zeeshan and Simran, Goa",
    story:
      "Salt in the air, golden-hour laughter, and an energy that lit up every corner of Goa. Zeeshan and Simran turned a coastal weekend into a story etched in warmth.",
  },
  {
    id: "gloria-nate",
    youtubeId: "FUL9j9Zaz_k",
    poster: "https://img.youtube.com/vi/FUL9j9Zaz_k/maxresdefault.jpg",
    style: "Classic Storytelling",
    location: "Dubai",
    title: "Gloria and Nate, Dubai",
    story:
      "Built around words written from the heart, Gloria and Nate’s Dubai celebration carried a rare stillness. Every vow and quiet tear felt like a love letter coming alive.",
  },
  {
    id: "sana-zaid",
    youtubeId: "z1DfFkJHp3I",
    poster: "https://img.youtube.com/vi/z1DfFkJHp3I/maxresdefault.jpg",
    style: "Classic Storytelling",
    location: "Family Film",
    title: "Sana and Zaid",
    story:
      "Before it was a celebration for two, it was a love held close by everyone who raised them. Sana and Zaid’s days were full of warm embraces, proud eyes, and home.",
  },
  {
    id: "antony-lauraine",
    youtubeId: "Uj0-PKhE8-o",
    poster: "https://img.youtube.com/vi/Uj0-PKhE8-o/maxresdefault.jpg",
    style: "New Age Modern",
    location: "Kochi",
    title: "Antony and Lauraine, Kochi",
    story:
      "Sunlit vows, soft coastal breezes, and an easy joy that filled every room in Kochi. Antony and Lauraine made timeless elegance feel completely effortless.",
  },
  {
    id: "jaseel-duby",
    youtubeId: "eo1xffzOptI",
    poster: "https://img.youtube.com/vi/eo1xffzOptI/maxresdefault.jpg",
    style: "Classic Storytelling",
    location: "Wayanad",
    title: "Jaseel and Duby, Wayanad",
    story:
      "Wrapped in the quiet hills of Wayanad, Jaseel and Duby’s story unfolded without rush. Every frame held onto the stillness of a promise sealed in love.",
  },
  {
    id: "farhan-afra",
    youtubeId: "WyXWGsF9GiA",
    poster: "https://img.youtube.com/vi/WyXWGsF9GiA/maxresdefault.jpg",
    style: "New Age Modern",
    location: "Wedding Film",
    title: "Farhan and Afra",
    story:
      "Like two skies drifting into the same horizon, Farhan and Afra brought a dreamy softness to every frame — unhurried, poetic, and quietly unforgettable.",
  },
];

interface FilmsPageProps {
  onBackHome: () => void;
  onOpenStoryPage?: () => void;
}

export function FilmsPage({ onBackHome, onOpenStoryPage }: FilmsPageProps) {
  const [playingFilmId, setPlayingFilmId] = useState<string | null>(null);
  const [theaterFilm, setTheaterFilm] = useState<ArchiveFilm | null>(null);
  const [activeFilter, setActiveFilter] = useState<"All" | FilmStyleCategory>("All");

  const filteredFilms =
    activeFilter === "All"
      ? ARCHIVE_FILMS
      : ARCHIVE_FILMS.filter((film) => film.style === activeFilter);

  const togglePlay = (filmId: string) => {
    setPlayingFilmId((prev) => (prev === filmId ? null : filmId));
  };

  const openTheater = (film: ArchiveFilm) => {
    setPlayingFilmId(null);
    setTheaterFilm(film);
  };

  // Close theater lightbox on Escape key and lock scroll while open
  useEffect(() => {
    if (!theaterFilm) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTheaterFilm(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [theaterFilm]);

  return (
    <div className="min-h-screen w-full bg-[#EFE9E1] text-[#111111] selection:bg-[#111111] selection:text-[#EFE9E1]">
      {/* Minimal Editorial Top Navigation Bar */}
      <header className="w-full border-b border-[#111111]/10">
        <div className="max-w-[1440px] mx-auto px-7 sm:px-8 lg:px-12 py-6 sm:py-7 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            aria-label="Return to 90's Frame home"
            className="font-wordmark inline-flex items-start text-[20px] sm:text-[24px] font-light leading-none tracking-[0.005em] text-[#0E0E0E] cursor-pointer select-none"
          >
            <span>90&apos;s Frame</span>
            <sup className="text-[0.26em] font-medium leading-none tracking-[0.02em] ml-[0.04em] mt-[0.12em] top-0">
              TM
            </sup>
          </button>

          <div className="flex items-center gap-5">
            {onOpenStoryPage && (
              <button
                type="button"
                onClick={onOpenStoryPage}
                className="font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/70 hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
              >
                Wedding Story
              </button>
            )}
            <span className="hidden sm:inline font-sans text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#111111]/50 whitespace-nowrap">
              {String(filteredFilms.length).padStart(2, "0")} Films
            </span>
          </div>
        </div>
      </header>

      {/* Editorial Section Masthead & Subtle Category Tabs */}
      <div className="max-w-[1440px] mx-auto px-7 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-9 sm:pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#111111]/10 pb-7 sm:pb-8">
          <div>
            <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#111111]/55 mb-2.5">
              Film Section
            </p>
            <h1 className="font-editorial font-light text-3xl sm:text-4xl lg:text-[44px] leading-[1.05] tracking-[0.02em] text-[#0E0E0E] uppercase">
              Stories in Motion
            </h1>
          </div>

          {/* Clean Hairline Filter Tabs (zero pills) */}
          <nav aria-label="Filter wedding films" className="flex flex-wrap items-center gap-6 sm:gap-8">
            {(["All", "Classic Storytelling", "New Age Modern"] as const).map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setPlayingFilmId(null);
                    setActiveFilter(tab);
                  }}
                  className={`pb-1 font-sans text-[10.5px] sm:text-[11px] tracking-[0.2em] uppercase transition-colors cursor-pointer border-b ${
                    isActive
                      ? "text-[#0E0E0E] border-[#0E0E0E] font-medium"
                      : "text-[#111111]/55 border-transparent hover:text-[#111111]/90"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Editorial Film Archive Grid — 4 columns on desktop, 2 on tablet, 1 on mobile */}
      <main className="max-w-[1440px] mx-auto px-7 sm:px-8 lg:px-12 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 xl:gap-x-7 gap-y-12 sm:gap-y-14 lg:gap-y-16">
          {filteredFilms.map((film) => (
            <article key={film.id} className="flex flex-col text-left">
              {/* Crisp 16:9 Editorial Video Frame with Exact Glassmorphism Controls */}
              <CinemaVideoPlayer
                id={film.id}
                youtubeId={film.youtubeId}
                poster={film.poster}
                title={`${film.title} — 90's Frame Wedding Film`}
                isPlaying={playingFilmId === film.id}
                onTogglePlay={() => togglePlay(film.id)}
                variant="editorial"
                onExpand={() => openTheater(film)}
              />

              {/* Subtle Category & Location Line */}
              <p className="mt-3.5 font-sans text-[11px] sm:text-[11.5px] tracking-[0.015em] text-[#1A1A1A]/75 leading-snug">
                {film.style} <span className="mx-1">•</span> {film.location}
              </p>

              {/* Couple & Film Title */}
              <h2 className="mt-1.5 font-display font-normal text-[23px] sm:text-[22px] xl:text-[24px] leading-[1.2] tracking-[0.005em] text-[#0E0E0E]">
                {film.title}
              </h2>

              {/* Concise Vibe-Matched Editorial Story Blurb */}
              <p className="mt-2.5 font-display font-semibold text-[14px] sm:text-[13.5px] xl:text-[14px] leading-[1.52] text-[#1A1A1A]/88">
                {film.story}
              </p>
            </article>
          ))}
        </div>
      </main>

      {/* Clean Minimal Editorial Footer */}
      <footer className="w-full border-t border-[#111111]/10">
        <div className="max-w-[1440px] mx-auto px-7 sm:px-8 lg:px-12 py-10 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#111111]/60">
            IND · DUBAI · UK
          </span>
          <p className="font-editorial italic text-base sm:text-lg text-[#111111]/80 tracking-wide">
            More than films. A feeling.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#111111]/75 hover:text-[#111111] transition-colors cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>
      </footer>

      {/* Theater Lightbox Modal (preserves exact custom glassmorphic controls at full cinema scale) */}
      {theaterFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={theaterFilm.title}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 lg:p-12"
          onClick={() => setTheaterFilm(null)}
        >
          <button
            type="button"
            onClick={() => setTheaterFilm(null)}
            aria-label="Close theater view"
            className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div
            className="w-full max-w-[1080px] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full bg-[#111111] p-[3px] shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
              <CinemaVideoPlayer
                id={theaterFilm.id}
                youtubeId={theaterFilm.youtubeId}
                poster={theaterFilm.poster}
                title={`${theaterFilm.title} — 90's Frame Wedding Film`}
                isPlaying={true}
                onTogglePlay={() => {}}
                variant="theater"
              />
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[#EFE9E1]">
              <h3 className="font-display text-2xl sm:text-3xl font-normal">
                {theaterFilm.title}
              </h3>
              <span className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#EFE9E1]/65">
                {theaterFilm.style} • {theaterFilm.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
