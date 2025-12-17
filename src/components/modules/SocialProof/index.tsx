"use client";

import { forwardRef, useEffect, useRef, useState, type HTMLAttributes } from "react";
import Image from "next/image";

/**
 * SocialProof Module - Neobrutalism Style
 * Company logos and statistics with bold borders, hard shadows, and accent colors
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
  name: string;
  image: string;
  url?: string;
  width?: number;
  height?: number;
}

export interface Stat {
  value: string | number;
  label: string;
  description?: string;
  suffix?: string;
  prefix?: string;
}

interface SocialProofLogosProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  heading?: string;
  logos: Logo[];
  style?: "grayscale" | "color" | "hover-reveal";
  backgroundColor?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
}

interface SocialProofStatsProps extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  heading?: string;
  stats: Stat[];
  style?: "cards" | "inline" | "minimal";
  animated?: boolean;
  backgroundColor?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
}

// ═══════════════════════════════════════════════════════════════════════════
// HOOKS
// ═══════════════════════════════════════════════════════════════════════════

function useCountUp(end: number, duration: number = 2000, enabled: boolean = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!enabled || hasStarted) return;

    setHasStarted(true);
    const startTime = Date.now();
    const endValue = end;

    if (isNaN(endValue)) {
      setCount(end);
      return;
    }

    const timer = setInterval(() => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * endValue);

      setCount(currentCount);

      if (progress === 1) {
        clearInterval(timer);
        setCount(endValue);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, enabled, hasStarted]);

  return count;
}

function useInView(options: IntersectionObserverInit = {}) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
      }
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [options]);

  return { ref, isInView };
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION HEADER COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function SectionHeader({
  heading,
  isDarkBackground = false,
}: {
  heading?: string;
  isDarkBackground?: boolean;
}) {
  if (!heading) return null;

  return (
    <div className="text-center mb-12">
      <h2
        className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6"
        style={{ color: isDarkBackground ? colors.white : colors.black }}
      >
        {heading}
      </h2>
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
// ANIMATED STAT COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function AnimatedStat({
  stat,
  animated,
  isInView,
  isDarkBackground = false,
}: {
  stat: Stat;
  animated: boolean;
  isInView: boolean;
  isDarkBackground?: boolean;
}) {
  const numericValue = typeof stat.value === "string" ? parseFloat(stat.value) : stat.value;
  const isNumeric = !isNaN(numericValue);
  const animatedValue = useCountUp(numericValue, 2000, animated && isInView && isNumeric);
  const displayValue = animated && isNumeric && isInView ? animatedValue : stat.value;

  return (
    <span
      className="text-4xl md:text-5xl font-black"
      style={{ color: isDarkBackground ? colors.white : colors.black }}
    >
      {stat.prefix && <span>{stat.prefix}</span>}
      {displayValue}
      {stat.suffix && <span>{stat.suffix}</span>}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SOCIAL PROOF LOGOS - Company logos display
// ═══════════════════════════════════════════════════════════════════════════

export const SocialProofLogos = forwardRef<HTMLElement, SocialProofLogosProps>(
  (
    {
      heading,
      logos,
      style = "grayscale",
      backgroundColor,
      spacing = "lg",
      className = "",
      ...props
    },
    ref
  ) => {
    const spacingMap = {
      sm: "py-12 px-6",
      md: "py-16 px-6",
      lg: "py-20 px-8",
      xl: "py-24 px-8",
    };

    const styleClasses = {
      grayscale: "grayscale opacity-60 hover:grayscale-0 hover:opacity-100",
      color: "opacity-80 hover:opacity-100",
      "hover-reveal": "grayscale opacity-50 hover:grayscale-0 hover:opacity-100",
    };

    const isDarkBackground = backgroundColor === "dark";

    return (
      <section
        ref={ref}
        className={`${spacingMap[spacing]} ${className}`}
        style={getBackgroundStyle(backgroundColor)}
        {...props}
      >
        <div className="container mx-auto">
          <SectionHeader heading={heading} isDarkBackground={isDarkBackground} />

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
            {logos.map((logo, index) => {
              const accentColor = accentColors[index % accentColors.length];

              const LogoContent = (
                <div
                  className={`relative p-6 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all ${styleClasses[style]}`}
                >
                  {/* Corner accent */}
                  <div
                    className="absolute top-0 left-0 w-4 h-4"
                    style={{ backgroundColor: accentColor }}
                  />
                  <Image
                    src={logo.image}
                    alt={`${logo.name} logo`}
                    width={logo.width || 120}
                    height={logo.height || 48}
                    className="object-contain"
                  />
                </div>
              );

              return logo.url ? (
                <a
                  key={index}
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                  aria-label={logo.name}
                >
                  {LogoContent}
                </a>
              ) : (
                <div key={index} className="inline-block">
                  {LogoContent}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

SocialProofLogos.displayName = "SocialProofLogos";

// ═══════════════════════════════════════════════════════════════════════════
// SOCIAL PROOF STATS - Statistics display with multiple styles
// ═══════════════════════════════════════════════════════════════════════════

export const SocialProofStats = forwardRef<HTMLElement, SocialProofStatsProps>(
  (
    {
      heading,
      stats,
      style = "cards",
      animated = true,
      backgroundColor,
      spacing = "lg",
      className = "",
      ...props
    },
    ref
  ) => {
    const { ref: inViewRef, isInView } = useInView({ threshold: 0.3 });

    const spacingMap = {
      sm: "py-12 px-6",
      md: "py-16 px-6",
      lg: "py-20 px-8",
      xl: "py-24 px-8",
    };

    const isDarkBackground = backgroundColor === "dark";

    // Cards Style - Each stat in a bordered card
    if (style === "cards") {
      return (
        <section
          ref={ref}
          className={`${spacingMap[spacing]} ${className}`}
          style={getBackgroundStyle(backgroundColor)}
          {...props}
        >
          <div className="container mx-auto" ref={inViewRef}>
            <SectionHeader heading={heading} isDarkBackground={isDarkBackground} />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const accentColor = accentColors[index % accentColors.length];
                return (
                  <div
                    key={index}
                    className="bg-white text-center p-8 border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all"
                  >
                    {/* Accent bar at top */}
                    <div
                      className="w-full h-2 -mt-8 -mx-8 mb-6 border-b-[3px] border-black"
                      style={{
                        backgroundColor: accentColor,
                        width: "calc(100% + 4rem)",
                        marginLeft: "-2rem",
                      }}
                    />

                    <div className="mb-4">
                      <AnimatedStat stat={stat} animated={animated} isInView={isInView} />
                    </div>

                    <div
                      className="font-bold uppercase tracking-wider text-sm mb-2"
                      style={{ color: colors.black }}
                    >
                      {stat.label}
                    </div>

                    {stat.description && (
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(0,0,0,0.6)" }}>
                        {stat.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    }

    // Inline Style - Horizontal row of stats in one card
    if (style === "inline") {
      return (
        <section
          ref={ref}
          className={`${spacingMap[spacing]} ${className}`}
          style={getBackgroundStyle(backgroundColor)}
          {...props}
        >
          <div className="container mx-auto" ref={inViewRef}>
            <SectionHeader heading={heading} isDarkBackground={isDarkBackground} />

            <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((stat, index) => {
                  const accentColor = accentColors[index % accentColors.length];
                  const isLast = index === stats.length - 1;

                  return (
                    <div
                      key={index}
                      className={`text-center py-4 ${!isLast ? "lg:border-r-[3px] lg:border-black" : ""}`}
                    >
                      {/* Small accent square */}
                      <div
                        className="w-6 h-6 mx-auto mb-4 border-[2px] border-black"
                        style={{ backgroundColor: accentColor }}
                      />

                      <div className="mb-2">
                        <AnimatedStat stat={stat} animated={animated} isInView={isInView} />
                      </div>

                      <div
                        className="font-bold uppercase tracking-wider text-sm mb-1"
                        style={{ color: colors.black }}
                      >
                        {stat.label}
                      </div>

                      {stat.description && (
                        <p
                          className="text-xs leading-relaxed max-w-[200px] mx-auto"
                          style={{ color: "rgba(0,0,0,0.5)" }}
                        >
                          {stat.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      );
    }

    // Minimal Style - Just numbers, clean and simple
    return (
      <section
        ref={ref}
        className={`${spacingMap[spacing]} ${className}`}
        style={getBackgroundStyle(backgroundColor)}
        {...props}
      >
        <div className="container mx-auto" ref={inViewRef}>
          <SectionHeader heading={heading} isDarkBackground={isDarkBackground} />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
            {stats.map((stat, index) => {
              const accentColor = accentColors[index % accentColors.length];

              return (
                <div key={index} className="text-center">
                  {/* Decorative line */}
                  <div
                    className="w-12 h-1 mx-auto mb-6 border-[1px] border-black"
                    style={{ backgroundColor: accentColor }}
                  />

                  <div className="mb-2">
                    <AnimatedStat
                      stat={stat}
                      animated={animated}
                      isInView={isInView}
                      isDarkBackground={isDarkBackground}
                    />
                  </div>

                  <div
                    className="font-bold uppercase tracking-wider text-sm"
                    style={{ color: isDarkBackground ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.6)" }}
                  >
                    {stat.label}
                  </div>

                  {stat.description && (
                    <p
                      className="text-xs mt-2 leading-relaxed"
                      style={{ color: isDarkBackground ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)" }}
                    >
                      {stat.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
);

SocialProofStats.displayName = "SocialProofStats";

// Default export
export default {
  SocialProofLogos,
  SocialProofStats,
};
