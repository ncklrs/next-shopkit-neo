/**
 * HeroEditorial Usage Examples
 *
 * Demonstrates different configurations for the Editorial Hero component
 */

import { HeroEditorial } from "./HeroEditorial";

// Example 1: Image Hero with Center Alignment
export function ImageHeroCentered() {
  return (
    <HeroEditorial
      eyebrow="New Collection"
      title="The Cloud Sofa"
      subtitle="Experience unparalleled comfort with our signature design"
      media={{
        type: "image",
        src: "/images/hero-cloud-sofa.jpg",
        alt: "Cloud Sofa in a luxurious living room",
      }}
      overlay="warm-bottom"
      textColor="light"
      alignment="center"
      showScrollIndicator={true}
      cta={{
        label: "Explore Collection",
        href: "/collections/cloud-sofa",
      }}
      height="full"
    />
  );
}

// Example 2: Video Hero with Bottom-Left Alignment
// Note: Replace 'YOUR_MUX_PLAYBACK_ID' with an actual Mux playback ID
export function VideoHeroBottomLeft() {
  return (
    <HeroEditorial
      eyebrow="Craftsmanship"
      title="Made to Last"
      subtitle="Every piece is handcrafted by master artisans"
      media={{
        type: "video",
        playbackId: "YOUR_MUX_PLAYBACK_ID",
        poster: "/images/craftsmanship-poster.jpg",
        alt: "Artisan crafting furniture",
      }}
      overlay="vignette"
      textColor="light"
      alignment="bottom-left"
      showScrollIndicator={false}
      cta={{
        label: "Learn More",
        href: "/about/craftsmanship",
      }}
      height="tall"
    />
  );
}

// Example 3: Minimal Hero with Dark Text
export function MinimalHeroDarkText() {
  return (
    <HeroEditorial
      title="Timeless Design"
      subtitle="Where form meets function"
      media={{
        type: "image",
        src: "/images/hero-minimal.jpg",
        alt: "Minimalist interior design",
      }}
      overlay="none"
      textColor="dark"
      alignment="center"
      showScrollIndicator={true}
      height="medium"
    />
  );
}

// Example 4: Bottom-Center with Warm Overlay
export function BottomCenterWarmOverlay() {
  return (
    <HeroEditorial
      eyebrow="Interior Design"
      title="Transform Your Space"
      subtitle="Discover curated collections for every room"
      media={{
        type: "image",
        src: "/images/hero-interior.jpg",
        alt: "Beautiful interior space",
      }}
      overlay="warm-bottom"
      textColor="light"
      alignment="bottom-center"
      showScrollIndicator={true}
      cta={{
        label: "Shop Now",
        href: "/collections",
      }}
      height="full"
    />
  );
}
