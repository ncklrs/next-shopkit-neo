"use client";

/**
 * ProductListTracker - Tracks view_item_list event for collection/listing pages
 *
 * This component fires a view_item_list event when mounted.
 * Use it as a child component in collection page Server Components.
 */

import { useEffect, useRef } from "react";
import { useAnalytics, type GA4Item } from "@/contexts/AnalyticsContext";

export interface ProductListItem {
  id: string;
  handle: string;
  title: string;
  price: number;
  currency: string;
  vendor?: string;
  productType?: string;
}

interface ProductListTrackerProps {
  /** Unique identifier for the list (e.g., collection handle) */
  listId: string;
  /** Display name for the list (e.g., collection title) */
  listName: string;
  /** Products in the list */
  products: ProductListItem[];
}

export function ProductListTracker({
  listId,
  listName,
  products,
}: ProductListTrackerProps) {
  const { trackViewItemList } = useAnalytics();
  const hasTracked = useRef(false);

  useEffect(() => {
    // Only track once per mount
    if (hasTracked.current) return;
    hasTracked.current = true;

    // Convert products to GA4 items with index
    const items: GA4Item[] = products.map((product, index) => ({
      item_id: product.handle,
      item_name: product.title,
      item_brand: product.vendor,
      item_category: product.productType,
      item_list_id: listId,
      item_list_name: listName,
      index,
      price: product.price,
      quantity: 1,
    }));

    trackViewItemList({
      item_list_id: listId,
      item_list_name: listName,
      items,
    });
  }, [listId, listName, products, trackViewItemList]);

  // This component renders nothing - it's purely for tracking
  return null;
}
