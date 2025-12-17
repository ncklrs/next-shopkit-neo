"use client";

import { useState, useCallback, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

interface ProductFiltersProps {
  products: Array<{
    availableForSale: boolean;
    productType: string;
    vendor: string;
    tags: string[];
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
  }>;
  // Shop settings from Sanity
  showFilters?: boolean;
  filterOptions?: string[];
  showSorting?: boolean;
  sortOptions?: string[];
  defaultSort?: string;
}

const SORT_OPTIONS: Record<string, { label: string; key: string; reverse: boolean }> = {
  bestSelling: { label: "Best Selling", key: "BEST_SELLING", reverse: false },
  priceAsc: { label: "Price: Low to High", key: "PRICE", reverse: false },
  priceDesc: { label: "Price: High to Low", key: "PRICE", reverse: true },
  newest: { label: "Newest", key: "CREATED_AT", reverse: true },
  titleAsc: { label: "A-Z", key: "TITLE", reverse: false },
  titleDesc: { label: "Z-A", key: "TITLE", reverse: true },
};

export default function ProductFilters({
  products,
  showFilters = false,
  filterOptions = [],
  showSorting = true,
  sortOptions = ["bestSelling", "priceAsc", "priceDesc", "newest"],
  defaultSort = "bestSelling",
}: ProductFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  // Get current filter values from URL
  const currentSort = searchParams.get("sort") || defaultSort;
  const currentAvailability = searchParams.get("availability");
  const currentPriceMin = searchParams.get("priceMin");
  const currentPriceMax = searchParams.get("priceMax");
  const currentProductType = searchParams.get("type");
  const currentVendor = searchParams.get("vendor");

  // Extract unique values for filter options
  const uniqueProductTypes = useMemo(
    () => [...new Set(products.map((p) => p.productType).filter(Boolean))].sort(),
    [products]
  );
  const uniqueVendors = useMemo(
    () => [...new Set(products.map((p) => p.vendor).filter(Boolean))].sort(),
    [products]
  );
  const priceRange = useMemo(() => {
    const prices = products.map((p) => parseFloat(p.priceRange.minVariantPrice.amount));
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, [products]);

  // Update URL params
  const updateFilters = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === null || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const clearAllFilters = useCallback(() => {
    router.push(pathname, { scroll: false });
  }, [router, pathname]);

  // Build active filter labels for display
  const activeFilterLabels = useMemo(() => {
    const labels: string[] = [];
    if (currentAvailability === "inStock") labels.push("In Stock");
    if (currentPriceMin || currentPriceMax) {
      const priceLabel = currentPriceMin && currentPriceMax
        ? `$${currentPriceMin}–$${currentPriceMax}`
        : currentPriceMin
        ? `$${currentPriceMin}+`
        : `Up to $${currentPriceMax}`;
      labels.push(priceLabel);
    }
    if (currentProductType) labels.push(currentProductType);
    if (currentVendor) labels.push(currentVendor);
    return labels;
  }, [currentAvailability, currentPriceMin, currentPriceMax, currentProductType, currentVendor]);

  const activeFilterCount = activeFilterLabels.length;

  if (!showFilters && !showSorting) {
    return null;
  }

  return (
    <div className="mb-8">
      {/* Sort/Filter Controls Bar - matching Figma design */}
      <div className="flex items-center justify-between pb-4 border-b-2 border-black">
        <div className="flex items-center gap-6">
          {/* Sort Dropdown - Custom */}
          {showSorting && sortOptions.length > 0 && (
            <div className="relative">
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:text-[#9B8CFF] transition-colors"
              >
                SORT
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`transition-transform ${isSortOpen ? 'rotate-180' : ''}`}
                >
                  <path d="M3 5l3 3 3-3" />
                </svg>
              </button>

              {/* Sort Dropdown Menu */}
              {isSortOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setIsSortOpen(false)}
                  />
                  <div className="absolute top-full left-0 mt-2 z-20 bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] min-w-[180px]">
                    {sortOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          updateFilters("sort", option);
                          setIsSortOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm font-bold hover:bg-[#FFE566] transition-colors ${
                          currentSort === option ? 'bg-[#FFE566]' : ''
                        }`}
                      >
                        {SORT_OPTIONS[option]?.label || option}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* Filter Toggle */}
          {showFilters && filterOptions.length > 0 && (
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="font-bold text-sm uppercase tracking-wider hover:text-[#9B8CFF] transition-colors"
            >
              Filter
              {activeFilterCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-[#FF6B6B] text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          )}
        </div>

        {/* Product count */}
        <p className="font-bold text-sm uppercase tracking-wider">
          {products.length} {products.length === 1 ? "Item" : "Items"}
        </p>
      </div>

      {/* Filter Panel - Neobrutalism */}
      {showFilters && filterOptions.length > 0 && isFilterOpen && (
        <div className="mt-4">
          <div className="p-6 border-[3px] border-black bg-[#FFF9F0] shadow-[6px_6px_0_0_#000]">
            <div className="flex flex-wrap gap-8">
              {/* Availability Filter */}
              {filterOptions.includes("availability") && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide border-b-2 border-black pb-1">Availability</h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateFilters("availability", currentAvailability === "inStock" ? null : "inStock")}
                      className={`px-4 py-2 text-sm font-bold border-2 border-black transition-all duration-150 ${
                        currentAvailability === "inStock"
                          ? "bg-[#00D4FF] shadow-[3px_3px_0_0_#000] translate-x-[-1px] translate-y-[-1px]"
                          : "bg-white shadow-[2px_2px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000]"
                      }`}
                    >
                      In Stock
                    </button>
                  </div>
                </div>
              )}

              {/* Price Range Filter */}
              {filterOptions.includes("price") && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide border-b-2 border-black pb-1">Price</h3>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder={`$${priceRange.min}`}
                      value={currentPriceMin || ""}
                      onChange={(e) => updateFilters("priceMin", e.target.value)}
                      className="w-24 px-3 py-2 text-sm font-bold border-2 border-black bg-white shadow-[2px_2px_0_0_#000] focus:outline-none focus:shadow-[3px_3px_0_0_#FFE566]"
                    />
                    <span className="font-bold">to</span>
                    <input
                      type="number"
                      placeholder={`$${priceRange.max}`}
                      value={currentPriceMax || ""}
                      onChange={(e) => updateFilters("priceMax", e.target.value)}
                      className="w-24 px-3 py-2 text-sm font-bold border-2 border-black bg-white shadow-[2px_2px_0_0_#000] focus:outline-none focus:shadow-[3px_3px_0_0_#FFE566]"
                    />
                  </div>
                </div>
              )}

              {/* Product Type Filter */}
              {filterOptions.includes("productType") && uniqueProductTypes.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide border-b-2 border-black pb-1">Type</h3>
                  <div className="flex flex-wrap gap-2">
                    {uniqueProductTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => updateFilters("type", currentProductType === type ? null : type)}
                        className={`px-4 py-2 text-sm font-bold border-2 border-black transition-all duration-150 ${
                          currentProductType === type
                            ? "bg-[#00D4FF] shadow-[3px_3px_0_0_#000] translate-x-[-1px] translate-y-[-1px]"
                            : "bg-white shadow-[2px_2px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Vendor Filter */}
              {filterOptions.includes("vendor") && uniqueVendors.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wide border-b-2 border-black pb-1">Brand</h3>
                  <div className="flex flex-wrap gap-2">
                    {uniqueVendors.map((vendor) => (
                      <button
                        key={vendor}
                        onClick={() => updateFilters("vendor", currentVendor === vendor ? null : vendor)}
                        className={`px-4 py-2 text-sm font-bold border-2 border-black transition-all duration-150 ${
                          currentVendor === vendor
                            ? "bg-[#00D4FF] shadow-[3px_3px_0_0_#000] translate-x-[-1px] translate-y-[-1px]"
                            : "bg-white shadow-[2px_2px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000]"
                        }`}
                      >
                        {vendor}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Clear Filters */}
              {activeFilterCount > 0 && (
                <div className="flex items-end">
                  <button
                    onClick={clearAllFilters}
                    className="px-4 py-2 text-sm font-bold uppercase bg-[#FF6B6B] text-white border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all duration-150"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Hook to filter products based on URL search params
 * Use this in the page component to apply filters to the product list
 */
export function useFilteredProducts<T extends {
  availableForSale: boolean;
  productType: string;
  vendor: string;
  tags: string[];
  priceRange: { minVariantPrice: { amount: string } };
}>(products: T[]): T[] {
  const searchParams = useSearchParams();

  const availability = searchParams.get("availability");
  const priceMin = searchParams.get("priceMin");
  const priceMax = searchParams.get("priceMax");
  const productType = searchParams.get("type");
  const vendor = searchParams.get("vendor");
  const sort = searchParams.get("sort") || "bestSelling";

  return useMemo(() => {
    let filtered = [...products];

    // Apply filters
    if (availability === "inStock") {
      filtered = filtered.filter((p) => p.availableForSale);
    }

    if (priceMin) {
      const min = parseFloat(priceMin);
      filtered = filtered.filter((p) => parseFloat(p.priceRange.minVariantPrice.amount) >= min);
    }

    if (priceMax) {
      const max = parseFloat(priceMax);
      filtered = filtered.filter((p) => parseFloat(p.priceRange.minVariantPrice.amount) <= max);
    }

    if (productType) {
      filtered = filtered.filter((p) => p.productType === productType);
    }

    if (vendor) {
      filtered = filtered.filter((p) => p.vendor === vendor);
    }

    // Apply sorting (client-side, basic implementation)
    const sortConfig = SORT_OPTIONS[sort];
    if (sortConfig) {
      filtered.sort((a, b) => {
        let comparison = 0;
        switch (sortConfig.key) {
          case "PRICE":
            comparison = parseFloat(a.priceRange.minVariantPrice.amount) - parseFloat(b.priceRange.minVariantPrice.amount);
            break;
          case "TITLE":
            comparison = (a as any).title?.localeCompare((b as any).title) || 0;
            break;
          default:
            // For BEST_SELLING and CREATED_AT, maintain original order (would need API support for proper sorting)
            comparison = 0;
        }
        return sortConfig.reverse ? -comparison : comparison;
      });
    }

    return filtered;
  }, [products, availability, priceMin, priceMax, productType, vendor, sort]);
}
