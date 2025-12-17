import { defineField, defineType } from "sanity";
import { IconPickerInput } from "../../components/IconPickerInput";

export const heroDefault = defineType({
  name: "heroDefault",
  title: "Hero - Default",
  type: "object",
  fields: [
    defineField({
      name: "badge",
      title: "Badge",
      type: "object",
      fields: [
        defineField({
          name: "text",
          title: "Text",
          type: "string",
        }),
        defineField({
          name: "variant",
          title: "Variant",
          type: "string",
          options: {
            list: [
              { title: "Gradient", value: "gradient" },
              { title: "Success", value: "success" },
              { title: "New", value: "new" },
            ],
          },
          initialValue: "gradient",
        }),
      ],
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
      description: "The gradient text part of the heading",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [{ type: "simpleButton" }],
      validation: (Rule) => Rule.max(2),
    }),
    defineField({
      name: "backgroundStyle",
      title: "Background Style",
      type: "string",
      options: {
        list: [
          { title: "Default", value: "default" },
          { title: "Gradient Orbs", value: "gradient-orbs" },
          { title: "Grid", value: "grid" },
          { title: "Particles", value: "particles" },
        ],
      },
      initialValue: "default",
    }),
    defineField({
      name: "alignment",
      title: "Alignment",
      type: "string",
      options: {
        list: [
          { title: "Center", value: "center" },
          { title: "Left", value: "left" },
        ],
      },
      initialValue: "center",
    }),
    defineField({
      name: 'spacing',
      title: 'Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'White', value: 'white' },
          { title: 'Gray', value: 'gray' },
          { title: 'Muted', value: 'muted' },
          { title: 'Accent', value: 'accent' },
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Hero Section",
      subtitle: "Default Hero",
    }),
  },
});

export const heroCentered = defineType({
  name: "heroCentered",
  title: "Hero - Centered",
  type: "object",
  fields: [
    defineField({
      name: "badge",
      title: "Badge",
      type: "object",
      fields: [
        defineField({
          name: "text",
          title: "Text",
          type: "string",
        }),
        defineField({
          name: "variant",
          title: "Variant",
          type: "string",
          options: {
            list: [
              { title: "Gradient", value: "gradient" },
              { title: "Success", value: "success" },
              { title: "New", value: "new" },
            ],
          },
          initialValue: "gradient",
        }),
      ],
    }),
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
      description: "The gradient text part of the heading",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [{ type: "simpleButton" }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "trustedByText",
      title: "Trusted By Text",
      type: "string",
      initialValue: "Trusted by leading companies",
    }),
    defineField({
      name: "trustedByLogos",
      title: "Trusted By Logos",
      type: "array",
      of: [
        {
          type: "image",
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "companyName",
              title: "Company Name",
              type: "string",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: 'spacing',
      title: 'Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'White', value: 'white' },
          { title: 'Gray', value: 'gray' },
          { title: 'Muted', value: 'muted' },
          { title: 'Accent', value: 'accent' },
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Hero Section",
      subtitle: "Centered Hero",
    }),
  },
});

export const heroSplit = defineType({
  name: "heroSplit",
  title: "Hero - Split",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
      description: "The gradient text part of the heading",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [{ type: "simpleButton" }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "imagePosition",
      title: "Image Position",
      type: "string",
      options: {
        list: [
          { title: "Left", value: "left" },
          { title: "Right", value: "right" },
        ],
      },
      initialValue: "right",
    }),
    defineField({
      name: "features",
      title: "Features",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "icon",
              title: "Icon",
              type: "string",
              description: "Select an icon for this feature",
              components: {
                input: IconPickerInput,
              },
            }),
            defineField({
              name: "text",
              title: "Text",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "text", subtitle: "icon" },
            prepare: ({ title, subtitle }) => ({
              title: title || "Feature",
              subtitle: subtitle,
            }),
          },
        },
      ],
    }),
    defineField({
      name: 'spacing',
      title: 'Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'White', value: 'white' },
          { title: 'Gray', value: 'gray' },
          { title: 'Muted', value: 'muted' },
          { title: 'Accent', value: 'accent' },
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Hero Section",
      subtitle: "Split Hero",
    }),
  },
});

export const heroVideo = defineType({
  name: "heroVideo",
  title: "Hero - Video",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
      description: "The gradient text part of the heading",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      description: "YouTube, Vimeo, or direct video file URL",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "videoPoster",
      title: "Video Poster",
      type: "image",
      description: "Thumbnail image shown before video loads",
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [{ type: "simpleButton" }],
      validation: (Rule) => Rule.max(3),
    }),
    defineField({
      name: "overlay",
      title: "Show Overlay",
      type: "boolean",
      description: "Add a dark overlay over the video for better text readability",
      initialValue: true,
    }),
    defineField({
      name: 'spacing',
      title: 'Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'White', value: 'white' },
          { title: 'Gray', value: 'gray' },
          { title: 'Muted', value: 'muted' },
          { title: 'Accent', value: 'accent' },
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Hero Section",
      subtitle: "Video Hero",
    }),
  },
});

export const heroMinimal = defineType({
  name: "heroMinimal",
  title: "Hero - Minimal",
  type: "object",
  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
      description: "The gradient text part of the heading",
    }),
    defineField({
      name: "subheading",
      title: "Subheading",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "announcement",
      title: "Announcement",
      type: "object",
      fields: [
        defineField({
          name: "text",
          title: "Text",
          type: "string",
        }),
        defineField({
          name: "link",
          title: "Link",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "buttons",
      title: "Buttons",
      type: "array",
      of: [{ type: "simpleButton" }],
      validation: (Rule) => Rule.max(1),
    }),
    defineField({
      name: 'spacing',
      title: 'Spacing',
      type: 'string',
      options: {
        list: [
          { title: 'Small', value: 'small' },
          { title: 'Medium', value: 'medium' },
          { title: 'Large', value: 'large' },
        ],
      },
      initialValue: 'medium',
    }),
    defineField({
      name: 'backgroundColor',
      title: 'Background Color',
      type: 'string',
      options: {
        list: [
          { title: 'Default', value: 'default' },
          { title: 'White', value: 'white' },
          { title: 'Gray', value: 'gray' },
          { title: 'Muted', value: 'muted' },
          { title: 'Accent', value: 'accent' },
        ],
      },
      initialValue: 'default',
    }),
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Hero Section",
      subtitle: "Minimal Hero",
    }),
  },
});

export const heroTabbedSlider = defineType({
  name: "heroTabbedSlider",
  title: "Hero - Tabbed Slider",
  type: "object",
  description: "A hero section with tabbed slides, each with its own heading, image, and CTA",
  fields: [
    defineField({
      name: "tabs",
      title: "Slides",
      type: "array",
      validation: (Rule) => Rule.required().min(1),
      of: [
        {
          type: "object",
          name: "tabSlide",
          title: "Slide",
          fields: [
            defineField({
              name: "label",
              title: "Tab Label",
              type: "string",
              description: "Text displayed on the tab button",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "badge",
              title: "Badge",
              type: "string",
              description: "Optional badge text displayed above the heading",
            }),
            defineField({
              name: "heading",
              title: "Heading",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "headingHighlight",
              title: "Heading Highlight",
              type: "string",
              description: "Text displayed above the main heading in accent color",
            }),
            defineField({
              name: "subheading",
              title: "Subheading",
              type: "text",
              rows: 2,
            }),
            defineField({
              name: "cta",
              title: "Call to Action",
              type: "object",
              fields: [
                defineField({
                  name: "label",
                  title: "Button Text",
                  type: "string",
                }),
                defineField({
                  name: "href",
                  title: "Link",
                  type: "string",
                }),
              ],
            }),
            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
              fields: [
                defineField({
                  name: "alt",
                  title: "Alt Text",
                  type: "string",
                }),
              ],
            }),
            defineField({
              name: "accentColor",
              title: "Accent Color",
              type: "string",
              description: "Background color for the text area",
              options: {
                list: [
                  { title: "Blue", value: "#1E40AF" },
                  { title: "Coral", value: "#FF6B6B" },
                  { title: "Violet", value: "#9B8CFF" },
                  { title: "Cyan", value: "#00D4FF" },
                  { title: "Yellow", value: "#FFE566" },
                  { title: "Black", value: "#000000" },
                ],
              },
              initialValue: "#1E40AF",
            }),
            defineField({
              name: "backgroundColor",
              title: "Slide Background Color",
              type: "string",
              options: {
                list: [
                  { title: "Cream", value: "#FFF9F0" },
                  { title: "White", value: "#FFFFFF" },
                  { title: "Gray", value: "#F5F5F5" },
                ],
              },
              initialValue: "#FFF9F0",
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "heading" },
            prepare: ({ title, subtitle }) => ({
              title: title || "Slide",
              subtitle: subtitle || "",
            }),
          },
        },
      ],
    }),
    defineField({
      name: "autoPlay",
      title: "Auto Play",
      type: "boolean",
      description: "Automatically cycle through slides",
      initialValue: true,
    }),
    defineField({
      name: "autoPlayInterval",
      title: "Auto Play Interval (ms)",
      type: "number",
      description: "Time between slide transitions in milliseconds",
      initialValue: 5000,
      hidden: ({ parent }) => !parent?.autoPlay,
    }),
    defineField({
      name: "backgroundColor",
      title: "Default Background Color",
      type: "string",
      options: {
        list: [
          { title: "Cream", value: "#FFF9F0" },
          { title: "White", value: "#FFFFFF" },
          { title: "Gray", value: "#F5F5F5" },
        ],
      },
      initialValue: "#FFF9F0",
    }),
  ],
  preview: {
    select: { tabs: "tabs" },
    prepare: ({ tabs }) => ({
      title: `Tabbed Slider (${tabs?.length || 0} slides)`,
      subtitle: "Hero - Tabbed Slider",
    }),
  },
});
