"use client";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";

// ============================================================================
// Shared Utilities
// ============================================================================

function getBackgroundStyle(backgroundColor?: string): CSSProperties | undefined {
  if (!backgroundColor) return { backgroundColor: "#F5F5F5" };
  const colorMap: Record<string, string> = {
    white: "#FFFFFF",
    default: "#F5F5F5",
    gray: "#F5F5F5",
    secondary: "#F5F5F5",
    primary: "#FFE566",
    tertiary: "#9B8CFF",
    transparent: "transparent",
  };
  const mappedColor = colorMap[backgroundColor.toLowerCase()];
  return mappedColor ? { backgroundColor: mappedColor } : { backgroundColor };
}

// Helper to get blog post URL
function getBlogPostUrl(slug: string | { current: string }): string {
  const slugStr = typeof slug === "string" ? slug : slug.current;
  return `/blog/${slugStr}`;
}

// ============================================================================
// Types & Interfaces
// ============================================================================

// Support both direct URL and Sanity image format
interface SanityImage {
  asset?: {
    _id?: string;
    url?: string;
    metadata?: { dimensions?: { width?: number; height?: number } };
  };
  alt?: string;
  hotspot?: any;
  crop?: any;
}

export interface BlogPost {
  _id?: string;
  title: string;
  slug: string | { current: string };
  excerpt?: string;
  // Support both direct URL (string) and Sanity image object
  featuredImage?: string | SanityImage;
  publishedAt?: string;
  author?: {
    name: string;
    avatar?: string;
  };
  category?: string;
  readingTime?: number;
}

// Helper to get image URL from either format
function getImageUrl(image?: string | SanityImage): string | undefined {
  if (!image) return undefined;
  if (typeof image === "string") return image;
  return image.asset?.url;
}

// Helper to get slug string from either format
function getSlugString(slug: string | { current: string }): string {
  return typeof slug === "string" ? slug : slug.current;
}

interface BaseBlogProps {
  posts: BlogPost[];
  backgroundColor?: string;
  className?: string;
}

interface BlogFeaturedPostProps {
  post: BlogPost;
  backgroundColor?: string;
  className?: string;
}

interface BlogGridProps extends BaseBlogProps {
  columns?: 2 | 3;
  showHeader?: boolean;
  heading?: string;
  description?: string;
}

interface BlogListProps extends BaseBlogProps {
  showHeader?: boolean;
  heading?: string;
  description?: string;
}

interface BlogCarouselProps extends BaseBlogProps {
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showHeader?: boolean;
  heading?: string;
  description?: string;
}

interface BlogMinimalProps extends BaseBlogProps {
  heading?: string;
  viewAllLink?: string;
  viewAllText?: string;
}

// ============================================================================
// Utility Functions
// ============================================================================

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// ============================================================================
// Section Header Component - Neobrutalist
// ============================================================================

const SectionHeader = ({ heading, description }: { heading?: string; description?: string }) => {
  if (!heading && !description) return null;

  return (
    <div className="mb-10">
      {heading && (
        <h2 className="font-black text-3xl md:text-4xl uppercase tracking-wide mb-3">{heading}</h2>
      )}
      {description && (
        <p className="text-gray-600 font-medium text-lg">{description}</p>
      )}
    </div>
  );
};

// ============================================================================
// BlogFeaturedPost Component - Neobrutalist
// ============================================================================

export const BlogFeaturedPost = ({
  post,
  backgroundColor,
  className = "",
}: BlogFeaturedPostProps) => {
  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};

  // Handle null post
  if (!post) {
    return (
      <section className={`py-12 ${className}`} style={style}>
        <div className="container">
          <div className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] p-12 text-center max-w-6xl mx-auto">
            <p className="font-bold text-xl text-gray-600">No featured post available</p>
          </div>
        </div>
      </section>
    );
  }

  // Get image URL and post URL
  const imageUrl = getImageUrl(post.featuredImage);
  const postUrl = getBlogPostUrl(post.slug);

  return (
    <section className={`py-12 ${className}`} style={style}>
      <div className="container">
        <article className="bg-white border-[3px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <Link href={postUrl} className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-[#F5F5F5] group border-b-[3px] md:border-b-0 md:border-r-[3px] border-black">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#9B8CFF]">
                  <span className="text-white font-black text-6xl">BLOG</span>
                </div>
              )}
              {post.category && (
                <div className="absolute top-4 left-4">
                  <span className="bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-3 py-1.5 border-2 border-black shadow-[2px_2px_0_0_#000]">
                    {post.category}
                  </span>
                </div>
              )}
            </Link>

            {/* Content */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              {post.publishedAt && (
                <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  {post.readingTime && (
                    <>
                      <span>•</span>
                      <span>{post.readingTime} min read</span>
                    </>
                  )}
                </div>
              )}

              <Link href={postUrl} className="group">
                <h2 className="font-black text-2xl md:text-3xl mb-4 group-hover:text-[#9B8CFF] transition-colors leading-tight">
                  {post.title}
                </h2>
              </Link>

              {post.excerpt && (
                <p className="text-gray-600 text-lg mb-6 line-clamp-3">{post.excerpt}</p>
              )}

              {post.author && (
                <div className="flex items-center gap-3 mb-6 pb-6 border-b-2 border-black">
                  {post.author.avatar ? (
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-10 h-10 border-2 border-black object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 bg-[#FF6B6B] border-2 border-black flex items-center justify-center text-white font-bold">
                      {post.author.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-bold text-black">
                      {post.author.name}
                    </p>
                  </div>
                </div>
              )}

              <Link
                href={postUrl}
                className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold uppercase tracking-wider px-6 py-3 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all w-fit"
              >
                Read Full Article
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12l6-6-6-6" />
                </svg>
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

// ============================================================================
// BlogGrid Component - Neobrutalist
// ============================================================================

export const BlogGrid = ({
  posts,
  columns = 3,
  backgroundColor,
  className = "",
  showHeader = true,
  heading = "Latest Articles",
  description,
}: BlogGridProps) => {
  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};
  const safePosts = posts ?? [];

  const gridColumns = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  };

  return (
    <section className={`py-12 ${className}`} style={style}>
      <div className="container">
        {showHeader && <SectionHeader heading={heading} description={description} />}

        <div className={`grid ${gridColumns[columns]} gap-6`}>
          {safePosts.map((post) => {
            const imageUrl = getImageUrl(post.featuredImage);
            const postUrl = getBlogPostUrl(post.slug);
            return (
              <article
                key={post._id || getSlugString(post.slug)}
                className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden flex flex-col h-full group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
              >
              {/* Image */}
              <Link href={postUrl} className="relative aspect-video overflow-hidden bg-[#F5F5F5] border-b-[3px] border-black">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#9B8CFF]">
                    <span className="text-white font-black text-2xl">BLOG</span>
                  </div>
                )}
                {post.category && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-2 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
                      {post.category}
                    </span>
                  </div>
                )}
              </Link>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                {post.publishedAt && (
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    {post.readingTime && (
                      <>
                        <span>•</span>
                        <span>{post.readingTime} min</span>
                      </>
                    )}
                  </div>
                )}

                <Link href={postUrl}>
                  <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-[#9B8CFF] transition-colors leading-tight">
                    {post.title}
                  </h3>
                </Link>

                {post.excerpt && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>
                )}

                <Link
                  href={postUrl}
                  className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-4 py-2 border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all w-fit"
                >
                  <span>Read More</span>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12l6-6-6-6" />
                  </svg>
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// BlogList Component - Neobrutalist
// ============================================================================

export const BlogList = ({
  posts,
  backgroundColor,
  className = "",
  showHeader = true,
  heading = "Recent Posts",
  description,
}: BlogListProps) => {
  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};
  const safePosts = posts ?? [];

  return (
    <section className={`py-12 ${className}`} style={style}>
      <div className="container max-w-5xl">
        {showHeader && <SectionHeader heading={heading} description={description} />}

        <div className="space-y-6">
          {safePosts.map((post) => {
            const imageUrl = getImageUrl(post.featuredImage);
            const postUrl = getBlogPostUrl(post.slug);
            return (
            <article
              key={post._id || getSlugString(post.slug)}
              className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
            >
              <div className="grid md:grid-cols-[280px_1fr] gap-0">
                {/* Image */}
                <Link href={postUrl} className="relative aspect-video md:aspect-[4/3] overflow-hidden bg-[#F5F5F5] border-b-[3px] md:border-b-0 md:border-r-[3px] border-black">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#9B8CFF]">
                      <span className="text-white font-black text-xl">BLOG</span>
                    </div>
                  )}
                  {post.category && (
                    <div className="absolute top-3 left-3">
                      <span className="bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-2 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
                        {post.category}
                      </span>
                    </div>
                  )}
                </Link>

                {/* Content */}
                <div className="flex flex-col justify-center p-5">
                  {post.publishedAt && (
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                      {post.readingTime && (
                        <>
                          <span>•</span>
                          <span>{post.readingTime} min read</span>
                        </>
                      )}
                    </div>
                  )}

                  <Link href={postUrl}>
                    <h3 className="font-bold text-xl mb-2 group-hover:text-[#9B8CFF] transition-colors leading-tight">
                      {post.title}
                    </h3>
                  </Link>

                  {post.excerpt && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  )}

                  <div className="flex items-center justify-between">
                    <Link
                      href={postUrl}
                      className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-4 py-2 border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all"
                    >
                      <span>Read More</span>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                        <path d="M5 12l6-6-6-6" />
                      </svg>
                    </Link>

                    {post.author && (
                      <div className="flex items-center gap-2">
                        {post.author.avatar ? (
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="w-8 h-8 border-2 border-black object-cover"
                          />
                        ) : (
                          <div className="w-8 h-8 bg-[#FF6B6B] border-2 border-black flex items-center justify-center text-white text-xs font-bold">
                            {post.author.name.charAt(0)}
                          </div>
                        )}
                        <span className="text-sm font-bold text-gray-600">
                          {post.author.name}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// BlogCarousel Component - Neobrutalist
// ============================================================================

export const BlogCarousel = ({
  posts,
  backgroundColor,
  className = "",
  autoPlay = false,
  autoPlayInterval = 5000,
  showHeader = true,
  heading = "Featured Posts",
  description,
}: BlogCarouselProps) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const scrollRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const scrollNext = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
      const gap = 24;
      scrollRef.current.scrollBy({ left: cardWidth + gap, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0]?.clientWidth || 0;
      const gap = 24;
      scrollRef.current.scrollBy({ left: -(cardWidth + gap), behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setScrollPosition(scrollRef.current.scrollLeft);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(scrollNext, autoPlayInterval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, autoPlayInterval]);

  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};
  const safePosts = posts ?? [];
  const canScrollLeft = scrollPosition > 0;
  const canScrollRight = scrollRef.current
    ? scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
    : true;

  return (
    <section className={`py-12 ${className}`} style={style}>
      <div className="container">
        <div className="flex items-end justify-between mb-8">
          {showHeader && <SectionHeader heading={heading} description={description} />}

          <div className="flex items-center gap-3">
            {autoPlay && (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 flex items-center justify-center bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] transition-all"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <svg width="16" height="16" fill="currentColor">
                    <path d="M4 2h3v12H4V2zm9 0h3v12h-3V2z" />
                  </svg>
                ) : (
                  <svg width="16" height="16" fill="currentColor">
                    <path d="M5 2v12l10-6z" />
                  </svg>
                )}
              </button>
            )}

            <button
              onClick={scrollPrev}
              disabled={!canScrollLeft}
              className="w-10 h-10 flex items-center justify-center bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[3px_3px_0_0_#000]"
              aria-label="Previous"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={scrollNext}
              disabled={!canScrollRight}
              className="w-10 h-10 flex items-center justify-center bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[3px_3px_0_0_#000]"
              aria-label="Next"
            >
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {safePosts.map((post) => {
            const imageUrl = getImageUrl(post.featuredImage);
            const postUrl = getBlogPostUrl(post.slug);
            return (
            <article
              key={post._id || getSlugString(post.slug)}
              className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden flex-shrink-0 w-[340px] snap-start group hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
            >
              {/* Image */}
              <Link href={postUrl} className="relative aspect-video overflow-hidden bg-[#F5F5F5] block border-b-[3px] border-black">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#9B8CFF]">
                    <span className="text-white font-black text-2xl">BLOG</span>
                  </div>
                )}
                {post.category && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-2 py-1 border-2 border-black shadow-[2px_2px_0_0_#000]">
                      {post.category}
                    </span>
                  </div>
                )}
              </Link>

              {/* Content */}
              <div className="p-5">
                {post.publishedAt && (
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    {post.readingTime && (
                      <>
                        <span>•</span>
                        <span>{post.readingTime} min</span>
                      </>
                    )}
                  </div>
                )}

                <Link href={postUrl}>
                  <h3 className="font-bold text-lg mb-3 line-clamp-2 group-hover:text-[#9B8CFF] transition-colors leading-tight">
                    {post.title}
                  </h3>
                </Link>

                {post.excerpt && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                )}

                <Link
                  href={postUrl}
                  className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-4 py-2 border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all"
                >
                  <span>Read More</span>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                    <path d="M5 12l6-6-6-6" />
                  </svg>
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// BlogMinimal Component - Neobrutalist
// ============================================================================

export const BlogMinimal = ({
  posts,
  backgroundColor,
  className = "",
  heading = "Recent Posts",
  viewAllLink = "/blog",
  viewAllText = "View All Posts",
}: BlogMinimalProps) => {
  const style: CSSProperties = getBackgroundStyle(backgroundColor) || {};
  const safePosts = posts ?? [];

  return (
    <section className={`py-12 ${className}`} style={style}>
      <div className="container max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-black text-2xl uppercase tracking-wide">{heading}</h2>
          {viewAllLink && (
            <Link
              href={viewAllLink}
              className="inline-flex items-center gap-2 bg-[#FFE566] text-black font-bold text-xs uppercase tracking-wider px-4 py-2 border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_0_#000] transition-all group"
            >
              <span>{viewAllText}</span>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12l6-6-6-6" />
              </svg>
            </Link>
          )}
        </div>

        <div className="space-y-4">
          {safePosts.map((post, index) => {
            const imageUrl = getImageUrl(post.featuredImage);
            const postUrl = getBlogPostUrl(post.slug);
            return (
            <article
              key={post._id || getSlugString(post.slug)}
              className="flex items-start gap-5 p-4 bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0_0_#000] transition-all group"
            >
              <div className="flex-grow">
                {post.publishedAt && (
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    {post.category && (
                      <>
                        <span>•</span>
                        <span className="text-[#9B8CFF]">{post.category}</span>
                      </>
                    )}
                    {post.readingTime && (
                      <>
                        <span>•</span>
                        <span>{post.readingTime} min read</span>
                      </>
                    )}
                  </div>
                )}

                <Link href={postUrl} className="block">
                  <h3 className="font-bold text-lg text-black mb-1 group-hover:text-[#9B8CFF] transition-colors leading-tight">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                  )}
                </Link>
              </div>

              {imageUrl && (
                <Link
                  href={postUrl}
                  className="flex-shrink-0 w-20 h-20 border-2 border-black overflow-hidden bg-[#F5F5F5]"
                >
                  <img
                    src={imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
              )}
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// Default export with all components
export default {
  BlogFeaturedPost,
  BlogGrid,
  BlogList,
  BlogCarousel,
  BlogMinimal,
};
