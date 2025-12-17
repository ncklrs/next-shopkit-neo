"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/icons";

/**
 * Collection Hero Module - Neobrutalism Style
 *
 * Full-width hero for collection/category pages with lifestyle imagery,
 * bold typography, and high-contrast navigation tabs.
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

export interface CategoryNav {
  label: string;
  href: string;
  active?: boolean;
}

export interface CollectionHeroProps {
  /** Background image for the hero section (URL string or Sanity image object) */
  backgroundImage: string | { src: string; alt?: string; hotspot?: { x: number; y: number } };
  /** Main collection title */
  title: string;
  /** Optional small uppercase text above title */
  subtitle?: string;
  /** Collection description text */
  description?: string;
  /** Category navigation tabs */
  categories?: CategoryNav[];
  /** Overlay style for text readability */
  overlay?: "none" | "dark-bottom" | "warm-bottom" | "full-dark";
  /** Text color theme */
  textColor?: "light" | "dark";
  /** Content alignment */
  alignment?: "left" | "center";
  /** Hero section height */
  height?: "medium" | "tall" | "full";
  /** Show breadcrumb navigation */
  showBreadcrumb?: boolean;
  /** Breadcrumb items */
  breadcrumb?: { label: string; href: string }[];
  /** Optional call-to-action button */
  cta?: { label: string; href: string };
  /** Optional product count to display */
  productCount?: number;
  /** Section spacing */
  spacing?: "none" | "sm" | "md" | "lg";
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function CollectionHero({
  backgroundImage,
  title,
  subtitle,
  description,
  categories = [],
  overlay = "dark-bottom",
  textColor = "light",
  alignment = "left",
  height = "tall",
  showBreadcrumb = false,
  breadcrumb = [],
  cta,
  productCount,
  spacing = "none",
}: CollectionHeroProps) {
  // Extract image data - handle both string URLs and image objects
  const imageUrl = typeof backgroundImage === "string"
    ? backgroundImage
    : backgroundImage.src;

  const imageAlt = typeof backgroundImage === "string"
    ? title
    : (backgroundImage.alt || title);

  const hotspot = typeof backgroundImage === "object" && backgroundImage.hotspot
    ? backgroundImage.hotspot
    : undefined;

  // Calculate object position from hotspot for focal point
  const objectPosition = hotspot
    ? `${hotspot.x * 100}% ${hotspot.y * 100}%`
    : "center";

  // Height mapping
  const heightClass = {
    medium: "min-h-[50vh]",
    tall: "min-h-[60vh]",
    full: "min-h-[80vh]",
  }[height];

  // Overlay style
  const getOverlayStyle = () => {
    switch (overlay) {
      case "dark-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)";
      case "warm-bottom":
        return "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)";
      case "full-dark":
        return "rgba(0,0,0,0.4)";
      default:
        return "none";
    }
  };

  // Text colors
  const isLight = textColor === "light";
  const titleColor = isLight ? colors.white : colors.black;
  const bodyColor = isLight ? "rgba(255,255,255,0.9)" : "rgba(0,0,0,0.7)";

  // Alignment classes
  const alignmentClass = alignment === "center"
    ? "items-center text-center mx-auto"
    : "items-start text-left";

  // Spacing classes
  const spacingClass = {
    none: "p-0",
    sm: "px-4 py-8",
    md: "px-6 py-12",
    lg: "px-8 py-16",
  }[spacing];

  return (
    <section className={`relative ${heightClass} ${spacingClass}`}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          className="object-cover"
          style={{ objectPosition }}
          priority
          sizes="100vw"
        />
      </div>

      {/* Overlay for text readability */}
      {overlay !== "none" && (
        <div
          className="absolute inset-0 z-[1]"
          style={{ background: getOverlayStyle() }}
        />
      )}

      {/* Content Container */}
      <div className="container mx-auto h-full flex flex-col justify-end relative z-10 px-6 py-16 md:px-8">
        {/* Breadcrumb Navigation */}
        {showBreadcrumb && breadcrumb.length > 0 && (
          <nav className="mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2">
              {breadcrumb.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  {index > 0 && (
                    <ChevronRightIcon
                      className="w-4 h-4"
                      style={{ color: isLight ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.4)" }}
                    />
                  )}
                  <Link
                    href={item.href}
                    className="text-xs font-bold uppercase tracking-wider hover:underline underline-offset-4"
                    style={{ color: isLight ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.6)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Main Content */}
        <div className={`max-w-4xl ${alignmentClass}`}>
          {/* Subtitle / Eyebrow */}
          {subtitle && (
            <div
              className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.coral }}
            >
              <span className="text-xs md:text-sm font-black uppercase tracking-wider text-black">
                {subtitle}
              </span>
            </div>
          )}

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight mb-4"
            style={{
              color: titleColor,
              textShadow: isLight ? "4px 4px 0 rgba(0,0,0,0.3)" : "none",
            }}
          >
            {title}
          </h1>

          {/* Product Count */}
          {productCount !== undefined && (
            <div
              className="inline-block px-3 py-1 mb-6 border-[2px] border-black"
              style={{ backgroundColor: colors.white }}
            >
              <span className="text-sm font-bold text-black">
                {productCount} {productCount === 1 ? "Product" : "Products"}
              </span>
            </div>
          )}

          {/* Description */}
          {description && (
            <p
              className="text-lg md:text-xl max-w-2xl mb-8"
              style={{
                color: bodyColor,
                marginLeft: alignment === "center" ? "auto" : undefined,
                marginRight: alignment === "center" ? "auto" : undefined,
              }}
            >
              {description}
            </p>
          )}

          {/* CTA Button */}
          {cta && (
            <div className="mb-8">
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

          {/* Category Navigation Tabs */}
          {categories.length > 0 && (
            <nav className="flex flex-wrap gap-3" aria-label="Category navigation">
              {categories.map((category, index) => {
                const accentColor = accentColors[index % accentColors.length];
                return (
                  <Link
                    key={index}
                    href={category.href}
                    className={`px-5 py-3 font-bold uppercase tracking-wider text-sm border-[3px] border-black transition-all ${
                      category.active
                        ? "shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
                        : "shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]"
                    }`}
                    style={{
                      backgroundColor: category.active ? accentColor : colors.white,
                      color: colors.black,
                    }}
                    aria-current={category.active ? "page" : undefined}
                  >
                    {category.label}
                  </Link>
                );
              })}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default CollectionHero;
