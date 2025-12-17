"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ShoppingCartIcon, StarIcon } from "@/components/icons";

/**
 * RelatedProducts - Neobrutalism Style
 * Related products carousel/grid with bold borders and hard shadows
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
  availableForSale?: boolean;
  /** Shopify variant ID for add-to-cart (e.g., "gid://shopify/ProductVariant/123") */
  firstVariantId?: string;
}

interface RelatedProductsProps {
  heading?: string;
  products: Product[];
  layout?: "carousel" | "grid";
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
}: {
  product: Product;
  index: number;
  onAddToCart?: (productId: string) => void;
}) {
  const accentColor = accentColors[index % accentColors.length];
  const hasDiscount =
    product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price);
  const isOutOfStock = product.availableForSale === false;
  const productUrl = `/products/${product.slug}`;

  return (
    <div className="flex-shrink-0 w-64 group">
      <div className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all overflow-hidden">
        {/* Accent bar at top */}
        <div className="h-1.5 w-full" style={{ backgroundColor: accentColor }} />

        {/* Product Image */}
        <Link href={productUrl} className="relative aspect-square overflow-hidden block">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width || 300}
              height={product.image.height || 300}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ backgroundColor: colors.gray }}
            >
              <span className="text-sm" style={{ color: "rgba(0,0,0,0.5)" }}>
                No image
              </span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.badge && (
              <div
                className="px-2 py-1 border-[2px] border-black shadow-[2px_2px_0_0_#000]"
                style={{ backgroundColor: colors.violet }}
              >
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  {product.badge}
                </span>
              </div>
            )}
            {isOutOfStock && (
              <div
                className="px-2 py-1 border-[2px] border-black"
                style={{ backgroundColor: colors.gray }}
              >
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </Link>

        {/* Product Details */}
        <div className="p-4 border-t-[3px] border-black">
          <Link href={productUrl}>
            <h3 className="text-sm font-black text-black uppercase tracking-tight mb-2 hover:opacity-70 transition-opacity line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          {product.rating !== undefined && (
            <div className="flex items-center gap-0.5 mb-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 flex items-center justify-center border-[1px] border-black"
                  style={{
                    backgroundColor: i < Math.floor(product.rating!) ? colors.yellow : colors.gray,
                  }}
                >
                  <StarIcon className="w-2 h-2" style={{ color: colors.black }} />
                </div>
              ))}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <div
              className="inline-block px-2 py-0.5 border-[2px] border-black"
              style={{ backgroundColor: colors.yellow }}
            >
              <span className="text-base font-black text-black">
                {typeof product.price === "number" ? `$${product.price}` : product.price}
              </span>
            </div>
            {hasDiscount && (
              <span className="text-xs font-bold line-through" style={{ color: "rgba(0,0,0,0.4)" }}>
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
            className="w-full flex items-center justify-center gap-2 px-3 py-2 font-black uppercase tracking-wider text-black border-[2px] border-black shadow-[3px_3px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[3px_3px_0_0_#000]"
            style={{ backgroundColor: colors.cyan }}
          >
            <ShoppingCartIcon className="w-3 h-3" />
            <span className="text-xs">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function RelatedProducts({
  heading = "You May Also Like",
  products,
  layout = "carousel",
  spacing = "lg",
  backgroundColor,
  onAddToCart,
}: RelatedProductsProps) {
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isDarkBackground = backgroundColor === "dark";

  const spacingMap = {
    sm: "py-8 px-4",
    md: "py-12 px-6",
    lg: "py-16 px-6",
    xl: "py-20 px-6",
  };

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 280;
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

  const canScrollLeft = scrollPosition > 0;
  const canScrollRight =
    scrollContainerRef.current &&
    scrollPosition < scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth;

  if (layout === "grid") {
    return (
      <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
        <div className="container mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tight"
              style={{ color: isDarkBackground ? colors.white : colors.black }}
            >
              {heading}
            </h2>
            <div className="flex-1 h-1 border-[2px] border-black" style={{ backgroundColor: colors.yellow }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                index={index}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4 flex-1">
            <h2
              className="text-3xl md:text-4xl font-black uppercase tracking-tight"
              style={{ color: isDarkBackground ? colors.white : colors.black }}
            >
              {heading}
            </h2>
            <div className="flex-1 h-1 border-[2px] border-black hidden md:block" style={{ backgroundColor: colors.yellow }} />
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-10 h-10 flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[3px_3px_0_0_#000]"
              style={{ backgroundColor: colors.white }}
            >
              <ArrowLeftIcon className="w-4 h-4 text-black" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-10 h-10 flex items-center justify-center border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[3px_3px_0_0_#000]"
              style={{ backgroundColor: colors.yellow }}
            >
              <ArrowRightIcon className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                index={index}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RelatedProducts;
