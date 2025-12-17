"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

function getBackgroundStyle(backgroundColor?: string): React.CSSProperties | undefined {
  if (!backgroundColor) return undefined;

  const colorMap: Record<string, string> = {
    white: "var(--background)",
    default: "var(--background)",
    gray: "var(--background-secondary)",
    secondary: "var(--background-secondary)",
    primary: "var(--background-tertiary)",
    tertiary: "var(--background-tertiary)",
    cream: "var(--background-cream)",
    dark: "var(--background-dark)",
    transparent: "transparent",
  };

  const mappedColor = colorMap[backgroundColor.toLowerCase()];
  if (mappedColor) {
    return { backgroundColor: mappedColor };
  }

  return { backgroundColor };
}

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
  cardSize: "small" | "medium" | "large";
  showDescription?: boolean;
  showPrice?: boolean;
  onClick?: (material: Material) => void;
  isPriority?: boolean;
  isDarkBackground?: boolean;
}

function MaterialCard({
  material,
  cardSize,
  showDescription = true,
  showPrice = false,
  onClick,
  isPriority = false,
  isDarkBackground = false,
}: MaterialCardProps) {
  const sizeMap = {
    small: "200px",
    medium: "300px",
    large: "400px",
  };

  const cardWidth = sizeMap[cardSize];

  return (
    <div
      className="material-card"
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
      {/* Material Image */}
      <div className="material-card-image">
        <Image
          src={material.image}
          alt={material.name}
          width={parseInt(cardWidth)}
          height={parseInt(cardWidth)}
          className="object-cover"
          priority={isPriority}
        />
      </div>

      {/* Material Details */}
      <div className="space-y-1">
        <h3
          className="material-card-title"
          style={isDarkBackground ? { color: "var(--background-paper)" } : undefined}
        >
          {material.name}
        </h3>

        {material.category && (
          <p
            className="material-card-subtitle uppercase"
            style={isDarkBackground ? { color: "var(--foreground-muted)" } : undefined}
          >
            {material.category}
          </p>
        )}

        {showDescription && material.description && (
          <p
            className="material-card-subtitle"
            style={isDarkBackground ? { color: "var(--foreground-muted)" } : undefined}
          >
            {material.description}
          </p>
        )}

        {showPrice && material.price && (
          <p className="material-card-title text-[var(--accent-cyan)]">
            {material.price}
          </p>
        )}
      </div>
    </div>
  );
}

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
    md: "py-16 px-6",
    lg: "py-24 px-6",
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
      className={`section ${spacingMap[spacing]}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        {(title || subtitle) && (
          <div className="section-header section-header-left mb-12">
            {title && (
              <h2 className="section-title" style={isDarkBackground ? { color: "var(--background-paper)" } : undefined}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="section-subtitle" style={isDarkBackground ? { color: "var(--foreground-muted)" } : undefined}>
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Material Showcase Container */}
        <div
          ref={scrollContainerRef}
          className="material-showcase"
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
              cardSize={responsiveCardSize}
              showDescription={showDescription}
              showPrice={showPrice}
              onClick={onMaterialClick}
              isPriority={index === 0}
              isDarkBackground={isDarkBackground}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MaterialShowcase;
