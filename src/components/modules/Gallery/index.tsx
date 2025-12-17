"use client";

import { useState, useCallback, useEffect, useRef, type CSSProperties } from "react";

// ============================================================================
// Neobrutalism Color Palette
// ============================================================================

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

// ============================================================================
// Shared Utilities
// ============================================================================

function getBackgroundStyle(backgroundColor?: string): CSSProperties | undefined {
  if (!backgroundColor) return undefined;
  const colorMap: Record<string, string> = {
    white: colors.white,
    default: colors.white,
    gray: colors.gray,
    secondary: colors.cream,
    cream: colors.cream,
    primary: colors.gray,
    tertiary: colors.gray,
    transparent: "transparent",
    yellow: colors.yellow,
    coral: colors.coral,
    violet: colors.violet,
    cyan: colors.cyan,
  };
  const mappedColor = colorMap[backgroundColor.toLowerCase()];
  return mappedColor ? { backgroundColor: mappedColor } : { backgroundColor };
}

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
  width?: number;
  height?: number;
  size?: "small" | "medium" | "large";
}

interface BaseGalleryProps {
  images: GalleryImage[];
  spacing?: "sm" | "md" | "lg";
  backgroundColor?: string;
  className?: string;
}

interface GalleryGridProps extends BaseGalleryProps {
  columns?: 2 | 3 | 4;
  showHeader?: boolean;
  heading?: string;
  description?: string;
  enableLightbox?: boolean;
}

interface GalleryMasonryProps extends BaseGalleryProps {
  showHeader?: boolean;
  heading?: string;
  description?: string;
  enableLightbox?: boolean;
}

interface GalleryCarouselProps extends BaseGalleryProps {
  showThumbnails?: boolean;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showHeader?: boolean;
  heading?: string;
  description?: string;
}

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

// ============================================================================
// Lightbox Component
// ============================================================================

const Lightbox = ({ images, currentIndex, onClose, onNext, onPrevious }: LightboxProps) => {
  const currentImage = images[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrevious();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onNext, onPrevious]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black animate-fade-in"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] text-black transition-all"
        aria-label="Close lightbox"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Previous Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrevious();
        }}
        className="absolute left-4 z-10 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
        disabled={currentIndex === 0}
        aria-label="Previous image"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 z-10 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] text-black transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
        disabled={currentIndex === images.length - 1}
        aria-label="Next image"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Image Container */}
      <div
        className="relative max-w-6xl max-h-[85vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-[4px] border-black shadow-[8px_8px_0_0_#000] bg-white">
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            className="max-w-full max-h-[80vh] object-contain"
          />
        </div>
        {currentImage.title && (
          <div
            className="absolute -bottom-4 left-4 px-4 py-2 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
            style={{ backgroundColor: colors.yellow }}
          >
            <p className="text-black text-lg font-black uppercase tracking-tight">
              {currentImage.title}
            </p>
          </div>
        )}
      </div>

      {/* Counter */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
        style={{ backgroundColor: colors.white }}
      >
        <span className="text-black text-lg font-black">
          {currentIndex + 1} / {images.length}
        </span>
      </div>
    </div>
  );
};

// ============================================================================
// Section Header Component
// ============================================================================

const SectionHeader = ({ heading, description }: { heading?: string; description?: string }) => {
  if (!heading && !description) return null;

  return (
    <div className="mb-12 text-center">
      {heading && (
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-black mb-4">
          {heading}
        </h2>
      )}
      {description && (
        <p className="text-lg text-black/70 max-w-2xl mx-auto">
          {description}
        </p>
      )}
      {/* Decorative underline */}
      <div className="mt-6 flex justify-center gap-2">
        {accentColors.map((color, i) => (
          <div
            key={i}
            className="w-12 h-2 border-[2px] border-black"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// GalleryGrid Component
// ============================================================================

export const GalleryGrid = ({
  images,
  columns = 3,
  spacing = "md",
  backgroundColor,
  className = "",
  showHeader = true,
  heading = "Gallery",
  description,
  enableLightbox = true,
}: GalleryGridProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const spacingClasses = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  const gridColumns = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  const openLightbox = useCallback((index: number) => {
    if (enableLightbox) {
      setCurrentImageIndex(index);
      setLightboxOpen(true);
    }
  }, [enableLightbox]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const handleNextImage = useCallback(() => {
    setCurrentImageIndex((prev) => Math.min(prev + 1, images.length - 1));
  }, [images.length]);

  const handlePreviousImage = useCallback(() => {
    setCurrentImageIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};

  return (
    <section className={`py-16 md:py-24 ${className}`} style={style}>
      <div className="container mx-auto px-4">
        {showHeader && <SectionHeader heading={heading} description={description} />}

        <div className={`grid ${gridColumns[columns]} ${spacingClasses[spacing]}`}>
          {images.map((image, index) => {
            const accentColor = accentColors[index % accentColors.length];

            return (
              <div
                key={image.id}
                className="group relative cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                {/* Card with border and shadow */}
                <div className="relative bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
                  {/* Accent color bar at top */}
                  <div
                    className="h-2 w-full"
                    style={{ backgroundColor: accentColor }}
                  />

                  <div className="aspect-square relative overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                    {/* Expand icon */}
                    {enableLightbox && (
                      <div
                        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0_0_#000] opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: colors.white }}
                      >
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M10 3h4v4M14 3l-5 5m-3 5H2v-4m4 4l-5-5" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* Title bar */}
                  {image.title && (
                    <div className="p-4 border-t-[3px] border-black bg-white">
                      <p className="font-bold text-black uppercase tracking-tight truncate">
                        {image.title}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={images}
          currentIndex={currentImageIndex}
          onClose={handleCloseLightbox}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}
    </section>
  );
};

// ============================================================================
// GalleryMasonry Component
// ============================================================================

export const GalleryMasonry = ({
  images,
  spacing = "md",
  backgroundColor,
  className = "",
  showHeader = true,
  heading = "Gallery",
  description,
  enableLightbox = true,
}: GalleryMasonryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const spacingClasses = {
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
  };

  const getSizeClass = (size?: string) => {
    switch (size) {
      case "small":
        return "md:col-span-1 md:row-span-1";
      case "large":
        return "md:col-span-2 md:row-span-2";
      case "medium":
      default:
        return "md:col-span-1 md:row-span-1";
    }
  };

  const openLightbox = useCallback((index: number) => {
    if (enableLightbox) {
      setCurrentImageIndex(index);
      setLightboxOpen(true);
    }
  }, [enableLightbox]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const handleNextImage = useCallback(() => {
    setCurrentImageIndex((prev) => Math.min(prev + 1, images.length - 1));
  }, [images.length]);

  const handlePreviousImage = useCallback(() => {
    setCurrentImageIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};

  return (
    <section className={`py-16 md:py-24 ${className}`} style={style}>
      <div className="container mx-auto px-4">
        {showHeader && <SectionHeader heading={heading} description={description} />}

        <div
          className={`grid grid-cols-1 md:grid-cols-3 auto-rows-[200px] ${spacingClasses[spacing]}`}
        >
          {images.map((image, index) => {
            const accentColor = accentColors[index % accentColors.length];

            return (
              <div
                key={image.id}
                className={`group relative cursor-pointer ${getSizeClass(image.size)}`}
                onClick={() => openLightbox(index)}
              >
                {/* Card with border and shadow */}
                <div className="relative h-full bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                  {/* Corner accent */}
                  <div
                    className="absolute top-0 left-0 w-8 h-8"
                    style={{ backgroundColor: accentColor }}
                  />

                  {/* Title and expand icon */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t-[3px] border-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      {image.title && (
                        <p className="font-bold text-black uppercase tracking-tight truncate">
                          {image.title}
                        </p>
                      )}
                      {enableLightbox && (
                        <div className="flex items-center gap-2 text-black/70">
                          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M10 3h4v4M14 3l-5 5m-3 5H2v-4m4 4l-5-5" />
                          </svg>
                          <span className="text-sm font-bold uppercase">View</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          images={images}
          currentIndex={currentImageIndex}
          onClose={handleCloseLightbox}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}
    </section>
  );
};

// ============================================================================
// GalleryCarousel Component
// ============================================================================

export const GalleryCarousel = ({
  images,
  spacing = "md",
  backgroundColor,
  className = "",
  showThumbnails = true,
  autoPlay = false,
  autoPlayInterval = 5000,
  showHeader = true,
  heading = "Gallery",
  description,
}: GalleryCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goToImage = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(goToNext, autoPlayInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, goToNext, autoPlayInterval]);

  const currentImage = images[currentIndex];
  const currentAccent = accentColors[currentIndex % accentColors.length];
  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};

  return (
    <section className={`py-16 md:py-24 ${className}`} style={style}>
      <div className="container mx-auto px-4">
        {showHeader && <SectionHeader heading={heading} description={description} />}

        {/* Main Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Image Container */}
          <div className="relative bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000]">
            {/* Accent bar */}
            <div
              className="h-3 w-full"
              style={{ backgroundColor: currentAccent }}
            />

            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                className="w-full h-full object-cover"
              />

              {currentImage.title && (
                <div
                  className="absolute bottom-4 left-4 px-4 py-2 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
                  style={{ backgroundColor: colors.white }}
                >
                  <p className="text-black text-lg font-black uppercase tracking-tight">
                    {currentImage.title}
                  </p>
                </div>
              )}

              {/* Navigation Arrows */}
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-52%] hover:shadow-[6px_6px_0_0_#000] text-black transition-all"
                aria-label="Previous image"
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-52%] hover:shadow-[6px_6px_0_0_#000] text-black transition-all"
                aria-label="Next image"
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>

              {/* Play/Pause Button */}
              {autoPlay && (
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute top-4 right-4 w-12 h-12 flex items-center justify-center bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] text-black transition-all"
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {isPlaying ? (
                    <svg width="20" height="20" fill="currentColor">
                      <path d="M6 4h4v12H6V4zm8 0h4v12h-4V4z" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </button>
              )}

              {/* Image Counter */}
              <div
                className="absolute top-4 left-4 px-4 py-2 border-[3px] border-black shadow-[3px_3px_0_0_#000]"
                style={{ backgroundColor: currentAccent }}
              >
                <span className="text-black font-black">
                  {currentIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          </div>

          {/* Thumbnails */}
          {showThumbnails && (
            <div
              className={`mt-${spacing === "sm" ? "4" : spacing === "md" ? "6" : "8"} flex gap-3 overflow-x-auto pb-2`}
            >
              {images.map((image, index) => {
                const thumbAccent = accentColors[index % accentColors.length];
                const isActive = index === currentIndex;

                return (
                  <button
                    key={image.id}
                    onClick={() => goToImage(index)}
                    className={`flex-shrink-0 w-24 h-24 overflow-hidden transition-all ${
                      isActive
                        ? "border-[3px] border-black shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
                        : "border-[3px] border-black/30 opacity-60 hover:opacity-100 hover:border-black"
                    }`}
                  >
                    {/* Accent bar for active */}
                    {isActive && (
                      <div
                        className="h-1 w-full"
                        style={{ backgroundColor: thumbAccent }}
                      />
                    )}
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

// Default export with all components
export default {
  GalleryGrid,
  GalleryMasonry,
  GalleryCarousel,
};
