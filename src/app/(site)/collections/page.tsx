import Link from "next/link";
import Image from "next/image";
import { getAllCollections } from "@/lib/shopify";

export const metadata = {
  title: "Collections | Shop",
  description: "Browse our product collections",
};

const isPlaceholder = () =>
  !process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN === 'placeholder';

export default async function CollectionsPage() {
  const collections = isPlaceholder() ? [] : await getAllCollections().catch(() => []);

  return (
    <main className="min-h-screen bg-[var(--background)]">
      <section className="section">
        <div className="container max-w-7xl mx-auto px-6 lg:px-8">
          {/* Luxury Header */}
          <div className="text-center mb-16 pt-12">
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.02em] text-[var(--foreground)] mb-6">
              Collections
            </h1>
            <p className="text-lg text-[var(--foreground)] opacity-70 font-light tracking-wide">
              Discover our curated selections
            </p>
          </div>

          {collections.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-[var(--foreground)] opacity-60 font-light">
                {isPlaceholder()
                  ? "Configure your Shopify credentials to display collections"
                  : "No collections found"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 pb-20">
              {collections.map((collection) => (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.handle}`}
                  className="group"
                >
                  <article className="relative h-full overflow-hidden border border-[var(--foreground)]/10 transition-all duration-500 group-hover:border-[var(--gold)]/40">
                    {collection.image && (
                      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--background)]">
                        <Image
                          src={collection.image.url}
                          alt={collection.image.altText || collection.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-all duration-700 group-hover:scale-[1.02] group-hover:opacity-90"
                        />
                        {/* Warm gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1916]/70 via-[#1a1916]/20 to-transparent" />

                        {/* Collection title overlay */}
                        <div className="absolute inset-0 flex items-end p-8 lg:p-10">
                          <div className="w-full">
                            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-white mb-3 transition-colors duration-300 group-hover:text-[var(--gold-light)]">
                              {collection.title}
                            </h2>
                            {collection.description && (
                              <p className="text-white/80 text-sm lg:text-base font-light leading-relaxed line-clamp-2 max-w-xl">
                                {collection.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Fallback for collections without images */}
                    {!collection.image && (
                      <div className="relative aspect-[4/3] flex flex-col items-center justify-center p-8 bg-[var(--background)] border-t border-[var(--foreground)]/5">
                        <h2 className="font-serif text-3xl md:text-4xl font-light tracking-wide text-[var(--foreground)] mb-4 transition-colors duration-300 group-hover:text-[var(--gold)]">
                          {collection.title}
                        </h2>
                        {collection.description && (
                          <p className="text-[var(--foreground)] opacity-60 text-center text-sm font-light leading-relaxed line-clamp-3 max-w-md">
                            {collection.description}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
