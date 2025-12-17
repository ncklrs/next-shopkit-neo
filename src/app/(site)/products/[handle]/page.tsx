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
      <main className="min-h-screen bg-[#FFF9F0]">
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
        {/* Hero Section - Neobrutalism layout */}
        <section className="relative">
          <div className="container max-w-[1800px] mx-auto px-6 lg:px-12 py-8 lg:py-16">
            {/* Breadcrumb Navigation - Neobrutalism Style */}
            <nav className="flex items-center gap-2 mb-8 lg:mb-12">
              <Link
                href="/products"
                className="text-xs font-bold tracking-wider uppercase text-black hover:bg-[#FFE566] hover:px-2 hover:py-1 transition-all duration-150"
              >
                Products
              </Link>
              <span className="text-black font-bold">/</span>
              <span className="text-xs font-bold tracking-wider uppercase bg-[#FFE566] px-2 py-1 border-2 border-black">
                {product.title}
              </span>
            </nav>

            {/* Main Product Grid - 60/40 Split */}
            <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20">
              {/* Hero Image - Neobrutalism Style */}
              <div className="space-y-6">
                {product.featuredImage && (
                  <div className="relative aspect-[3/4] overflow-hidden bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000]">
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

              {/* Product Information - Neobrutalism Style */}
              <div className="space-y-10 lg:pt-8">
                <div className="space-y-6">
                  <div className="flex items-start justify-between gap-6">
                    <h1 className="font-sans text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-black">
                      {product.title}
                    </h1>
                    <WishlistButton
                      productHandle={handle}
                      className="mt-2 bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000] transition-all duration-150"
                    />
                  </div>

                  {product.productType && (
                    <div className="inline-block">
                      <span className="px-4 py-2 text-xs font-bold tracking-wider uppercase bg-[#00D4FF] text-black border-[3px] border-black shadow-[3px_3px_0_0_#000]">
                        {product.productType}
                      </span>
                    </div>
                  )}
                </div>

                {/* Variant Selector */}
                {variants.length > 0 && (
                  <div className="pt-8 border-t-[3px] border-black">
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
                <div className="pt-8 border-t-[3px] border-black space-y-4">
                  <h2 className="inline-block px-3 py-1.5 text-xs font-bold tracking-wider uppercase bg-[#AAFF00] text-black border-[3px] border-black">
                    Description
                  </h2>
                  <p className="font-medium leading-relaxed text-black text-base">
                    {product.description}
                  </p>
                </div>

                {/* Additional Details Section */}
                <div className="pt-8 border-t-[3px] border-black space-y-4">
                  <h2 className="inline-block px-3 py-1.5 text-xs font-bold tracking-wider uppercase bg-[#FF6B6B] text-white border-[3px] border-black">
                    Details
                  </h2>
                  <div className="space-y-2 text-sm font-semibold text-black">
                    {product.vendor && (
                      <p className="flex justify-between">
                        <span className="font-bold">Designer</span>
                        <span>{product.vendor}</span>
                      </p>
                    )}
                    <p className="flex justify-between">
                      <span className="font-bold">Availability</span>
                      <span>{product.availableForSale ? 'In Stock' : 'Out of Stock'}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products - Neobrutalism Style */}
        {relatedProducts.length > 0 && (
          <section className="relative py-20 lg:py-32 bg-[#FFE566] border-t-[3px] border-black">
            <div className="container max-w-[1800px] mx-auto px-6 lg:px-12">
              <h2 className="inline-block px-6 py-3 font-sans text-3xl lg:text-4xl font-extrabold tracking-tight mb-12 lg:mb-16 text-black bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] uppercase">
                You May Also Like
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
                {relatedProducts.map((p) => (
                  <Link key={p.id} href={`/products/${p.handle}`} className="group">
                    <article className="h-full flex flex-col bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] transition-all duration-200 group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[6px_6px_0_0_#000]">
                      {p.featuredImage && (
                        <div className="relative aspect-[3/4] overflow-hidden bg-white border-b-[3px] border-black">
                          <Image
                            src={p.featuredImage.url}
                            alt={p.featuredImage.altText || p.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition-all duration-300"
                          />
                          {!p.availableForSale && (
                            <div className="absolute top-3 left-3">
                              <span className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FF6B6B] text-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                                Out of Stock
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      <div className="p-4 flex-1 flex flex-col bg-[#FFF9F0]">
                        <h3 className="font-bold text-base mb-3 line-clamp-2 leading-tight text-black">
                          {p.title}
                        </h3>
                        <div className="mt-auto">
                          <span className="font-extrabold text-xl text-black">
                            {formatPrice(p.priceRange.minVariantPrice.amount, p.priceRange.minVariantPrice.currencyCode)}
                          </span>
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
