"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckIcon, ShoppingCartIcon, StarIcon, ArrowRightIcon } from "@/components/icons";

/**
 * FeaturedProduct - Neobrutalism Style
 * Hero-style product showcase with bold borders, hard shadows, and accent colors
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
  rose: "#F43F5E",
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

interface Feature {
  icon?: string;
  text: string;
}

interface FeaturedProductProps {
  badge?: string;
  productName: string;
  productSlug?: string;
  description?: string;
  price: string | number;
  compareAtPrice?: string | number;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  features?: Feature[];
  rating?: number;
  reviewCount?: number;
  ctaText?: string;
  ctaLink?: string;
  imagePosition?: "left" | "right";
  inStock?: boolean;
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
  onCTAClick?: () => void;
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function FeaturedProduct({
  badge,
  productName,
  productSlug,
  description,
  price,
  compareAtPrice,
  image,
  features = [],
  rating,
  reviewCount,
  ctaText = "Shop Now",
  ctaLink,
  imagePosition = "right",
  inStock = true,
  spacing = "xl",
  backgroundColor,
  onCTAClick,
}: FeaturedProductProps) {
  // Determine the link - prefer ctaLink, fallback to product page
  const productUrl = ctaLink || (productSlug ? `/products/${productSlug}` : undefined);
  const spacingMap = {
    sm: "py-12 px-4",
    md: "py-16 px-6",
    lg: "py-20 px-6",
    xl: "py-24 px-6",
  };

  const hasDiscount = compareAtPrice && Number(compareAtPrice) > Number(price);
  const discountPercent = hasDiscount
    ? Math.round(((Number(compareAtPrice) - Number(price)) / Number(compareAtPrice)) * 100)
    : 0;

  const imageOnLeft = imagePosition === "left";

  const ButtonContent = (
    <>
      <ShoppingCartIcon className="w-5 h-5" />
      <span>{ctaText}</span>
      <ArrowRightIcon className="w-4 h-4" />
    </>
  );

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        <div className="relative overflow-hidden bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000]">
          <div
            className={`grid lg:grid-cols-2 gap-0 items-stretch ${imageOnLeft ? "lg:flex-row-reverse" : ""}`}
          >
            {/* Product Details */}
            <div className={`p-8 md:p-12 lg:p-16 ${imageOnLeft ? "lg:order-2" : ""}`}>
              {badge && (
                <div
                  className="inline-block px-4 py-2 mb-6 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
                  style={{ backgroundColor: colors.violet }}
                >
                  <span className="text-xs font-black uppercase tracking-wider text-black">
                    {badge}
                  </span>
                </div>
              )}

              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6 text-black">
                {productName}
              </h2>

              {/* Rating */}
              {rating !== undefined && reviewCount !== undefined && (
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-6 h-6 flex items-center justify-center border-[2px] border-black"
                        style={{
                          backgroundColor: i < Math.floor(rating) ? colors.yellow : colors.gray,
                        }}
                      >
                        <StarIcon className="w-4 h-4" style={{ color: colors.black }} />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-bold" style={{ color: "rgba(0,0,0,0.6)" }}>
                    {rating.toFixed(1)} ({reviewCount} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-4 flex-wrap mb-6">
                <div
                  className="inline-block px-6 py-3 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
                  style={{ backgroundColor: colors.yellow }}
                >
                  <span className="text-4xl md:text-5xl font-black text-black">
                    {typeof price === "number" ? `$${price}` : price}
                  </span>
                </div>
                {hasDiscount && (
                  <>
                    <span
                      className="text-2xl font-bold line-through"
                      style={{ color: "rgba(0,0,0,0.4)" }}
                    >
                      {typeof compareAtPrice === "number" ? `$${compareAtPrice}` : compareAtPrice}
                    </span>
                    <div
                      className="px-3 py-1 border-[2px] border-black"
                      style={{ backgroundColor: colors.coral }}
                    >
                      <span className="text-sm font-black text-black">Save {discountPercent}%</span>
                    </div>
                  </>
                )}
              </div>

              {description && (
                <p className="text-lg mb-8" style={{ color: "rgba(0,0,0,0.6)" }}>
                  {description}
                </p>
              )}

              {/* Features */}
              {features.length > 0 && (
                <ul className="space-y-4 mb-8">
                  {features.map((feature, index) => {
                    const accentColor = accentColors[index % accentColors.length];
                    return (
                      <li key={index} className="flex items-start gap-3">
                        <div
                          className="flex-shrink-0 w-6 h-6 flex items-center justify-center border-[2px] border-black mt-0.5"
                          style={{ backgroundColor: accentColor }}
                        >
                          <CheckIcon className="w-4 h-4" style={{ color: colors.black }} />
                        </div>
                        <span className="text-base font-medium text-black">{feature.text}</span>
                      </li>
                    );
                  })}
                </ul>
              )}

              {/* Stock Status */}
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-4 h-4 border-[2px] border-black"
                  style={{ backgroundColor: inStock ? colors.emerald : colors.rose }}
                />
                <span className="text-sm font-black uppercase tracking-wider text-black">
                  {inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* CTA Button */}
              {productUrl ? (
                <Link
                  href={productUrl}
                  className={`inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all ${!inStock ? "opacity-50 pointer-events-none" : ""}`}
                  style={{ backgroundColor: colors.cyan }}
                >
                  {ButtonContent}
                </Link>
              ) : (
                <button
                  onClick={onCTAClick}
                  disabled={!inStock}
                  className="inline-flex items-center gap-3 px-8 py-4 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0_0_#000]"
                  style={{ backgroundColor: colors.cyan }}
                >
                  {ButtonContent}
                </button>
              )}
            </div>

            {/* Product Image */}
            {image && (
              <div
                className={`relative aspect-square lg:aspect-auto lg:h-full ${imageOnLeft ? "lg:order-1" : ""}`}
              >
                {/* Border frame effect */}
                <div className="absolute inset-4 border-[4px] border-black shadow-[6px_6px_0_0_#000] z-10 pointer-events-none" />

                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width || 800}
                  height={image.height || 800}
                  className="w-full h-full object-cover"
                  priority
                />

                {/* Corner accent */}
                <div
                  className="absolute top-4 left-4 w-12 h-12 border-[3px] border-black z-20"
                  style={{ backgroundColor: colors.coral }}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProduct;
