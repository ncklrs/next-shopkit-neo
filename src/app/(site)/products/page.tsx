import { getAllVisibleProducts } from "@/lib/shopify";
import { getShopSettings } from "@/lib/sanity";
import ProductGrid from "@/components/ProductGrid";
import { ProductListTracker } from "@/components/analytics/ProductListTracker";

export const metadata = {
  title: "Products | Shop",
  description: "Browse our collection of products",
};

const isPlaceholder = () =>
  !process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN === 'placeholder';

export default async function ProductsPage() {
  const [products, shopSettings] = await Promise.all([
    isPlaceholder() ? Promise.resolve([]) : getAllVisibleProducts().catch(() => []),
    getShopSettings(),
  ]);

  // Prepare products for analytics tracking
  const trackingProducts = products.map((p) => ({
    id: p.id,
    handle: p.handle,
    title: p.title,
    price: parseFloat(p.priceRange.minVariantPrice.amount),
    currency: p.priceRange.minVariantPrice.currencyCode,
    vendor: p.vendor,
    productType: p.productType,
  }));

  return (
    <main className="min-h-screen bg-[var(--background-warm)]">
      {/* Analytics: Track products list view */}
      {products.length > 0 && (
        <ProductListTracker
          listId="all_products"
          listName="All Products"
          products={trackingProducts}
        />
      )}
      <section className="section py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-6 md:px-8">
          {/* Luxury Header */}
          <div className="text-center mb-16 md:mb-20">
            <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl tracking-wider mb-6 text-[var(--foreground)]">
              Products
            </h1>
            <p className="text-base md:text-lg tracking-wide text-[var(--foreground-subtle)] max-w-2xl mx-auto font-light">
              Discover our curated collection of exceptional pieces
            </p>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-base tracking-wide text-[var(--foreground-subtle)] font-light">
                {isPlaceholder()
                  ? "Configure your Shopify credentials to display products"
                  : "No products found"}
              </p>
            </div>
          ) : (
            <ProductGrid
              products={products}
              showOutOfStockBadge={shopSettings?.showOutOfStockBadge ?? true}
              showSaleBadge={shopSettings?.showSaleBadge ?? true}
              showQuickAdd={shopSettings?.showQuickAdd ?? false}
              showFilters={shopSettings?.showFilters ?? false}
              filterOptions={shopSettings?.filterOptions ?? []}
              showSorting={shopSettings?.showSorting ?? true}
              sortOptions={shopSettings?.sortOptions ?? ["bestSelling", "priceAsc", "priceDesc", "newest"]}
              defaultSort={shopSettings?.defaultSort ?? "bestSelling"}
            />
          )}
        </div>
      </section>
    </main>
  );
}
