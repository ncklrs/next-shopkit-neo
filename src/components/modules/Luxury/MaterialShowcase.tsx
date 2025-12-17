"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

/**
 * MaterialShowcase - Neobrutalism Style
 * Horizontal scrolling material cards with bold borders, accent colors, and hard shadows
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
  if (mappedColor) {
    return { backgroundColor: mappedColor };
  }

  return { backgroundColor };
}

// ═══════════════════════════════════════════════════════════════════════════
// TYPES
// ═══════════════════════════════════════════════════════════════════════════

export interface Material {
  id: string;
  image: string;
  name: string;
  description?: string;
  category?: string;
  price?: string;
}

export interface MaterialShowcaseProps {
  title?: string;
  subtitle?: string;
  materials: Material[];
  cardSize?: "small" | "medium" | "large"; // 200px, 300px, 400px width
  showDescription?: boolean;
  showPrice?: boolean;
  onMaterialClick?: (material: Material) => void;
  backgroundColor?: string;
  spacing?: "none" | "sm" | "md" | "lg";
}

interface MaterialCardProps {
  material: Material;
  index: number;
  cardSize: "small" | "medium" | "large";
  showDescription?: boolean;
  showPrice?: boolean;
  onClick?: (material: Material) => void;
  isPriority?: boolean;
  isDarkBackground?: boolean;
}

// ═══════════════════════════════════════════════════════════════════════════
// MATERIAL CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function MaterialCard({
  material,
  index,
  cardSize,
  showDescription = true,
  showPrice = false,
  onClick,
  isPriority = false,
  isDarkBackground = false,
}: MaterialCardProps) {
  const accentColor = accentColors[index % accentColors.length];

  const sizeMap = {
    small: "200px",
    medium: "300px",
    large: "400px",
  };

  const cardWidth = sizeMap[cardSize];

  return (
    <div
      className="flex-shrink-0 group cursor-pointer"
      style={{ width: cardWidth }}
      onClick={() => onClick?.(material)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick(material);
        }
      }}
    >
      {/* Card container */}
      <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
        {/* Accent bar at top */}
        <div
          className="h-2 w-full"
          style={{ backgroundColor: accentColor }}
        />

        {/* Material Image */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={material.image}
            alt={material.name}
            width={parseInt(cardWidth)}
            height={parseInt(cardWidth)}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            priority={isPriority}
          />

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Material Details */}
        <div className="p-4 border-t-[3px] border-black">
          <h3 className="font-black text-black uppercase tracking-tight text-lg mb-1">
            {material.name}
          </h3>

          {material.category && (
            <p className="text-xs font-bold uppercase tracking-wider text-black/60 mb-2">
              {material.category}
            </p>
          )}

          {showDescription && material.description && (
            <p className="text-sm text-black/70 mb-2 line-clamp-2">
              {material.description}
            </p>
          )}

          {showPrice && material.price && (
            <div
              className="inline-block px-3 py-1 border-[2px] border-black mt-2"
              style={{ backgroundColor: accentColor }}
            >
              <span className="font-black text-black">{material.price}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function MaterialShowcase({
  title,
  subtitle,
  materials,
  cardSize = "medium",
  showDescription = true,
  showPrice = false,
  onMaterialClick,
  backgroundColor,
  spacing = "md",
}: MaterialShowcaseProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const spacingMap = {
    none: "py-0 px-0",
    sm: "py-12 px-6",
    md: "py-16 md:py-24 px-6",
    lg: "py-24 md:py-32 px-6",
  };

  // Drag to scroll functionality
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  // Touch support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Responsive card size for mobile
  const [responsiveCardSize, setResponsiveCardSize] = useState(cardSize);

  useEffect(() => {
    const updateCardSize = () => {
      if (window.innerWidth < 640) {
        // Mobile: reduce card size
        setResponsiveCardSize(cardSize === "large" ? "medium" : cardSize === "medium" ? "small" : "small");
      } else {
        setResponsiveCardSize(cardSize);
      }
    };

    updateCardSize();
    window.addEventListener("resize", updateCardSize);
    return () => window.removeEventListener("resize", updateCardSize);
  }, [cardSize]);

  const isDarkBackground = backgroundColor === "dark";

  return (
    <section
      className={`${spacingMap[spacing]}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        {(title || subtitle) && (
          <div className="mb-12">
            {title && (
              <h2
                className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
                style={{ color: isDarkBackground ? colors.white : colors.black }}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className="text-lg max-w-2xl"
                style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
              >
                {subtitle}
              </p>
            )}
            {/* Decorative underline */}
            <div className="mt-6 flex gap-2">
              {accentColors.map((color, i) => (
                <div
                  key={i}
                  className="w-12 h-2 border-[2px] border-black"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Material Showcase Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-thin"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{
            cursor: isDragging ? "grabbing" : "grab",
            userSelect: "none",
          }}
        >
          {materials.map((material, index) => (
            <MaterialCard
              key={material.id}
              material={material}
              index={index}
              cardSize={responsiveCardSize}
              showDescription={showDescription}
              showPrice={showPrice}
              onClick={onMaterialClick}
              isPriority={index === 0}
              isDarkBackground={isDarkBackground}
            />
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-6 flex items-center gap-3">
          <div
            className="w-8 h-8 flex items-center justify-center border-[2px] border-black"
            style={{ backgroundColor: colors.yellow }}
          >
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </div>
          <span
            className="text-sm font-bold uppercase tracking-wider"
            style={{ color: isDarkBackground ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)" }}
          >
            Drag to scroll
          </span>
        </div>
      </div>
    </section>
  );
}

export default MaterialShowcase;
