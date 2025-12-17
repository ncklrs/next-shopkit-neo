"use client";

/**
 * ProductViewTracker - Tracks view_item event for product pages
 *
 * This component fires a view_item event when mounted on a product page.
 * Use it as a child component in product page Server Components.
 */

import { useEffect, useRef } from "react";
import { useAnalytics, type GA4Item } from "@/contexts/AnalyticsContext";

export interface ProductData {
  id: string;
  handle: string;
  title: string;
  price: number;
  currency: string;
  vendor?: string;
  productType?: string;
  variant?: string;
}

interface ProductViewTrackerProps {
  product: ProductData;
}

export function ProductViewTracker({ product }: ProductViewTrackerProps) {
  const { trackViewItem } = useAnalytics();
  const hasTracked = useRef(false);

  useEffect(() => {
    // Only track once per mount
    if (hasTracked.current) return;
    hasTracked.current = true;

    const item: GA4Item = {
      item_id: product.handle,
      item_name: product.title,
      item_brand: product.vendor,
      item_category: product.productType,
      item_variant: product.variant,
      price: product.price,
      quantity: 1,
    };

    trackViewItem({
      currency: product.currency,
      value: product.price,
      items: [item],
    });
  }, [product, trackViewItem]);

  // This component renders nothing - it's purely for tracking
  return null;
}
