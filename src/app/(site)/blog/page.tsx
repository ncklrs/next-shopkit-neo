import Link from "next/link";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";
import { getAllPosts, getEngagementsForBlog } from "../../../../sanity/queries";
import { GlobalEngagement } from "@/components/GlobalEngagement";

export const metadata = {
  title: "Blog | NeoShop",
  description: "Latest articles and insights from the NeoShop team",
};

export default async function BlogPage() {
  // Skip data fetching when using placeholder credentials (CI builds)
  const isPlaceholder = !process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'placeholder';

  const [posts, engagements] = isPlaceholder
    ? [[], []]
    : await Promise.all([
        getAllPosts(),
        getEngagementsForBlog(),
      ]);

  return (
    <>
      <GlobalEngagement engagements={engagements} />
      <main className="min-h-screen bg-[#F5F5F5]">
        {/* Blog Header Banner - Neobrutalist */}
        <section className="bg-[#9B8CFF] border-y-4 border-black py-6">
          <div className="container">
            <h1 className="text-center font-black text-3xl md:text-4xl tracking-[0.1em] uppercase text-white drop-shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
              BLOG
            </h1>
            <p className="text-center text-white/90 font-bold mt-2 uppercase tracking-wider text-sm">
              Insights, tutorials, and updates from our team
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="container">
            {posts.length === 0 ? (
              <div className="text-center py-20 bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000]">
                <p className="font-bold text-xl mb-4">No posts yet</p>
                <p className="text-gray-600">Check back soon for new articles!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post: any) => (
                  <Link
                    key={post._id}
                    href={`/blog/${post.slug.current}`}
                    className="group block"
                  >
                    <article className="h-full flex flex-col bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200">
                      {post.featuredImage && (
                        <div className="relative aspect-video overflow-hidden border-b-[3px] border-black">
                          <Image
                            src={urlFor(post.featuredImage).width(600).height(340).url()}
                            alt={post.featuredImage.alt || post.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="p-5 flex-1 flex flex-col">
                        {post.publishedAt && (
                          <time className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                            {new Date(post.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>
                        )}
                        <h2 className="font-bold text-lg mb-3 leading-tight group-hover:text-[#9B8CFF] transition-colors">
                          {post.title}
                        </h2>
                        {post.excerpt && (
                          <p className="text-gray-600 text-sm line-clamp-3 flex-grow">
                            {post.excerpt}
                          </p>
                        )}
                        <div className="mt-4 pt-4 border-t-2 border-black">
                          <span className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-4 py-2 border-2 border-black shadow-[2px_2px_0_0_#000] group-hover:translate-x-[-1px] group-hover:translate-y-[-1px] group-hover:shadow-[3px_3px_0_0_#000] transition-all">
                            Read More
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                              <path d="M5 12l6-6-6-6" />
                            </svg>
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
