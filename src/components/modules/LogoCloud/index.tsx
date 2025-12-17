"use client";

import { useState } from "react";

/**
 * LogoCloud Module - Neobrutalism Style
 * Company/partner logos with bold borders, hard shadows, and accent colors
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

export interface Logo {
  src: string;
  alt: string;
  href?: string;
  width?: number;
  height?: number;
}

interface BaseLogoCloudProps {
  logos: Logo[];
  heading?: string;
  subheading?: string;
  badge?: string;
  backgroundColor?: string;
  className?: string;
}

interface LogoCloudSimpleProps extends BaseLogoCloudProps {
  style?: "grayscale" | "color" | "hover-reveal";
}

interface LogoCloudMarqueeProps extends BaseLogoCloudProps {
  speed?: "slow" | "medium" | "fast";
  direction?: "left" | "right";
  pauseOnHover?: boolean;
}

interface LogoCloudGridProps extends BaseLogoCloudProps {
  columns?: 4 | 5 | 6;
  enableLinks?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION HEADER COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function SectionHeader({
  heading,
  subheading,
  badge,
  isDarkBackground = false,
}: {
  heading?: string;
  subheading?: string;
  badge?: string;
  isDarkBackground?: boolean;
}) {
  if (!heading && !subheading && !badge) return null;

  return (
    <div className="text-center mb-12">
      {badge && (
        <div
          className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
          style={{ backgroundColor: colors.cyan }}
        >
          <span className="text-xs font-black uppercase tracking-wider text-black">
            {badge}
          </span>
        </div>
      )}

      {heading && (
        <h2
          className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4"
          style={{ color: isDarkBackground ? colors.white : colors.black }}
        >
          {heading}
        </h2>
      )}

      {subheading && (
        <p
          className="text-lg max-w-2xl mx-auto mb-6"
          style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
        >
          {subheading}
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
}

// ═══════════════════════════════════════════════════════════════════════════
// LOGO CLOUD SIMPLE
// ═══════════════════════════════════════════════════════════════════════════

export function LogoCloudSimple({
  logos,
  heading,
  subheading,
  style = "hover-reveal",
  backgroundColor,
  className = "",
}: LogoCloudSimpleProps) {
  const getLogoClass = () => {
    switch (style) {
      case "grayscale":
        return "grayscale opacity-60 hover:opacity-80";
      case "color":
        return "opacity-80 hover:opacity-100";
      case "hover-reveal":
        return "grayscale opacity-60 hover:grayscale-0 hover:opacity-100";
      default:
        return "";
    }
  };

  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading={heading}
          subheading={subheading}
          isDarkBackground={isDarkBackground}
        />

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {logos.map((logo, index) => {
            const accentColor = accentColors[index % accentColors.length];

            const logoContent = (
              <div
                className={`relative p-6 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all ${getLogoClass()}`}
              >
                {/* Corner accent */}
                <div
                  className="absolute top-0 left-0 w-4 h-4"
                  style={{ backgroundColor: accentColor }}
                />
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-10 md:h-12 w-auto object-contain"
                  loading="lazy"
                />
              </div>
            );

            return logo.href ? (
              <a
                key={index}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {logoContent}
              </a>
            ) : (
              <div key={index}>{logoContent}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LOGO CLOUD MARQUEE
// ═══════════════════════════════════════════════════════════════════════════

export function LogoCloudMarquee({
  logos,
  heading,
  subheading,
  speed = "medium",
  direction = "left",
  pauseOnHover = true,
  backgroundColor,
  className = "",
}: LogoCloudMarqueeProps) {
  const getAnimationDuration = () => {
    switch (speed) {
      case "slow":
        return "40s";
      case "medium":
        return "25s";
      case "fast":
        return "15s";
      default:
        return "25s";
    }
  };

  const animationDirection = direction === "left" ? "normal" : "reverse";
  const duplicatedLogos = [...logos, ...logos];
  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`py-16 px-4 sm:px-6 lg:px-8 overflow-hidden ${className}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading={heading}
          subheading={subheading}
          isDarkBackground={isDarkBackground}
        />

        <div className="relative">
          <style jsx>{`
            @keyframes scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .animate-scroll {
              animation: scroll ${getAnimationDuration()} linear infinite;
              animation-direction: ${animationDirection};
            }
            .pause-animation:hover .animate-scroll {
              animation-play-state: ${pauseOnHover ? "paused" : "running"};
            }
          `}</style>

          {/* Neobrutalism container border */}
          <div className="border-[3px] border-black bg-white py-8 shadow-[6px_6px_0_0_#000]">
            <div className={pauseOnHover ? "pause-animation" : ""}>
              <div className="flex animate-scroll">
                {duplicatedLogos.map((logo, index) => {
                  const accentColor = accentColors[index % accentColors.length];
                  return (
                    <div
                      key={index}
                      className="flex-shrink-0 mx-8 md:mx-12 relative"
                    >
                      {/* Small accent dot */}
                      <div
                        className="absolute -top-2 -left-2 w-3 h-3 border-[1px] border-black"
                        style={{ backgroundColor: accentColor }}
                      />
                      <img
                        src={logo.src}
                        alt={logo.alt}
                        className="h-10 md:h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                        loading="lazy"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LOGO CLOUD GRID
// ═══════════════════════════════════════════════════════════════════════════

export function LogoCloudGrid({
  logos,
  heading,
  subheading,
  badge,
  columns = 4,
  enableLinks = true,
  backgroundColor,
  className = "",
}: LogoCloudGridProps) {
  const getGridCols = () => {
    switch (columns) {
      case 4:
        return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
      case 5:
        return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5";
      case 6:
        return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";
      default:
        return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
    }
  };

  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`py-16 px-4 sm:px-6 lg:px-8 ${className}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          heading={heading}
          subheading={subheading}
          badge={badge}
          isDarkBackground={isDarkBackground}
        />

        <div className={`grid ${getGridCols()} gap-6`}>
          {logos.map((logo, index) => {
            const accentColor = accentColors[index % accentColors.length];

            const content = (
              <div className="relative flex items-center justify-center h-full p-6 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all group">
                {/* Corner accent */}
                <div
                  className="absolute top-0 left-0 w-5 h-5"
                  style={{ backgroundColor: accentColor }}
                />
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-12 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  loading="lazy"
                />
              </div>
            );

            if (enableLinks && logo.href) {
              return (
                <a
                  key={index}
                  href={logo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  {content}
                </a>
              );
            }

            return (
              <div key={index} className="block">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default {
  Simple: LogoCloudSimple,
  Marquee: LogoCloudMarquee,
  Grid: LogoCloudGrid,
};
