"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ShoppingCartIcon, StarIcon } from "@/components/icons";

/**
 * ProductCarousel - Neobrutalism Style
 * Horizontal scrolling product carousel with bold borders and hard shadows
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

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: string | number;
  compareAtPrice?: string | number;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  badge?: string;
  rating?: number;
  reviewCount?: number;
  availableForSale?: boolean;
  /** Shopify variant ID for add-to-cart (e.g., "gid://shopify/ProductVariant/123") */
  firstVariantId?: string;
}

interface ProductCarouselProps {
  badge?: string;
  heading?: string;
  subheading?: string;
  products: Product[];
  autoplay?: boolean;
  autoplayInterval?: number;
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
  onProductClick?: (product: Product) => void;
  onAddToCart?: (productId: string) => void;
}

// ═══════════════════════════════════════════════════════════════════════════
// PRODUCT CARD COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

function ProductCard({
  product,
  index,
  onAddToCart,
  isPriority = false,
}: {
  product: Product;
  index: number;
  onAddToCart?: (productId: string) => void;
  isPriority?: boolean;
}) {
  const accentColor = accentColors[index % accentColors.length];
  const hasDiscount =
    product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(
        ((Number(product.compareAtPrice) - Number(product.price)) /
          Number(product.compareAtPrice)) *
          100
      )
    : 0;
  const isOutOfStock = product.availableForSale === false;
  const productUrl = `/products/${product.slug}`;

  return (
    <div className="flex-shrink-0 w-80 group">
      <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
        {/* Accent bar at top */}
        <div className="h-2 w-full" style={{ backgroundColor: accentColor }} />

        {/* Product Image */}
        <Link href={productUrl} className="relative aspect-square overflow-hidden block">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width || 400}
              height={product.image.height || 400}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              priority={isPriority}
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ backgroundColor: colors.gray }}
            >
              <span style={{ color: "rgba(0,0,0,0.5)" }}>No image</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.badge && (
              <div
                className="px-3 py-1 border-[2px] border-black shadow-[2px_2px_0_0_#000]"
                style={{ backgroundColor: colors.violet }}
              >
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  {product.badge}
                </span>
              </div>
            )}
            {isOutOfStock && (
              <div
                className="px-3 py-1 border-[2px] border-black"
                style={{ backgroundColor: colors.gray }}
              >
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
          {hasDiscount && (
            <div className="absolute top-3 right-3">
              <div
                className="px-3 py-1 border-[2px] border-black shadow-[2px_2px_0_0_#000]"
                style={{ backgroundColor: colors.coral }}
              >
                <span className="text-xs font-black text-black">-{discountPercent}%</span>
              </div>
            </div>
          )}
        </Link>

        {/* Product Details */}
        <div className="p-5 border-t-[3px] border-black">
          <Link href={productUrl}>
            <h3 className="font-black text-black uppercase tracking-tight text-lg mb-2 hover:opacity-70 transition-opacity line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          {product.rating !== undefined && (
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 flex items-center justify-center border-[1px] border-black"
                  style={{
                    backgroundColor: i < Math.floor(product.rating!) ? colors.yellow : colors.gray,
                  }}
                >
                  <StarIcon className="w-3 h-3" style={{ color: colors.black }} />
                </div>
              ))}
              {product.reviewCount !== undefined && (
                <span className="text-xs font-bold ml-1" style={{ color: "rgba(0,0,0,0.5)" }}>
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-4">
            <div
              className="inline-block px-3 py-1 border-[2px] border-black"
              style={{ backgroundColor: colors.yellow }}
            >
              <span className="text-xl font-black text-black">
                {typeof product.price === "number" ? `$${product.price}` : product.price}
              </span>
            </div>
            {hasDiscount && (
              <span className="text-sm font-bold line-through" style={{ color: "rgba(0,0,0,0.4)" }}>
                {typeof product.compareAtPrice === "number"
                  ? `$${product.compareAtPrice}`
                  : product.compareAtPrice}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() => {
              if (product.firstVariantId) {
                onAddToCart?.(product.firstVariantId);
              }
            }}
            disabled={!product.firstVariantId || isOutOfStock}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
            style={{ backgroundColor: colors.cyan }}
          >
            <ShoppingCartIcon className="w-4 h-4" />
            <span className="text-sm">Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function ProductCarousel({
  badge,
  heading,
  subheading,
  products,
  autoplay = false,
  autoplayInterval = 5000,
  spacing = "xl",
  backgroundColor,
  onAddToCart,
}: ProductCarouselProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isDarkBackground = backgroundColor === "dark";

  const spacingMap = {
    sm: "py-12 px-4",
    md: "py-16 px-6",
    lg: "py-20 px-6",
    xl: "py-24 px-6",
  };

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 350; // Width of card + gap
    const newPosition =
      direction === "left"
        ? Math.max(0, scrollPosition - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, scrollPosition + scrollAmount);

    container.scrollTo({ left: newPosition, behavior: "smooth" });
    setScrollPosition(newPosition);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      setScrollPosition(container.scrollLeft);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);

  // Autoplay
  useEffect(() => {
    if (!autoplay) return;

    const interval = setInterval(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const maxScroll = container.scrollWidth - container.clientWidth;
      const nextPosition = scrollPosition + 350;

      if (nextPosition >= maxScroll) {
        container.scrollTo({ left: 0, behavior: "smooth" });
        setScrollPosition(0);
      } else {
        scroll("right");
      }
    }, autoplayInterval);

    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, scrollPosition]);

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight =
    scrollContainerRef.current &&
    scrollPosition < scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth;

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex items-end justify-between mb-12">
          <div className="max-w-3xl">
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
            {(heading || subheading) && (
              <div className="mt-6 flex gap-2">
                {accentColors.map((color, i) => (
                  <div
                    key={i}
                    className="w-10 h-2 border-[2px] border-black"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-12 h-12 flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.white }}
            >
              <ArrowLeftIcon className="w-5 h-5 text-black" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-12 h-12 flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.yellow }}
            >
              <ArrowRightIcon className="w-5 h-5 text-black" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                index={index}
                onAddToCart={onAddToCart}
                isPriority={index === 0}
              />
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden justify-center gap-3 mt-6">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className="w-12 h-12 flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
            style={{ backgroundColor: colors.white }}
          >
            <ArrowLeftIcon className="w-5 h-5 text-black" />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className="w-12 h-12 flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
            style={{ backgroundColor: colors.yellow }}
          >
            <ArrowRightIcon className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductCarousel;
