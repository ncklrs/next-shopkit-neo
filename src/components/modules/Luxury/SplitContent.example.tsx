import { SplitContent } from "./SplitContent";

/**
 * SplitContent Examples
 *
 * Demonstrations of the SplitContent luxury module showing
 * various layout configurations and content arrangements.
 */

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 1: Classic 50/50 - Light Background
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentClassic() {
  return (
    <SplitContent
      media={{
        type: "image",
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200",
        alt: "Luxury living room interior",
      }}
      eyebrow="The Collection"
      title="Modern Elegance Redefined"
      description="Handcrafted furniture that brings timeless sophistication to contemporary spaces. Each piece is designed with meticulous attention to detail and crafted using sustainable materials."
      features={[
        "Sustainably sourced materials",
        "Handcrafted by master artisans",
        "Lifetime quality guarantee",
        "Complimentary design consultation",
      ]}
      cta={{
        text: "Explore Collection",
        link: "/collections/modern-elegance",
        variant: "primary",
      }}
      secondaryCta={{
        text: "Book Consultation",
        link: "/consultation",
        variant: "secondary",
      }}
      layout="50-50"
      contentBackground="light"
      verticalAlign="center"
      minHeight="tall"
      spacing="md"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 2: 60/40 Layout - Dark Background, Reversed
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentDarkReversed() {
  return (
    <SplitContent
      media={{
        type: "image",
        src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200",
        alt: "Luxury bedroom with dark tones",
      }}
      eyebrow="New Arrivals"
      title="The Art of Comfort"
      description="Experience unparalleled luxury with our latest bedroom collection. Designed for those who appreciate refined aesthetics and superior craftsmanship."
      features={[
        "Premium Italian leather",
        "Customizable configurations",
        "White glove delivery included",
      ]}
      cta={{
        text: "View Collection",
        link: "/collections/bedroom",
        variant: "secondary",
      }}
      layout="60-40"
      reverse={true}
      contentBackground="dark"
      verticalAlign="center"
      minHeight="tall"
      spacing="lg"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 3: 40/60 Layout - Cream Background, Video
// Note: Replace 'YOUR_MUX_PLAYBACK_ID' with an actual Mux playback ID
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentVideo() {
  return (
    <SplitContent
      media={{
        type: "video",
        playbackId: "YOUR_MUX_PLAYBACK_ID",
        poster: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
        alt: "Coastal interior design",
      }}
      eyebrow="Coastal Living"
      title="Inspired by the Sea"
      description="Bring the tranquility of coastal living into your home. Our seaside collection features natural textures and calming tones."
      cta={{
        text: "Discover More",
        link: "/collections/coastal",
        variant: "primary",
      }}
      layout="40-60"
      contentBackground="cream"
      verticalAlign="center"
      minHeight="medium"
      spacing="md"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 4: Minimal - Top Aligned, No Features
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentMinimal() {
  return (
    <SplitContent
      media={{
        type: "image",
        src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200",
        alt: "Minimalist interior",
      }}
      title="Less is More"
      description="Clean lines and thoughtful design create spaces that breathe. Our minimalist collection embodies the essence of modern simplicity."
      cta={{
        text: "Shop Minimalist",
        link: "/collections/minimalist",
        variant: "outline",
      }}
      layout="50-50"
      contentBackground="light"
      verticalAlign="top"
      minHeight="auto"
      spacing="sm"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 5: Full Height - Bottom Aligned
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentFullHeight() {
  return (
    <SplitContent
      media={{
        type: "image",
        src: "https://images.unsplash.com/photo-1615875474908-f403169aa133?w=1200",
        alt: "Grand luxury living space",
      }}
      eyebrow="Signature Collection"
      title="Statement Pieces"
      description="Bold designs that command attention. Each piece in our signature collection is a work of art."
      features={["Museum-quality craftsmanship", "Limited edition pieces"]}
      cta={{
        text: "View Signature Collection",
        link: "/collections/signature",
        variant: "primary",
      }}
      layout="50-50"
      reverse={true}
      contentBackground="light"
      verticalAlign="bottom"
      minHeight="full"
      spacing="lg"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 6: No Spacing - Edge-to-Edge
// ═══════════════════════════════════════════════════════════════════════════

export function SplitContentEdgeToEdge() {
  return (
    <SplitContent
      media={{
        type: "image",
        src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200",
        alt: "Contemporary office space",
      }}
      eyebrow="For Business"
      title="Executive Collection"
      description="Elevate your workspace with furniture designed for success. Where form meets function in perfect harmony."
      cta={{
        text: "Explore Workspace",
        link: "/collections/office",
        variant: "primary",
      }}
      layout="60-40"
      contentBackground="dark"
      verticalAlign="center"
      minHeight="medium"
      spacing="none"
    />
  );
}
