"use client";

/**
 * useCartWithAnalytics - Cart operations with GA4 ecommerce tracking
 *
 * This hook wraps useCart with analytics tracking for:
 * - add_to_cart: Fired when items are added
 * - remove_from_cart: Fired when items are removed
 *
 * Use this instead of useCart when you need analytics tracking.
 */

import { useCallback } from "react";
import { useCart } from "@/contexts/CartContext";
import { useAnalytics, type GA4Item } from "@/contexts/AnalyticsContext";

export interface ProductDataForTracking {
  handle: string;
  title: string;
  price: number;
  currency: string;
  variant?: string;
  brand?: string;
  category?: string;
  quantity?: number;
}

export function useCartWithAnalytics() {
  const cart = useCart();
  const { trackAddToCart, trackRemoveFromCart } = useAnalytics();

  /**
   * Add item to cart with analytics tracking
   */
  const addItemWithTracking = useCallback(
    async (
      merchandiseId: string,
      productData: ProductDataForTracking,
      quantity: number = 1
    ) => {
      // Fire analytics event
      const item: GA4Item = {
        item_id: productData.handle,
        item_name: productData.title,
        item_brand: productData.brand,
        item_category: productData.category,
        item_variant: productData.variant,
        price: productData.price,
        quantity,
      };

      trackAddToCart({
        currency: productData.currency,
        value: productData.price * quantity,
        items: [item],
      });

      // Perform the actual cart operation
      await cart.addItem(merchandiseId, quantity);
    },
    [cart, trackAddToCart]
  );

  /**
   * Remove item from cart with analytics tracking
   * Extracts product data from the cart line
   */
  const removeItemWithTracking = useCallback(
    async (lineId: string) => {
      // Find the line being removed to get product data
      const lineToRemove = cart.cart?.lines?.edges?.find(
        (edge) => edge.node.id === lineId
      )?.node;

      if (lineToRemove) {
        const merchandise = lineToRemove.merchandise;
        const product = merchandise.product;

        const item: GA4Item = {
          item_id: product?.handle || merchandise.id,
          item_name: product?.title || merchandise.title,
          item_variant:
            merchandise.title !== "Default Title"
              ? merchandise.title
              : undefined,
          price: parseFloat(merchandise.price.amount),
          quantity: lineToRemove.quantity,
        };

        trackRemoveFromCart({
          currency: merchandise.price.currencyCode,
          value: parseFloat(lineToRemove.cost.totalAmount.amount),
          items: [item],
        });
      }

      // Perform the actual cart operation
      await cart.removeItem(lineId);
    },
    [cart, trackRemoveFromCart]
  );

  /**
   * Update quantity with analytics tracking
   * Fires remove_from_cart if quantity decreased, add_to_cart if increased
   */
  const updateQuantityWithTracking = useCallback(
    async (lineId: string, newQuantity: number) => {
      const line = cart.cart?.lines?.edges?.find(
        (edge) => edge.node.id === lineId
      )?.node;

      if (line && newQuantity !== line.quantity) {
        const merchandise = line.merchandise;
        const product = merchandise.product;
        const quantityDiff = newQuantity - line.quantity;
        const price = parseFloat(merchandise.price.amount);

        const item: GA4Item = {
          item_id: product?.handle || merchandise.id,
          item_name: product?.title || merchandise.title,
          item_variant:
            merchandise.title !== "Default Title"
              ? merchandise.title
              : undefined,
          price,
          quantity: Math.abs(quantityDiff),
        };

        if (quantityDiff > 0) {
          // Quantity increased - track as add_to_cart
          trackAddToCart({
            currency: merchandise.price.currencyCode,
            value: price * quantityDiff,
            items: [item],
          });
        } else {
          // Quantity decreased - track as remove_from_cart
          trackRemoveFromCart({
            currency: merchandise.price.currencyCode,
            value: price * Math.abs(quantityDiff),
            items: [item],
          });
        }
      }

      // Perform the actual cart operation
      await cart.updateQuantity(lineId, newQuantity);
    },
    [cart, trackAddToCart, trackRemoveFromCart]
  );

  return {
    // Original cart values
    cart: cart.cart,
    isLoading: cart.isLoading,
    error: cart.error,
    totalQuantity: cart.totalQuantity,
    checkoutUrl: cart.checkoutUrl,
    clearCart: cart.clearCart,

    // Analytics-enhanced operations
    addItem: addItemWithTracking,
    removeItem: removeItemWithTracking,
    updateQuantity: updateQuantityWithTracking,

    // Original operations (without analytics, for special cases)
    addItemWithoutTracking: cart.addItem,
    removeItemWithoutTracking: cart.removeItem,
    updateQuantityWithoutTracking: cart.updateQuantity,
  };
}
