"use client";

import { type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/icons";

/**
 * Collection Hero Module - RH/Arhaus Category Landing Style
 *
 * Full-width hero for collection/category pages with lifestyle imagery,
 * collection details, and category navigation tabs. Inspired by RH and
 * Arhaus category landing pages.
 *
 * Features:
 * - Full-width lifestyle image background
 * - Collection title and description overlay
 * - Category/subcategory navigation tabs with active states
 * - Atmospheric overlays for text readability
 * - Breadcrumb navigation support
 * - Optional product count display
 * - Responsive mobile layout
 * - Flexible height options
 */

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

  // Height mapping - RH style tall heroes
  const heightClass = {
    medium: "min-h-[50vh]",
    tall: "min-h-[60vh]",
    full: "min-h-[80vh]",
  }[height];

  // Overlay style mapping
  const overlayClass = {
    none: "",
    "dark-bottom": "overlay-dark-bottom",
    "warm-bottom": "overlay-warm-bottom",
    "full-dark": "bg-black/40",
  }[overlay];

  // Text color classes
  const textColorClass = textColor === "light"
    ? "text-[var(--background-paper)]"
    : "text-[var(--foreground)]";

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
    <section className={`collection-hero ${heightClass} ${spacingClass} relative`}>
      {/* Background Image */}
      <div className="collection-hero-media">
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
        <div className={`absolute inset-0 z-[1] ${overlayClass}`} />
      )}

      {/* Content Container */}
      <div className="container mx-auto h-full flex flex-col justify-end relative z-10 px-6 py-16 md:px-8">
        {/* Breadcrumb Navigation */}
        {showBreadcrumb && breadcrumb.length > 0 && (
          <nav
            className={`mb-8 ${textColorClass} opacity-80`}
            aria-label="Breadcrumb"
          >
            <ol className="flex items-center gap-2 text-xs uppercase tracking-wider">
              {breadcrumb.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  {index > 0 && (
                    <ChevronRightIcon className="w-3 h-3 opacity-60" />
                  )}
                  <Link
                    href={item.href}
                    className="hover:opacity-100 transition-opacity"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Main Content */}
        <div className={`collection-hero-content max-w-4xl ${alignmentClass}`}>
          {/* Subtitle / Eyebrow */}
          {subtitle && (
            <p className={`subtitle-editorial mb-4 ${textColor === "light" ? "subtitle-editorial-light" : ""}`}>
              {subtitle}
            </p>
          )}

          {/* Title */}
          <h1 className={`title-editorial mb-4 ${textColor === "light" ? "title-editorial-light" : ""}`}>
            {title}
          </h1>

          {/* Product Count */}
          {productCount !== undefined && (
            <p className={`eyebrow mb-6 ${textColorClass} opacity-70`}>
              {productCount} {productCount === 1 ? "Product" : "Products"}
            </p>
          )}

          {/* Description */}
          {description && (
            <p className={`body-lg max-w-2xl mb-8 ${textColorClass} ${textColor === "light" ? "opacity-90" : "opacity-80"} ${alignment === "center" ? "mx-auto" : ""}`}>
              {description}
            </p>
          )}

          {/* CTA Button */}
          {cta && (
            <div className="mb-8">
              <Button
                variant={textColor === "light" ? "outline" : "primary"}
                size="lg"
                onClick={() => window.location.href = cta.href}
                rightIcon={<ArrowRightIcon className="w-4 h-4" />}
                className={textColor === "light" ? "border-white/30 text-white hover:bg-white/10" : ""}
              >
                {cta.label}
              </Button>
            </div>
          )}

          {/* Category Navigation Tabs */}
          {categories.length > 0 && (
            <nav className="collection-nav" aria-label="Category navigation">
              {categories.map((category, index) => (
                <Link
                  key={index}
                  href={category.href}
                  className={`collection-nav-item ${category.active ? "active" : ""}`}
                  aria-current={category.active ? "page" : undefined}
                >
                  {category.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>

      {/* Subtle grain texture overlay - MAISON signature */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-[2]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
        }}
      />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default CollectionHero;
