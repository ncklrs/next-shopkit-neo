# VideoStory Component

A full-width atmospheric video section component for luxury e-commerce sites, inspired by RH/Arhaus editorial storytelling.

## Features

- Full-width autoplay background video with poster image support
- Multiple overlay styles (dark, warm, full, none)
- Flexible text positioning (center, bottom-left, bottom-center)
- Configurable aspect ratios (cinematic 21:9, wide 16:9, standard 4:3, full viewport)
- Play-on-hover mode for interactive videos
- Graceful loading states with poster images
- Accessible with ARIA labels
- Responsive design
- Luxury grain texture overlay (MAISON signature)

## Installation

```tsx
import { VideoStory } from '@/components/modules/Luxury/VideoStory';
// or
import { VideoStory } from '@/components/modules/Luxury';
```

## Basic Usage

```tsx
<VideoStory
  videoSrc="https://example.com/video.mp4"
  posterSrc="https://example.com/poster.jpg"
  title="The Art of Living"
  subtitle="Spring 2024"
  description="Discover curated pieces that transform your space."
  cta={{
    label: "Explore Collection",
    href: "/collections/spring-2024"
  }}
/>
```

## Props

### Required

| Prop | Type | Description |
|------|------|-------------|
| `videoSrc` | `string` | URL to video file (mp4, webm, etc.) |

### Optional

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `posterSrc` | `string` | - | Poster image shown before video loads |
| `title` | `string` | - | Main heading text |
| `subtitle` | `string` | - | Subtitle text (displays above title) |
| `description` | `string` | - | Body description text |
| `cta` | `object` | - | Call-to-action button config |
| `cta.label` | `string` | - | Button text |
| `cta.href` | `string` | - | Button URL |
| `cta.onClick` | `function` | - | Custom click handler |
| `overlay` | `'none' \| 'dark-bottom' \| 'dark-full' \| 'warm-bottom'` | `'dark-bottom'` | Overlay style for text readability |
| `textPosition` | `'center' \| 'bottom-left' \| 'bottom-center'` | `'center'` | Position of text content |
| `textColor` | `'light' \| 'dark'` | `'light'` | Text color theme |
| `aspectRatio` | `'cinematic' \| 'wide' \| 'standard' \| 'full'` | `'cinematic'` | Video aspect ratio (21:9, 16:9, 4:3, 100vh) |
| `autoplay` | `boolean` | `true` | Auto-play video on load |
| `loop` | `boolean` | `true` | Loop video continuously |
| `muted` | `boolean` | `true` | Mute video audio |
| `showControls` | `boolean` | `false` | Show native video controls |
| `playOnHover` | `boolean` | `false` | Only play when hovering (overrides autoplay) |
| `className` | `string` | `''` | Additional CSS classes |
| `priority` | `boolean` | `false` | Loading priority (preload="auto") |

## Examples

### Full Cinematic Hero

```tsx
<VideoStory
  videoSrc="/videos/luxury-living.mp4"
  posterSrc="/images/luxury-living-poster.jpg"
  title="The Art of Living"
  subtitle="Spring 2024 Collection"
  description="Discover curated pieces that transform your space into a sanctuary."
  cta={{ label: "Explore Collection", href: "/collections/spring-2024" }}
  overlay="dark-bottom"
  textPosition="center"
  textColor="light"
  aspectRatio="cinematic"
  autoplay
  loop
  muted
/>
```

### Play on Hover

```tsx
<VideoStory
  videoSrc="/videos/material-showcase.mp4"
  posterSrc="/images/material-poster.jpg"
  title="Premium Materials"
  subtitle="Italian Leather"
  description="Hover to explore the textures."
  playOnHover
  loop
  muted
/>
```

### Bottom-Left Editorial Style

```tsx
<VideoStory
  videoSrc="/videos/new-arrivals.mp4"
  posterSrc="/images/new-arrivals-poster.jpg"
  title="New Arrivals"
  subtitle="Just In"
  cta={{ label: "Shop New", href: "/collections/new" }}
  overlay="dark-bottom"
  textPosition="bottom-left"
  aspectRatio="cinematic"
/>
```

### Warm Overlay

```tsx
<VideoStory
  videoSrc="/videos/artisan.mp4"
  posterSrc="/images/artisan-poster.jpg"
  title="Artisan Craftsmanship"
  overlay="warm-bottom"
  textColor="dark"
  aspectRatio="wide"
/>
```

### Full Screen Hero

```tsx
<VideoStory
  videoSrc="/videos/brand-story.mp4"
  posterSrc="/images/brand-story-poster.jpg"
  title="A Legacy of Excellence"
  subtitle="Since 1982"
  overlay="dark-full"
  aspectRatio="full"
  priority
/>
```

### Grid Layout

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
  <VideoStory
    videoSrc="/videos/living-room.mp4"
    title="Living"
    cta={{ label: "Shop Living", href: "/collections/living" }}
    aspectRatio="standard"
  />
  <VideoStory
    videoSrc="/videos/dining-room.mp4"
    title="Dining"
    cta={{ label: "Shop Dining", href: "/collections/dining" }}
    aspectRatio="standard"
  />
</div>
```

## Styling

The component uses existing CSS classes from `globals.css`:

- `.video-section` - Main container with relative positioning
- `.video-section-media` - Absolute positioned video wrapper
- `.video-section-content` - Content overlay with flex layout
- `.title-editorial` - Large serif heading (Cormorant Garamond)
- `.subtitle-editorial` - Small uppercase subtitle (Manrope)
- `.overlay-dark-bottom` - Dark gradient from bottom
- `.overlay-warm-bottom` - Warm cream gradient from bottom
- `.video-aspect-cinematic` - 21:9 aspect ratio
- `.video-aspect-wide` - 16:9 aspect ratio
- `.video-aspect-standard` - 4:3 aspect ratio
- `.theme-on-dark` - Light text theme for dark backgrounds

## Accessibility

- Video has `aria-label` attribute using title prop or fallback text
- Overlay layers are marked with `aria-hidden="true"`
- Supports keyboard navigation for CTA buttons
- Respects `prefers-reduced-motion` through CSS animations

## Performance

- Lazy loads video metadata by default (unless `priority` is set)
- Poster image provides instant visual feedback
- Smooth fade-in transition when video loads
- Optimized for mobile with `playsInline` attribute
- Graceful autoplay fallback when blocked by browser

## Browser Support

- Modern browsers with HTML5 video support
- Autoplay works in all major browsers when muted
- Falls back to poster image if video fails to load

## Design Notes

- Inspired by Restoration Hardware and Arhaus editorial sections
- Uses subtle grain texture overlay for luxury feel
- Slow, deliberate animations (400-800ms durations)
- Generous spacing and elegant typography
- Supports both light and dark content themes

## Files

- `VideoStory.tsx` - Main component
- `VideoStory.examples.tsx` - Usage examples
- `VideoStory.README.md` - This documentation
- `index.tsx` - Module exports
