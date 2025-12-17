"use client";

import { CheckIcon } from "@/components/icons";

/**
 * TrustBadges - Neobrutalism Style
 * Trust badges display with bold borders, hard shadows, and accent colors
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
  emerald: "#10B981",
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

interface TrustBadge {
  icon?: string;
  text: string;
  description?: string;
}

interface TrustBadgesProps {
  heading?: string;
  badges: TrustBadge[];
  layout?: "horizontal" | "grid";
  variant?: "default" | "minimal" | "detailed";
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
}

// Default trust badges if none provided
const DEFAULT_BADGES: TrustBadge[] = [
  { text: "Free Shipping", description: "On orders over $50" },
  { text: "Secure Checkout", description: "256-bit SSL encryption" },
  { text: "30-Day Returns", description: "Money-back guarantee" },
  { text: "24/7 Support", description: "Always here to help" },
];

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function TrustBadges({
  heading,
  badges = DEFAULT_BADGES,
  layout = "horizontal",
  variant = "default",
  spacing = "md",
  backgroundColor,
}: TrustBadgesProps) {
  const isDarkBackground = backgroundColor === "dark";

  const spacingMap = {
    sm: "py-6 px-4",
    md: "py-8 px-6",
    lg: "py-12 px-6",
    xl: "py-16 px-6",
  };

  const renderBadge = (badge: TrustBadge, index: number) => {
    const accentColor = accentColors[index % accentColors.length];

    if (variant === "minimal") {
      return (
        <div key={index} className="flex items-center gap-3">
          <div
            className="w-5 h-5 flex items-center justify-center border-[2px] border-black"
            style={{ backgroundColor: accentColor }}
          >
            <CheckIcon className="w-3 h-3" style={{ color: colors.black }} />
          </div>
          <span
            className="text-sm font-bold"
            style={{ color: isDarkBackground ? colors.white : colors.black }}
          >
            {badge.text}
          </span>
        </div>
      );
    }

    if (variant === "detailed") {
      return (
        <div
          key={index}
          className="flex items-start gap-4 p-6 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
        >
          {/* Accent bar on left */}
          <div
            className="w-1 self-stretch flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          />
          <div
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center border-[2px] border-black"
            style={{ backgroundColor: accentColor }}
          >
            {badge.icon ? (
              <span className="text-xl">{badge.icon}</span>
            ) : (
              <CheckIcon className="w-5 h-5" style={{ color: colors.black }} />
            )}
          </div>
          <div>
            <h3 className="font-black text-black uppercase tracking-tight mb-1">{badge.text}</h3>
            {badge.description && (
              <p className="text-sm" style={{ color: "rgba(0,0,0,0.6)" }}>
                {badge.description}
              </p>
            )}
          </div>
        </div>
      );
    }

    // Default variant
    return (
      <div
        key={index}
        className="flex items-center gap-3 p-4 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
      >
        {/* Corner accent */}
        <div
          className="absolute top-0 left-0 w-3 h-3"
          style={{ backgroundColor: accentColor }}
        />
        <div
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center border-[2px] border-black"
          style={{ backgroundColor: accentColor }}
        >
          {badge.icon ? (
            <span className="text-lg">{badge.icon}</span>
          ) : (
            <CheckIcon className="w-4 h-4" style={{ color: colors.black }} />
          )}
        </div>
        <div>
          <p className="text-sm font-black text-black uppercase tracking-tight">{badge.text}</p>
          {badge.description && (
            <p className="text-xs" style={{ color: "rgba(0,0,0,0.5)" }}>
              {badge.description}
            </p>
          )}
        </div>
      </div>
    );
  };

  const layoutClass =
    layout === "grid"
      ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      : variant === "minimal"
        ? "flex flex-wrap items-center justify-center gap-6"
        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4";

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        {heading && (
          <div className="text-center mb-8">
            <h2
              className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-4"
              style={{ color: isDarkBackground ? colors.white : colors.black }}
            >
              {heading}
            </h2>
            {/* Decorative underline */}
            <div className="flex justify-center gap-2">
              {accentColors.map((color, i) => (
                <div
                  key={i}
                  className="w-8 h-1.5 border-[1px] border-black"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        <div className={layoutClass}>
          {badges.map((badge, index) => (
            <div key={index} className="relative">
              {renderBadge(badge, index)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustBadges;
