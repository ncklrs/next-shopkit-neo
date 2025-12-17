"use client";

import { type ReactNode, useState } from "react";
import Image from "next/image";
import MuxPlayer from "@mux/mux-player-react";
import { ArrowRightIcon } from "@/components/icons";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

/**
 * Editorial Hero Module - Neobrutalism Style
 *
 * Full-viewport hero with bold typography and high-contrast design.
 * Features square shapes, thick borders, and offset shadows.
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
  overlay = "dark-bottom",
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

  // Text colors
  const isLight = textColor === "light";
  const titleColor = isLight ? colors.white : colors.black;
  const subtitleColor = isLight ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.7)";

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

  // Overlay gradient based on type
  const getOverlayStyle = () => {
    switch (overlay) {
      case "dark-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)";
      case "warm-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)";
      case "vignette":
        return "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.6) 100%)";
      case "center":
        return "radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, transparent 70%)";
      default:
        return "none";
    }
  };

  return (
    <section className={`relative w-full ${heightClass} overflow-hidden`}>
      {/* Background Media */}
      <div className="absolute inset-0">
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
        <div
          className="absolute inset-0 z-[1]"
          style={{ background: getOverlayStyle() }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      <div className={`relative z-10 h-full flex flex-col px-6 md:px-8 ${contentAlignmentClass}`}>
        <div className={`max-w-4xl ${textAlignClass}`}>
          {/* Eyebrow Badge */}
          {eyebrow && (
            <div
              className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000] animate-fade-in"
              style={{ backgroundColor: colors.yellow }}
            >
              <span className="text-xs md:text-sm font-black uppercase tracking-wider text-black">
                {eyebrow}
              </span>
            </div>
          )}

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-6 animate-fade-in-up"
            style={{
              color: titleColor,
              textShadow: isLight ? "4px 4px 0 rgba(0,0,0,0.3)" : "none",
            }}
          >
            {title}
          </h1>

          {/* Subtitle */}
          {subtitle && (
            <p
              className="text-lg md:text-xl max-w-2xl mb-8 animate-fade-in-up"
              style={{
                color: subtitleColor,
                marginLeft: alignment === "center" ? "auto" : undefined,
                marginRight: alignment === "center" ? "auto" : undefined,
              }}
            >
              {subtitle}
            </p>
          )}

          {/* CTA Button */}
          {cta && (
            <div
              className={`animate-fade-in-up ${alignment === "center" ? "flex justify-center" : ""}`}
            >
              <a
                href={cta.href}
                className="inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all"
                style={{ backgroundColor: colors.yellow }}
              >
                {cta.label}
                <ArrowRightIcon className="w-5 h-5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Scroll Indicator */}
      {showScrollIndicator && (
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
          aria-hidden="true"
        >
          <span
            className="text-xs font-black uppercase tracking-widest"
            style={{ color: isLight ? colors.white : colors.black }}
          >
            Scroll
          </span>
          <div
            className="w-8 h-14 border-[3px] flex items-start justify-center pt-2"
            style={{
              borderColor: isLight ? colors.white : colors.black,
            }}
          >
            <div
              className="w-2 h-4 animate-bounce"
              style={{ backgroundColor: colors.yellow }}
            />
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
