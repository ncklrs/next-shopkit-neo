# LUX - Next.js + Sanity + Shopify Starter

A production-ready [Next.js 16](https://nextjs.org) e-commerce template combining [Sanity CMS](https://www.sanity.io) page builder with [Shopify Storefront API](https://shopify.dev/docs/api/storefront). Features 100+ content modules, full customer authentication, Mux video hosting, Google Analytics 4 ecommerce tracking, and a luxury **LUX** design system inspired by RH and Arhaus.

> **Note**: This is a fork of [next-sanity-aurora](https://github.com/ncklrs/next-sanity-aurora) with added Shopify e-commerce integration.

## Features

### E-commerce

- **Shopify Storefront API** - Products, collections, and cart management
- **Customer Authentication** - OAuth 2.0 + PKCE via Shopify Customer Account API
- **Full Account System** - Profile, orders, addresses, and wishlist
- **Cart & Checkout** - Slide-out cart drawer with Shopify checkout
- **Product Search** - Full-text search across products
- **Sanity Product Sync** - Manage products in Sanity via Shopify Connect

### Analytics & Tracking

- **Google Tag Manager** - Integrated via `@next/third-parties/google`
- **GA4 Ecommerce Events** - Full implementation of Google's recommended events:
  - `view_item` - Product detail page views
  - `view_item_list` - Collection and product listing views
  - `add_to_cart` - Adding items to cart
  - `remove_from_cart` - Removing items from cart
  - `begin_checkout` - Checkout initiation
  - `purchase` - Configure in GTM from Shopify checkout

### Content Management

- **100+ Content Modules** - Hero sections, features, pricing, testimonials, CTAs, galleries, luxury modules, and e-commerce modules
- **Visual Page Builder** - Drag-and-drop modular content with live preview
- **Dynamic Form Builder** - Create forms in Sanity with email, webhook, and Discord integrations
- **Engagement System** - Announcement bars, sticky CTAs, exit-intent modals, newsletter popups
- **Blog System** - Full-featured blog with categories, featured posts, and SEO
- **Embedded Sanity Studio** - Content management at `/studio`

### Media

- **Mux Video Hosting** - Professional video hosting with:
  - Automatic transcoding and adaptive streaming
  - Auto-generated thumbnails and animated GIFs
  - Video player with poster images
  - Integrated into Hero, Video Story, and Media modules

### Tech Stack

- **Next.js 16** with App Router and React 19
- **TypeScript** - Full type safety throughout
- **Tailwind CSS 4** - Modern styling with LUX design system
- **Context API** - Cart, Auth, Wishlist, Analytics state management
- **On-Demand Revalidation** - Webhook-based cache invalidation
- **@next/third-parties** - Optimized Google Tag Manager integration

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A [Sanity.io](https://sanity.io) account
- A [Shopify](https://shopify.com) store with Storefront API access
- (Optional) [Mux](https://mux.com) account for video hosting
- (Optional) [Google Tag Manager](https://tagmanager.google.com) container

### 1. Clone and Install

```bash
git clone https://github.com/YOUR_USERNAME/next-sanity-shopify-starter.git
cd next-sanity-shopify-starter

# Install dependencies
npm install
# or
bun install
```

### 2. Configure Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Sanity (required)
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production

# Shopify Storefront API (required for e-commerce)
NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-storefront-token

# Shopify Customer Account API (required for auth)
SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID=your-client-id
AUTH_COOKIE_SECRET=generate-with-openssl-rand-hex-32
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Google Tag Manager (optional - for analytics)
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
```

### 3. Run Development Server

```bash
npm run dev
# or
bun dev
```

- Site: [http://localhost:3000](http://localhost:3000)
- Sanity Studio: [http://localhost:3000/studio](http://localhost:3000/studio)

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   │   ├── page.tsx              # Homepage
│   │   │   ├── [slug]/               # Dynamic pages
│   │   │   ├── blog/                 # Blog routes
│   │   │   ├── products/             # Product pages
│   │   │   ├── collections/          # Collection pages
│   │   │   ├── cart/                 # Cart page
│   │   │   ├── search/               # Product search
│   │   │   └── account/              # Customer account
│   │   │       ├── login/            # OAuth login
│   │   │       ├── profile/          # Account details
│   │   │       ├── orders/           # Order history
│   │   │       ├── addresses/        # Saved addresses
│   │   │       └── wishlist/         # Saved products
│   │   ├── studio/                   # Embedded Sanity Studio
│   │   ├── api/                      # API routes
│   │   │   └── auth/shopify/         # OAuth endpoints
│   │   └── actions/                  # Server Actions
│   ├── components/
│   │   ├── modules/                  # Content modules
│   │   │   ├── Luxury/               # RH/Arhaus-style luxury modules
│   │   │   ├── Ecommerce/            # E-commerce modules
│   │   │   ├── Hero/                 # Hero section variants
│   │   │   └── ...                   # 20+ module categories
│   │   ├── analytics/                # GTM tracking components
│   │   ├── forms/                    # Form components
│   │   ├── ui/                       # UI primitives
│   │   └── ...                       # Cart, Navigation, etc.
│   ├── contexts/
│   │   ├── CartContext.tsx           # Cart state management
│   │   ├── AnalyticsContext.tsx      # GA4 event tracking
│   │   └── ...                       # Auth, Wishlist, Toast
│   ├── hooks/
│   │   └── useCartWithAnalytics.ts   # Cart + analytics tracking
│   └── lib/
│       └── shopify/                  # Shopify API client
├── sanity/
│   ├── schemas/
│   │   ├── documents/                # Page, Post, Product, etc.
│   │   ├── modules/                  # 100+ module schemas
│   │   └── objects/                  # Reusable objects
│   ├── queries/                      # GROQ queries
│   └── lib/                          # Sanity client
└── sanity.config.ts                  # Studio configuration
```

## Content Modules

### Luxury Modules (RH/Arhaus Inspired)

| Module | Description |
|--------|-------------|
| `heroEditorial` | Full-bleed editorial hero with video/image support |
| `collectionHero` | Collection landing page hero |
| `splitContent` | Two-column image + text layouts |
| `videoStory` | Mux video storytelling module |
| `lifestyleGallery` | Masonry-style lifestyle imagery |
| `materialShowcase` | Material/fabric detail showcase |

### E-commerce Modules

| Module | Description |
|--------|-------------|
| `productGrid` | Grid display of products with filtering |
| `productCarousel` | Horizontal scrolling product carousel |
| `productHero` | Featured product showcase with add-to-cart |
| `featuredProduct` | Highlight a single product |
| `collectionGrid` | Display product collections |
| `recentlyViewed` | Recently viewed products |
| `relatedProducts` | Related product recommendations |
| `trustBadges` | Payment/security trust indicators |
| `wishlist` | User's saved products |

### Hero Sections

`heroDefault` · `heroCentered` · `heroSplit` · `heroVideo` · `heroMinimal` · `heroEditorial`

### Features

`featuresGrid` · `featuresAlternating` · `featuresIconCards` · `featuresList`

### Pricing

`pricingCards` · `pricingComparison` · `pricingSimple` · `pricingToggle`

### Testimonials

`testimonialsGrid` · `testimonialsCarousel` · `testimonialsFeatured` · `testimonialsMinimal`

### Call-to-Action

`ctaDefault` · `ctaNewsletter` · `ctaSplit` · `ctaBanner` · `ctaStats`

### Media

`videoPlayer` · `videoBackground` · `videoGallery` · `imageGallery` · `mediaGrid`

### Blog

`blogFeaturedPost` · `blogGrid` · `blogList` · `blogCarousel` · `blogMinimal`

### Forms

`formContact` · `formNewsletter` · `formWithImage` · `formMultiStep` · `formDynamic`

### And More...

FAQ, galleries, logo clouds, social proof, stats, tabs, accordions, timelines, interactive elements, engagement popups, and utility modules.

## Analytics Setup

### Google Tag Manager

1. Create a GTM container at [tagmanager.google.com](https://tagmanager.google.com)
2. Add your container ID to `.env.local`:
   ```env
   NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
   ```
3. Configure GA4 in GTM with ecommerce event triggers

### Tracked Events

The following GA4 ecommerce events are automatically tracked:

| Event | Trigger |
|-------|---------|
| `view_item` | Product detail page load |
| `view_item_list` | Collection/product listing page load |
| `add_to_cart` | Adding item to cart (including "Buy Now") |
| `remove_from_cart` | Removing item or decreasing quantity |
| `begin_checkout` | Clicking "Proceed to Checkout" |

The `purchase` event should be configured in GTM to fire from Shopify's hosted checkout confirmation page.

## Mux Video Setup

1. Create a Mux account at [mux.com](https://mux.com)
2. Add Mux credentials to Sanity:
   - Go to Sanity Studio > Settings
   - Configure `sanity-plugin-mux-input` with your Mux token
3. Videos can be added to:
   - Hero Editorial module
   - Video Story module
   - Video Player module
   - Any module with video support

## Shopify Setup

### 1. Create Storefront API Access

1. Go to Shopify Admin > Apps > Develop apps
2. Create a new custom app
3. Configure Storefront API scopes:
   - `unauthenticated_read_products`
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_checkouts`
   - `unauthenticated_write_checkouts`
4. Install app and copy the Storefront access token

### 2. Configure Customer Account API (for authentication)

1. Go to Shopify Admin > Settings > Customer accounts
2. Enable "New customer accounts"
3. Go to Settings > Apps and sales channels > Develop apps
4. Create Customer Account API credentials:
   - Application type: Public
   - Redirect URI: `https://your-domain.com/api/auth/shopify/callback`
5. Copy the Client ID

### 3. Sanity Shopify Connect (optional)

For managing products in Sanity:

1. Install Sanity Connect from Shopify App Store
2. Configure sync in Sanity Studio
3. Products will appear as Sanity documents

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity project ID |
| `NEXT_PUBLIC_SANITY_DATASET` | Yes | Dataset name |
| `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` | Yes | Shopify store domain |
| `NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN` | Yes | Storefront API token |
| `SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID` | For auth | Customer Account API client |
| `AUTH_COOKIE_SECRET` | For auth | Cookie encryption secret |
| `NEXT_PUBLIC_APP_URL` | For auth | Your app's public URL |
| `NEXT_PUBLIC_GTM_ID` | No | Google Tag Manager container ID |
| `SANITY_API_READ_TOKEN` | No | For preview/draft content |
| `SANITY_API_WRITE_TOKEN` | No | For form submissions |
| `SANITY_WEBHOOK_SECRET` | No | For on-demand revalidation |
| `RESEND_API_KEY` | No | For email form actions |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Deploy

### Other Platforms

```bash
npm run build
npm start
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/shopify/login` | GET | Initiates OAuth login |
| `/api/auth/shopify/callback` | GET | OAuth callback handler |
| `/api/auth/shopify/logout` | POST | Logout and clear session |
| `/api/revalidate` | POST | On-demand cache revalidation |
| `/api/forms/submit` | POST | Dynamic form submission |

## Design System

This template uses the **LUX** design system - a luxury editorial aesthetic inspired by Restoration Hardware and Arhaus, featuring:

- Editorial serif typography (Cormorant Garamond)
- Clean sans-serif body text (Manrope)
- Generous whitespace and breathing room
- Warm, muted color palette
- Subtle animations and transitions
- High-quality imagery with atmospheric overlays
- Mobile-first responsive design

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Sanity Documentation](https://www.sanity.io/docs)
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront)
- [Shopify Customer Account API](https://shopify.dev/docs/api/customer)
- [Mux Video Documentation](https://docs.mux.com)
- [Google Tag Manager](https://developers.google.com/tag-manager)
- [GA4 Ecommerce Events](https://developers.google.com/analytics/devguides/collection/ga4/ecommerce)

## License

MIT License - see [LICENSE](LICENSE) for details.
