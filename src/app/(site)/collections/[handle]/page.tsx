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
      <main className="min-h-screen">
        {/* Analytics: Track collection view */}
        <ProductListTracker
          listId={`collection_${handle}`}
          listName={collection.title}
          products={trackingProducts}
        />
        {/* Full-bleed hero image - edge to edge */}
        {collection.image && (
          <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
            <Image
              src={collection.image.url}
              alt={collection.image.altText || collection.title}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            {/* Warm atmospheric overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,25,22,0.7)] via-[rgba(26,25,22,0.25)] to-transparent" />

            {/* Content positioned at bottom-left */}
            <div className="absolute inset-0 flex items-end">
              <div className="container pb-12 md:pb-16">
                <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-[0.08em] text-white mb-4">
                  {collection.title}
                </h1>
                {collection.description && (
                  <p className="font-serif text-lg md:text-xl font-light tracking-wide text-white/90 max-w-2xl">
                    {collection.description}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        {/* No image fallback - elegant header */}
        {!collection.image && (
          <section className="section">
            <div className="container">
              <nav className="flex items-center gap-2 text-xs tracking-[0.08em] uppercase text-[var(--foreground-muted)] mb-8">
                <Link href="/collections" className="hover:text-[var(--gold)] transition-colors duration-300">
                  Collections
                </Link>
                <span>/</span>
                <span>{collection.title}</span>
              </nav>
              <h1 className="font-serif text-4xl md:text-6xl font-light tracking-[0.06em] mb-6">
                {collection.title}
              </h1>
              {collection.description && (
                <p className="font-serif text-xl font-light tracking-wide text-[var(--foreground-secondary)] max-w-3xl">
                  {collection.description}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Product grid section */}
        <section className="section">
          <div className="container">
            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-serif text-xl font-light tracking-wide text-[var(--foreground-muted)] mb-8">
                  No products in this collection yet
                </p>
                <Link
                  href="/products"
                  className="inline-block px-8 py-3 border border-[var(--border-medium)] hover:border-[var(--foreground)] text-sm tracking-[0.08em] uppercase transition-all duration-300"
                >
                  Browse All Products
                </Link>
              </div>
            ) : (
              <>
                {/* Product count with luxury typography */}
                <div className="mb-12 pb-8 border-b border-[var(--border-hairline)]">
                  <p className="text-xs tracking-[0.12em] uppercase text-[var(--foreground-muted)]">
                    {products.length} {products.length === 1 ? "piece" : "pieces"}
                  </p>
                </div>

                {/* Luxury product grid - 3 columns max, generous spacing */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                  {products.map((product) => {
                    const minPrice = product.priceRange.minVariantPrice;
                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle}`}
                        className="group block"
                      >
                        <article className="h-full flex flex-col">
                          {/* Product image with taller aspect ratio */}
                          {product.featuredImage && (
                            <div className="relative aspect-[3/4] overflow-hidden bg-[var(--background-warm)] mb-4">
                              <Image
                                src={product.featuredImage.url}
                                alt={product.featuredImage.altText || product.title}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                className="object-cover transition-all duration-700 ease-out group-hover:opacity-90 group-hover:scale-[0.98]"
                              />
                              {!product.availableForSale && (
                                <div className="absolute top-4 left-4 px-3 py-1.5 bg-[var(--background-paper)] text-[10px] tracking-[0.1em] uppercase font-medium border border-[var(--border-hairline)]">
                                  Sold Out
                                </div>
                              )}
                            </div>
                          )}

                          {/* Product details */}
                          <div className="flex-1 flex flex-col">
                            <h2 className="font-serif text-xl md:text-2xl font-light tracking-[0.04em] mb-2 line-clamp-2">
                              {product.title}
                            </h2>
                            <div className="mt-2 text-base tracking-wide text-[var(--foreground-secondary)]">
                              {formatPrice(minPrice.amount, minPrice.currencyCode)}
                            </div>
                          </div>
                        </article>
                      </Link>
                    );
                  })}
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
