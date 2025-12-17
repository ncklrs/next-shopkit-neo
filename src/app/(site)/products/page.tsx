import { getAllVisibleProducts } from "@/lib/shopify";
import { getShopSettings } from "@/lib/sanity";
import ProductGrid from "@/components/ProductGrid";
import { ProductListTracker } from "@/components/analytics/ProductListTracker";

export const metadata = {
  title: "Products | NeoShop",
  description: "Browse our collection of bold, exceptional products",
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
    <main className="min-h-screen bg-[#F5F5F5]">
      {/* Analytics: Track products list view */}
      {products.length > 0 && (
        <ProductListTracker
          listId="all_products"
          listName="All Products"
          products={trackingProducts}
        />
      )}

      {/* Products Title Banner - Violet neobrutalist style */}
      <section className="bg-[#9B8CFF] border-y-4 border-black py-4">
        <div className="container">
          <h1 className="text-center font-black text-2xl md:text-3xl tracking-[0.15em] uppercase text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
            ALL PRODUCTS
          </h1>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container">
          {products.length === 0 ? (
            <div className="text-center py-20 bg-white border-3 border-black shadow-[4px_4px_0_0_#000]">
              <p className="font-bold text-xl mb-4">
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
