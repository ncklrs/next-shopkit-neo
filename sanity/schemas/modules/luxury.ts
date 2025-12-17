import { defineField, defineType } from "sanity";

// Hero Editorial - RH/Arhaus style full-bleed hero
export const heroEditorial = defineType({
  name: "heroEditorial",
  title: "Hero - Editorial (Luxury)",
  type: "object",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Eyebrow Text",
      type: "string",
      description: "Small uppercase text above the title",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "mediaType",
      title: "Media Type",
      type: "string",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
      },
      initialValue: "image",
    }),
    defineField({
      name: "image",
      title: "Background Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
      hidden: ({ parent }) => parent?.mediaType === "video",
    }),
    defineField({
      name: "video",
      title: "Video",
      type: "mux.video",
      description: "Upload or select a Mux video",
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    defineField({
      name: "videoPoster",
      title: "Video Poster Image (Optional Override)",
      type: "image",
      description: "Custom thumbnail - if empty, Mux auto-generates one",
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    defineField({
      name: "overlay",
      title: "Overlay Style",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Warm Bottom", value: "warm-bottom" },
          { title: "Dark Bottom", value: "dark-bottom" },
          { title: "Vignette", value: "vignette" },
          { title: "Center Radial", value: "center" },
        ],
      },
      initialValue: "warm-bottom",
    }),
    defineField({
      name: "textColor",
      title: "Text Color",
      type: "string",
      options: {
        list: [
          { title: "Light (for dark backgrounds)", value: "light" },
          { title: "Dark (for light backgrounds)", value: "dark" },
        ],
      },
      initialValue: "dark",
    }),
    defineField({
      name: "alignment",
      title: "Content Alignment",
      type: "string",
      options: {
        list: [
          { title: "Center", value: "center" },
          { title: "Bottom Left", value: "bottom-left" },
          { title: "Bottom Center", value: "bottom-center" },
        ],
      },
      initialValue: "center",
    }),
    defineField({
      name: "height",
      title: "Section Height",
      type: "string",
      options: {
        list: [
          { title: "Full Screen (100vh)", value: "full" },
          { title: "Tall (85vh)", value: "tall" },
          { title: "Medium (70vh)", value: "medium" },
        ],
      },
      initialValue: "full",
    }),
    defineField({
      name: "showScrollIndicator",
      title: "Show Scroll Indicator",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "cta",
      title: "Call to Action",
      type: "simpleButton",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Editorial Hero",
      subtitle: "Luxury Full-Bleed Hero",
    }),
  },
});

// Video Story Section
export const videoStory = defineType({
  name: "videoStory",
  title: "Video Story Section",
  type: "object",
  fields: [
    defineField({
      name: "video",
      title: "Video",
      type: "mux.video",
      description: "Upload or select a Mux video",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "posterImage",
      title: "Poster Image (Optional Override)",
      type: "image",
      description: "Custom thumbnail - if empty, Mux auto-generates one",
      options: { hotspot: true },
    }),
    defineField({
      name: "title",
      title: "Overlay Title",
      type: "string",
    }),
    defineField({
      name: "subtitle",
      title: "Overlay Subtitle",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "cta",
      title: "Call to Action",
      type: "simpleButton",
    }),
    defineField({
      name: "overlay",
      title: "Overlay Style",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Dark Bottom", value: "dark-bottom" },
          { title: "Dark Full", value: "dark-full" },
          { title: "Warm Bottom", value: "warm-bottom" },
        ],
      },
      initialValue: "dark-bottom",
    }),
    defineField({
      name: "textPosition",
      title: "Text Position",
      type: "string",
      options: {
        list: [
          { title: "Center", value: "center" },
          { title: "Bottom Left", value: "bottom-left" },
          { title: "Bottom Center", value: "bottom-center" },
        ],
      },
      initialValue: "center",
    }),
    defineField({
      name: "textColor",
      title: "Text Color",
      type: "string",
      options: {
        list: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
        ],
      },
      initialValue: "light",
    }),
    defineField({
      name: "aspectRatio",
      title: "Aspect Ratio",
      type: "string",
      options: {
        list: [
          { title: "Cinematic (21:9)", value: "cinematic" },
          { title: "Wide (16:9)", value: "wide" },
          { title: "Standard (4:3)", value: "standard" },
          { title: "Full Height", value: "full" },
        ],
      },
      initialValue: "wide",
    }),
    defineField({
      name: "autoplay",
      title: "Autoplay",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "loop",
      title: "Loop",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showControls",
      title: "Show Video Controls",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "spacing",
      title: "Spacing",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
        ],
      },
      initialValue: "none",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Video Story",
      subtitle: "Video Background Section",
    }),
  },
});

// Lifestyle Gallery - Asymmetric editorial grid
export const lifestyleGallery = defineType({
  name: "lifestyleGallery",
  title: "Lifestyle Gallery",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
    }),
    defineField({
      name: "subtitle",
      title: "Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "images",
      title: "Gallery Images",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
            defineField({
              name: "size",
              title: "Size",
              type: "string",
              options: {
                list: [
                  { title: "Hero (Large)", value: "hero" },
                  { title: "Tall (Portrait)", value: "tall" },
                  { title: "Wide (Landscape)", value: "wide" },
                  { title: "Square", value: "square" },
                  { title: "Medium", value: "medium" },
                ],
              },
              initialValue: "medium",
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "link",
              title: "Link URL",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "caption", media: "image", size: "size" },
            prepare: ({ title, media, size }) => ({
              title: title || "Gallery Image",
              subtitle: size,
              media,
            }),
          },
        },
      ],
      validation: (Rule) => Rule.min(2),
    }),
    defineField({
      name: "showCaptions",
      title: "Show Captions on Hover",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "enableLightbox",
      title: "Enable Lightbox",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "gap",
      title: "Gap Between Images",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "small" },
          { title: "Medium", value: "medium" },
          { title: "Large", value: "large" },
        ],
      },
      initialValue: "small",
    }),
    defineField({
      name: "spacing",
      title: "Section Spacing",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
        ],
      },
      initialValue: "md",
    }),
    defineField({
      name: "backgroundColor",
      title: "Background Color",
      type: "string",
      options: {
        list: [
          { title: "Default", value: "default" },
          { title: "Cream", value: "cream" },
          { title: "Dark", value: "dark" },
        ],
      },
      initialValue: "default",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Lifestyle Gallery",
      subtitle: "Editorial Image Grid",
    }),
  },
});

// Material Showcase - Horizontal scrolling materials
export const materialShowcase = defineType({
  name: "materialShowcase",
  title: "Material Showcase",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Section Title",
      type: "string",
    }),
    defineField({
      name: "subtitle",
      title: "Section Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "materials",
      title: "Materials",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "name",
              title: "Material Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "string",
            }),
            defineField({
              name: "category",
              title: "Category",
              type: "string",
            }),
            defineField({
              name: "price",
              title: "Price (optional)",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "name", media: "image", category: "category" },
            prepare: ({ title, media, category }) => ({
              title: title || "Material",
              subtitle: category,
              media,
            }),
          },
        },
      ],
      validation: (Rule) => Rule.min(3),
    }),
    defineField({
      name: "cardSize",
      title: "Card Size",
      type: "string",
      options: {
        list: [
          { title: "Small (200px)", value: "small" },
          { title: "Medium (300px)", value: "medium" },
          { title: "Large (400px)", value: "large" },
        ],
      },
      initialValue: "medium",
    }),
    defineField({
      name: "showDescription",
      title: "Show Descriptions",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "showPrice",
      title: "Show Prices",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "spacing",
      title: "Section Spacing",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
        ],
      },
      initialValue: "md",
    }),
    defineField({
      name: "backgroundColor",
      title: "Background Color",
      type: "string",
      options: {
        list: [
          { title: "Default", value: "default" },
          { title: "Cream", value: "cream" },
          { title: "Dark", value: "dark" },
        ],
      },
      initialValue: "default",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Material Showcase",
      subtitle: "Horizontal Scrolling Materials",
    }),
  },
});

// Split Content - 50/50 editorial sections
export const splitContent = defineType({
  name: "splitContent",
  title: "Split Content",
  type: "object",
  fields: [
    defineField({
      name: "mediaType",
      title: "Media Type",
      type: "string",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
      },
      initialValue: "image",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.mediaType === "video",
    }),
    defineField({
      name: "video",
      title: "Video",
      type: "mux.video",
      description: "Upload or select a Mux video",
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    defineField({
      name: "videoPoster",
      title: "Video Poster (Optional Override)",
      type: "image",
      description: "Custom thumbnail - if empty, Mux auto-generates one",
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    defineField({
      name: "eyebrow",
      title: "Eyebrow Text",
      type: "string",
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "features",
      title: "Feature List",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "cta",
      title: "Primary CTA",
      type: "simpleButton",
    }),
    defineField({
      name: "secondaryCta",
      title: "Secondary CTA",
      type: "simpleButton",
    }),
    defineField({
      name: "layout",
      title: "Layout",
      type: "string",
      options: {
        list: [
          { title: "50/50", value: "50-50" },
          { title: "60/40 (larger media)", value: "60-40" },
          { title: "40/60 (larger content)", value: "40-60" },
        ],
      },
      initialValue: "50-50",
    }),
    defineField({
      name: "reverse",
      title: "Reverse Layout (Media on Right)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "contentBackground",
      title: "Content Background",
      type: "string",
      options: {
        list: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
          { title: "Cream", value: "cream" },
        ],
      },
      initialValue: "light",
    }),
    defineField({
      name: "verticalAlign",
      title: "Vertical Alignment",
      type: "string",
      options: {
        list: [
          { title: "Top", value: "top" },
          { title: "Center", value: "center" },
          { title: "Bottom", value: "bottom" },
        ],
      },
      initialValue: "center",
    }),
    defineField({
      name: "minHeight",
      title: "Minimum Height",
      type: "string",
      options: {
        list: [
          { title: "Auto", value: "auto" },
          { title: "Medium (60vh)", value: "medium" },
          { title: "Tall (80vh)", value: "tall" },
          { title: "Full Screen", value: "full" },
        ],
      },
      initialValue: "auto",
    }),
    defineField({
      name: "spacing",
      title: "Section Spacing",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
        ],
      },
      initialValue: "none",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Split Content",
      subtitle: "50/50 Editorial Section",
    }),
  },
});

// Collection Hero - Category landing page hero
export const collectionHero = defineType({
  name: "collectionHero",
  title: "Collection Hero",
  type: "object",
  fields: [
    defineField({
      name: "backgroundImage",
      title: "Background Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Collection Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "categories",
      title: "Category Navigation",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "active",
              title: "Active",
              type: "boolean",
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: "label" },
          },
        },
      ],
    }),
    defineField({
      name: "overlay",
      title: "Overlay Style",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Dark Bottom", value: "dark-bottom" },
          { title: "Warm Bottom", value: "warm-bottom" },
          { title: "Full Dark", value: "full-dark" },
        ],
      },
      initialValue: "dark-bottom",
    }),
    defineField({
      name: "textColor",
      title: "Text Color",
      type: "string",
      options: {
        list: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
        ],
      },
      initialValue: "light",
    }),
    defineField({
      name: "alignment",
      title: "Content Alignment",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Center", value: "center" },
        ],
      },
      initialValue: "left",
    }),
    defineField({
      name: "height",
      title: "Section Height",
      type: "string",
      options: {
        list: [
          { title: "Medium (50vh)", value: "medium" },
          { title: "Tall (60vh)", value: "tall" },
          { title: "Full (80vh)", value: "full" },
        ],
      },
      initialValue: "tall",
    }),
    defineField({
      name: "showBreadcrumb",
      title: "Show Breadcrumb",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "breadcrumb",
      title: "Breadcrumb Items",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
            }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
            }),
          ],
        },
      ],
      hidden: ({ parent }) => !parent?.showBreadcrumb,
    }),
    defineField({
      name: "productCount",
      title: "Product Count",
      type: "number",
      description: "Optional: Display number of products in collection",
    }),
    defineField({
      name: "cta",
      title: "Call to Action",
      type: "simpleButton",
    }),
    defineField({
      name: "spacing",
      title: "Section Spacing",
      type: "string",
      options: {
        list: [
          { title: "None", value: "none" },
          { title: "Small", value: "sm" },
          { title: "Medium", value: "md" },
          { title: "Large", value: "lg" },
        ],
      },
      initialValue: "none",
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare: ({ title }) => ({
      title: title || "Collection Hero",
      subtitle: "Category Landing Hero",
    }),
  },
});
