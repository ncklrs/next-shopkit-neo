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
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <article className="h-full flex flex-col bg-white">
        {/* Image with thick black border frame - matching Figma */}
        {product.featuredImage && (
          <div className={`relative ${aspectRatioMap[imageRatio]} overflow-hidden bg-[#F5F5F5] border-[3px] border-black`}>
            <Image
              src={product.featuredImage.url}
              alt={product.featuredImage.altText || product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-all duration-300"
            />

            {/* Badges - Neobrutalism Style */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {isOnSale && (
                <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-2 border-black shadow-[2px_2px_0_0_#000]">
                  Sale
                </span>
              )}
              {showOutOfStockBadge && isOutOfStock && (
                <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FF6B6B] text-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                  Sold Out
                </span>
              )}
            </div>

            {/* Wishlist Button */}
            <div className="absolute top-3 right-3 z-10">
              <WishlistButton
                productHandle={product.handle}
                className="bg-white border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all duration-150"
              />
            </div>
          </div>
        )}

        {/* Product Info - Title and Price on same line like Figma */}
        <div className="pt-3 pb-3 flex-1 flex flex-col border-x-[3px] border-black bg-white px-3">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-medium text-sm line-clamp-2 leading-snug text-black flex-1">
              {product.title}
            </h2>
            <div className="text-right shrink-0">
              {isOnSale && compareAtPrice ? (
                <div className="flex flex-col items-end">
                  <span className="text-xs text-gray-400 line-through">
                    {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                  </span>
                  <span className="font-bold text-sm text-black">
                    {formatPrice(minPrice.amount, minPrice.currencyCode)}
                  </span>
                </div>
              ) : (
                <span className="font-bold text-sm text-black">
                  {formatPrice(minPrice.amount, minPrice.currencyCode)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Buy Now Button - Yellow/Gold matching Figma - closes bottom of card */}
        <div onClick={onQuickAddClick}>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleQuickAdd();
            }}
            disabled={isLoading || isOutOfStock}
            className="w-full bg-[#E5B84A] text-black text-sm font-bold tracking-wide py-3 px-4 border-[3px] border-black hover:bg-[#d4a93d] active:translate-y-[1px] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isOutOfStock ? "Sold Out" : "Buy Now"}
          </button>
        </div>
      </article>
    </Link>
  );
}
