import { useEffect, useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import { Philosophy } from "./components/Philosophy.tsx";
import { Gallery } from "./components/labelknot/Gallery.tsx";
import { FilmCollection } from "./components/film/FilmCollection.tsx";
import { FilmsPage } from "./components/film/FilmsPage.tsx";
import { WeddingStoryPage } from "./components/story/WeddingStoryPage.tsx";
import { RevaZachStoryPage } from "./components/story/RevaZachStoryPage.tsx";
import { TestimonialSection } from "./components/TestimonialSection.tsx";
import { BrandingSection } from "./components/BrandingSection.tsx";
import { AsSeenIn } from "./components/AsSeenIn.tsx";

const SLIDES = [
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791530489/SaveClip.App_632648246_18092819237051532_7974760865679486695_n_m1b73t.jpg",
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618662/SaveClip.App_646041741_17944259484134829_729453406910433037_n_brtevb.jpg",
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_587271515_18085700834051532_6665946415540074906_n_i26efd.jpg",
  "https://res.cloudinary.com/cbi5mcab/image/upload/v1791618663/SaveClip.App_541586472_18076222982051532_4030795883923455753_n_evx4ce.jpg",
];

export function Hero({
  onOpenFilmsPage,
  onOpenStoryPage,
  onOpenStoryTwoPage,
}: {
  onOpenFilmsPage: () => void;
  onOpenStoryPage: () => void;
  onOpenStoryTwoPage: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    SLIDES.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="top" className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
      {/* Slideshow */}
      {SLIDES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="90s FRAME — premium Indian wedding photography"
          crossOrigin="anonymous"
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{
            opacity: i === current ? 1 : 0,
            transition: "opacity 1.2s ease-in-out",
            zIndex: i === current ? 1 : 0,
          }}
          loading={i === 0 ? "eager" : "lazy"}
          onError={() => setCurrent((prev) => (prev + 1) % SLIDES.length)}
        />
      ))}

      {/* Editorial vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/55 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-transparent z-10" />

      {/* Cover anatomy */}
      <div
        className="relative z-10 h-full w-full flex flex-col"
        style={{ color: "var(--milk)" }}
      >
        {/* Top-Right Navigation: Menu Icon on Mobile & Tablet (< 1100px), Full Editorial Nav on Laptop/Desktop (>= 1100px) */}
        <nav
          aria-label="Primary navigation"
          className="absolute top-6 right-6 md:top-8 md:right-12 z-20 flex items-center"
        >
          {/* Mobile & Tablet Menu Icon */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="flex min-[1100px]:hidden items-center justify-center p-2 -mr-2 text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <Menu className="w-6 h-6 sm:w-7 sm:h-7 stroke-[1.35]" />
          </button>

          {/* Laptop / Desktop Inline Links (exact existing text size, without Philosophy) */}
          <div className="hidden min-[1100px]:flex items-center gap-5 xl:gap-7">
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-transparent hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("gallery")}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-transparent hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Selected Works
            </button>
            <button
              type="button"
              onClick={onOpenStoryPage}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-white/35 hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Wedding Story I
            </button>
            <button
              type="button"
              onClick={onOpenStoryTwoPage}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-white/35 hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Wedding Story II
            </button>
            <button
              type="button"
              onClick={onOpenFilmsPage}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-white/35 hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Film Section
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("testimonials")}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-transparent hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Stories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("press")}
              className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-white/85 hover:text-white border-b border-transparent hover:border-white pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              As Featured In
            </button>
          </div>
        </nav>

        {/* Masthead — exact 90's Frame™ geometric wordmark */}
        <div className="px-6 md:px-12 pt-[calc(10vh+28px)] md:pt-40 fade-up text-center flex flex-col items-center">
          <h1 className="font-wordmark inline-flex items-start text-[13.5vw] sm:text-[10.5vw] md:text-[7.2vw] lg:text-[5.5rem] xl:text-[6.2rem] font-light leading-none tracking-[0.005em] whitespace-nowrap text-[#FFFFFF] select-none">
            <span>90&apos;s Frame</span>
            <sup className="text-[0.22em] font-medium leading-none tracking-[0.02em] ml-[0.03em] mt-[0.12em] top-0">
              TM
            </sup>
          </h1>
        </div>

        {/* Spacer */}
        <div className="flex-1 min-h-[3vh]" />

        {/* Centered locations at bottom */}
        <div className="px-6 md:px-12 pb-6 md:pb-8 fade-up">
          <div className="text-center">
            <p className="font-display text-base md:text-2xl leading-snug tracking-[0.24em] whitespace-nowrap">
              IND &nbsp;·&nbsp; DUBAI &nbsp;·&nbsp; UK
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Editorial Full-Screen Navigation Drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 min-[1100px]:hidden bg-[#0A0A0A]/96 backdrop-blur-md text-[#FFFFFF] flex flex-col justify-between px-7 sm:px-10 py-7 sm:py-9"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/12 pb-5">
            <span className="font-wordmark inline-flex items-start text-[22px] sm:text-[26px] font-light leading-none tracking-[0.005em] text-white select-none">
              <span>90&apos;s Frame</span>
              <sup className="text-[0.26em] font-medium leading-none tracking-[0.02em] ml-[0.04em] mt-[0.12em] top-0">
                TM
              </sup>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 -mr-2 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6 stroke-[1.35]" />
            </button>
          </div>

          {/* Center Editorial Links (-3px minimal sizing on mobile & tablet, without Philosophy) */}
          <nav className="flex flex-col items-start gap-5 sm:gap-6 my-auto py-8">
            <button
              type="button"
              onClick={() => scrollToSection("top")}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("gallery")}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              Selected Works
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenStoryPage();
              }}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white border-b border-white/40 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              Wedding Story I
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenStoryTwoPage();
              }}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white border-b border-white/40 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              Wedding Story II
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenFilmsPage();
              }}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white border-b border-white/40 pb-1 hover:border-white transition-colors cursor-pointer"
            >
              Film Section
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("testimonials")}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              Stories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("press")}
              className="font-editorial font-light uppercase text-[24px] sm:text-[30px] tracking-[0.04em] text-white/85 hover:text-white transition-colors cursor-pointer"
            >
              As Featured In
            </button>
          </nav>

          {/* Bottom Signature */}
          <div className="border-t border-white/12 pt-5 flex items-center justify-between">
            <span className="font-sans text-[10px] tracking-[0.28em] uppercase text-white/55">
              IND · DUBAI · UK
            </span>
            <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-white/45">
              EST. 2016
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

type AppPage = "home" | "films" | "story" | "story-2";

function getInitialPage(): AppPage {
  if (typeof window === "undefined") return "home";
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === "/films" || path === "/film-section" || hash === "#/films" || hash === "#films") {
    return "films";
  }
  if (
    path === "/story-2" ||
    path === "/photography/reva-zach" ||
    hash === "#/story-2" ||
    hash === "#story-2"
  ) {
    return "story-2";
  }
  if (
    path === "/story" ||
    path.startsWith("/photography/") ||
    hash === "#/story" ||
    hash === "#story"
  ) {
    return "story";
  }
  return "home";
}

export default function App() {
  const [page, setPage] = useState<AppPage>(getInitialPage);

  const navigateTo = useCallback((target: AppPage) => {
    setPage(target);
    try {
      const nextPath =
        target === "films"
          ? "/films"
          : target === "story-2"
            ? "/story-2"
            : target === "story"
              ? "/story"
              : "/";
      if (window.location.pathname !== nextPath) {
        window.history.pushState({ page: target }, "", nextPath);
      }
    } catch {
      // ignore if restricted by sandboxed iframe
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  useEffect(() => {
    const syncFromUrl = () => {
      setPage(getInitialPage());
    };
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);
    return () => {
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("hashchange", syncFromUrl);
    };
  }, []);

  if (page === "films") {
    return (
      <FilmsPage
        onBackHome={() => navigateTo("home")}
        onOpenStoryPage={() => navigateTo("story-2")}
      />
    );
  }

  if (page === "story") {
    return (
      <WeddingStoryPage
        onBackHome={() => navigateTo("home")}
        onOpenFilmsPage={() => navigateTo("films")}
        onOpenStoryTwo={() => navigateTo("story-2")}
      />
    );
  }

  if (page === "story-2") {
    return (
      <RevaZachStoryPage
        onBackHome={() => navigateTo("home")}
        onOpenFilmsPage={() => navigateTo("films")}
        onOpenStoryOne={() => navigateTo("story")}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Hero
        onOpenFilmsPage={() => navigateTo("films")}
        onOpenStoryPage={() => navigateTo("story")}
        onOpenStoryTwoPage={() => navigateTo("story-2")}
      />
      <Philosophy />
      <Gallery
        onOpenStoryPage={() => navigateTo("story")}
        onOpenStoryTwoPage={() => navigateTo("story-2")}
      />
      <FilmCollection onOpenFilmsPage={() => navigateTo("films")} />
      <TestimonialSection />
      <BrandingSection />
      <AsSeenIn />
    </div>
  );
}
