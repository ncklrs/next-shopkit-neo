"use client";

import { useEffect, useRef, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { ArrowRightIcon } from "@/components/icons";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

/**
 * VideoStory - Full-width atmospheric video section
 * Inspired by RH/Arhaus editorial storytelling
 * Uses Mux for video hosting and playback
 */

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
        return "video-aspect-cinematic";
      case "wide":
        return "video-aspect-wide";
      case "standard":
        return "video-aspect-standard";
      case "full":
        return "min-h-screen";
      default:
        return "video-aspect-cinematic";
    }
  };

  // Overlay classes
  const getOverlayClass = () => {
    switch (overlay) {
      case "dark-bottom":
        return "overlay-dark-bottom";
      case "warm-bottom":
        return "overlay-warm-bottom";
      case "dark-full":
        return "bg-black/50";
      case "none":
        return "";
      default:
        return "overlay-dark-bottom";
    }
  };

  // Text position classes
  const getTextPositionClass = () => {
    switch (textPosition) {
      case "bottom-left":
        return "justify-end items-start text-left";
      case "bottom-center":
        return "justify-end items-center text-center";
      case "center":
        return "justify-center items-center text-center";
      default:
        return "justify-center items-center text-center";
    }
  };

  // Text color theme
  const textThemeClass = textColor === "light" ? "theme-on-dark" : "";

  // Show content (title, subtitle, description, or CTA)
  const hasContent = Boolean(title || subtitle || description || cta);

  if (!playbackId) {
    return null;
  }

  return (
    <section
      className={`video-section ${getAspectRatioClass()} ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle grain texture overlay - LUX signature */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none z-[5]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Video Background - Mux Player */}
      <div className="video-section-media">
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
          className={`absolute inset-0 z-[1] pointer-events-none ${getOverlayClass()}`}
          aria-hidden="true"
        />
      )}

      {/* Content */}
      {hasContent && (
        <div className={`video-section-content ${getTextPositionClass()} ${textThemeClass}`}>
          <div
            className={`max-w-4xl ${textPosition === "center" ? "mx-auto" : ""} px-8 animate-fade-in-up`}
          >
            {subtitle && (
              <p
                className={`subtitle-editorial mb-6 animate-fade-in-up animate-delay-100 ${
                  textColor === "light" ? "subtitle-editorial-light" : ""
                }`}
              >
                {subtitle}
              </p>
            )}

            {title && (
              <h2
                className={`title-editorial mb-8 animate-fade-in-up animate-delay-200 ${
                  textColor === "light" ? "title-editorial-light" : ""
                }`}
              >
                {title}
              </h2>
            )}

            {description && (
              <p
                className={`body-lg max-w-2xl mb-10 animate-fade-in-up animate-delay-300 ${
                  textPosition === "center" ? "mx-auto" : ""
                } ${textColor === "light" ? "text-white/90" : "text-[var(--foreground-secondary)]"}`}
              >
                {description}
              </p>
            )}

            {cta && (
              <div className="animate-fade-in-up animate-delay-400">
                <a
                  href={cta.href}
                  onClick={(e) => {
                    if (cta.onClick) {
                      e.preventDefault();
                      cta.onClick();
                    }
                  }}
                  className={`btn btn-lg inline-flex items-center gap-2 ${
                    textColor === "light" ? "btn-white" : "btn-primary"
                  }`}
                >
                  {cta.label}
                  <ArrowRightIcon className="w-4 h-4" />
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

      {/* Play on hover indicator */}
      {playOnHover && !isPlaying && (
        <div
          className="absolute inset-0 z-[3] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center transition-transform hover:scale-110">
            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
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
