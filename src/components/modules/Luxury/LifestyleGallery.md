# LifestyleGallery Component

A luxury editorial gallery module inspired by Restoration Hardware and Arhaus editorial layouts. Features asymmetric grid layouts with subtle zoom-out hover effects, optional lightbox, and caption overlays.

## Location

`/Users/nickjensen/Dev2/next-shopkit-luxe/src/components/modules/Luxury/LifestyleGallery.tsx`

## Features

- **Asymmetric Grid Layout**: Mixing large hero images with smaller product shots using 12-column grid
- **Editorial Mosaic**: Five size variants (hero, tall, wide, square, medium) for flexible layouts
- **Hover Effects**: Subtle zoom-out effect (scale 0.97) with slow, luxurious transitions
- **Optional Lightbox**: Full-screen image viewing with keyboard navigation
- **Caption Overlays**: Elegant gradient overlays appearing on hover
- **Responsive Design**: Stacks appropriately on mobile and tablet
- **Click-through Links**: Optional navigation to product/collection pages
- **Accessibility**: Keyboard navigation, ARIA labels, semantic HTML

## TypeScript Interface

```typescript
interface GalleryImage {
  src: string;
  alt: string;
  size: 'hero' | 'tall' | 'wide' | 'square' | 'medium';
  caption?: string;
  link?: string;
  width?: number;
  height?: number;
}

interface LifestyleGalleryProps {
  images: GalleryImage[];
  title?: string;
  subtitle?: string;
  showCaptions?: boolean;
  enableLightbox?: boolean;
  gap?: 'none' | 'small' | 'medium' | 'large';
  backgroundColor?: string;
  spacing?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}
```

## Image Size Variants

### Desktop (12-column grid)
- **hero**: 8 columns, 16:10 aspect ratio - Large editorial hero images
- **tall**: 4 columns, 3:4 aspect ratio - Portrait product shots
- **wide**: 6 columns, 16:9 aspect ratio - Landscape lifestyle shots
- **square**: 4 columns, 1:1 aspect ratio - Standard product imagery
- **medium**: 6 columns, 4:3 aspect ratio - Balanced content shots

### Tablet (max-width: 1024px)
- **hero**: 12 columns (full width)
- **tall**: 6 columns (half width)
- **wide**: 12 columns (full width)
- **square**: 6 columns (half width)
- **medium**: 12 columns (full width)

### Mobile (max-width: 640px)
- All sizes: 1 column (full width), 4:3 aspect ratio

## CSS Classes Used

From `globals.css`:
- `.lifestyle-grid` - 12-column grid container
- `.lifestyle-item` - Gallery item base
- `.lifestyle-item-hero` - Hero size variant
- `.lifestyle-item-tall` - Tall size variant
- `.lifestyle-item-wide` - Wide size variant
- `.lifestyle-item-square` - Square size variant
- `.lifestyle-item-medium` - Medium size variant
- `.section`, `.section-sm`, `.section-lg` - Section spacing utilities

## Usage Examples

### Basic Editorial Gallery

```tsx
import { LifestyleGallery } from '@/components/modules/Luxury';

const images = [
  {
    src: '/images/lifestyle/hero.jpg',
    alt: 'Living room collection',
    size: 'hero',
    caption: 'The Cloud Collection',
  },
  {
    src: '/images/lifestyle/sofa.jpg',
    alt: 'Belgian linen sofa',
    size: 'tall',
    caption: 'Belgian Linen in Natural',
  },
  {
    src: '/images/lifestyle/accent.jpg',
    alt: 'Accent chair',
    size: 'square',
    caption: 'Handcrafted Details',
  },
];

export default function GalleryPage() {
  return (
    <LifestyleGallery
      images={images}
      title="Living Collection"
      subtitle="Timeless pieces designed for the way you live"
      showCaptions={true}
      enableLightbox={true}
      gap="medium"
      spacing="md"
    />
  );
}
```

### Gallery with Click-through Links

```tsx
const imagesWithLinks = [
  {
    src: '/images/bedroom-hero.jpg',
    alt: 'Bedroom collection',
    size: 'hero',
    caption: 'Rest & Restoration',
    link: '/collections/bedroom',
  },
  {
    src: '/images/bed-detail.jpg',
    alt: 'Upholstered bed',
    size: 'tall',
    caption: 'Belgian Linen Upholstery',
    link: '/products/belgian-linen-bed',
  },
];

<LifestyleGallery
  images={imagesWithLinks}
  title="Bedroom Sanctuary"
  showCaptions={true}
  enableLightbox={false}
  gap="small"
  spacing="lg"
/>
```

### Minimal Gallery (No Captions)

```tsx
const minimalImages = [
  { src: '/images/1.jpg', alt: 'Image 1', size: 'wide' },
  { src: '/images/2.jpg', alt: 'Image 2', size: 'square' },
  { src: '/images/3.jpg', alt: 'Image 3', size: 'square' },
];

<LifestyleGallery
  images={minimalImages}
  showCaptions={false}
  enableLightbox={true}
  gap="large"
  spacing="md"
/>
```

### Asymmetric Editorial Layout

```tsx
const asymmetricImages = [
  { src: '/img1.jpg', alt: 'Hero shot', size: 'hero', caption: 'A Life Well Lived' },
  { src: '/img2.jpg', alt: 'Detail', size: 'tall' },
  { src: '/img3.jpg', alt: 'Product', size: 'square', caption: 'Details Matter' },
  { src: '/img4.jpg', alt: 'Context', size: 'medium' },
  { src: '/img5.jpg', alt: 'Lifestyle', size: 'square', caption: 'Curated Living' },
  { src: '/img6.jpg', alt: 'Wide shot', size: 'wide', caption: 'Timeless Design' },
  { src: '/img7.jpg', alt: 'Portrait', size: 'tall' },
  { src: '/img8.jpg', alt: 'Scene', size: 'medium', caption: 'Modern Heritage' },
];

<LifestyleGallery
  images={asymmetricImages}
  title="The Collection"
  showCaptions={true}
  enableLightbox={true}
  gap="medium"
  spacing="xl"
/>
```

## Props Reference

### `images` (required)
Array of gallery images with size variants.

### `title` (optional)
Gallery section title. Rendered with `section-title` class.

### `subtitle` (optional)
Gallery section subtitle. Rendered with `section-subtitle` class.

### `showCaptions` (optional, default: `true`)
Display image captions on hover with gradient overlay.

### `enableLightbox` (optional, default: `true`)
Enable full-screen lightbox on image click. If disabled and image has `link`, clicking navigates to URL.

### `gap` (optional, default: `'medium'`)
Grid gap between images:
- `'none'`: 0px
- `'small'`: 16px (1rem)
- `'medium'`: 24px (1.5rem)
- `'large'`: 32px (2rem)

### `backgroundColor` (optional)
Section background color. Maps to CSS variables:
- `'white'` / `'default'`: `var(--background)`
- `'gray'` / `'secondary'`: `var(--background-secondary)`
- Custom hex/rgb values also supported

### `spacing` (optional, default: `'md'`)
Section vertical padding:
- `'none'`: No padding
- `'sm'`: Small padding (section-sm)
- `'md'`: Medium padding (section)
- `'lg'`: Large padding (section-lg)

### `className` (optional)
Additional CSS classes for the section element.

## Lightbox Features

When `enableLightbox={true}`:
- **Click** any image to open full-screen view
- **Escape** key to close
- **Arrow keys** to navigate between images
- **Navigation buttons** for previous/next
- **Close button** in top-right
- **Image counter** shows current position
- **Caption display** with gradient overlay
- **Body scroll lock** prevents background scrolling

## Accessibility

- Semantic HTML5 `<section>` element
- Proper `alt` text on all images
- Keyboard navigation support
- ARIA labels on interactive buttons
- Focus management in lightbox
- Screen reader friendly

## Performance Optimizations

- Next.js Image component for automatic optimization
- Responsive image sizes with `sizes` attribute
- Lazy loading by default
- CSS containment for paint optimization
- GPU-accelerated transforms (scale, translate)

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid support required
- Aspect ratio support recommended
- Backdrop filter support for blur effects

## Design Philosophy

The LifestyleGallery follows luxury e-commerce design principles:

1. **Generous Whitespace**: Breathing room between images
2. **Slow Transitions**: 600-800ms for luxurious feel
3. **Subtle Effects**: Zoom-out instead of zoom-in
4. **Editorial Layout**: Asymmetric grid for visual interest
5. **Atmospheric**: Gradient overlays and soft shadows
6. **Typography**: Light weights and generous tracking

## Related Components

- `HeroEditorial` - Full-bleed editorial hero sections
- `VideoStory` - Cinematic video storytelling
- `CollectionHero` - Category landing hero
- `Gallery` - Standard grid/masonry galleries

## Examples

See `LifestyleGallery.example.tsx` for 6 complete examples:
1. Editorial Living Room Collection
2. Bedroom Collection with Links
3. Minimal Gallery (No Captions)
4. Outdoor Collection (Large Gap)
5. Asymmetric Editorial Layout
6. Compact Layout (Small Spacing)
