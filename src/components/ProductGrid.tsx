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

  // Spacing map for grid gaps - tighter to match Figma
  const spacingMap = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-5',
    xl: 'gap-4 md:gap-6',
  };

  // Grid columns - 4 columns on desktop to match Figma
  const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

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
          <div className="inline-block bg-[#FFE566] border-[3px] border-black shadow-[8px_8px_0_0_#000] px-8 py-6">
            <p className="text-lg font-extrabold uppercase tracking-wider text-black">
              No products match your filters
            </p>
          </div>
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

      <div className="mt-12 text-center">
        <span className="inline-block bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black transition-all duration-150 hover:shadow-[6px_6px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px]">
          Showing {filteredProducts.length} of {products.length} products
        </span>
      </div>
    </>
  );
}

export default function ProductGrid(props: ProductGridProps) {
  const { spacing = 'xl' } = props;

  // Spacing map for grid gaps - tighter to match Figma
  const spacingMap = {
    sm: 'gap-3',
    md: 'gap-4',
    lg: 'gap-5',
    xl: 'gap-4 md:gap-6',
  };

  // Grid columns - 4 columns on desktop to match Figma
  const gridCols = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4';

  return (
    <Suspense fallback={
      <div className={`grid ${gridCols} ${spacingMap[spacing]}`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="animate-pulse bg-white">
            <div className="aspect-square bg-[#F5F5F5]" />
            <div className="pt-3 pb-2 space-y-2">
              <div className="h-4 bg-gray-200 w-3/4" />
              <div className="h-3 bg-gray-200 w-1/4" />
              <div className="h-10 bg-[#FF6B6B]/30 border-2 border-black w-full" />
            </div>
          </div>
        ))}
      </div>
    }>
      <ProductGridContent {...props} />
    </Suspense>
  );
}
