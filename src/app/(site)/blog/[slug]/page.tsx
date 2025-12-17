import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";
import { ArrowLeftIcon } from "@/components/icons";
import { getPostBySlug, getAllPostSlugs, getEngagementsForBlog } from "../../../../../sanity/queries";
import { GlobalEngagement } from "@/components/GlobalEngagement";

// Pre-generate all blog post pages at build time
export async function generateStaticParams() {
  // Skip static generation when using placeholder credentials (CI builds)
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ||
      process.env.NEXT_PUBLIC_SANITY_PROJECT_ID === 'placeholder') {
    return [];
  }
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return {};

  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, engagements] = await Promise.all([
    getPostBySlug(slug),
    getEngagementsForBlog(),
  ]);

  if (!post) {
    notFound();
  }

  // PortableText components for rendering rich content - Neobrutalist styling
  const components = {
    types: {
      image: ({ value }: any) => (
        <figure className="my-8">
          <div className="border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden">
            <Image
              src={urlFor(value).width(1200).url()}
              alt={value.alt || ""}
              width={1200}
              height={675}
              className="w-full"
            />
          </div>
          {value.caption && (
            <figcaption className="text-center text-sm font-bold text-gray-600 mt-3 uppercase tracking-wider">
              {value.caption}
            </figcaption>
          )}
        </figure>
      ),
    },
    block: {
      h2: ({ children }: any) => (
        <h2 className="font-black text-2xl md:text-3xl mt-12 mb-4 uppercase tracking-wide">{children}</h2>
      ),
      h3: ({ children }: any) => (
        <h3 className="font-bold text-xl mt-8 mb-3 uppercase tracking-wide">{children}</h3>
      ),
      normal: ({ children }: any) => (
        <p className="text-gray-700 leading-relaxed mb-4 text-lg">{children}</p>
      ),
      blockquote: ({ children }: any) => (
        <blockquote className="border-l-[4px] border-[#9B8CFF] bg-[#F5F5F5] pl-6 pr-4 py-4 my-6 font-bold text-black">
          {children}
        </blockquote>
      ),
    },
    marks: {
      link: ({ children, value }: any) => (
        <a
          href={value.href}
          className="text-[#9B8CFF] font-bold underline underline-offset-2 hover:text-[#FF6B6B] transition-colors"
          target={value.blank ? "_blank" : undefined}
          rel={value.blank ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      ),
      code: ({ children }: any) => (
        <code className="bg-[#FFE566] px-2 py-1 text-sm font-mono font-bold border-2 border-black">
          {children}
        </code>
      ),
    },
  };

  return (
    <>
      <GlobalEngagement engagements={engagements} />
      <main className="min-h-screen bg-[#F5F5F5]">
        <article className="py-12">
          <div className="container max-w-4xl">
            {/* Back Button - Neobrutalist */}
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 bg-white text-black font-bold text-sm uppercase tracking-wider px-4 py-2 border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] transition-all mb-8"
            >
              <ArrowLeftIcon className="w-4 h-4" />
              Back to Blog
            </Link>

            {/* Article Header */}
            <header className="mb-8 bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] p-6 md:p-8">
              {post.publishedAt && (
                <time className="inline-block text-xs font-bold uppercase tracking-wider text-white bg-[#9B8CFF] px-3 py-1 border-2 border-black mb-4">
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              )}
              <h1 className="font-black text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">{post.title}</h1>
              {post.excerpt && (
                <p className="text-gray-600 text-lg font-medium">{post.excerpt}</p>
              )}
            </header>

            {/* Featured Image */}
            {post.featuredImage && (
              <div className="relative aspect-video mb-8 border-[3px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden">
                <Image
                  src={urlFor(post.featuredImage).width(1200).height(675).url()}
                  alt={post.featuredImage.alt || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Article Content */}
            <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] p-6 md:p-10">
              <PortableText value={post.content} components={components} />
            </div>

            {/* Back to Blog CTA */}
            <div className="mt-12 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold uppercase tracking-wider px-6 py-3 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
              >
                <ArrowLeftIcon className="w-5 h-5" />
                More Articles
              </Link>
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
