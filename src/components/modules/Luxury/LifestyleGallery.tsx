"use client";

import { useState, useCallback, useEffect, type CSSProperties } from "react";
import Image from "next/image";

// ============================================================================
// Shared Utilities
// ============================================================================

function getBackgroundStyle(backgroundColor?: string): CSSProperties | undefined {
  if (!backgroundColor) return undefined;
  const colorMap: Record<string, string> = {
    white: "var(--background)",
    default: "var(--background)",
    gray: "var(--background-secondary)",
    secondary: "var(--background-secondary)",
    primary: "var(--background-tertiary)",
    tertiary: "var(--background-tertiary)",
    cream: "var(--background-cream)",
    dark: "var(--background-dark)",
    transparent: "transparent",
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
        aria-label="Close lightbox"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      {/* Previous Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrevious();
        }}
        className="absolute left-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all disabled:opacity-30"
        disabled={currentIndex === 0}
        aria-label="Previous image"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 z-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all disabled:opacity-30"
        disabled={currentIndex === images.length - 1}
        aria-label="Next image"
      >
        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Image Container */}
      <div
        className="relative max-w-7xl max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-[90vh] object-contain rounded-lg"
        />
        {currentImage.caption && (
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
            <p className="text-white text-lg font-medium">{currentImage.caption}</p>
          </div>
        )}
      </div>

      {/* Counter */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm">
        {currentIndex + 1} / {images.length}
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
    <div className="section-header mb-12">
      {title && (
        <h2 className="section-title mb-4">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="section-subtitle">
          {subtitle}
        </p>
      )}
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
  const sizeClass = `lifestyle-item-${image.size}`;
  const hasLink = !!image.link;
  const isClickable = hasLink || enableLightbox;

  const handleClick = () => {
    if (hasLink && !enableLightbox) {
      window.location.href = image.link!;
    } else if (enableLightbox) {
      onImageClick(index);
    }
  };

  const content = (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width || 1200}
        height={image.height || 1200}
        className="w-full h-full object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />

      {/* Caption overlay on hover */}
      {showCaptions && image.caption && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-white text-lg md:text-xl font-light tracking-wide">
              {image.caption}
            </p>
            {enableLightbox && (
              <div className="flex items-center gap-2 text-white/80 text-sm mt-3">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 3h4v4M14 3l-5 5m-3 5H2v-4m4 4l-5-5" />
                </svg>
                <span>Click to expand</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Link indicator */}
      {hasLink && !showCaptions && (
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      )}
    </>
  );

  if (!isClickable) {
    return (
      <div className={`lifestyle-item ${sizeClass} group`}>
        {content}
      </div>
    );
  }

  return (
    <div
      className={`lifestyle-item ${sizeClass} group`}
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

  // Map gap prop to CSS custom properties
  const gapClasses = {
    none: 'gap-0',
    small: 'gap-4',
    medium: 'gap-6',
    large: 'gap-8',
  };

  // Map spacing prop to section classes
  const spacingClasses = {
    none: '',
    sm: 'section-sm',
    md: 'section',
    lg: 'section-lg',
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

  // Add dark mode class for proper text color
  const isDarkBackground = backgroundColor === 'dark';
  const darkModeClass = isDarkBackground ? 'text-white' : '';

  // Filter out images with invalid sizes
  const validImages = images.filter(img =>
    ['hero', 'tall', 'wide', 'square', 'medium'].includes(img.size)
  );

  if (validImages.length === 0) {
    return null;
  }

  return (
    <section className={`${spacingClasses[spacing]} ${darkModeClass} ${className}`} style={style}>
      <div className="container mx-auto">
        <SectionHeader title={title} subtitle={subtitle} />

        {/* Lifestyle Grid using CSS classes from globals.css */}
        <div className={`lifestyle-grid ${gapClasses[gap]}`}>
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
