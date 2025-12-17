"use client";

import { useEffect, useRef, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { ArrowRightIcon } from "@/components/icons";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

/**
 * VideoStory - Full-width video section with neobrutalism styling
 * Features bold typography, square play button, and high-contrast design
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

export interface VideoStoryProps {
  /** Mux playback ID */
  playbackId: string;

  /** Custom poster image (overrides Mux thumbnail) */
  posterSrc?: string;

  /** Main title text */
  title?: string;

  /** Subtitle text - displays above title */
  subtitle?: string;

  /** Body description text */
  description?: string;

  /** Call-to-action button */
  cta?: {
    label: string;
    href: string;
    onClick?: () => void;
  };

  /** Overlay style for text readability */
  overlay?: "none" | "dark-bottom" | "dark-full" | "warm-bottom";

  /** Position of text content */
  textPosition?: "center" | "bottom-left" | "bottom-center";

  /** Text color theme */
  textColor?: "light" | "dark";

  /** Video aspect ratio */
  aspectRatio?: "cinematic" | "wide" | "standard" | "full";

  /** Auto-play video on load */
  autoplay?: boolean;

  /** Loop video continuously */
  loop?: boolean;

  /** Mute video audio */
  muted?: boolean;

  /** Show native video controls */
  showControls?: boolean;

  /** Only play when hovering (overrides autoplay) */
  playOnHover?: boolean;

  /** Additional CSS classes */
  className?: string;

  /** Loading priority */
  priority?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function VideoStory({
  playbackId,
  posterSrc,
  title,
  subtitle,
  description,
  cta,
  overlay = "dark-bottom",
  textPosition = "center",
  textColor = "light",
  aspectRatio = "cinematic",
  autoplay = true,
  loop = true,
  muted = true,
  showControls = false,
  playOnHover = false,
  className = "",
  priority = false,
}: VideoStoryProps) {
  const playerRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Generate poster URL from Mux if not provided
  const effectivePoster =
    posterSrc || (playbackId ? getMuxThumbnailUrl(playbackId, { width: 1920 }) : undefined);

  // Handle hover play
  const handleMouseEnter = () => {
    if (playOnHover && playerRef.current) {
      const video = playerRef.current.querySelector("video");
      video?.play();
    }
  };

  const handleMouseLeave = () => {
    if (playOnHover && playerRef.current) {
      const video = playerRef.current.querySelector("video");
      video?.pause();
    }
  };

  // Aspect ratio classes
  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case "cinematic":
        return "aspect-[2.39/1]";
      case "wide":
        return "aspect-[16/9]";
      case "standard":
        return "aspect-[4/3]";
      case "full":
        return "min-h-screen";
      default:
        return "aspect-[2.39/1]";
    }
  };

  // Overlay style
  const getOverlayStyle = () => {
    switch (overlay) {
      case "dark-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)";
      case "warm-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)";
      case "dark-full":
        return "rgba(0,0,0,0.5)";
      default:
        return "none";
    }
  };

  // Text position classes
  const getTextPositionClass = () => {
    switch (textPosition) {
      case "bottom-left":
        return "justify-end items-start text-left pb-12 md:pb-16";
      case "bottom-center":
        return "justify-end items-center text-center pb-12 md:pb-16";
      case "center":
        return "justify-center items-center text-center";
      default:
        return "justify-center items-center text-center";
    }
  };

  // Text colors
  const isLight = textColor === "light";
  const titleColor = isLight ? colors.white : colors.black;
  const subtitleColor = isLight ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.6)";
  const bodyColor = isLight ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.7)";

  // Show content (title, subtitle, description, or CTA)
  const hasContent = Boolean(title || subtitle || description || cta);

  if (!playbackId) {
    return null;
  }

  return (
    <section
      className={`relative w-full ${getAspectRatioClass()} overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Video Background - Mux Player */}
      <div className="absolute inset-0">
        <MuxPlayer
          ref={playerRef}
          playbackId={playbackId}
          poster={effectivePoster}
          autoPlay={autoplay && !playOnHover ? "muted" : false}
          loop={loop}
          muted={muted || autoplay}
          playsInline
          streamType="on-demand"
          preload={priority ? "auto" : "metadata"}
          metadata={title ? { video_title: title } : undefined}
          onLoadedData={() => setIsLoaded(true)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className={`transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          style={{
            "--controls": showControls ? "flex" : "none",
            "--media-object-fit": "cover",
            "--media-object-position": "center",
            width: "100%",
            height: "100%",
            aspectRatio: "unset",
          }}
        />
      </div>

      {/* Overlay */}
      {overlay !== "none" && (
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{ background: getOverlayStyle() }}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      {hasContent && (
        <div className={`relative z-10 h-full flex flex-col px-6 md:px-8 ${getTextPositionClass()}`}>
          <div
            className={`max-w-4xl ${textPosition === "center" ? "mx-auto" : ""}`}
          >
            {subtitle && (
              <div
                className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
                style={{ backgroundColor: colors.violet }}
              >
                <span
                  className="text-xs md:text-sm font-black uppercase tracking-wider"
                  style={{ color: colors.black }}
                >
                  {subtitle}
                </span>
              </div>
            )}

            {title && (
              <h2
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-6"
                style={{
                  color: titleColor,
                  textShadow: isLight ? "4px 4px 0 rgba(0,0,0,0.3)" : "none",
                }}
              >
                {title}
              </h2>
            )}

            {description && (
              <p
                className="text-lg md:text-xl max-w-2xl mb-8"
                style={{
                  color: bodyColor,
                  marginLeft: textPosition === "center" ? "auto" : undefined,
                  marginRight: textPosition === "center" ? "auto" : undefined,
                }}
              >
                {description}
              </p>
            )}

            {cta && (
              <div className={textPosition === "center" ? "flex justify-center" : ""}>
                <a
                  href={cta.href}
                  onClick={(e) => {
                    if (cta.onClick) {
                      e.preventDefault();
                      cta.onClick();
                    }
                  }}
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
      )}

      {/* Loading state with poster */}
      {!isLoaded && effectivePoster && (
        <div
          className="absolute inset-0 z-[2] bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url(${effectivePoster})` }}
          aria-hidden="true"
        />
      )}

      {/* Play on hover indicator - square neobrutalism style */}
      {playOnHover && !isPlaying && (
        <div
          className="absolute inset-0 z-[3] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <div
            className="w-20 h-20 flex items-center justify-center border-[4px] border-black shadow-[6px_6px_0_0_#000]"
            style={{ backgroundColor: colors.white }}
          >
            <svg className="w-8 h-8 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default VideoStory;
