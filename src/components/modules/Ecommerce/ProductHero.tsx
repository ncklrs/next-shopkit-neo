"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckIcon, ShoppingCartIcon, HeartIcon, StarIcon } from "@/components/icons";

/**
 * ProductHero - Neobrutalism Style
 * Product detail hero section with bold borders, hard shadows, and accent colors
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

interface ProductImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface ProductVariant {
  id: string;
  name: string;
  options: string[];
  selectedOption?: string;
}

/** Shopify variant data for cart lookup */
interface ShopifyVariant {
  id: string;
  title: string;
  option1?: string;
  option2?: string;
  option3?: string;
  price?: number;
  availableForSale?: boolean;
}

interface TrustBadge {
  icon?: string;
  text: string;
}

interface ProductHeroProps {
  badge?: string;
  productName: string;
  price: string | number;
  compareAtPrice?: string | number;
  description?: string;
  rating?: number;
  reviewCount?: number;
  images?: ProductImage[];
  /** Option groups for UI display (Color, Size, etc.) */
  variants?: ProductVariant[];
  /** All Shopify variants with their IDs for cart lookup */
  shopifyVariants?: ShopifyVariant[];
  /** First variant ID for simple single-variant products */
  firstVariantId?: string;
  trustBadges?: TrustBadge[];
  inStock?: boolean;
  ctaText?: string;
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
  /** Called with the Shopify variant ID when adding to cart */
  onAddToCart?: (variantId: string) => void;
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function ProductHero({
  badge,
  productName,
  price,
  compareAtPrice,
  description,
  rating = 5,
  reviewCount,
  images,
  variants,
  shopifyVariants,
  firstVariantId,
  trustBadges,
  inStock = true,
  ctaText = "Add to Cart",
  spacing = "xl",
  backgroundColor,
  onAddToCart,
}: ProductHeroProps) {
  // Ensure arrays are never null (handle edge cases from GROQ queries)
  const safeImages = images ?? [];
  const safeVariants = variants ?? [];
  const safeShopifyVariants = shopifyVariants ?? [];
  const safeTrustBadges = trustBadges ?? [];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    safeVariants.forEach((variant) => {
      if (variant.selectedOption) {
        initial[variant.name] = variant.selectedOption;
      } else if (variant.options && variant.options.length > 0) {
        initial[variant.name] = variant.options[0];
      }
    });
    return initial;
  });

  /**
   * Find the Shopify variant ID based on selected options.
   * Shopify variants have option1, option2, option3 fields that match the selected values.
   */
  const findVariantId = (): string | undefined => {
    // For single-variant products, use firstVariantId
    if (safeShopifyVariants.length <= 1) {
      return firstVariantId;
    }

    // Get the selected option values in order
    const selectedValues = safeVariants.map((v) => selectedVariants[v.name]).filter(Boolean);

    // Find matching variant
    const matchingVariant = safeShopifyVariants.find((sv) => {
      const variantOptions = [sv.option1, sv.option2, sv.option3].filter(Boolean);
      return selectedValues.every((val, idx) => variantOptions[idx] === val);
    });

    return matchingVariant?.id || firstVariantId;
  };

  const spacingMap = {
    sm: "py-12 px-4",
    md: "py-16 px-6",
    lg: "py-20 px-6",
    xl: "py-24 px-6",
  };

  const handleVariantChange = (variantName: string, option: string) => {
    setSelectedVariants((prev) => ({ ...prev, [variantName]: option }));
  };

  const handleAddToCart = () => {
    const variantId = findVariantId();
    if (variantId) {
      onAddToCart?.(variantId);
    }
  };

  // Check if we can add to cart (need a variant ID)
  const canAddToCart = !!(firstVariantId || safeShopifyVariants.length > 0);

  const hasDiscount = compareAtPrice && Number(compareAtPrice) > Number(price);
  const discountPercent = hasDiscount
    ? Math.round(((Number(compareAtPrice) - Number(price)) / Number(compareAtPrice)) * 100)
    : 0;

  const isDarkBackground = backgroundColor === "dark";

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Product Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000]">
              {safeImages.length > 0 ? (
                <Image
                  src={safeImages[selectedImage].src}
                  alt={safeImages[selectedImage].alt}
                  width={safeImages[selectedImage].width || 800}
                  height={safeImages[selectedImage].height || 800}
                  className="w-full h-full object-cover"
                  priority
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ backgroundColor: colors.gray }}
                >
                  <span style={{ color: "rgba(0,0,0,0.5)" }}>No image</span>
                </div>
              )}

              {badge && (
                <div
                  className="absolute top-4 left-4 px-4 py-2 border-[3px] border-black shadow-[4px_4px_0_0_#000]"
                  style={{ backgroundColor: colors.coral }}
                >
                  <span className="text-xs font-black uppercase tracking-wider text-black">
                    {badge}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {safeImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {safeImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-square overflow-hidden border-[3px] border-black transition-all ${
                      selectedImage === index
                        ? "shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
                        : "shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]"
                    }`}
                    style={{
                      backgroundColor: selectedImage === index ? colors.cyan : colors.white,
                    }}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={200}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Product Name */}
            <div>
              <h1
                className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4"
                style={{ color: isDarkBackground ? colors.white : colors.black }}
              >
                {productName}
              </h1>

              {/* Rating */}
              {reviewCount !== undefined && (
                <div className="flex items-center gap-3">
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
                  <span
                    className="text-sm font-bold"
                    style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
                  >
                    {rating.toFixed(1)} ({reviewCount} reviews)
                  </span>
                </div>
              )}
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 flex-wrap">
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

            {/* Description */}
            {description && (
              <p
                className="text-lg"
                style={{ color: isDarkBackground ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.6)" }}
              >
                {description}
              </p>
            )}

            {/* Variants */}
            {safeVariants.length > 0 && (
              <div className="space-y-4">
                {safeVariants.map((variant, variantIndex) => {
                  const accentColor = accentColors[variantIndex % accentColors.length];
                  return (
                    <div key={variant.id}>
                      <label
                        className="block text-sm font-black uppercase tracking-wider mb-3"
                        style={{ color: isDarkBackground ? colors.white : colors.black }}
                      >
                        {variant.name}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {(variant.options || []).map((option) => (
                          <button
                            key={option}
                            onClick={() => handleVariantChange(variant.name, option)}
                            className={`px-4 py-2 border-[3px] border-black font-bold transition-all ${
                              selectedVariants[variant.name] === option
                                ? "shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
                                : "shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]"
                            }`}
                            style={{
                              backgroundColor:
                                selectedVariants[variant.name] === option
                                  ? accentColor
                                  : colors.white,
                              color: colors.black,
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 border-[2px] border-black"
                style={{ backgroundColor: inStock ? colors.emerald : colors.rose }}
              />
              <span
                className="text-sm font-black uppercase tracking-wider"
                style={{ color: isDarkBackground ? colors.white : colors.black }}
              >
                {inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={!inStock || !canAddToCart}
                className="flex-1 flex items-center justify-center gap-3 px-8 py-4 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[6px_6px_0_0_#000]"
                style={{ backgroundColor: colors.cyan }}
              >
                <ShoppingCartIcon className="w-5 h-5" />
                {ctaText}
              </button>
              <button
                className="flex items-center justify-center gap-3 px-6 py-4 font-black uppercase tracking-wider border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
                style={{
                  backgroundColor: colors.white,
                  color: colors.black,
                }}
              >
                <HeartIcon className="w-5 h-5" />
                Save
              </button>
            </div>

            {/* Trust Badges */}
            {safeTrustBadges.length > 0 && (
              <div
                className="pt-6 border-t-[3px]"
                style={{ borderColor: isDarkBackground ? "rgba(255,255,255,0.2)" : colors.black }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {safeTrustBadges.map((badge, index) => {
                    const accentColor = accentColors[index % accentColors.length];
                    return (
                      <div key={index} className="flex items-center gap-3">
                        <div
                          className="w-6 h-6 flex items-center justify-center border-[2px] border-black flex-shrink-0"
                          style={{ backgroundColor: accentColor }}
                        >
                          <CheckIcon className="w-4 h-4" style={{ color: colors.black }} />
                        </div>
                        <span
                          className="text-sm font-bold"
                          style={{
                            color: isDarkBackground ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.7)",
                          }}
                        >
                          {badge.text}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductHero;
