"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeartIcon, ShoppingCartIcon, StarIcon } from "@/components/icons";

/**
 * ProductGrid - Neobrutalism Style
 * Product listing grid with bold borders, hard shadows, and accent colors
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
  category?: string;
  availableForSale?: boolean;
  /** Shopify variant ID for add-to-cart (e.g., "gid://shopify/ProductVariant/123") */
  firstVariantId?: string;
}

interface ProductGridProps {
  badge?: string;
  heading?: string;
  subheading?: string;
  products: Product[];
  columns?: 2 | 3 | 4;
  showFilters?: boolean;
  productsPerPage?: number;
  spacing?: "sm" | "md" | "lg" | "xl";
  backgroundColor?: string;
  cardStyle?: "default" | "minimal" | "editorial";
  imageRatio?: "2:3" | "3:4" | "4:5" | "1:1" | "16:9";
  showQuickAdd?: boolean;
  hoverEffect?: "zoom-out" | "zoom-in" | "none";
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
  imageRatio = "3:4",
  showQuickAdd = true,
  hoverEffect = "zoom-out",
}: {
  product: Product;
  index: number;
  onAddToCart?: (productId: string) => void;
  isPriority?: boolean;
  imageRatio?: "2:3" | "3:4" | "4:5" | "1:1" | "16:9";
  showQuickAdd?: boolean;
  hoverEffect?: "zoom-out" | "zoom-in" | "none";
}) {
  const accentColor = accentColors[index % accentColors.length];
  const hasDiscount =
    product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(
        ((Number(product.compareAtPrice) - Number(product.price)) / Number(product.compareAtPrice)) *
          100
      )
    : 0;
  const isOutOfStock = product.availableForSale === false;
  const productUrl = `/products/${product.slug}`;

  // Aspect ratio mapping
  const aspectRatioMap = {
    "2:3": "aspect-[2/3]",
    "3:4": "aspect-[3/4]",
    "4:5": "aspect-[4/5]",
    "1:1": "aspect-square",
    "16:9": "aspect-video",
  };

  // Hover effect classes
  const hoverEffectMap = {
    "zoom-out": "group-hover:scale-95",
    "zoom-in": "group-hover:scale-105",
    none: "",
  };

  return (
    <div className="group relative bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_0_#000] transition-all overflow-hidden">
      {/* Accent bar at top */}
      <div className="h-2 w-full" style={{ backgroundColor: accentColor }} />

      {/* Product Image */}
      <div className={`relative ${aspectRatioMap[imageRatio]} overflow-hidden`}>
        <Link href={productUrl} className="block w-full h-full">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width || 600}
              height={product.image.height || 800}
              className={`w-full h-full object-cover transition-transform duration-500 ${hoverEffect !== "none" ? hoverEffectMap[hoverEffect] : ""}`}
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
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2 z-10 pointer-events-none">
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

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <div
              className="px-3 py-1 border-[2px] border-black shadow-[2px_2px_0_0_#000]"
              style={{ backgroundColor: colors.coral }}
            >
              <span className="text-xs font-black text-black">-{discountPercent}%</span>
            </div>
          </div>
        )}

        {/* Hover Actions Overlay */}
        {showQuickAdd && (
          <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto bg-black/40">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.firstVariantId) {
                  onAddToCart?.(product.firstVariantId);
                }
              }}
              disabled={!product.firstVariantId || isOutOfStock}
              className="flex items-center gap-2 px-4 py-2 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all transform translate-y-4 group-hover:translate-y-0 disabled:opacity-50"
              style={{ backgroundColor: colors.cyan }}
            >
              <ShoppingCartIcon className="w-4 h-4" />
              <span className="text-sm">Add</span>
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              className="flex items-center justify-center w-10 h-10 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all transform translate-y-4 group-hover:translate-y-0 delay-75"
              style={{ backgroundColor: colors.white }}
            >
              <HeartIcon className="w-5 h-5 text-black" />
            </button>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-5 border-t-[3px] border-black">
        {product.category && (
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ color: "rgba(0,0,0,0.5)" }}
          >
            {product.category}
          </p>
        )}

        <Link href={productUrl}>
          <h3 className="font-black text-black uppercase tracking-tight text-lg mb-2 hover:opacity-70 transition-opacity">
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
        <div className="flex items-center gap-3">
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
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// LOADING SKELETON
// ═══════════════════════════════════════════════════════════════════════════

function ProductSkeleton({ index }: { index: number }) {
  const accentColor = accentColors[index % accentColors.length];

  return (
    <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden animate-pulse">
      <div className="h-2 w-full" style={{ backgroundColor: accentColor }} />
      <div className="aspect-[3/4]" style={{ backgroundColor: colors.gray }} />
      <div className="p-5 border-t-[3px] border-black space-y-3">
        <div className="h-3 w-1/3" style={{ backgroundColor: colors.gray }} />
        <div className="h-5 w-3/4" style={{ backgroundColor: colors.gray }} />
        <div className="h-4 w-1/2" style={{ backgroundColor: colors.gray }} />
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export function ProductGrid({
  badge,
  heading,
  subheading,
  products,
  columns = 3,
  productsPerPage = 12,
  spacing = "xl",
  backgroundColor,
  imageRatio = "3:4",
  showQuickAdd = true,
  hoverEffect = "zoom-out",
  onAddToCart,
}: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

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

  const totalPages = Math.ceil(products.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setIsLoading(true);
    setCurrentPage(page);
    setTimeout(() => setIsLoading(false), 300);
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

        {/* Product Grid */}
        <div className={`grid ${columnMap[columns]} gap-8`}>
          {isLoading
            ? [...Array(productsPerPage)].map((_, i) => <ProductSkeleton key={i} index={i} />)
            : currentProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  index={index}
                  onAddToCart={onAddToCart}
                  isPriority={index === 0}
                  imageRatio={imageRatio}
                  showQuickAdd={showQuickAdd}
                  hoverEffect={hoverEffect}
                />
              ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-12">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-6 py-3 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.white }}
            >
              Previous
            </button>

            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-12 h-12 font-black text-black border-[3px] border-black transition-all ${
                    currentPage === page
                      ? "shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
                      : "shadow-[2px_2px_0_0_#000] hover:shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]"
                  }`}
                  style={{
                    backgroundColor: currentPage === page ? colors.yellow : colors.white,
                  }}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-6 py-3 font-black uppercase tracking-wider text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
              style={{ backgroundColor: colors.white }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
