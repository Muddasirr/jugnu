"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

type HeroSlide = {
  image: string;
  /** Which side the text sits on (desktop); the photo's subject should be on the other side. */
  align: "left" | "right";
  /** object-position for the photo on desktop / mobile */
  position: string;
  mobilePosition: string;
  eyebrow: string;
  headline?: string;
  quote?: { text: string; source: string };
  tagline?: string;
  ctas: { label: string; href: string }[];
};

const SLIDE_DURATION_MS = 9000;

const slides: HeroSlide[] = [
  {
    image: "/heroes/banner-1.png",
    align: "right",
    position: "left center",
    mobilePosition: "8% center",
    eyebrow: "The Jugnu Project",
    headline: "Pakistan's Digital Domestic Violence Resource Center",
    tagline:
      "Creating safe spaces for survivors of family and domestic violence across Pakistan.",
    ctas: [
      { label: "Get Help", href: "/gethelp" },
      { label: "Explore Resources", href: "/resources" },
    ],
  },
  {
    image: "/heroes/banner-8.png",
    align: "right",
    position: "30% 30%",
    mobilePosition: "40% 20%",
    eyebrow: "Did you know?",
    quote: {
      text: "90% of women have experienced domestic violence in Pakistan",
      source: "NCHR Policy Brief, 2023",
    },
    ctas: [
      { label: "Get Help", href: "/gethelp" },
      { label: "Know the Numbers", href: "/know-the-numbers" },
    ],
  },
  {
    image: "/heroes/banner-6.png",
    align: "left",
    position: "center",
    mobilePosition: "60% center",
    eyebrow: "Legal Support",
    headline: "Marriage should not be a life sentence.",
    tagline:
      "Experiencing domestic violence? Find confidential, trauma-informed and legal resources and legal guidance",
    ctas: [
      { label: "Get Help", href: "/gethelp" },
      { label: "Legal Updates", href: "/legal-update" },
    ],
  },
  {
    image: "/heroes/banner-9.png",
    align: "left",
    position: "center",
    mobilePosition: "35% center",
    eyebrow: "Financial Independence",
    quote: {
      text: "Over 82% of women in Pakistan are unbanked, with limited access to financial resources",
      source: "Strive Women, 2024",
    },
    headline: "You deserve to control your own money.",
    tagline:
      "Use our resources and attend our financial literacy trainings to create the financially secure life you deserve.",
    ctas: [
      { label: "Financial Literacy Training", href: "/training" },
      { label: "Resources", href: "/resources" },
    ],
  },
  {
    image: "/heroes/banner-5.jpg",
    align: "right",
    position: "30% 35%",
    mobilePosition: "35% 30%",
    eyebrow: "Healing & Safety",
    headline: "You and your children deserve to be safe and happy.",
    tagline:
      "Access trauma-informed resources to help you heal and rebuild your life.",
    ctas: [
      { label: "Get Help", href: "/gethelp" },
      { label: "Explore Resources", href: "/resources" },
    ],
  },
];

export const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goTo = (index: number) =>
    setCurrentSlide((index + slides.length) % slides.length);
  const next = () => goTo(currentSlide + 1);
  const prev = () => goTo(currentSlide - 1);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const active = slides[currentSlide];
  const alignRight = active.align === "right";

  return (
    <section
      className="relative h-[640px] sm:h-[600px] lg:h-[640px] overflow-hidden bg-black text-white"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Photos */}
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-1000 ${isActive ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!isActive}
          >
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover object-[var(--pos-m)] md:object-[var(--pos)]"
              style={
                {
                  "--pos": slide.position,
                  "--pos-m": slide.mobilePosition,
                  animation: isActive
                    ? `hero-zoom ${SLIDE_DURATION_MS + 1000}ms ease-out forwards`
                    : undefined,
                } as React.CSSProperties
              }
            />
          </div>
        );
      })}

      {/* Overlays: bottom fade on mobile, side fade toward the text on desktop */}
      <div className="absolute inset-0 bg-black/25" />
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/60 to-black/10 md:hidden" />
      <div
        className={`absolute inset-0 hidden md:block ${alignRight
          ? "bg-linear-to-l from-black/90 via-black/70 via-45% to-transparent"
          : "bg-linear-to-r from-black/90 via-black/70 via-45% to-transparent"
          }`}
      />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col justify-end md:justify-center pb-24 md:pb-16">
        <div
          key={currentSlide}
          className={`hero-content-in w-full max-w-xl lg:max-w-2xl ${alignRight ? "md:ml-auto" : ""}`}
        >
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-white/90 mb-4 md:mb-5">
            <span className="h-[2px] w-8 bg-[#AC1514]" aria-hidden />
            {active.eyebrow}
          </p>

          <div>
            {active.quote && (
              <blockquote className={active.headline ? "mb-5 md:mb-6 pb-5 md:pb-6 border-b border-white/20" : ""}>
                <p className={`font-extrabold leading-tight drop-shadow-md ${active.headline ? "text-xl sm:text-2xl lg:text-3xl" : "text-[28px] sm:text-4xl lg:text-5xl"}`}>
                  <span className="text-[#E8413F]">&ldquo;</span>
                  {active.quote.text}
                  <span className="text-[#E8413F]">&rdquo;</span>{" "}
                  <cite className="not-italic font-medium text-white/70 text-xs sm:text-sm align-middle whitespace-nowrap">
                    &mdash; {active.quote.source}
                  </cite>
                </p>
              </blockquote>
            )}

            {active.headline && (
              <h1
                className={`font-extrabold leading-[1.1] drop-shadow-md ${active.quote ? "text-2xl sm:text-3xl lg:text-4xl" : "text-[32px] sm:text-5xl lg:text-6xl"}`}
              >
                {active.headline}
              </h1>
            )}

            {active.tagline && (
              <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-lg">
                {active.tagline}
              </p>
            )}
          </div>

          <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
            {active.ctas.map((cta, i) => (
              <Link
                key={cta.href}
                href={cta.href}
                className={`px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors ${i === 0
                  ? "bg-[#AC1514] text-white hover:bg-[#8e1010]"
                  : "border border-white/70 text-white hover:bg-white hover:text-black"
                  }`}
              >
                {cta.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="absolute bottom-0 inset-x-0 z-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-8 md:pb-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((_, index) => {
              const isActive = index === currentSlide;
              return (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`relative h-1.5 rounded-full overflow-hidden transition-all duration-300 ${isActive ? "w-10 bg-white/30" : "w-4 bg-white/50 hover:bg-white/80"}`}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={isActive}
                >
                  {isActive && (
                    <span
                      key={currentSlide}
                      className="absolute inset-0 bg-[#AC1514] origin-left"
                      style={{
                        animation: `hero-progress ${SLIDE_DURATION_MS}ms linear forwards`,
                        animationPlayState: isPaused ? "paused" : "running",
                      }}
                      onAnimationEnd={next}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/50 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
