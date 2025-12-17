"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/shopify";
import { useCart } from "@/contexts/CartContext";
import AddToCartButton from "@/components/ui/add-to-cart-button";
import { WishlistButton } from "@/components/WishlistButton";

interface ProductCardProps {
  product: {
    id: string;
    handle: string;
    title: string;
    availableForSale: boolean;
    featuredImage?: {
      url: string;
      altText?: string;
    };
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    compareAtPriceRange?: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          availableForSale: boolean;
        };
      }>;
    };
  };
  // Shop settings (from Sanity CMS)
  showOutOfStockBadge?: boolean;
  showSaleBadge?: boolean;
  showQuickAdd?: boolean;
  // Luxury styling options
  cardStyle?: 'default' | 'minimal' | 'editorial';
  imageRatio?: '2:3' | '3:4' | '4:5' | '1:1' | '16:9';
  hoverEffect?: 'zoom-out' | 'zoom-in' | 'none';
}

export default function ProductCard({
  product,
  showOutOfStockBadge = true,
  showSaleBadge = true,
  showQuickAdd = false,
  cardStyle = 'editorial',
  imageRatio = '2:3',
  hoverEffect = 'zoom-out',
}: ProductCardProps) {
  const { addItem, isLoading } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const minPrice = product.priceRange.minVariantPrice;
  const compareAtPrice = product.compareAtPriceRange?.minVariantPrice;
  const isOnSale =
    showSaleBadge &&
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(minPrice.amount);
  const isOutOfStock = !product.availableForSale;

  // Get first available variant for quick add
  const firstVariant = product.variants.edges[0]?.node;
  const canQuickAdd = showQuickAdd && firstVariant?.availableForSale;

  const handleQuickAdd = async () => {
    if (firstVariant) {
      await addItem(firstVariant.id, 1);
    }
  };

  const onQuickAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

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
    'zoom-out': 'group-hover:scale-[0.98]',
    'zoom-in': 'group-hover:scale-105',
    'none': ''
  };

  // Editorial style
  const isEditorial = cardStyle === 'editorial';

  return (
    <Link
      href={`/products/${product.handle}`}
      className={isEditorial ? "product-card" : "group"}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article className={isEditorial ? "" : "glass-card h-full flex flex-col overflow-hidden"}>
        {product.featuredImage && (
          <div className={isEditorial ? "product-card-image" : `relative ${aspectRatioMap[imageRatio]} overflow-hidden bg-[var(--background-cream)]`}>
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText || product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-all duration-500 ${isEditorial ? '' : hoverEffectMap[hoverEffect]}`}
            />

            {/* Badges */}
            <div className={isEditorial ? "product-card-badge" : "absolute top-3 left-3 flex flex-col gap-2"}>
              {isOnSale && (
                <span className="px-2 py-1 text-xs font-semibold uppercase tracking-wide bg-[var(--accent-red)] text-white">
                  Sale
                </span>
              )}
              {showOutOfStockBadge && isOutOfStock && (
                <span className="px-2 py-1 text-xs font-semibold uppercase tracking-wide bg-[var(--foreground-muted)] text-white">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Wishlist Button - hidden in editorial for cleaner look */}
            {!isEditorial && (
              <div className="absolute top-3 right-3 z-10">
                <WishlistButton
                  productHandle={product.handle}
                  className="bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white"
                />
              </div>
            )}

            {/* Quick Add - Editorial bottom positioned */}
            {canQuickAdd && isHovered && isEditorial && (
              <div className="product-card-actions">
                <AddToCartButton
                  onAddToCart={handleQuickAdd}
                  disabled={isLoading}
                  size="sm"
                  className="w-full backdrop-blur-sm"
                >
                  Quick Add
                </AddToCartButton>
              </div>
            )}

            {/* Quick Add Overlay - Default style */}
            {canQuickAdd && isHovered && !isEditorial && (
              <div
                className="absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity"
                onClick={onQuickAddClick}
              >
                <AddToCartButton
                  onAddToCart={handleQuickAdd}
                  disabled={isLoading}
                  size="sm"
                >
                  Quick Add
                </AddToCartButton>
              </div>
            )}
          </div>
        )}

        <div className={isEditorial ? "product-card-content" : "p-4 flex-1 flex flex-col"}>
          <h2 className={isEditorial ? "product-card-title hover:opacity-70 transition-opacity" : "heading-sm mb-2 group-hover:text-[var(--accent-violet)] transition-colors line-clamp-2"}>
            {product.title}
          </h2>
          <div className={isEditorial ? "product-card-price" : "mt-auto"}>
            {isOnSale && compareAtPrice ? (
              <div className={isEditorial ? "flex items-baseline gap-2" : "flex items-baseline gap-2"}>
                <span className={isEditorial ? "font-medium text-[var(--accent-red)]" : "font-semibold text-lg text-[var(--accent-red)]"}>
                  {formatPrice(minPrice.amount, minPrice.currencyCode)}
                </span>
                <span className="text-sm text-[var(--foreground-muted)] line-through">
                  {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                </span>
              </div>
            ) : (
              <span className={isEditorial ? "font-medium" : "font-semibold text-lg"}>
                {formatPrice(minPrice.amount, minPrice.currencyCode)}
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
