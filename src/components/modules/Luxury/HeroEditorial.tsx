"use client";

import { type ReactNode, useState } from "react";
import Image from "next/image";
import MuxPlayer from "@mux/mux-player-react";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/icons";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

/**
 * Editorial Hero Module - RH/Arhaus Luxury Style
 *
 * Full-viewport hero with atmospheric imagery, minimal typography,
 * and elegant overlays. Inspired by Restoration Hardware's Cloud Sofa page.
 *
 * Features:
 * - Full viewport height with responsive support
 * - Image or Mux video backgrounds with autoplay
 * - Multiple overlay styles (warm-bottom, dark-bottom, vignette, center)
 * - Flexible content alignment (center, bottom-left, bottom-center)
 * - Optional scroll indicator
 * - Thin, uppercase editorial typography
 * - Mobile responsive
 */

// ═══════════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════════

interface ImageMediaConfig {
  type: "image";
  src: string;
  alt?: string;
}

interface VideoMediaConfig {
  type: "video";
  playbackId: string;
  poster?: string;
  alt?: string;
}

type MediaConfig = ImageMediaConfig | VideoMediaConfig;

interface CTAConfig {
  label: string;
  href: string;
}

export interface HeroEditorialProps {
  /** Small uppercase text above title */
  eyebrow?: string;
  /** Large display title - main heading */
  title: string;
  /** Supporting text below title */
  subtitle?: string;
  /** Background media (image or video) */
  media: MediaConfig;
  /** Overlay style for text readability */
  overlay?: "none" | "warm-bottom" | "dark-bottom" | "vignette" | "center";
  /** Text color theme */
  textColor?: "light" | "dark";
  /** Content alignment on screen */
  alignment?: "center" | "bottom-left" | "bottom-center";
  /** Show animated scroll indicator at bottom */
  showScrollIndicator?: boolean;
  /** Optional call-to-action button */
  cta?: CTAConfig;
  /** Hero section height */
  height?: "full" | "tall" | "medium";
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function HeroEditorial({
  eyebrow,
  title,
  subtitle,
  media,
  overlay = "warm-bottom",
  textColor = "light",
  alignment = "center",
  showScrollIndicator = true,
  cta,
  height = "full",
}: HeroEditorialProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Height mapping
  const heightClass = {
    full: "min-h-screen min-h-dvh",
    tall: "min-h-[85vh] min-h-[85dvh]",
    medium: "min-h-[70vh] min-h-[70dvh]",
  }[height];

  // Overlay class mapping
  const overlayClass =
    overlay !== "none"
      ? {
          "warm-bottom": "overlay-warm-bottom",
          "dark-bottom": "overlay-dark-bottom",
          vignette: "overlay-vignette",
          center: "overlay-warm-center",
        }[overlay]
      : "";

  // Text color classes
  const textColorClass = textColor === "light" ? "title-editorial-light" : "";
  const subtitleColorClass = textColor === "light" ? "subtitle-editorial-light" : "";

  // Alignment classes
  const contentAlignmentClass = {
    center: "items-center justify-center",
    "bottom-left": "items-end justify-start pb-20 md:pb-32",
    "bottom-center": "items-end justify-center pb-20 md:pb-32",
  }[alignment];

  const textAlignClass = alignment === "center" ? "text-center" : "text-left";

  // Get effective poster for video
  const getVideoPoster = () => {
    if (media.type !== "video") return undefined;
    return media.poster || getMuxThumbnailUrl(media.playbackId, { width: 1920 });
  };

  return (
    <section className={`hero-editorial ${heightClass}`}>
      {/* Background Media */}
      <div className="hero-editorial-media">
        {media.type === "video" ? (
          <>
            <MuxPlayer
              playbackId={media.playbackId}
              poster={getVideoPoster()}
              autoPlay="muted"
              loop
              muted
              playsInline
              streamType="on-demand"
              onLoadedData={() => setIsVideoLoaded(true)}
              className={`w-full h-full transition-opacity duration-1000 ${
                isVideoLoaded ? "opacity-100" : "opacity-0"
              }`}
              style={{
                "--controls": "none",
                "--media-object-fit": "cover",
                "--media-object-position": "center",
                width: "100%",
                height: "100%",
                aspectRatio: "unset",
              }}
              aria-label={media.alt || title}
            />
            {/* Poster fallback while video loads */}
            {!isVideoLoaded && getVideoPoster() && (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${getVideoPoster()})` }}
              />
            )}
          </>
        ) : (
          <Image
            src={media.src}
            alt={media.alt || title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
      </div>

      {/* Overlay */}
      {overlay !== "none" && (
        <div className={`hero-editorial-overlay ${overlayClass}`} aria-hidden="true" />
      )}

      {/* Content */}
      <div className={`hero-editorial-content ${contentAlignmentClass}`}>
        <div className={`max-w-4xl px-6 md:px-8 ${textAlignClass}`}>
          {/* Eyebrow */}
          {eyebrow && (
            <p className={`subtitle-editorial ${subtitleColorClass} mb-4 md:mb-6 animate-fade-in`}>
              {eyebrow}
            </p>
          )}

          {/* Title */}
          <h1
            className={`title-editorial title-editorial-thin ${textColorClass} mb-4 md:mb-6 animate-fade-in-up animate-delay-100`}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              className={`subtitle-editorial ${subtitleColorClass} max-w-2xl ${alignment === "center" ? "mx-auto" : ""} mb-8 md:mb-10 animate-fade-in-up animate-delay-200`}
            >
              {subtitle}
            </p>
          )}

          {/* CTA Button */}
          {cta && (
            <div
              className={`animate-fade-in-up animate-delay-300 ${alignment === "center" ? "flex justify-center" : ""}`}
            >
              <a href={cta.href}>
                <Button
                  variant={textColor === "light" ? "secondary" : "primary"}
                  size="lg"
                  rightIcon={<ArrowRightIcon className="w-4 h-4" />}
                >
                  {cta.label}
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <div
          className={`scroll-indicator ${textColor === "light" ? "text-[var(--background-paper)]" : "text-[var(--foreground)]"}`}
          aria-hidden="true"
        >
          <span className="scroll-indicator-text">Scroll</span>
          <div className="scroll-indicator-line">
            <div className="absolute inset-0 bg-current animate-scroll-line" />
          </div>
        </div>
      )}
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default HeroEditorial;
