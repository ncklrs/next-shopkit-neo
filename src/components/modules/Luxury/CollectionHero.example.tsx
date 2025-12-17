/**
 * CollectionHero Component - Usage Examples
 *
 * Demonstrates various configurations of the CollectionHero component
 * for luxury e-commerce category landing pages.
 */

import { CollectionHero } from "./CollectionHero";

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 1: Basic Collection Hero
// ═══════════════════════════════════════════════════════════════════════════

export function BasicCollectionHero() {
  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920"
      title="Living Rooms"
      description="Timeless designs crafted for comfort and elegance."
      overlay="dark-bottom"
      textColor="light"
      height="tall"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 2: Collection Hero with Category Navigation
// ═══════════════════════════════════════════════════════════════════════════

export function CollectionHeroWithCategories() {
  const categories = [
    { label: "All Sofas", href: "/collections/sofas", active: true },
    { label: "Sectionals", href: "/collections/sofas/sectionals" },
    { label: "Loveseats", href: "/collections/sofas/loveseats" },
    { label: "Sleeper Sofas", href: "/collections/sofas/sleeper" },
    { label: "Outdoor", href: "/collections/sofas/outdoor" },
  ];

  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1920"
      title="The Sofa Collection"
      subtitle="Living Rooms"
      description="Expertly crafted, heirloom-quality seating designed to anchor your living space."
      categories={categories}
      overlay="dark-bottom"
      textColor="light"
      height="tall"
      productCount={42}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 3: Collection Hero with Breadcrumb & CTA
// ═══════════════════════════════════════════════════════════════════════════

export function CollectionHeroWithBreadcrumb() {
  const breadcrumb = [
    { label: "Home", href: "/" },
    { label: "Furniture", href: "/collections/furniture" },
    { label: "Bedroom", href: "/collections/bedroom" },
  ];

  const categories = [
    { label: "Beds", href: "/collections/bedroom/beds", active: true },
    { label: "Nightstands", href: "/collections/bedroom/nightstands" },
    { label: "Dressers", href: "/collections/bedroom/dressers" },
    { label: "Benches", href: "/collections/bedroom/benches" },
  ];

  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920"
      title="Bedroom Essentials"
      subtitle="Rest & Relaxation"
      description="Create your sanctuary with our collection of refined bedroom furniture, designed for restful luxury."
      categories={categories}
      overlay="warm-bottom"
      textColor="light"
      height="full"
      showBreadcrumb={true}
      breadcrumb={breadcrumb}
      cta={{ label: "Explore Collection", href: "/collections/bedroom/beds" }}
      productCount={28}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 4: Centered Layout with Dark Text
// ═══════════════════════════════════════════════════════════════════════════

export function CenteredCollectionHero() {
  const categories = [
    { label: "Dining Tables", href: "/collections/dining/tables", active: true },
    { label: "Dining Chairs", href: "/collections/dining/chairs" },
    { label: "Buffets", href: "/collections/dining/buffets" },
    { label: "Bar Stools", href: "/collections/dining/bar-stools" },
  ];

  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1920"
      title="Dining Collection"
      subtitle="Gather & Celebrate"
      description="Timeless tables and seating that bring people together."
      categories={categories}
      overlay="warm-bottom"
      textColor="dark"
      alignment="center"
      height="medium"
      productCount={65}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 5: Minimal - No Overlay, Dark Text
// ═══════════════════════════════════════════════════════════════════════════

export function MinimalCollectionHero() {
  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920"
      title="Outdoor Living"
      subtitle="Al Fresco"
      overlay="none"
      textColor="dark"
      alignment="left"
      height="medium"
      spacing="lg"
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXAMPLE 6: Full-Dark Overlay for Light Backgrounds
// ═══════════════════════════════════════════════════════════════════════════

export function FullDarkOverlayHero() {
  const categories = [
    { label: "All Lighting", href: "/collections/lighting", active: true },
    { label: "Chandeliers", href: "/collections/lighting/chandeliers" },
    { label: "Pendants", href: "/collections/lighting/pendants" },
    { label: "Table Lamps", href: "/collections/lighting/table-lamps" },
    { label: "Floor Lamps", href: "/collections/lighting/floor-lamps" },
  ];

  return (
    <CollectionHero
      backgroundImage="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1920"
      title="Lighting Collection"
      subtitle="Illuminate"
      description="Sculptural fixtures that define and transform your spaces."
      categories={categories}
      overlay="full-dark"
      textColor="light"
      height="tall"
      productCount={134}
    />
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default function CollectionHeroExamples() {
  return (
    <div className="space-y-0">
      <BasicCollectionHero />
      <CollectionHeroWithCategories />
      <CollectionHeroWithBreadcrumb />
      <CenteredCollectionHero />
      <MinimalCollectionHero />
      <FullDarkOverlayHero />
    </div>
  );
}
