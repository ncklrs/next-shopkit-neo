"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { StarIcon, ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from "@/components/icons";

/**
 * Testimonials Module - Neobrutalism Style
 * Customer testimonials with bold borders, hard shadows, and accent colors
 */

// ═══════════════════════════════════════════════════════════════════════════
// NEOBRUTALISM COLORS
// ═══════════════════════════════════════════════════════════════════════════

const colors = {
  yellow: "#FFE566",
  coral: "#FF6B6B",
  violet: "#9B8CFF",
  cyan: "#00D4FF",
  cream: "#FFF9F0",
  gray: "#F5F5F5",
  black: "#000000",
  white: "#FFFFFF",
};

const accentColors = [colors.yellow, colors.coral, colors.violet, colors.cyan];

// ═══════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════

function getBackgroundStyle(backgroundColor?: string): React.CSSProperties | undefined {
  if (!backgroundColor) return undefined;

  const colorMap: Record<string, string> = {
    white: colors.white,
    default: colors.white,
    gray: colors.gray,
    secondary: colors.cream,
    cream: colors.cream,
    primary: colors.gray,
    tertiary: colors.gray,
    dark: colors.black,
    transparent: "transparent",
    yellow: colors.yellow,
    coral: colors.coral,
    violet: colors.violet,
    cyan: colors.cyan,
  };

  const mappedColor = colorMap[backgroundColor.toLowerCase()];
  return mappedColor ? { backgroundColor: mappedColor } : { backgroundColor };
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════════

export interface Testimonial {
  id?: string;
  _key?: string;
  content: string;
  rating: number;
  author: {
    name: string;
    role: string;
    company?: string;
    avatar?: string;
    initials?: string;
  };
  companyLogo?: string;
  featured?: boolean;
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  isDarkBackground?: boolean;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  size?: "default" | "large" | "featured";
  className?: string;
  accentColor?: string;
}

interface TestimonialsGridProps {
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
  backgroundColor?: string;
  className?: string;
}

interface TestimonialsCarouselProps {
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplaySpeed?: number;
  backgroundColor?: string;
  className?: string;
}

interface TestimonialsFeaturedProps {
  title: string;
  subtitle?: string;
  featured: Testimonial;
  supporting: Testimonial[];
  backgroundColor?: string;
  className?: string;
}

interface TestimonialsCarouselLargeProps {
  title: string;
  subtitle?: string;
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplaySpeed?: number;
  backgroundColor?: string;
  className?: string;
}

// ═══════════════════════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

const SectionHeader = ({
  title,
  subtitle,
  className = "",
  isDarkBackground = false,
}: SectionHeaderProps) => (
  <div className={`text-center mb-12 ${className}`}>
    <h2
      className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight mb-4"
      style={{ color: isDarkBackground ? colors.white : colors.black }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className="text-lg max-w-2xl mx-auto mb-6"
        style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
      >
        {subtitle}
      </p>
    )}
    {/* Decorative underline */}
    <div className="flex justify-center gap-2">
      {accentColors.map((color, i) => (
        <div
          key={i}
          className="w-10 h-2 border-[2px] border-black"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  </div>
);

const StarRating = ({ rating, className = "" }: { rating: number; className?: string }) => (
  <div className={`flex gap-1 ${className}`} aria-label={`Rating: ${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <div
        key={i}
        className="w-6 h-6 flex items-center justify-center border-[2px] border-black"
        style={{
          backgroundColor: i < rating ? colors.yellow : colors.gray,
        }}
      >
        <StarIcon
          className="w-4 h-4"
          style={{ color: colors.black }}
          aria-hidden="true"
        />
      </div>
    ))}
  </div>
);

const Avatar = ({
  src,
  alt,
  initials,
  size = "default",
  accentColor = colors.yellow,
}: {
  src?: string;
  alt: string;
  initials?: string;
  size?: "default" | "large";
  accentColor?: string;
}) => {
  const sizeClasses = {
    default: "w-14 h-14 text-base",
    large: "w-18 h-18 text-xl",
  };

  if (src) {
    return (
      <div className="relative">
        <img
          src={src}
          alt={alt}
          className={`${sizeClasses[size]} object-cover border-[3px] border-black shadow-[3px_3px_0_0_#000]`}
        />
        {/* Corner accent */}
        <div
          className="absolute -top-1 -left-1 w-3 h-3 border-[1px] border-black"
          style={{ backgroundColor: accentColor }}
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} flex items-center justify-center font-black uppercase border-[3px] border-black shadow-[3px_3px_0_0_#000]`}
      style={{ backgroundColor: accentColor, color: colors.black }}
      aria-label={alt || "User"}
    >
      {initials || (alt ? alt.charAt(0).toUpperCase() : "?")}
    </div>
  );
};

const TestimonialCard = ({
  testimonial,
  size = "default",
  className = "",
  accentColor = colors.yellow,
}: TestimonialCardProps) => {
  const isLarge = size === "large";
  const isFeatured = size === "featured";

  return (
    <div
      className={`relative bg-white p-6 md:p-8 border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all ${className}`}
    >
      {/* Accent bar at top */}
      <div
        className="absolute top-0 left-0 right-0 h-2 border-b-[3px] border-black"
        style={{ backgroundColor: accentColor }}
      />

      {/* Quote Icon for large/featured */}
      {(isLarge || isFeatured) && (
        <div
          className="w-12 h-12 flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0_0_#000] mb-6"
          style={{ backgroundColor: colors.violet }}
        >
          <QuoteIcon className="w-6 h-6 text-black" aria-hidden="true" />
        </div>
      )}

      {/* Star Rating */}
      <StarRating rating={testimonial.rating} className="mb-6" />

      {/* Content */}
      <blockquote
        className={`font-medium leading-relaxed mb-6 ${isLarge ? "text-xl md:text-2xl" : "text-lg"}`}
        style={{ color: colors.black }}
      >
        "{testimonial.content}"
      </blockquote>

      {/* Author Info */}
      <div className="flex items-center gap-4 pt-4 border-t-[3px] border-black">
        <Avatar
          src={testimonial.author.avatar}
          alt={testimonial.author.name}
          initials={testimonial.author.initials}
          size={isLarge ? "large" : "default"}
          accentColor={accentColor}
        />
        <div className="flex-1">
          <div
            className="font-black uppercase tracking-tight"
            style={{ color: colors.black }}
          >
            {testimonial.author.name}
          </div>
          <div
            className="text-sm font-medium"
            style={{ color: "rgba(0,0,0,0.6)" }}
          >
            {testimonial.author.role}
            {testimonial.author.company && ` @ ${testimonial.author.company}`}
          </div>
        </div>
        {testimonial.companyLogo && (
          <img
            src={testimonial.companyLogo}
            alt={`${testimonial.author.company} logo`}
            className="h-8 w-auto opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
          />
        )}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// CAROUSEL CONTROLS
// ═══════════════════════════════════════════════════════════════════════════

interface CarouselControlsProps {
  currentIndex: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  showDots?: boolean;
  onDotClick?: (index: number) => void;
  className?: string;
}

const CarouselControls = ({
  currentIndex,
  total,
  onPrevious,
  onNext,
  showDots = true,
  onDotClick,
  className = "",
}: CarouselControlsProps) => (
  <div className={`flex items-center justify-center gap-6 ${className}`}>
    {/* Navigation Arrows */}
    <div className="flex gap-3">
      <button
        onClick={onPrevious}
        className="w-12 h-12 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
        aria-label="Previous testimonial"
        disabled={total <= 1}
      >
        <ChevronLeftIcon className="w-6 h-6 text-black" />
      </button>
      <button
        onClick={onNext}
        className="w-12 h-12 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
        aria-label="Next testimonial"
        disabled={total <= 1}
      >
        <ChevronRightIcon className="w-6 h-6 text-black" />
      </button>
    </div>

    {/* Dot Indicators */}
    {showDots && total > 1 && (
      <div className="flex gap-2" role="tablist" aria-label="Testimonial indicators">
        {Array.from({ length: total }).map((_, index) => {
          const isActive = index === currentIndex;
          const dotColor = accentColors[index % accentColors.length];
          return (
            <button
              key={index}
              onClick={() => onDotClick?.(index)}
              className={`h-3 border-[2px] border-black transition-all ${
                isActive ? "w-8" : "w-3 hover:scale-110"
              }`}
              style={{ backgroundColor: isActive ? dotColor : colors.gray }}
              aria-label={`Go to testimonial ${index + 1}`}
              aria-selected={isActive}
              role="tab"
            />
          );
        })}
      </div>
    )}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS GRID
// ═══════════════════════════════════════════════════════════════════════════

export const TestimonialsGrid = ({
  title,
  subtitle,
  testimonials: rawTestimonials,
  backgroundColor,
  className = "",
}: TestimonialsGridProps) => {
  const testimonials = rawTestimonials ?? [];
  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`py-16 md:py-24 px-6 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="container mx-auto">
        <SectionHeader title={title} subtitle={subtitle} isDarkBackground={isDarkBackground} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial._key || index}
              testimonial={testimonial}
              accentColor={accentColors[index % accentColors.length]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS CAROUSEL
// ═══════════════════════════════════════════════════════════════════════════

export const TestimonialsCarousel = ({
  title,
  subtitle,
  testimonials: rawTestimonials,
  autoplay = false,
  autoplaySpeed = 5000,
  backgroundColor,
  className = "",
}: TestimonialsCarouselProps) => {
  const testimonials = rawTestimonials ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDarkBackground = backgroundColor === "dark";

  const goToNext = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const goToPrevious = useCallback(() => {
    if (testimonials.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  const goToIndex = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  useEffect(() => {
    if (!autoplay || isPaused || testimonials.length <= 1) return;
    const interval = setInterval(goToNext, autoplaySpeed);
    return () => clearInterval(interval);
  }, [autoplay, isPaused, autoplaySpeed, goToNext, testimonials.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
  };

  const getVisibleCount = () => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  };

  const [visibleCount, setVisibleCount] = useState(getVisibleCount());

  useEffect(() => {
    const handleResize = () => setVisibleCount(getVisibleCount());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section
      className={`py-16 md:py-24 px-6 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto">
        <SectionHeader title={title} subtitle={subtitle} isDarkBackground={isDarkBackground} />

        <div
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleTestimonials.map((testimonial, index) => (
              <div
                key={testimonial._key || index}
                className="transition-all duration-500 ease-in-out"
              >
                <TestimonialCard
                  testimonial={testimonial}
                  accentColor={accentColors[(currentIndex + index) % accentColors.length]}
                />
              </div>
            ))}
          </div>
        </div>

        <CarouselControls
          currentIndex={currentIndex}
          total={testimonials.length}
          onPrevious={goToPrevious}
          onNext={goToNext}
          onDotClick={goToIndex}
          className="mt-12"
        />
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS FEATURED
// ═══════════════════════════════════════════════════════════════════════════

export const TestimonialsFeatured = ({
  title,
  subtitle,
  featured,
  supporting: rawSupporting,
  backgroundColor,
  className = "",
}: TestimonialsFeaturedProps) => {
  const supporting = rawSupporting ?? [];
  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`py-16 md:py-24 px-6 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="container mx-auto">
        <SectionHeader title={title} subtitle={subtitle} isDarkBackground={isDarkBackground} />

        <div className="space-y-8">
          {/* Featured Testimonial */}
          {featured && (
            <div className="max-w-4xl mx-auto">
              <TestimonialCard
                testimonial={featured}
                size="featured"
                accentColor={colors.coral}
              />
            </div>
          )}

          {/* Supporting Testimonials */}
          {supporting.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supporting.map((testimonial, index) => (
                <TestimonialCard
                  key={testimonial._key || index}
                  testimonial={testimonial}
                  accentColor={accentColors[index % accentColors.length]}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS CAROUSEL LARGE
// ═══════════════════════════════════════════════════════════════════════════

export const TestimonialsCarouselLarge = ({
  title,
  subtitle,
  testimonials: rawTestimonials,
  autoplay = false,
  autoplaySpeed = 6000,
  backgroundColor,
  className = "",
}: TestimonialsCarouselLargeProps) => {
  const testimonials = rawTestimonials ?? [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isDarkBackground = backgroundColor === "dark";

  const goToNext = useCallback(() => {
    if (isTransitioning || testimonials.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [testimonials.length, isTransitioning]);

  const goToPrevious = useCallback(() => {
    if (isTransitioning || testimonials.length === 0) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [testimonials.length, isTransitioning]);

  const goToIndex = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrentIndex(index);
      setTimeout(() => setIsTransitioning(false), 500);
    },
    [isTransitioning]
  );

  useEffect(() => {
    if (!autoplay || isPaused || testimonials.length <= 1) return;
    const interval = setInterval(goToNext, autoplaySpeed);
    return () => clearInterval(interval);
  }, [autoplay, isPaused, autoplaySpeed, goToNext, testimonials.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const swipeDistance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious();
      if (e.key === "ArrowRight") goToNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious]);

  const currentTestimonial = testimonials[currentIndex];

  if (!currentTestimonial) {
    return (
      <section
        className={`py-16 md:py-24 px-6 ${className}`}
        style={getBackgroundStyle(backgroundColor)}
      >
        <div className="container mx-auto">
          <SectionHeader title={title} subtitle={subtitle} isDarkBackground={isDarkBackground} />
          <p
            className="text-center font-medium"
            style={{ color: isDarkBackground ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)" }}
          >
            No testimonials available
          </p>
        </div>
      </section>
    );
  }

  const currentAccentColor = accentColors[currentIndex % accentColors.length];

  return (
    <section
      className={`py-16 md:py-24 px-6 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto">
        <SectionHeader title={title} subtitle={subtitle} isDarkBackground={isDarkBackground} />

        <div
          className="relative max-w-5xl mx-auto"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Navigation Arrows - Absolute positioned on sides */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all z-10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-[-1rem] disabled:hover:translate-y-[-50%] disabled:hover:shadow-[4px_4px_0_0_#000]"
            aria-label="Previous testimonial"
            disabled={testimonials.length <= 1 || isTransitioning}
            style={{ transform: "translate(-1rem, -50%)" }}
          >
            <ChevronLeftIcon className="w-7 h-7 text-black" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all z-10 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-[1rem] disabled:hover:translate-y-[-50%] disabled:hover:shadow-[4px_4px_0_0_#000]"
            aria-label="Next testimonial"
            disabled={testimonials.length <= 1 || isTransitioning}
            style={{ transform: "translate(1rem, -50%)" }}
          >
            <ChevronRightIcon className="w-7 h-7 text-black" />
          </button>

          {/* Testimonial Card */}
          <div
            key={currentTestimonial.id || currentTestimonial._key || currentIndex}
            className={`transition-opacity duration-500 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            <TestimonialCard
              testimonial={currentTestimonial}
              size="large"
              accentColor={currentAccentColor}
            />
          </div>
        </div>

        {/* Dot Indicators */}
        {testimonials.length > 1 && (
          <div className="flex justify-center gap-2 mt-12" role="tablist" aria-label="Testimonial indicators">
            {testimonials.map((_, index) => {
              const isActive = index === currentIndex;
              const dotColor = accentColors[index % accentColors.length];
              return (
                <button
                  key={index}
                  onClick={() => goToIndex(index)}
                  disabled={isTransitioning}
                  className={`h-3 border-[2px] border-black transition-all ${
                    isActive ? "w-8" : "w-3 hover:scale-110"
                  }`}
                  style={{ backgroundColor: isActive ? dotColor : colors.gray }}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-selected={isActive}
                  role="tab"
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default {
  Grid: TestimonialsGrid,
  Carousel: TestimonialsCarousel,
  Featured: TestimonialsFeatured,
  CarouselLarge: TestimonialsCarouselLarge,
};
