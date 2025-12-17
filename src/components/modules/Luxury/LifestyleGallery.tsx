"use client";

import { useState, useCallback, useEffect, type CSSProperties } from "react";
import Image from "next/image";

/**
 * LifestyleGallery - Neobrutalism Style
 * Dynamic grid gallery with bold borders, hard shadows, and accent colors
 */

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

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface GalleryImage {
  src: string;
  alt: string;
  size: 'hero' | 'tall' | 'wide' | 'square' | 'medium';
  caption?: string;
  link?: string;
  width?: number;
  height?: number;
}

export interface LifestyleGalleryProps {
  images: GalleryImage[];
  title?: string;
  subtitle?: string;
  showCaptions?: boolean;
  enableLightbox?: boolean;
  gap?: 'none' | 'small' | 'medium' | 'large';
  backgroundColor?: string;
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

// ============================================================================
// Lightbox Component - Neobrutalism Style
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
        {currentImage.caption && (
          <div
            className="absolute -bottom-4 left-4 px-4 py-2 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
            style={{ backgroundColor: colors.yellow }}
          >
            <p className="text-black text-lg font-black uppercase tracking-tight">
              {currentImage.caption}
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

const SectionHeader = ({ title, subtitle }: { title?: string; subtitle?: string }) => {
  if (!title && !subtitle) return null;

  return (
    <div className="mb-12 text-center">
      {title && (
        <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-black mb-4">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="text-lg text-black/70 max-w-2xl mx-auto">
          {subtitle}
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
// Gallery Item Component
// ============================================================================

interface GalleryItemProps {
  image: GalleryImage;
  index: number;
  showCaptions: boolean;
  enableLightbox: boolean;
  onImageClick: (index: number) => void;
}

const GalleryItem = ({
  image,
  index,
  showCaptions,
  enableLightbox,
  onImageClick,
}: GalleryItemProps) => {
  const accentColor = accentColors[index % accentColors.length];
  const hasLink = !!image.link;
  const isClickable = hasLink || enableLightbox;

  // Size class mapping for masonry-style grid
  const getSizeClass = () => {
    switch (image.size) {
      case 'hero':
        return 'md:col-span-2 md:row-span-2';
      case 'tall':
        return 'md:row-span-2';
      case 'wide':
        return 'md:col-span-2';
      case 'square':
      case 'medium':
      default:
        return '';
    }
  };

  const handleClick = () => {
    if (hasLink && !enableLightbox) {
      window.location.href = image.link!;
    } else if (enableLightbox) {
      onImageClick(index);
    }
  };

  const content = (
    <div className="relative h-full bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
      {/* Corner accent */}
      <div
        className="absolute top-0 left-0 w-8 h-8 z-10"
        style={{ backgroundColor: accentColor }}
      />

      <Image
        src={image.src}
        alt={image.alt}
        width={image.width || 1200}
        height={image.height || 1200}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

      {/* Caption overlay on hover */}
      {showCaptions && image.caption && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t-[3px] border-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <p className="font-bold text-black uppercase tracking-tight truncate">
              {image.caption}
            </p>
            {enableLightbox && (
              <div className="flex items-center gap-2 text-black/70">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M10 3h4v4M14 3l-5 5m-3 5H2v-4m4 4l-5-5" />
                </svg>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Link indicator */}
      {hasLink && !showCaptions && (
        <div
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0_0_#000] opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ backgroundColor: colors.white }}
        >
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </div>
  );

  if (!isClickable) {
    return (
      <div className={`group min-h-[200px] ${getSizeClass()}`}>
        {content}
      </div>
    );
  }

  return (
    <div
      className={`group min-h-[200px] cursor-pointer ${getSizeClass()}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-label={image.caption || image.alt}
    >
      {content}
    </div>
  );
};

// ============================================================================
// Main LifestyleGallery Component
// ============================================================================

export const LifestyleGallery = ({
  images,
  title,
  subtitle,
  showCaptions = true,
  enableLightbox = true,
  gap = 'medium',
  backgroundColor,
  spacing = 'md',
  className = "",
}: LifestyleGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Map gap prop to CSS classes
  const gapClasses = {
    none: 'gap-0',
    small: 'gap-4',
    medium: 'gap-6',
    large: 'gap-8',
  };

  // Map spacing prop to section padding
  const spacingClasses = {
    none: 'py-0',
    sm: 'py-12',
    md: 'py-16 md:py-24',
    lg: 'py-24 md:py-32',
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

  // Add text color for dark background
  const isDarkBackground = backgroundColor === 'dark';

  // Filter out images with invalid sizes
  const validImages = images.filter(img =>
    ['hero', 'tall', 'wide', 'square', 'medium'].includes(img.size)
  );

  if (validImages.length === 0) {
    return null;
  }

  return (
    <section className={`${spacingClasses[spacing]} ${className}`} style={style}>
      <div className="container mx-auto px-4">
        <SectionHeader title={title} subtitle={subtitle} />

        {/* Lifestyle Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-3 auto-rows-[200px] ${gapClasses[gap]}`}>
          {validImages.map((image, index) => (
            <GalleryItem
              key={index}
              image={image}
              index={index}
              showCaptions={showCaptions}
              enableLightbox={enableLightbox}
              onImageClick={openLightbox}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          images={validImages}
          currentIndex={currentImageIndex}
          onClose={handleCloseLightbox}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}
    </section>
  );
};

// Default export
export default LifestyleGallery;
