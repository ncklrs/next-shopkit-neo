"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ShoppingCartIcon } from "@/components/icons";

/**
 * RecentlyViewed - Neobrutalism Style
 * Recently viewed products carousel with bold borders and hard shadows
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
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  availableForSale?: boolean;
}

interface RecentlyViewedProps {
  heading?: string;
  maxItems?: number;
  storageKey?: string;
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
  const isOutOfStock = product.availableForSale === false;
  const productUrl = `/products/${product.slug}`;

  return (
    <div className="flex-shrink-0 w-56 group">
      <div className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all overflow-hidden">
        {/* Accent bar at top */}
        <div className="h-1.5 w-full" style={{ backgroundColor: accentColor }} />

        {/* Product Image */}
        <Link href={productUrl} className="relative aspect-square overflow-hidden block">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width || 250}
              height={product.image.height || 250}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ backgroundColor: colors.gray }}
            >
              <span className="text-xs" style={{ color: "rgba(0,0,0,0.5)" }}>
                No image
              </span>
            </div>
          )}

          {/* Out of Stock Badge */}
          {isOutOfStock && (
            <div className="absolute top-2 left-2">
              <div
                className="px-2 py-1 border-[2px] border-black"
                style={{ backgroundColor: colors.gray }}
              >
                <span className="text-xs font-black uppercase tracking-wider text-black">
                  Out of Stock
                </span>
              </div>
            </div>
          )}
        </Link>

        {/* Product Details */}
        <div className="p-3 border-t-[3px] border-black">
          <Link href={productUrl}>
            <h3 className="text-sm font-black text-black uppercase tracking-tight mb-2 hover:opacity-70 transition-opacity line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center justify-between">
            <div
              className="inline-block px-2 py-0.5 border-[2px] border-black"
              style={{ backgroundColor: colors.yellow }}
            >
              <span className="text-base font-black text-black">
                {typeof product.price === "number" ? `$${product.price}` : product.price}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.(product._id);
              }}
              className="w-8 h-8 flex items-center justify-center border-[2px] border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all"
              style={{ backgroundColor: colors.cyan }}
            >
              <ShoppingCartIcon className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function RecentlyViewed({
  heading = "Recently Viewed",
  maxItems = 10,
  storageKey = "recently_viewed_products",
  spacing = "md",
  backgroundColor,
  onAddToCart,
}: RecentlyViewedProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isDarkBackground = backgroundColor === "dark";

  const spacingMap = {
    sm: "py-8 px-4",
    md: "py-12 px-6",
    lg: "py-16 px-6",
    xl: "py-20 px-6",
  };

  // Load recently viewed products from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProducts(Array.isArray(parsed) ? parsed.slice(0, maxItems) : []);
      }
    } catch (error) {
      console.error("Failed to load recently viewed products:", error);
    }
  }, [storageKey, maxItems]);

  const scroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = 240;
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

  // Don't render if no products
  if (products.length === 0) {
    return null;
  }

  return (
    <section className={`${spacingMap[spacing]}`} style={getBackgroundStyle(backgroundColor)}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4 flex-1">
            <h2
              className="text-2xl md:text-3xl font-black uppercase tracking-tight"
              style={{ color: isDarkBackground ? colors.white : colors.black }}
            >
              {heading}
            </h2>
            <div
              className="flex-1 h-1 border-[2px] border-black hidden md:block"
              style={{ backgroundColor: colors.coral }}
            />
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className="w-9 h-9 flex items-center justify-center border-[2px] border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[2px_2px_0_0_#000]"
              style={{ backgroundColor: colors.white }}
            >
              <ArrowLeftIcon className="w-4 h-4 text-black" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className="w-9 h-9 flex items-center justify-center border-[2px] border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[2px_2px_0_0_#000]"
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

// Utility function to add a product to recently viewed
export function addToRecentlyViewed(
  product: Product,
  storageKey = "recently_viewed_products",
  maxItems = 10
) {
  try {
    const stored = localStorage.getItem(storageKey);
    const products: Product[] = stored ? JSON.parse(stored) : [];

    // Remove if already exists
    const filtered = products.filter((p) => p._id !== product._id);

    // Add to beginning
    const updated = [product, ...filtered].slice(0, maxItems);

    localStorage.setItem(storageKey, JSON.stringify(updated));
  } catch (error) {
    console.error("Failed to save recently viewed product:", error);
  }
}

export default RecentlyViewed;
