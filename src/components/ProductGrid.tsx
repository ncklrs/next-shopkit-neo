"use client";

import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import ProductFilters, { useFilteredProducts } from "@/components/ProductFilters";
import type { ShopifyProduct } from "@/lib/shopify";

interface ProductGridProps {
  products: ShopifyProduct[];
  // Shop settings from Sanity
  showOutOfStockBadge?: boolean;
  showSaleBadge?: boolean;
  showQuickAdd?: boolean;
  showFilters?: boolean;
  filterOptions?: string[];
  showSorting?: boolean;
  sortOptions?: string[];
  defaultSort?: string;
  // Luxury styling options
  cardStyle?: 'default' | 'minimal' | 'editorial';
  imageRatio?: '2:3' | '3:4' | '4:5' | '1:1' | '16:9';
  hoverEffect?: 'zoom-out' | 'zoom-in' | 'none';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
}

function ProductGridContent({
  products,
  showOutOfStockBadge = true,
  showSaleBadge = true,
  showQuickAdd = false,
  showFilters = false,
  filterOptions = [],
  showSorting = true,
  sortOptions = ["bestSelling", "priceAsc", "priceDesc", "newest"],
  defaultSort = "bestSelling",
  cardStyle = 'editorial',
  imageRatio = '2:3',
  hoverEffect = 'zoom-out',
  spacing = 'xl',
}: ProductGridProps) {
  const filteredProducts = useFilteredProducts(products);

  // Spacing map for grid gaps
  const spacingMap = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-10 md:gap-12',
  };

  // Grid columns - editorial style uses fewer columns for larger images
  const gridCols = cardStyle === 'editorial'
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  return (
    <>
      <ProductFilters
        products={products}
        showFilters={showFilters}
        filterOptions={filterOptions}
        showSorting={showSorting}
        sortOptions={sortOptions}
        defaultSort={defaultSort}
      />

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-base tracking-wide text-[var(--foreground-subtle)] font-light">
            No products match your filters
          </p>
        </div>
      ) : (
        <div className={`grid ${gridCols} ${spacingMap[spacing]}`}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showOutOfStockBadge={showOutOfStockBadge}
              showSaleBadge={showSaleBadge}
              showQuickAdd={showQuickAdd}
              cardStyle={cardStyle}
              imageRatio={imageRatio}
              hoverEffect={hoverEffect}
            />
          ))}
        </div>
      )}

      <div className="mt-12 text-center text-sm tracking-wide text-[var(--foreground-subtle)] font-light">
        Showing {filteredProducts.length} of {products.length} products
      </div>
    </>
  );
}

export default function ProductGrid(props: ProductGridProps) {
  const { cardStyle = 'editorial', imageRatio = '2:3', spacing = 'xl' } = props;

  // Spacing map for grid gaps
  const spacingMap = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-10 md:gap-12',
  };

  // Grid columns - editorial style uses fewer columns
  const gridCols = cardStyle === 'editorial'
    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4';

  // Aspect ratio for skeleton
  const aspectRatioMap = {
    '2:3': 'aspect-[2/3]',
    '3:4': 'aspect-[3/4]',
    '4:5': 'aspect-[4/5]',
    '1:1': 'aspect-square',
    '16:9': 'aspect-video'
  };

  return (
    <Suspense fallback={
      <div className={`grid ${gridCols} ${spacingMap[spacing]}`}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className={`${aspectRatioMap[imageRatio]} bg-[var(--background-cream)] mb-5`} />
            <div className="space-y-3">
              <div className="h-3 bg-[var(--background-cream)] rounded w-1/4" />
              <div className="h-5 bg-[var(--background-cream)] rounded w-3/4" />
              <div className="h-4 bg-[var(--background-cream)] rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    }>
      <ProductGridContent {...props} />
    </Suspense>
  );
}
