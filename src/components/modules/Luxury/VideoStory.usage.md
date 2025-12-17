# VideoStory - Quick Start Guide

## Import the Component

```tsx
// Named import (recommended)
import { VideoStory } from '@/components/modules/Luxury';

// Direct import
import { VideoStory } from '@/components/modules/Luxury/VideoStory';
```

## Minimal Example

The simplest way to use VideoStory - just a video with sensible defaults:

```tsx
export default function HomePage() {
  return (
    <VideoStory
      videoSrc="/videos/hero.mp4"
      posterSrc="/images/hero-poster.jpg"
    />
  );
}
```

## Common Pattern: Hero Section

Most common use case - full-width hero with title, subtitle, and CTA:

```tsx
export default function CollectionPage() {
  return (
    <VideoStory
      videoSrc="/videos/spring-collection.mp4"
      posterSrc="/images/spring-poster.jpg"
      title="Spring Collection"
      subtitle="New Arrivals"
      description="Fresh perspectives on timeless design"
      cta={{
        label: "Explore Collection",
        href: "/collections/spring"
      }}
    />
  );
}
```

## Pattern: Multiple Sections

Stack multiple video stories for a rich editorial experience:

```tsx
export default function AboutPage() {
  return (
    <>
      <VideoStory
        videoSrc="/videos/brand-intro.mp4"
        posterSrc="/images/brand-poster.jpg"
        title="Our Story"
        subtitle="Since 1982"
        description="Four decades of design excellence"
        aspectRatio="full"
        overlay="dark-full"
        priority // Load first video immediately
      />

      <VideoStory
        videoSrc="/videos/craftsmanship.mp4"
        posterSrc="/images/craft-poster.jpg"
        title="Artisan Craft"
        subtitle="Made by Hand"
        textPosition="bottom-left"
        overlay="warm-bottom"
        textColor="dark"
      />

      <VideoStory
        videoSrc="/videos/materials.mp4"
        posterSrc="/images/materials-poster.jpg"
        title="Premium Materials"
        subtitle="Quality First"
        textPosition="bottom-center"
      />
    </>
  );
}
```

## Pattern: Grid Layout

Side-by-side video sections:

```tsx
export default function CategoriesPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      <VideoStory
        videoSrc="/videos/furniture.mp4"
        posterSrc="/images/furniture-poster.jpg"
        title="Furniture"
        cta={{ label: "Shop Furniture", href: "/furniture" }}
        aspectRatio="standard"
      />
      <VideoStory
        videoSrc="/videos/lighting.mp4"
        posterSrc="/images/lighting-poster.jpg"
        title="Lighting"
        cta={{ label: "Shop Lighting", href: "/lighting" }}
        aspectRatio="standard"
      />
    </div>
  );
}
```

## Pattern: Interactive Hover

Video plays only when user hovers:

```tsx
export default function ProductDetailPage() {
  return (
    <VideoStory
      videoSrc="/videos/product-360.mp4"
      posterSrc="/images/product-poster.jpg"
      title="360° View"
      subtitle="Italian Leather Sofa"
      description="Hover to explore every angle"
      playOnHover // Video only plays on hover
      aspectRatio="wide"
    />
  );
}
```

## Pattern: With Custom Analytics

Track user interactions:

```tsx
'use client';

export default function LandingPage() {
  const handleCTAClick = () => {
    // Track analytics
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'video_cta_click', {
        video_name: 'fall_collection',
        cta_text: 'Shop Fall Collection'
      });
    }
  };

  return (
    <VideoStory
      videoSrc="/videos/fall-collection.mp4"
      posterSrc="/images/fall-poster.jpg"
      title="Fall Collection"
      subtitle="Autumn 2024"
      cta={{
        label: "Shop Fall Collection",
        href: "/collections/fall",
        onClick: handleCTAClick
      }}
    />
  );
}
```

## Pattern: Dynamic Content from CMS

Use with Sanity or other CMS:

```tsx
import { VideoStory } from '@/components/modules/Luxury';
import { getVideoSection } from '@/lib/sanity';

export default async function DynamicPage() {
  const videoData = await getVideoSection('homepage-hero');

  return (
    <VideoStory
      videoSrc={videoData.video.url}
      posterSrc={videoData.poster?.url}
      title={videoData.title}
      subtitle={videoData.subtitle}
      description={videoData.description}
      cta={videoData.cta ? {
        label: videoData.cta.text,
        href: videoData.cta.link
      } : undefined}
      overlay={videoData.overlay}
      textPosition={videoData.textPosition}
      aspectRatio={videoData.aspectRatio}
    />
  );
}
```

## Pattern: With Loading State

Handle async data loading:

```tsx
'use client';

import { useState, useEffect } from 'react';
import { VideoStory } from '@/components/modules/Luxury';

export default function AsyncVideoPage() {
  const [videoData, setVideoData] = useState(null);

  useEffect(() => {
    fetch('/api/video-content')
      .then(res => res.json())
      .then(data => setVideoData(data));
  }, []);

  if (!videoData) {
    return <div className="min-h-screen bg-[var(--background-cream)]" />;
  }

  return (
    <VideoStory
      videoSrc={videoData.videoSrc}
      posterSrc={videoData.posterSrc}
      title={videoData.title}
      subtitle={videoData.subtitle}
      cta={videoData.cta}
    />
  );
}
```

## Pattern: Responsive Aspect Ratios

Different aspect ratios for different screen sizes (using className):

```tsx
export default function ResponsiveVideoPage() {
  return (
    <VideoStory
      videoSrc="/videos/hero.mp4"
      posterSrc="/images/hero-poster.jpg"
      title="Welcome"
      aspectRatio="cinematic" // Default 21:9
      className="lg:min-h-screen" // Full height on large screens
    />
  );
}
```

## Common Props Combinations

### Editorial Magazine Style
```tsx
<VideoStory
  textPosition="bottom-left"
  overlay="dark-bottom"
  textColor="light"
  aspectRatio="cinematic"
/>
```

### Warm & Inviting
```tsx
<VideoStory
  textPosition="bottom-center"
  overlay="warm-bottom"
  textColor="dark"
  aspectRatio="wide"
/>
```

### Full Screen Immersive
```tsx
<VideoStory
  textPosition="center"
  overlay="dark-full"
  textColor="light"
  aspectRatio="full"
  priority
/>
```

### Minimal & Clean
```tsx
<VideoStory
  textPosition="center"
  overlay="none"
  aspectRatio="wide"
/>
```

## Tips

1. **Always provide a poster image** - Shows instantly while video loads
2. **Use `priority={true}` for above-the-fold videos** - Preloads video
3. **Keep videos muted** - Autoplay requires muted video
4. **Optimize video files** - Use compressed formats (H.264/H.265)
5. **Test on mobile** - Ensure videos work on mobile devices
6. **Consider file size** - Large videos slow down page load
7. **Use appropriate aspect ratios** - Cinematic for heroes, standard for grids

## Video Optimization

Recommended video settings:
- Format: MP4 (H.264 codec)
- Resolution: 1920x1080 max (scale down for mobile)
- Bitrate: 2-5 Mbps
- Duration: 10-30 seconds for loops
- File size: < 5MB ideal, < 10MB maximum

## Accessibility

The component includes:
- ARIA labels on video elements
- Keyboard navigation for CTAs
- Proper semantic HTML
- Screen reader friendly
- Respects reduced motion preferences (via CSS)
