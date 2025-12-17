"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { HeartIcon, ShoppingCartIcon, StarIcon } from "@/components/icons";

function getBackgroundStyle(backgroundColor?: string): React.CSSProperties | undefined {
  if (!backgroundColor) return undefined;

  const colorMap: Record<string, string> = {
    white: "var(--background)",
    default: "var(--background)",
    gray: "var(--background-secondary)",
    secondary: "var(--background-secondary)",
    primary: "var(--background-tertiary)",
    tertiary: "var(--background-tertiary)",
    transparent: "transparent",
  };

  const mappedColor = colorMap[backgroundColor.toLowerCase()];
  if (mappedColor) {
    return { backgroundColor: mappedColor };
  }

  return { backgroundColor };
}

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
  cardStyle?: 'default' | 'minimal' | 'editorial';
  imageRatio?: '2:3' | '3:4' | '4:5' | '1:1' | '16:9';
  showQuickAdd?: boolean;
  hoverEffect?: 'zoom-out' | 'zoom-in' | 'none';
  onProductClick?: (product: Product) => void;
  onAddToCart?: (productId: string) => void;
}

// Product Card Component
function ProductCard({
  product,
  onAddToCart,
  isPriority = false,
  cardStyle = 'default',
  imageRatio = '3:4',
  showQuickAdd = true,
  hoverEffect = 'zoom-out'
}: {
  product: Product;
  onAddToCart?: (productId: string) => void;
  isPriority?: boolean;
  cardStyle?: 'default' | 'minimal' | 'editorial';
  imageRatio?: '2:3' | '3:4' | '4:5' | '1:1' | '16:9';
  showQuickAdd?: boolean;
  hoverEffect?: 'zoom-out' | 'zoom-in' | 'none';
}) {
  const hasDiscount = product.compareAtPrice && Number(product.compareAtPrice) > Number(product.price);
  const discountPercent = hasDiscount
    ? Math.round(((Number(product.compareAtPrice) - Number(product.price)) / Number(product.compareAtPrice)) * 100)
    : 0;
  const isOutOfStock = product.availableForSale === false;
  const productUrl = `/products/${product.slug}`;

  // Aspect ratio mapping
  const aspectRatioMap = {
    '2:3': 'aspect-[2/3]',
    '3:4': 'aspect-[3/4]',
    '4:5': 'aspect-[4/5]',
    '1:1': 'aspect-square',
    '16:9': 'aspect-video'
  };

  // Hover effect classes
  const hoverEffectMap = {
    'zoom-out': 'group-hover:scale-95',
    'zoom-in': 'group-hover:scale-105',
    'none': ''
  };

  // Card style variants
  const isEditorial = cardStyle === 'editorial';
  const isMinimal = cardStyle === 'minimal';

  // Card wrapper classes
  const cardClasses = isEditorial
    ? "product-card group"
    : isMinimal
    ? "group relative overflow-hidden transition-all duration-300"
    : "group relative bg-[var(--surface)] rounded-2xl border border-[var(--border)] overflow-hidden transition-all duration-300 hover:border-[var(--border-hover)] hover:shadow-2xl hover:-translate-y-1";

  return (
    <div className={cardClasses}>
      {/* Product Image */}
      <div className={`relative ${isEditorial ? 'product-card-image' : aspectRatioMap[imageRatio]} overflow-hidden`}>
        <Link href={productUrl} className="block w-full h-full">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width || 600}
              height={product.image.height || 800}
              className={`w-full h-full object-cover transition-transform duration-500 ${hoverEffect !== 'none' ? hoverEffectMap[hoverEffect] : ''}`}
              priority={isPriority}
            />
          ) : (
            <div className="w-full h-full bg-[var(--surface-elevated)] flex items-center justify-center">
              <span className="text-[var(--foreground-muted)]">No image</span>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className={isEditorial ? "product-card-badge" : "absolute top-3 left-3 flex flex-col gap-2 z-10 pointer-events-none"}>
          {product.badge && (
            <Badge variant={isEditorial ? "default" : "gradient"}>{product.badge}</Badge>
          )}
          {isOutOfStock && (
            <span className={`px-2 py-1 text-xs font-semibold uppercase tracking-wide bg-[var(--foreground-muted)] text-white ${isEditorial ? '' : 'rounded'}`}>
              Out of Stock
            </span>
          )}
        </div>
        {hasDiscount && !isMinimal && (
          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <Badge variant={isEditorial ? "default" : "success"}>-{discountPercent}%</Badge>
          </div>
        )}

        {/* Hover Actions Overlay */}
        {showQuickAdd && !isEditorial && (
          <div
            className="absolute inset-0 z-20 flex items-center justify-center gap-3 transition-all duration-300 ease-out opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
            style={{
              background: isMinimal
                ? 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)'
                : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)'
            }}
          >
            <Button
              variant="secondary"
              size="sm"
              className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out shadow-lg backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.firstVariantId) {
                  onAddToCart?.(product.firstVariantId);
                }
              }}
              disabled={!product.firstVariantId || isOutOfStock}
              leftIcon={<ShoppingCartIcon className="w-4 h-4" />}
            >
              Add to Cart
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out delay-75 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/20"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <HeartIcon className="w-5 h-5" />
            </Button>
          </div>
        )}

        {/* Editorial Quick Add - bottom positioned */}
        {showQuickAdd && isEditorial && (
          <div className="product-card-actions">
            <Button
              variant="outline"
              size="sm"
              className="w-full backdrop-blur-sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (product.firstVariantId) {
                  onAddToCart?.(product.firstVariantId);
                }
              }}
              disabled={!product.firstVariantId || isOutOfStock}
              leftIcon={<ShoppingCartIcon className="w-4 h-4" />}
            >
              Quick Add
            </Button>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className={isEditorial ? "product-card-content" : "p-5"}>
        {product.category && (
          <p className={isEditorial ? "product-card-brand" : "text-xs text-[var(--foreground-muted)] uppercase tracking-wider mb-2"}>
            {product.category}
          </p>
        )}

        <Link href={productUrl}>
          <h3 className={isEditorial ? "product-card-title hover:opacity-70 transition-opacity" : "heading-sm mb-2 hover:text-[var(--accent-cyan)] transition-colors"}>
            {product.name}
          </h3>
        </Link>

        {/* Rating - hidden in minimal/editorial for cleaner look */}
        {product.rating !== undefined && !isEditorial && !isMinimal && (
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating!)
                    ? "text-[var(--accent-amber)] fill-current"
                    : "text-[var(--foreground-subtle)]"
                }`}
              />
            ))}
            {product.reviewCount !== undefined && (
              <span className="text-xs text-[var(--foreground-muted)] ml-1">
                ({product.reviewCount})
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className={isEditorial ? "product-card-price" : "flex items-baseline gap-2"}>
          <span className={isEditorial ? "font-medium" : "text-2xl font-bold text-gradient"}>
            {typeof product.price === "number" ? `$${product.price}` : product.price}
          </span>
          {hasDiscount && (
            <span className="text-sm text-[var(--foreground-muted)] line-through">
              {typeof product.compareAtPrice === "number" ? `$${product.compareAtPrice}` : product.compareAtPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Loading Skeleton
function ProductSkeleton() {
  return (
    <div className="bg-[var(--surface)] rounded-2xl border border-[var(--border)] overflow-hidden animate-pulse">
      <div className="aspect-square bg-[var(--surface-elevated)]" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-[var(--surface-elevated)] rounded w-1/3" />
        <div className="h-6 bg-[var(--surface-elevated)] rounded w-3/4" />
        <div className="h-4 bg-[var(--surface-elevated)] rounded w-1/2" />
      </div>
    </div>
  );
}

export function ProductGrid({
  badge,
  heading,
  subheading,
  products,
  columns = 3,
  showFilters = false,
  productsPerPage = 12,
  spacing = "xl",
  backgroundColor,
  cardStyle = 'default',
  imageRatio = '3:4',
  showQuickAdd = true,
  hoverEffect = 'zoom-out',
  onProductClick,
  onAddToCart,
}: ProductGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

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
    <section
      className={`section ${spacingMap[spacing]}`}
      style={getBackgroundStyle(backgroundColor)}
    >
      <div className="container mx-auto">
        {/* Section Header */}
        {(heading || subheading) && (
          <div className="section-header text-center max-w-3xl mx-auto mb-16">
            {badge && (
              <Badge variant="gradient" className="mb-4">
                {badge}
              </Badge>
            )}
            {heading && <h2 className="display-lg mb-4">{heading}</h2>}
            {subheading && (
              <p className="body-lg text-[var(--foreground-muted)]">{subheading}</p>
            )}
          </div>
        )}

        {/* Product Grid */}
        <div className={`grid ${columnMap[columns]} gap-8`}>
          {isLoading
            ? [...Array(productsPerPage)].map((_, i) => <ProductSkeleton key={i} />)
            : currentProducts.map((product, index) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={onAddToCart}
                  isPriority={index === 0}
                  cardStyle={cardStyle}
                  imageRatio={imageRatio}
                  showQuickAdd={showQuickAdd}
                  hoverEffect={hoverEffect}
                />
              ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-12">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </Button>

            {[...Array(totalPages)].map((_, i) => {
              const page = i + 1;
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </Button>
              );
            })}

            <Button
              variant="outline"
              size="sm"
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
