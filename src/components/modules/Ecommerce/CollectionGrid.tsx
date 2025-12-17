"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

/**
 * CollectionGrid - Neobrutalism Style
 * Collection cards grid with bold borders, hard shadows, and accent colors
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

interface Collection {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  productCount?: number;
}

interface CollectionGridProps {
  badge?: string;
  heading?: string;
  subheading?: string;
  collections: Collection[];
  columns?: 2 | 3 | 4;
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
  onCollectionClick?: (collection: Collection) => void;
}

// ═══════════════════════════════════════════════════════════════════════════
// COLLECTION CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function CollectionCard({ collection, index }: { collection: Collection; index: number }) {
  const accentColor = accentColors[index % accentColors.length];
  const collectionUrl = `/collections/${collection.slug}`;

  return (
    <Link
      href={collectionUrl}
      className="group relative overflow-hidden bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all block"
    >
      {/* Accent bar at top */}
      <div className="h-2 w-full" style={{ backgroundColor: accentColor }} />

      {/* Collection Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {collection.image ? (
          <Image
            src={collection.image.src}
            alt={collection.image.alt}
            width={collection.image.width || 600}
            height={collection.image.height || 450}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ backgroundColor: colors.gray }}
          >
            <span style={{ color: "rgba(0,0,0,0.5)" }}>No image</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
      </div>

      {/* Content */}
      <div className="p-6 border-t-[3px] border-black">
        <h3 className="font-black text-black uppercase tracking-tight text-xl mb-2 group-hover:opacity-70 transition-opacity">
          {collection.name}
        </h3>

        {collection.description && (
          <p className="text-sm mb-4 line-clamp-2" style={{ color: "rgba(0,0,0,0.6)" }}>
            {collection.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          {collection.productCount !== undefined && (
            <div
              className="px-3 py-1 border-[2px] border-black"
              style={{ backgroundColor: colors.gray }}
            >
              <span className="text-xs font-bold text-black">
                {collection.productCount} Products
              </span>
            </div>
          )}
          <div
            className="flex items-center gap-2 px-3 py-2 border-[2px] border-black group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[4px_4px_0_0_#000] transition-all"
            style={{ backgroundColor: accentColor }}
          >
            <span className="text-xs font-black uppercase tracking-wider text-black">Shop</span>
            <ArrowRightIcon className="w-4 h-4 text-black transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function CollectionGrid({
  badge,
  heading,
  subheading,
  collections,
  columns = 3,
  spacing = "xl",
  backgroundColor,
}: CollectionGridProps) {
  const isDarkBackground = backgroundColor === "dark";

  const spacingMap = {
    sm: "py-12 px-4",
    md: "py-16 px-6",
    lg: "py-20 px-6",
    xl: "py-24 px-6",
  };

  const columnMap = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        {/* Section Header */}
        {(heading || subheading) && (
          <div className="text-center max-w-3xl mx-auto mb-16">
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
                className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
                style={{ color: isDarkBackground ? colors.white : colors.black }}
              >
                {heading}
              </h2>
            )}
            {subheading && (
              <p
                className="text-lg"
                style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
              >
                {subheading}
              </p>
            )}
            {/* Decorative underline */}
            <div className="mt-6 flex justify-center gap-2">
              {accentColors.map((color, i) => (
                <div
                  key={i}
                  className="w-10 h-2 border-[2px] border-black"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Collections Grid */}
        <div className={`grid ${columnMap[columns]} gap-8`}>
          {collections.map((collection, index) => (
            <CollectionCard key={collection._id} collection={collection} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default CollectionGrid;
