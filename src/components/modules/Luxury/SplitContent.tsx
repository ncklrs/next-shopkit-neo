"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import MuxPlayer from "@mux/mux-player-react";
import { getMuxThumbnailUrl } from "@/components/MuxVideo";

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
  contentBackground?: "light" | "dark" | "cream";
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
  const backgroundMap = {
    light: "var(--background)",
    dark: "var(--background-dark)",
    cream: "var(--background-cream)",
  };

  // Text color based on background
  const isDarkBackground = contentBackground === "dark";
  const textColor = isDarkBackground ? "var(--background-paper)" : "var(--foreground)";
  const mutedColor = isDarkBackground ? "rgba(253, 252, 251, 0.7)" : "var(--foreground-muted)";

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
      className={`split-section ${reverse ? "split-section-reverse" : ""} ${
        layoutMap[layout]
      } ${minHeightMap[minHeight]} ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition:
          "opacity 800ms cubic-bezier(0.16, 1, 0.3, 1), transform 800ms cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* Media Side */}
      <div className="split-media">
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
        className={`split-content ${isDarkBackground ? "split-content-dark" : ""} ${alignmentMap[verticalAlign]}`}
        style={{
          background: backgroundMap[contentBackground],
        }}
      >
        <div
          className={`max-w-xl ${spacingMap[spacing]}`}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) 200ms, transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) 200ms",
          }}
        >
          {/* Eyebrow */}
          {eyebrow && (
            <div className="eyebrow mb-6" style={{ color: mutedColor }}>
              {eyebrow}
            </div>
          )}

          {/* Title */}
          <h2 className="heading-xl mb-6" style={{ color: textColor }}>
            {title}
          </h2>

          {/* Description */}
          {description && (
            <p className="body-lg mb-8" style={{ color: mutedColor }}>
              {description}
            </p>
          )}

          {/* Features List */}
          {features && features.length > 0 && (
            <ul className="space-y-4 mb-10">
              {features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateX(0)" : "translateX(-20px)",
                    transition: `opacity 600ms cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 100}ms, transform 600ms cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 100}ms`,
                  }}
                >
                  <svg
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    style={{ color: isDarkBackground ? "var(--gold-light)" : "var(--gold)" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="body-base flex-1" style={{ color: textColor }}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* CTAs */}
          {(cta || secondaryCta) && (
            <div className="flex flex-wrap gap-4">
              {cta && (
                <a
                  href={cta.link}
                  className={`btn btn-${cta.variant || (isDarkBackground ? "secondary" : "primary")}`}
                >
                  {cta.text}
                </a>
              )}
              {secondaryCta && (
                <a
                  href={secondaryCta.link}
                  className={`btn btn-${secondaryCta.variant || (isDarkBackground ? "outline" : "secondary")}`}
                  style={
                    isDarkBackground && !secondaryCta.variant
                      ? {
                          color: "var(--background-paper)",
                          borderColor: "var(--background-paper)",
                        }
                      : undefined
                  }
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
