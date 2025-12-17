"use client";

import { useState, useMemo } from "react";
import { useCartWithAnalytics } from "@/hooks/useCartWithAnalytics";
import AddToCartButton from "@/components/ui/add-to-cart-button";
import { formatPrice, createCart } from "@/lib/shopify";
import { useAnalytics } from "@/contexts/AnalyticsContext";

interface Variant {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: Array<{
    name: string;
    value: string;
  }>;
  priceV2: {
    amount: string;
    currencyCode: string;
  };
  compareAtPriceV2?: {
    amount: string;
    currencyCode: string;
  } | null;
}

interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

interface ProductInfo {
  handle: string;
  title: string;
  vendor?: string;
  productType?: string;
}

interface ProductVariantSelectorProps {
  variants: Variant[];
  options: ProductOption[];
  availableForSale: boolean;
  // Product info for analytics tracking
  product?: ProductInfo;
  // Shop settings (from Sanity CMS)
  showBuyNowButton?: boolean;
  buyNowButtonText?: string;
}

/**
 * Find the variant that matches the selected options
 *
 * @param variants - Array of all product variants
 * @param selectedOptions - Record of option name to selected value (e.g., { "Size": "M", "Color": "Blue" })
 * @returns The matching variant, or undefined if no match found
 */
function findVariantByOptions(
  variants: Variant[],
  selectedOptions: Record<string, string>
): Variant | undefined {
  const selectedKeys = Object.keys(selectedOptions);

  return variants.find((variant) =>
    selectedKeys.every((key) =>
      variant.selectedOptions.some(
        (opt) => opt.name === key && opt.value === selectedOptions[key]
      )
    )
  );
}

export default function ProductVariantSelector({
  variants,
  options,
  availableForSale: productAvailable,
  product,
  showBuyNowButton = false,
  buyNowButtonText = "Buy Now",
}: ProductVariantSelectorProps) {
  const { addItem } = useCartWithAnalytics();
  const { trackAddToCart } = useAnalytics();
  const [isBuyingNow, setIsBuyingNow] = useState(false);

  // Initialize with first variant's options
  const initialOptions = useMemo(() => {
    const firstVariant = variants[0];
    if (!firstVariant) return {};
    return firstVariant.selectedOptions.reduce(
      (acc, opt) => ({ ...acc, [opt.name]: opt.value }),
      {} as Record<string, string>
    );
  }, [variants]);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(initialOptions);

  // Find the currently selected variant
  const selectedVariant = useMemo(
    () => findVariantByOptions(variants, selectedOptions),
    [variants, selectedOptions]
  );

  // Fallback to first variant if no match (shouldn't happen with proper implementation)
  const currentVariant = selectedVariant || variants[0];
  const isOnSale = currentVariant?.compareAtPriceV2 &&
    parseFloat(currentVariant.compareAtPriceV2.amount) > parseFloat(currentVariant.priceV2.amount);

  const handleOptionChange = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = async () => {
    if (currentVariant && product) {
      const price = parseFloat(currentVariant.priceV2.amount);
      await addItem(currentVariant.id, {
        handle: product.handle,
        title: product.title,
        price,
        currency: currentVariant.priceV2.currencyCode,
        variant: currentVariant.title !== "Default Title" ? currentVariant.title : undefined,
        brand: product.vendor,
        category: product.productType,
      }, 1);
    } else if (currentVariant) {
      // Fallback if product info not provided - use variant data only
      const price = parseFloat(currentVariant.priceV2.amount);
      await addItem(currentVariant.id, {
        handle: currentVariant.id,
        title: currentVariant.title,
        price,
        currency: currentVariant.priceV2.currencyCode,
      }, 1);
    }
  };

  const handleBuyNow = async () => {
    if (!currentVariant) return;

    setIsBuyingNow(true);
    try {
      // Track add_to_cart event for Buy Now
      const price = parseFloat(currentVariant.priceV2.amount);
      trackAddToCart({
        currency: currentVariant.priceV2.currencyCode,
        value: price,
        items: [{
          item_id: product?.handle || currentVariant.id,
          item_name: product?.title || currentVariant.title,
          item_brand: product?.vendor,
          item_category: product?.productType,
          item_variant: currentVariant.title !== "Default Title" ? currentVariant.title : undefined,
          price,
          quantity: 1,
        }],
      });

      // Create a new cart with just this item and redirect to checkout
      const cart = await createCart({
        lines: [{ merchandiseId: currentVariant.id, quantity: 1 }],
      });

      // Redirect to Shopify checkout
      window.location.href = cart.checkoutUrl;
    } catch (error) {
      console.error("Buy now failed:", error);
      setIsBuyingNow(false);
    }
  };

  const canAddToCart = productAvailable && currentVariant?.availableForSale;

  // Price display component - Neobrutalism style
  const PriceDisplay = () => (
    <div className="space-y-1">
      {isOnSale && currentVariant?.compareAtPriceV2 ? (
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-4xl font-black text-black">
            {formatPrice(currentVariant.priceV2.amount, currentVariant.priceV2.currencyCode)}
          </span>
          <span className="text-xl font-bold text-gray-400 line-through">
            {formatPrice(currentVariant.compareAtPriceV2.amount, currentVariant.compareAtPriceV2.currencyCode)}
          </span>
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-2 border-black shadow-[2px_2px_0_0_#000]">
            Sale
          </span>
        </div>
      ) : (
        <span className="text-4xl font-black text-black">
          {currentVariant && formatPrice(currentVariant.priceV2.amount, currentVariant.priceV2.currencyCode)}
        </span>
      )}
    </div>
  );

  // Action buttons component
  const ActionButtons = () => (
    <div className={`flex gap-3 ${showBuyNowButton ? "flex-col sm:flex-row" : ""}`}>
      <AddToCartButton
        onAddToCart={handleAddToCart}
        disabled={!canAddToCart}
        fullWidth
        size="lg"
      >
        {canAddToCart ? "Add to Cart" : "Sold Out"}
      </AddToCartButton>

      {showBuyNowButton && canAddToCart && (
        <button
          onClick={handleBuyNow}
          disabled={isBuyingNow}
          className={`
            w-full px-8 py-4 text-lg font-bold uppercase tracking-wide
            border-[3px] border-black bg-[#00D4FF] text-black
            shadow-[4px_4px_0_0_#000]
            hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000]
            active:translate-x-[0px] active:translate-y-[0px] active:shadow-[2px_2px_0_0_#000]
            transition-all duration-150
            disabled:opacity-50 disabled:cursor-not-allowed
            flex items-center justify-center gap-2
          `}
        >
          {isBuyingNow ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>Redirecting...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>{buyNowButtonText}</span>
            </>
          )}
        </button>
      )}
    </div>
  );

  // Don't render variant options if only one variant with default title
  if (variants.length === 1 && variants[0].title === "Default Title") {
    return (
      <div className="space-y-4">
        <PriceDisplay />
        <ActionButtons />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PriceDisplay />

      {/* Variant Options - Neobrutalism */}
      {options.map((option) => (
        <div key={option.id} className="space-y-3">
          <label className="block text-sm font-bold uppercase tracking-wide">
            {option.name}: <span className="text-black font-extrabold">{selectedOptions[option.name]}</span>
          </label>
          <div className="flex flex-wrap gap-3">
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value;
              return (
                <button
                  key={value}
                  onClick={() => handleOptionChange(option.name, value)}
                  className={`
                    px-5 py-2.5 text-sm font-bold border-[3px] border-black transition-all duration-150
                    ${isSelected
                      ? "bg-[#FFE566] shadow-[3px_3px_0_0_#000] translate-x-[-1px] translate-y-[-1px]"
                      : "bg-white shadow-[2px_2px_0_0_#000] hover:bg-[#00D4FF] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000]"
                    }
                  `}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <ActionButtons />
    </div>
  );
}
