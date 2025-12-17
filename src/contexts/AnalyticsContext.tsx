"use client";

/**
 * Analytics Context - Google Analytics 4 Ecommerce Event Tracking
 *
 * Implements Google's recommended ecommerce events via GTM dataLayer:
 * - view_item: Product detail page views
 * - view_item_list: Category/collection page views
 * - add_to_cart: Adding items to cart
 * - remove_from_cart: Removing items from cart
 * - begin_checkout: Starting checkout process
 * - purchase: Completed transactions (triggered via GTM from Shopify)
 *
 * @see https://developers.google.com/analytics/devguides/collection/ga4/ecommerce
 */

import {
  createContext,
  useContext,
  useCallback,
  type ReactNode,
} from "react";

// ============================================================================
// Types - GA4 Ecommerce Event Parameters
// ============================================================================

/**
 * GA4 Item schema for ecommerce events
 * @see https://developers.google.com/analytics/devguides/collection/ga4/reference/events#view_item_item
 */
export interface GA4Item {
  item_id: string;
  item_name: string;
  affiliation?: string;
  coupon?: string;
  discount?: number;
  index?: number;
  item_brand?: string;
  item_category?: string;
  item_category2?: string;
  item_category3?: string;
  item_category4?: string;
  item_category5?: string;
  item_list_id?: string;
  item_list_name?: string;
  item_variant?: string;
  location_id?: string;
  price?: number;
  quantity?: number;
}

export interface ViewItemParams {
  currency: string;
  value: number;
  items: GA4Item[];
}

export interface ViewItemListParams {
  item_list_id?: string;
  item_list_name?: string;
  items: GA4Item[];
}

export interface AddToCartParams {
  currency: string;
  value: number;
  items: GA4Item[];
}

export interface RemoveFromCartParams {
  currency: string;
  value: number;
  items: GA4Item[];
}

export interface BeginCheckoutParams {
  currency: string;
  value: number;
  coupon?: string;
  items: GA4Item[];
}

export interface PurchaseParams {
  transaction_id: string;
  currency: string;
  value: number;
  tax?: number;
  shipping?: number;
  coupon?: string;
  items: GA4Item[];
}

// ============================================================================
// Context Interface
// ============================================================================

interface AnalyticsContextValue {
  /** Track product detail page view */
  trackViewItem: (params: ViewItemParams) => void;
  /** Track product list/category page view */
  trackViewItemList: (params: ViewItemListParams) => void;
  /** Track add to cart action */
  trackAddToCart: (params: AddToCartParams) => void;
  /** Track remove from cart action */
  trackRemoveFromCart: (params: RemoveFromCartParams) => void;
  /** Track checkout initiation */
  trackBeginCheckout: (params: BeginCheckoutParams) => void;
  /** Track completed purchase (usually from webhook/callback) */
  trackPurchase: (params: PurchaseParams) => void;
  /** Generic event push to dataLayer */
  pushEvent: (eventName: string, params?: Record<string, unknown>) => void;
}

// ============================================================================
// DataLayer Helper
// ============================================================================

/**
 * Safely push events to GTM dataLayer
 * Clears ecommerce object before each push to prevent data bleeding
 */
function pushToDataLayer(event: string, ecommerce?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  // Initialize dataLayer if it doesn't exist
  if (!window.dataLayer) {
    window.dataLayer = [];
  }

  // Clear previous ecommerce data (Google's recommended pattern)
  window.dataLayer.push({ ecommerce: null });

  // Push the event with ecommerce data
  window.dataLayer.push({
    event,
    ecommerce,
  });
}

// ============================================================================
// Context
// ============================================================================

const AnalyticsContext = createContext<AnalyticsContextValue | undefined>(
  undefined
);

// ============================================================================
// Provider Component
// ============================================================================

interface AnalyticsProviderProps {
  children: ReactNode;
}

export function AnalyticsProvider({ children }: AnalyticsProviderProps) {
  const trackViewItem = useCallback((params: ViewItemParams) => {
    pushToDataLayer("view_item", {
      currency: params.currency,
      value: params.value,
      items: params.items,
    });
  }, []);

  const trackViewItemList = useCallback((params: ViewItemListParams) => {
    pushToDataLayer("view_item_list", {
      item_list_id: params.item_list_id,
      item_list_name: params.item_list_name,
      items: params.items,
    });
  }, []);

  const trackAddToCart = useCallback((params: AddToCartParams) => {
    pushToDataLayer("add_to_cart", {
      currency: params.currency,
      value: params.value,
      items: params.items,
    });
  }, []);

  const trackRemoveFromCart = useCallback((params: RemoveFromCartParams) => {
    pushToDataLayer("remove_from_cart", {
      currency: params.currency,
      value: params.value,
      items: params.items,
    });
  }, []);

  const trackBeginCheckout = useCallback((params: BeginCheckoutParams) => {
    pushToDataLayer("begin_checkout", {
      currency: params.currency,
      value: params.value,
      coupon: params.coupon,
      items: params.items,
    });
  }, []);

  const trackPurchase = useCallback((params: PurchaseParams) => {
    pushToDataLayer("purchase", {
      transaction_id: params.transaction_id,
      currency: params.currency,
      value: params.value,
      tax: params.tax,
      shipping: params.shipping,
      coupon: params.coupon,
      items: params.items,
    });
  }, []);

  const pushEvent = useCallback(
    (eventName: string, params?: Record<string, unknown>) => {
      if (typeof window === "undefined") return;
      if (!window.dataLayer) {
        window.dataLayer = [];
      }
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    },
    []
  );

  const value: AnalyticsContextValue = {
    trackViewItem,
    trackViewItemList,
    trackAddToCart,
    trackRemoveFromCart,
    trackBeginCheckout,
    trackPurchase,
    pushEvent,
  };

  return (
    <AnalyticsContext.Provider value={value}>
      {children}
    </AnalyticsContext.Provider>
  );
}

// ============================================================================
// Hook
// ============================================================================

/**
 * Use analytics context for tracking ecommerce events
 * Must be used within an AnalyticsProvider
 */
export function useAnalytics(): AnalyticsContextValue {
  const context = useContext(AnalyticsContext);

  if (context === undefined) {
    throw new Error("useAnalytics must be used within an AnalyticsProvider");
  }

  return context;
}

// ============================================================================
// Type Declaration for Window
// ============================================================================

// Extend the Window interface for dataLayer (GTM)
// Using 'any' for dataLayer since GTM expects various event shapes
declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    dataLayer?: any[];
  }
}
