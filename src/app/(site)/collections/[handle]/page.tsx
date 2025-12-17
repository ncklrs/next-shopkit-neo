import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getCollectionByHandle,
  getAllCollectionHandles,
  filterHiddenProducts,
  formatPrice,
} from "@/lib/shopify";
import { getHiddenProductHandles, getSanityCollectionByHandle } from "@/lib/sanity";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import { ProductListTracker } from "@/components/analytics/ProductListTracker";

// Route segment config - ISR revalidation
export const revalidate = 3600; // Revalidate every hour
export const dynamicParams = true; // Allow params not in generateStaticParams

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
      process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN === 'placeholder') {
    return [];
  }
  try {
    const handles = await getAllCollectionHandles();
    return handles.map((handle) => ({ handle }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  try {
    const collection = await getCollectionByHandle(handle);
    if (!collection) return {};
    return {
      title: `${collection.title} | Shop`,
      description: collection.description || `Browse our ${collection.title} collection`,
    };
  } catch {
    return {};
  }
}

export default async function CollectionPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  try {
    // Fetch Shopify collection, hidden handles, and Sanity collection data (with modules) in parallel
    const [collection, hiddenHandles, sanityCollection] = await Promise.all([
      getCollectionByHandle(handle),
      getHiddenProductHandles(),
      getSanityCollectionByHandle(handle),
    ]);
    if (!collection) notFound();

    // Check if collection has modules configured in Sanity
    const hasModules = sanityCollection?.modules && sanityCollection.modules.length > 0;

    // If modules exist, render them instead of the default layout
    if (hasModules) {
      return (
        <main className="min-h-screen">
          <ModuleRenderer modules={sanityCollection.modules || []} />
        </main>
      );
    }

    // Default collection layout (when no modules are configured)
    // Get products and filter out hidden ones
    const allProducts = collection.products?.edges?.map((edge) => edge.node) || [];
    const products = filterHiddenProducts(allProducts, hiddenHandles);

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
        {/* Analytics: Track collection view */}
        <ProductListTracker
          listId={`collection_${handle}`}
          listName={collection.title}
          products={trackingProducts}
        />

        {/* Hero section with collection image (if available) */}
        {collection.image && (
          <section className="relative w-full h-[50vh] md:h-[60vh] overflow-hidden">
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </section>
        )}

        {/* Collection Title Banner - Violet neobrutalist style */}
        <section className="bg-[#9B8CFF] border-y-4 border-black py-4">
          <div className="container">
            <h1 className="text-center font-black text-2xl md:text-3xl tracking-[0.15em] uppercase text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
              {collection.title.toUpperCase()} COLLECTION
            </h1>
          </div>
        </section>

        {/* Product grid section */}
        <section className="py-8 md:py-12">
          <div className="container">
            {products.length === 0 ? (
              <div className="text-center py-20 bg-white border-3 border-black shadow-[4px_4px_0_0_#000]">
                <p className="font-bold text-xl mb-6">
                  No products in this collection yet
                </p>
                <Link
                  href="/products"
                  className="inline-block px-6 py-3 bg-[#FFE566] text-black font-bold uppercase tracking-wider border-3 border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
                >
                  Browse All Products
                </Link>
              </div>
            ) : (
              <>
                {/* Sort/Filter Controls - Neobrutalist style */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-black">
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider hover:text-[#9B8CFF] transition-colors">
                      SORT
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 5l3 3 3-3" />
                      </svg>
                    </button>
                    <button className="font-bold text-sm uppercase tracking-wider hover:text-[#9B8CFF] transition-colors">
                      Filter
                    </button>
                  </div>
                  <p className="font-bold text-sm uppercase tracking-wider">
                    {products.length} {products.length === 1 ? "Item" : "Items"}
                  </p>
                </div>

                {/* Product grid - 4 columns on desktop matching Figma */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {products.map((product) => {
                    const minPrice = product.priceRange.minVariantPrice;
                    const compareAtPrice = product.compareAtPriceRange?.minVariantPrice;
                    const isOnSale = compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(minPrice.amount);
                    const isOutOfStock = !product.availableForSale;

                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle}`}
                        className="group block bg-white"
                      >
                        <article className="h-full flex flex-col">
                          {/* Product image with thick black border - matching Figma */}
                          {product.featuredImage && (
                            <div className="relative aspect-square overflow-hidden bg-[#F5F5F5] border-[3px] border-black">
                              <Image
                                src={product.featuredImage.url}
                                alt={product.featuredImage.altText || product.title}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                className="object-cover"
                              />
                              {isOutOfStock && (
                                <div className="absolute top-3 left-3 px-3 py-1.5 bg-[#FF6B6B] text-white text-xs font-bold uppercase tracking-wider border-2 border-black shadow-[2px_2px_0_0_#000]">
                                  Sold Out
                                </div>
                              )}
                            </div>
                          )}

                          {/* Product details - Title and Price on same line like Figma */}
                          <div className="pt-3 pb-3 flex-1 flex flex-col border-x-[3px] border-black bg-white px-3">
                            <div className="flex items-start justify-between gap-2">
                              <h2 className="font-medium text-sm line-clamp-2 leading-snug text-black flex-1">
                                {product.title}
                              </h2>
                              <div className="text-right shrink-0">
                                {isOnSale && compareAtPrice ? (
                                  <div className="flex flex-col items-end">
                                    <span className="text-xs text-gray-400 line-through">
                                      {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
                                    </span>
                                    <span className="font-bold text-sm text-black">
                                      {formatPrice(minPrice.amount, minPrice.currencyCode)}
                                    </span>
                                  </div>
                                ) : (
                                  <span className="font-bold text-sm text-black">
                                    {formatPrice(minPrice.amount, minPrice.currencyCode)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Buy Now Button - Yellow/Gold matching Figma - closes bottom */}
                          <button className="w-full bg-[#E5B84A] text-black text-sm font-bold tracking-wide py-3 px-4 border-[3px] border-black hover:bg-[#d4a93d] active:translate-y-[1px] transition-all duration-150">
                            {isOutOfStock ? "Sold Out" : "Buy Now"}
                          </button>
                        </article>
                      </Link>
                    );
                  })}
                </div>

                {/* Load More Button */}
                <div className="mt-12 text-center">
                  <button className="font-bold text-sm uppercase tracking-wider underline underline-offset-4 hover:text-[#9B8CFF] transition-colors">
                    Load More
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    );
  } catch (error) {
    console.error('Error loading collection:', error);
    notFound();
  }
}
