import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  getProductByHandle,
  getAllProductHandles,
  getRelatedProducts,
  formatPrice,
} from "@/lib/shopify";
import { getShopSettings, getSanityProductByHandle } from "@/lib/sanity";
import ProductVariantSelector from "@/components/ProductVariantSelector";
import { WishlistButton } from "@/components/WishlistButton";
import { ModuleRenderer } from "@/components/ModuleRenderer";
import { ProductViewTracker } from "@/components/analytics/ProductViewTracker";

// Route segment config - ISR revalidation
export const revalidate = 3600; // Revalidate every hour
export const dynamicParams = true; // Allow params not in generateStaticParams

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
      process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN === 'placeholder') {
    return [];
  }
  try {
    const handles = await getAllProductHandles();
    return handles.map((handle) => ({ handle }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  try {
    const product = await getProductByHandle(handle);
    if (!product) return {};
    return {
      title: `${product.title} | Shop`,
      description: product.description,
    };
  } catch {
    return {};
  }
}

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;

  try {
    // Fetch Shopify product, shop settings, and Sanity product data (with modules) in parallel
    const [product, shopSettings, sanityProduct] = await Promise.all([
      getProductByHandle(handle),
      getShopSettings(),
      getSanityProductByHandle(handle),
    ]);
    if (!product) notFound();

    // Check if product has modules configured in Sanity
    const hasModules = sanityProduct?.modules && sanityProduct.modules.length > 0;

    // If modules exist, render them instead of the default layout
    if (hasModules) {
      const modulePrice = parseFloat(product.priceRange.minVariantPrice.amount);
      const moduleCurrency = product.priceRange.minVariantPrice.currencyCode;

      return (
        <main className="min-h-screen">
          {/* Analytics: Track product view */}
          <ProductViewTracker
            product={{
              id: product.id,
              handle: product.handle,
              title: product.title,
              price: modulePrice,
              currency: moduleCurrency,
              vendor: product.vendor,
              productType: product.productType,
            }}
          />
          <ModuleRenderer modules={sanityProduct.modules || []} />
        </main>
      );
    }

    // Default product layout (when no modules are configured)
    const relatedProducts = await getRelatedProducts(
      product.id,
      product.productType,
      product.tags,
      4
    ).catch(() => []);

    const variants = product.variants.edges.map((e) => e.node);
    const firstVariant = variants[0];
    const price = parseFloat(firstVariant?.priceV2?.amount || product.priceRange.minVariantPrice.amount);
    const currency = firstVariant?.priceV2?.currencyCode || product.priceRange.minVariantPrice.currencyCode;

    return (
      <main className="min-h-screen bg-[var(--background)]">
        {/* Analytics: Track product view */}
        <ProductViewTracker
          product={{
            id: product.id,
            handle: product.handle,
            title: product.title,
            price,
            currency,
            vendor: product.vendor,
            productType: product.productType,
            variant: firstVariant?.title !== "Default Title" ? firstVariant?.title : undefined,
          }}
        />
        {/* Hero Section - Full-bleed editorial layout */}
        <section className="relative">
          <div className="container max-w-[1800px] mx-auto px-6 lg:px-12 py-8 lg:py-16">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 mb-8 lg:mb-12">
              <Link
                href="/products"
                className="text-xs font-light tracking-[0.06em] uppercase text-[var(--foreground-subtle)] hover:text-[var(--gold)] transition-colors duration-300"
              >
                Products
              </Link>
              <span className="text-[var(--foreground-whisper)]">/</span>
              <span className="text-xs font-light tracking-[0.06em] uppercase text-[var(--foreground-muted)]">
                {product.title}
              </span>
            </nav>

            {/* Main Product Grid - 60/40 Split */}
            <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20">
              {/* Hero Image - Large, atmospheric */}
              <div className="space-y-6">
                {product.featuredImage && (
                  <div className="relative aspect-[3/4] overflow-hidden bg-[var(--background-cream)]">
                    <Image
                      src={product.featuredImage.url}
                      alt={product.featuredImage.altText || product.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                      priority
                    />
                  </div>
                )}
              </div>

              {/* Product Information - Clean, minimal */}
              <div className="space-y-10 lg:pt-8">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-6">
                    <h1 className="font-serif text-4xl lg:text-5xl font-light tracking-wide leading-tight text-[var(--foreground)]">
                      {product.title}
                    </h1>
                    <WishlistButton
                      productHandle={handle}
                      className="mt-2 bg-transparent hover:bg-[var(--background-cream)] border border-[var(--border-hairline)] transition-colors duration-300"
                    />
                  </div>

                  {product.productType && (
                    <p className="text-xs font-light tracking-[var(--tracking-luxury)] uppercase text-[var(--foreground-subtle)]">
                      {product.productType}
                    </p>
                  )}
                </div>

                {/* Variant Selector */}
                {variants.length > 0 && (
                  <div className="pt-8 border-t border-[var(--border-hairline)]">
                    <ProductVariantSelector
                      variants={variants}
                      options={product.options}
                      availableForSale={product.availableForSale}
                      product={{
                        handle: product.handle,
                        title: product.title,
                        vendor: product.vendor,
                        productType: product.productType,
                      }}
                      showBuyNowButton={shopSettings?.showBuyNowButton ?? false}
                      buyNowButtonText={shopSettings?.buyNowButtonText ?? "Buy Now"}
                    />
                  </div>
                )}

                {/* Description */}
                <div className="pt-8 border-t border-[var(--border-hairline)] space-y-4">
                  <h2 className="text-xs font-light tracking-[var(--tracking-luxury)] uppercase text-[var(--foreground-muted)]">
                    Description
                  </h2>
                  <p className="font-light leading-relaxed text-[var(--foreground-secondary)] text-base">
                    {product.description}
                  </p>
                </div>

                {/* Additional Details Section */}
                <div className="pt-8 border-t border-[var(--border-hairline)] space-y-4">
                  <h2 className="text-xs font-light tracking-[var(--tracking-luxury)] uppercase text-[var(--foreground-muted)]">
                    Details
                  </h2>
                  <div className="space-y-2 text-sm font-light text-[var(--foreground-secondary)]">
                    {product.vendor && (
                      <p className="flex justify-between">
                        <span className="text-[var(--foreground-subtle)]">Designer</span>
                        <span>{product.vendor}</span>
                      </p>
                    )}
                    <p className="flex justify-between">
                      <span className="text-[var(--foreground-subtle)]">Availability</span>
                      <span>{product.availableForSale ? 'In Stock' : 'Out of Stock'}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products - Editorial Grid */}
        {relatedProducts.length > 0 && (
          <section className="relative py-20 lg:py-32 bg-[var(--background-warm)]">
            <div className="container max-w-[1800px] mx-auto px-6 lg:px-12">
              <h2 className="font-serif text-3xl lg:text-4xl font-light tracking-wide mb-12 lg:mb-16 text-[var(--foreground)]">
                You May Also Like
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                {relatedProducts.map((p) => (
                  <Link key={p.id} href={`/products/${p.handle}`} className="group">
                    <article className="h-full flex flex-col">
                      {p.featuredImage && (
                        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--background-cream)] mb-5">
                          <Image
                            src={p.featuredImage.url}
                            alt={p.featuredImage.altText || p.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-opacity duration-500 group-hover:opacity-90"
                          />
                          {!p.availableForSale && (
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1.5 text-[10px] font-light uppercase tracking-[0.1em] bg-[var(--foreground)] text-white">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="space-y-2">
                        <h3 className="font-serif text-xl font-light tracking-wide text-[var(--foreground)] group-hover:text-[var(--gold)] transition-colors duration-300">
                          {p.title}
                        </h3>
                        <div className="text-sm font-light text-[var(--foreground-muted)]">
                          {formatPrice(p.priceRange.minVariantPrice.amount, p.priceRange.minVariantPrice.currencyCode)}
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    );
  } catch (error) {
    console.error('Error loading product:', error);
    notFound();
  }
}
