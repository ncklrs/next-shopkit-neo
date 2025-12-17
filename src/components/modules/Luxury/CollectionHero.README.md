# CollectionHero Component

A luxury collection/category landing page hero module inspired by Restoration Hardware and Arhaus category pages. Features full-width lifestyle imagery, collection details, and category navigation.

## Features

- Full-width background image with responsive support
- Collection title, subtitle, and description
- Category/subcategory navigation tabs with active states
- Multiple overlay styles for text readability
- Breadcrumb navigation support
- Optional product count display
- CTA button support
- Flexible height options (medium, tall, full)
- Text color themes (light/dark)
- Content alignment (left/center)
- Mobile responsive layout

## Installation

```tsx
import { CollectionHero } from "@/components/modules/Luxury/CollectionHero";
```

## Props Interface

```typescript
interface CategoryNav {
  label: string;
  href: string;
  active?: boolean;
}

interface CollectionHeroProps {
  backgroundImage: string;           // Background image URL
  title: string;                      // Main collection title
  subtitle?: string;                  // Small uppercase text above title
  description?: string;               // Collection description
  categories?: CategoryNav[];         // Category navigation tabs
  overlay?: 'none' | 'dark-bottom' | 'warm-bottom' | 'full-dark';
  textColor?: 'light' | 'dark';      // Text theme
  alignment?: 'left' | 'center';      // Content alignment
  height?: 'medium' | 'tall' | 'full'; // 50vh, 60vh, 80vh
  showBreadcrumb?: boolean;           // Show breadcrumb nav
  breadcrumb?: { label: string; href: string }[];
  cta?: { label: string; href: string }; // Call-to-action button
  productCount?: number;              // Product count display
  spacing?: 'none' | 'sm' | 'md' | 'lg'; // Section spacing
}
```

## Basic Usage

```tsx
<CollectionHero
  backgroundImage="https://example.com/hero-image.jpg"
  title="Living Rooms"
  description="Timeless designs crafted for comfort and elegance."
  overlay="dark-bottom"
  textColor="light"
  height="tall"
/>
```

## With Category Navigation

```tsx
const categories = [
  { label: "All Sofas", href: "/collections/sofas", active: true },
  { label: "Sectionals", href: "/collections/sofas/sectionals" },
  { label: "Loveseats", href: "/collections/sofas/loveseats" },
  { label: "Sleeper Sofas", href: "/collections/sofas/sleeper" },
];

<CollectionHero
  backgroundImage="https://example.com/sofa-collection.jpg"
  title="The Sofa Collection"
  subtitle="Living Rooms"
  description="Expertly crafted, heirloom-quality seating."
  categories={categories}
  overlay="dark-bottom"
  textColor="light"
  height="tall"
  productCount={42}
/>
```

## With Breadcrumb & CTA

```tsx
const breadcrumb = [
  { label: "Home", href: "/" },
  { label: "Furniture", href: "/collections/furniture" },
  { label: "Bedroom", href: "/collections/bedroom" },
];

<CollectionHero
  backgroundImage="https://example.com/bedroom.jpg"
  title="Bedroom Essentials"
  subtitle="Rest & Relaxation"
  description="Create your sanctuary with refined bedroom furniture."
  overlay="warm-bottom"
  textColor="light"
  height="full"
  showBreadcrumb={true}
  breadcrumb={breadcrumb}
  cta={{ label: "Explore Collection", href: "/collections/bedroom" }}
  productCount={28}
/>
```

## Overlay Options

### `dark-bottom` (Default)
Gradient from transparent to dark at bottom. Best for light text over bright backgrounds.

```tsx
overlay="dark-bottom"
textColor="light"
```

### `warm-bottom`
Gradient from transparent to warm cream at bottom. Best for dark text over darker backgrounds.

```tsx
overlay="warm-bottom"
textColor="dark"
```

### `full-dark`
Full semi-transparent dark overlay. Best for very bright backgrounds.

```tsx
overlay="full-dark"
textColor="light"
```

### `none`
No overlay. Use when background image has good contrast.

```tsx
overlay="none"
textColor="dark"
```

## Height Options

- `medium`: 50vh - Compact hero for secondary categories
- `tall`: 60vh - Default, balanced height (recommended)
- `full`: 80vh - Dramatic, immersive hero for main collections

## Alignment

- `left` (Default): Content aligned to left, best for editorial layouts
- `center`: Centered content, best for symmetrical compositions

## CSS Classes Used

The component uses these global CSS classes from `globals.css`:

- `.collection-hero` - Main container
- `.collection-hero-media` - Background image wrapper
- `.collection-hero-content` - Content wrapper
- `.collection-nav` - Category navigation wrapper
- `.collection-nav-item` - Individual category tab
- `.overlay-dark-bottom` - Dark gradient overlay
- `.overlay-warm-bottom` - Warm gradient overlay
- `.title-editorial` - Large editorial title
- `.title-editorial-light` - Light text variant
- `.subtitle-editorial` - Small uppercase subtitle
- `.subtitle-editorial-light` - Light text variant
- `.eyebrow` - Luxury label style

## Responsive Behavior

- Mobile: Full-width, stacked layout with reduced padding
- Tablet & Desktop: Full-width with proper spacing
- Category tabs wrap on smaller screens
- Height adjusts using viewport units (vh)

## Accessibility

- Semantic HTML5 structure
- ARIA labels for navigation
- `aria-current="page"` for active category
- Proper heading hierarchy
- Keyboard navigable links

## Integration with Sanity CMS

This component is designed to work seamlessly with Sanity CMS. Example schema:

```javascript
{
  name: 'collectionHero',
  title: 'Collection Hero',
  type: 'object',
  fields: [
    { name: 'backgroundImage', type: 'image' },
    { name: 'title', type: 'string' },
    { name: 'subtitle', type: 'string' },
    { name: 'description', type: 'text' },
    {
      name: 'categories',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string' },
          { name: 'href', type: 'string' },
          { name: 'active', type: 'boolean' }
        ]
      }]
    },
    { name: 'overlay', type: 'string', options: { list: ['none', 'dark-bottom', 'warm-bottom', 'full-dark'] } },
    { name: 'textColor', type: 'string', options: { list: ['light', 'dark'] } },
    { name: 'alignment', type: 'string', options: { list: ['left', 'center'] } },
    { name: 'height', type: 'string', options: { list: ['medium', 'tall', 'full'] } },
  ]
}
```

## Examples

See `CollectionHero.example.tsx` for comprehensive usage examples including:
- Basic collection hero
- With category navigation
- With breadcrumb & CTA
- Centered layout
- Minimal style
- Full-dark overlay

## Design Philosophy

Inspired by luxury e-commerce brands like:
- Restoration Hardware (RH)
- Arhaus
- Celine
- The Row

Key design principles:
- Full-bleed imagery
- Atmospheric overlays
- Generous whitespace
- Editorial typography
- Whisper-quiet elegance
- Understated sophistication
