"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import MuxPlayer from "@mux/mux-player-react";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

/**
 * SplitContent - Neobrutalism Style
 * Split-screen layout with bold borders, offset shadows, and high-contrast design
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
// TYPES
// ═══════════════════════════════════════════════════════════════════════════

interface CTAButton {
  text: string;
  link: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
}

interface ImageMedia {
  type: "image";
  src: string;
  alt?: string;
}

interface VideoMedia {
  type: "video";
  playbackId: string;
  poster?: string;
  alt?: string;
}

type MediaConfig = ImageMedia | VideoMedia;

export interface SplitContentProps {
  // Media side
  media: MediaConfig;

  // Content side
  eyebrow?: string;
  title: string;
  description?: string;
  features?: string[];
  cta?: CTAButton;
  secondaryCta?: CTAButton;

  // Layout options
  layout?: "50-50" | "60-40" | "40-60";
  reverse?: boolean; // image on right vs left
  contentBackground?: "light" | "dark" | "cream" | "yellow" | "coral" | "violet" | "cyan";
  verticalAlign?: "top" | "center" | "bottom";
  minHeight?: "auto" | "medium" | "tall" | "full"; // auto, 60vh, 80vh, 100vh

  // Spacing
  spacing?: "none" | "sm" | "md" | "lg";

  // Additional props
  className?: string;
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContent({
  media,
  eyebrow,
  title,
  description,
  features,
  cta,
  secondaryCta,
  layout = "50-50",
  reverse = false,
  contentBackground = "light",
  verticalAlign = "center",
  minHeight = "auto",
  spacing = "none",
  className = "",
}: SplitContentProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<any>(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Auto-play video when in view
  useEffect(() => {
    if (isVisible && playerRef.current && media.type === "video") {
      const video = playerRef.current.querySelector("video");
      video?.play().catch(() => {
        // Auto-play was prevented, user interaction needed
      });
    }
  }, [isVisible, media.type]);

  // Get effective poster for video
  const getVideoPoster = () => {
    if (media.type !== "video") return undefined;
    return media.poster || getMuxThumbnailUrl(media.playbackId, { width: 1200 });
  };

  // Layout grid columns mapping
  const layoutMap = {
    "50-50": "lg:grid-cols-2",
    "60-40": "lg:grid-cols-[60fr_40fr]",
    "40-60": "lg:grid-cols-[40fr_60fr]",
  };

  // Background color mapping
  const backgroundMap: Record<string, string> = {
    light: colors.white,
    dark: colors.black,
    cream: colors.cream,
    yellow: colors.yellow,
    coral: colors.coral,
    violet: colors.violet,
    cyan: colors.cyan,
  };

  // Text color based on background
  const isDarkBackground = contentBackground === "dark";
  const textColor = isDarkBackground ? colors.white : colors.black;
  const mutedColor = isDarkBackground ? "rgba(255, 255, 255, 0.7)" : "rgba(0, 0, 0, 0.6)";

  // Vertical alignment mapping
  const alignmentMap = {
    top: "items-start",
    center: "items-center",
    bottom: "items-end",
  };

  // Min height mapping
  const minHeightMap = {
    auto: "min-h-0",
    medium: "lg:min-h-[60vh]",
    tall: "lg:min-h-[80vh]",
    full: "lg:min-h-screen",
  };

  // Spacing mapping for content padding
  const spacingMap = {
    none: "px-0 py-0",
    sm: "px-6 py-8 lg:px-8 lg:py-12",
    md: "px-6 py-12 lg:px-12 lg:py-16",
    lg: "px-8 py-16 lg:px-16 lg:py-20",
  };

  return (
    <section
      ref={sectionRef}
      className={`grid grid-cols-1 ${layoutMap[layout]} ${minHeightMap[minHeight]} ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition:
          "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Media Side */}
      <div
        className={`relative min-h-[300px] lg:min-h-0 ${reverse ? "lg:order-2" : "lg:order-1"}`}
      >
        {/* Border frame effect */}
        <div className="absolute inset-4 border-[4px] border-black shadow-[8px_8px_0_0_#000] z-10 pointer-events-none" />

        {media.type === "image" ? (
          <Image
            src={media.src}
            alt={media.alt || ""}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={false}
          />
        ) : (
          <>
            <MuxPlayer
              ref={playerRef}
              playbackId={media.playbackId}
              poster={getVideoPoster()}
              autoPlay="muted"
              muted
              loop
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
        )}
      </div>

      {/* Content Side */}
      <div
        className={`flex flex-col justify-center ${alignmentMap[verticalAlign]} ${spacingMap[spacing]} ${reverse ? "lg:order-1" : "lg:order-2"}`}
        style={{
          backgroundColor: backgroundMap[contentBackground] || colors.white,
        }}
      >
        <div
          className="max-w-xl"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 200ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
          }}
        >
          {/* Eyebrow */}
          {eyebrow && (
            <div
              className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.cyan }}
            >
              <span className="text-xs md:text-sm font-black uppercase tracking-wider text-black">
                {eyebrow}
              </span>
            </div>
          )}

          {/* Title */}
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight mb-6"
            style={{ color: textColor }}
          >
            {title}
          </h2>

          {/* Description */}
          {description && (
            <p className="text-lg mb-8" style={{ color: mutedColor }}>
              {description}
            </p>
          )}

          {/* Features List */}
          {features && features.length > 0 && (
            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => {
                const accentColor = accentColors[index % accentColors.length];
                return (
                  <li
                    key={index}
                    className="flex items-start gap-4"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                      transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 100}ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 100}ms`,
                    }}
                  >
                    {/* Square check icon */}
                    <div
                      className="w-6 h-6 flex-shrink-0 flex items-center justify-center border-[2px] border-black"
                      style={{ backgroundColor: accentColor }}
                    >
                      <svg
                        className="w-4 h-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path strokeLinecap="square" strokeLinejoin="miter" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-medium flex-1" style={{ color: textColor }}>
                      {feature}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {/* CTAs */}
          {(cta || secondaryCta) && (
            <div className="flex flex-wrap gap-4">
              {cta && (
                <a
                  href={cta.link}
                  className="inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all"
                  style={{ backgroundColor: colors.yellow }}
                >
                  {cta.text}
                </a>
              )}
              {secondaryCta && (
                <a
                  href={secondaryCta.link}
                  className="inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-wider border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
                  style={{
                    backgroundColor: isDarkBackground ? "transparent" : colors.white,
                    color: textColor,
                  }}
                >
                  {secondaryCta.text}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Default export
export default SplitContent;
