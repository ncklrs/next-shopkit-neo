/**
 * LifestyleGallery Component Examples
 *
 * Demonstrates various configurations of the LifestyleGallery component
 * for luxury editorial layouts inspired by RH/Arhaus
 */

import LifestyleGallery, { type GalleryImage } from './LifestyleGallery';

// ============================================================================
// Example 1: Editorial Living Room Collection
// ============================================================================

const livingRoomImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/living-room-hero.jpg',
    alt: 'Modern luxury living room with neutral tones',
    size: 'hero',
    caption: 'The Cloud Collection - Timeless Comfort',
  },
  {
    src: '/images/lifestyle/sofa-detail.jpg',
    alt: 'Close-up of Belgian linen sofa',
    size: 'tall',
    caption: 'Belgian Linen in Natural',
  },
  {
    src: '/images/lifestyle/living-accent.jpg',
    alt: 'Accent chair with throw pillow',
    size: 'square',
    caption: 'Handcrafted Details',
  },
  {
    src: '/images/lifestyle/room-wide.jpg',
    alt: 'Wide angle living room view',
    size: 'wide',
    caption: 'Designed for Living',
  },
  {
    src: '/images/lifestyle/coffee-table.jpg',
    alt: 'Reclaimed wood coffee table',
    size: 'medium',
    caption: 'Reclaimed Oak & Iron',
  },
  {
    src: '/images/lifestyle/textile-detail.jpg',
    alt: 'Luxury textile close-up',
    size: 'square',
    caption: 'Natural Fibers',
  },
];

export const Example1_Editorial = () => (
  <LifestyleGallery
    images={livingRoomImages}
    title="Living Collection"
    subtitle="Timeless pieces designed for the way you live"
    showCaptions={true}
    enableLightbox={true}
    gap="medium"
    spacing="md"
  />
);

// ============================================================================
// Example 2: Bedroom Collection with Links
// ============================================================================

const bedroomImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/bedroom-hero.jpg',
    alt: 'Serene master bedroom',
    size: 'hero',
    caption: 'Rest & Restoration',
    link: '/collections/bedroom',
  },
  {
    src: '/images/lifestyle/bed-detail.jpg',
    alt: 'Upholstered bed frame detail',
    size: 'tall',
    caption: 'Belgian Linen Upholstery',
    link: '/products/belgian-linen-bed',
  },
  {
    src: '/images/lifestyle/nightstand.jpg',
    alt: 'Marble and brass nightstand',
    size: 'square',
    caption: 'Marble Accents',
    link: '/products/marble-nightstand',
  },
  {
    src: '/images/lifestyle/bedding-wide.jpg',
    alt: 'Luxury bedding collection',
    size: 'wide',
    caption: 'European Bedding',
    link: '/collections/bedding',
  },
];

export const Example2_WithLinks = () => (
  <LifestyleGallery
    images={bedroomImages}
    title="Bedroom Sanctuary"
    subtitle="Create your perfect retreat"
    showCaptions={true}
    enableLightbox={false}
    gap="small"
    spacing="lg"
    backgroundColor="white"
  />
);

// ============================================================================
// Example 3: Minimal Gallery - No Captions
// ============================================================================

const minimalImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/minimal-1.jpg',
    alt: 'Minimalist interior',
    size: 'wide',
  },
  {
    src: '/images/lifestyle/minimal-2.jpg',
    alt: 'Clean architectural lines',
    size: 'square',
  },
  {
    src: '/images/lifestyle/minimal-3.jpg',
    alt: 'Natural light and texture',
    size: 'square',
  },
  {
    src: '/images/lifestyle/minimal-4.jpg',
    alt: 'Monochromatic palette',
    size: 'medium',
  },
  {
    src: '/images/lifestyle/minimal-5.jpg',
    alt: 'Sculptural furniture',
    size: 'medium',
  },
];

export const Example3_Minimal = () => (
  <LifestyleGallery
    images={minimalImages}
    showCaptions={false}
    enableLightbox={true}
    gap="large"
    spacing="md"
  />
);

// ============================================================================
// Example 4: Outdoor Collection - Large Gap
// ============================================================================

const outdoorImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/outdoor-hero.jpg',
    alt: 'Outdoor living space',
    size: 'hero',
    caption: 'Outdoor Elegance',
  },
  {
    src: '/images/lifestyle/outdoor-seating.jpg',
    alt: 'Teak outdoor sofa',
    size: 'tall',
    caption: 'Weathered Teak',
  },
  {
    src: '/images/lifestyle/outdoor-dining.jpg',
    alt: 'Outdoor dining setup',
    size: 'wide',
    caption: 'Al Fresco Dining',
  },
  {
    src: '/images/lifestyle/outdoor-detail.jpg',
    alt: 'Outdoor textile detail',
    size: 'square',
    caption: 'Weather-Resistant Fabrics',
  },
];

export const Example4_Outdoor = () => (
  <LifestyleGallery
    images={outdoorImages}
    title="Outdoor Living"
    subtitle="Extend your living space beyond four walls"
    showCaptions={true}
    enableLightbox={true}
    gap="large"
    spacing="lg"
    backgroundColor="gray"
  />
);

// ============================================================================
// Example 5: Asymmetric Editorial Layout
// ============================================================================

const asymmetricImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/editorial-1.jpg',
    alt: 'Editorial shot 1',
    size: 'hero',
    caption: 'A Life Well Lived',
  },
  {
    src: '/images/lifestyle/editorial-2.jpg',
    alt: 'Editorial shot 2',
    size: 'tall',
  },
  {
    src: '/images/lifestyle/editorial-3.jpg',
    alt: 'Editorial shot 3',
    size: 'square',
    caption: 'Details Matter',
  },
  {
    src: '/images/lifestyle/editorial-4.jpg',
    alt: 'Editorial shot 4',
    size: 'medium',
  },
  {
    src: '/images/lifestyle/editorial-5.jpg',
    alt: 'Editorial shot 5',
    size: 'square',
    caption: 'Curated Living',
  },
  {
    src: '/images/lifestyle/editorial-6.jpg',
    alt: 'Editorial shot 6',
    size: 'wide',
    caption: 'Timeless Design',
  },
  {
    src: '/images/lifestyle/editorial-7.jpg',
    alt: 'Editorial shot 7',
    size: 'tall',
  },
  {
    src: '/images/lifestyle/editorial-8.jpg',
    alt: 'Editorial shot 8',
    size: 'medium',
    caption: 'Modern Heritage',
  },
];

export const Example5_Asymmetric = () => (
  <LifestyleGallery
    images={asymmetricImages}
    title="The Collection"
    showCaptions={true}
    enableLightbox={true}
    gap="medium"
    spacing="lg"
  />
);

// ============================================================================
// Example 6: Small Spacing - Compact Layout
// ============================================================================

const compactImages: GalleryImage[] = [
  {
    src: '/images/lifestyle/compact-1.jpg',
    alt: 'Compact view 1',
    size: 'medium',
  },
  {
    src: '/images/lifestyle/compact-2.jpg',
    alt: 'Compact view 2',
    size: 'medium',
  },
  {
    src: '/images/lifestyle/compact-3.jpg',
    alt: 'Compact view 3',
    size: 'square',
  },
  {
    src: '/images/lifestyle/compact-4.jpg',
    alt: 'Compact view 4',
    size: 'square',
  },
  {
    src: '/images/lifestyle/compact-5.jpg',
    alt: 'Compact view 5',
    size: 'square',
  },
];

export const Example6_Compact = () => (
  <LifestyleGallery
    images={compactImages}
    gap="small"
    spacing="sm"
    showCaptions={false}
    enableLightbox={true}
  />
);

// ============================================================================
// Default Export - All Examples
// ============================================================================

export default {
  Example1_Editorial,
  Example2_WithLinks,
  Example3_Minimal,
  Example4_Outdoor,
  Example5_Asymmetric,
  Example6_Compact,
};
