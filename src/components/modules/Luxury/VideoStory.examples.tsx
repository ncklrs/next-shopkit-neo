/**
 * VideoStory - Usage Examples
 * Demonstrates various configurations of the VideoStory component
 *
 * Note: Replace 'example-playback-id-X' with actual Mux playback IDs
 */

import { VideoStory } from './VideoStory';

/**
 * Example 1: Full Cinematic with Dark Overlay
 * Classic RH/Arhaus hero video with centered text
 */
export function VideoStoryFullCinematic() {
  return (
    <VideoStory
      playbackId="example-playback-id-1"
      posterSrc="https://example.com/images/luxury-living-poster.jpg"
      title="The Art of Living"
      subtitle="Spring 2024 Collection"
      description="Discover curated pieces that transform your space into a sanctuary of refined elegance."
      cta={{
        label: "Explore Collection",
        href: "/collections/spring-2024"
      }}
      overlay="dark-bottom"
      textPosition="center"
      textColor="light"
      aspectRatio="cinematic"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 2: Wide Format with Warm Overlay
 * Warm, inviting overlay for lifestyle content
 */
export function VideoStoryWarmOverlay() {
  return (
    <VideoStory
      playbackId="example-playback-id-2"
      posterSrc="https://example.com/images/artisan-poster.jpg"
      title="Artisan Craftsmanship"
      subtitle="Handcrafted Excellence"
      description="Each piece is meticulously crafted by master artisans using time-honored techniques."
      cta={{
        label: "Learn Our Process",
        href: "/craftsmanship"
      }}
      overlay="warm-bottom"
      textPosition="bottom-center"
      textColor="dark"
      aspectRatio="wide"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 3: Bottom Left Positioning
 * Editorial magazine-style layout
 */
export function VideoStoryBottomLeft() {
  return (
    <VideoStory
      playbackId="example-playback-id-3"
      posterSrc="https://example.com/images/collection-poster.jpg"
      title="New Arrivals"
      subtitle="Just In"
      description="Fresh perspectives on timeless design. Explore our latest additions."
      cta={{
        label: "Shop New Arrivals",
        href: "/collections/new"
      }}
      overlay="dark-bottom"
      textPosition="bottom-left"
      textColor="light"
      aspectRatio="cinematic"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 4: Full Screen Hero
 * Immersive full-height video experience
 */
export function VideoStoryFullScreen() {
  return (
    <VideoStory
      playbackId="example-playback-id-4"
      posterSrc="https://example.com/images/brand-story-poster.jpg"
      title="A Legacy of Excellence"
      subtitle="Since 1982"
      overlay="dark-full"
      textPosition="center"
      textColor="light"
      aspectRatio="full"
      autoplay
      loop
      muted
      priority
    />
  );
}

/**
 * Example 5: Play on Hover
 * Interactive video that plays only on hover
 */
export function VideoStoryPlayOnHover() {
  return (
    <VideoStory
      playbackId="example-playback-id-5"
      posterSrc="https://example.com/images/material-poster.jpg"
      title="Premium Materials"
      subtitle="Italian Leather"
      description="Hover to explore the rich textures and exceptional quality of our premium materials."
      overlay="dark-bottom"
      textPosition="center"
      textColor="light"
      aspectRatio="standard"
      playOnHover
      loop
      muted
    />
  );
}

/**
 * Example 6: No Overlay, No Content
 * Pure atmospheric video background
 */
export function VideoStoryAtmospheric() {
  return (
    <VideoStory
      playbackId="example-playback-id-6"
      posterSrc="https://example.com/images/lifestyle-poster.jpg"
      overlay="none"
      aspectRatio="cinematic"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 7: With Controls
 * Allows user to control playback
 */
export function VideoStoryWithControls() {
  return (
    <VideoStory
      playbackId="example-playback-id-7"
      posterSrc="https://example.com/images/design-process-poster.jpg"
      title="Design Process"
      subtitle="Behind the Scenes"
      description="Watch how our designers bring concepts to life."
      cta={{
        label: "Meet the Team",
        href: "/about/design-team"
      }}
      overlay="dark-bottom"
      textPosition="bottom-center"
      textColor="light"
      aspectRatio="wide"
      showControls
      muted
      loop
    />
  );
}

/**
 * Example 8: Standard Aspect Ratio
 * More traditional video format
 */
export function VideoStoryStandard() {
  return (
    <VideoStory
      playbackId="example-playback-id-8"
      posterSrc="https://example.com/images/product-feature-poster.jpg"
      title="Timeless Design"
      description="Furniture that endures through changing trends."
      cta={{
        label: "Shop All Furniture",
        href: "/collections/furniture"
      }}
      overlay="dark-bottom"
      textPosition="center"
      textColor="light"
      aspectRatio="standard"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 9: Minimal with CTA only
 * Simple, focused messaging
 */
export function VideoStoryMinimal() {
  return (
    <VideoStory
      playbackId="example-playback-id-9"
      posterSrc="https://example.com/images/summer-poster.jpg"
      cta={{
        label: "Discover Summer",
        href: "/collections/summer"
      }}
      overlay="dark-bottom"
      textPosition="center"
      textColor="light"
      aspectRatio="cinematic"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Example 10: Custom Click Handler
 * CTA with custom behavior (e.g., open modal, track analytics)
 */
export function VideoStoryCustomAction() {
  const handleCTAClick = () => {
    // Custom behavior - e.g., analytics, modal, etc.
    console.log('CTA clicked - open lookbook modal');
    // trackEvent('video_cta_click', { collection: 'fall-2024' });
  };

  return (
    <VideoStory
      playbackId="example-playback-id-10"
      posterSrc="https://example.com/images/fall-poster.jpg"
      title="Fall Collection"
      subtitle="Autumn 2024"
      description="Warm textures and rich tones for the season ahead."
      cta={{
        label: "View Lookbook",
        href: "/lookbook/fall-2024",
        onClick: handleCTAClick
      }}
      overlay="warm-bottom"
      textPosition="center"
      textColor="light"
      aspectRatio="cinematic"
      autoplay
      loop
      muted
    />
  );
}

/**
 * Grid Layout Example
 * Multiple video stories in a grid
 */
export function VideoStoryGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
      <VideoStory
        playbackId="example-playback-id-11"
        posterSrc="https://example.com/images/living-room-poster.jpg"
        title="Living"
        subtitle="Living Room"
        cta={{ label: "Shop Living", href: "/collections/living" }}
        overlay="dark-bottom"
        textPosition="center"
        textColor="light"
        aspectRatio="standard"
        autoplay
        loop
        muted
      />
      <VideoStory
        playbackId="example-playback-id-12"
        posterSrc="https://example.com/images/dining-room-poster.jpg"
        title="Dining"
        subtitle="Dining Room"
        cta={{ label: "Shop Dining", href: "/collections/dining" }}
        overlay="dark-bottom"
        textPosition="center"
        textColor="light"
        aspectRatio="standard"
        autoplay
        loop
        muted
      />
    </div>
  );
}

/**
 * Stacked Layout Example
 * Multiple video stories stacked vertically
 */
export function VideoStoryStacked() {
  return (
    <div className="space-y-0">
      <VideoStory
        playbackId="example-playback-id-13"
        posterSrc="https://example.com/images/intro-poster.jpg"
        title="Welcome"
        subtitle="Maison Collection"
        description="Where luxury meets livability."
        overlay="dark-bottom"
        textPosition="center"
        textColor="light"
        aspectRatio="cinematic"
        autoplay
        loop
        muted
        priority
      />
      <VideoStory
        playbackId="example-playback-id-14"
        posterSrc="https://example.com/images/featured-poster.jpg"
        title="Featured Collection"
        subtitle="Editor's Picks"
        cta={{ label: "Shop Featured", href: "/collections/featured" }}
        overlay="warm-bottom"
        textPosition="bottom-center"
        textColor="dark"
        aspectRatio="wide"
        autoplay
        loop
        muted
      />
    </div>
  );
}
