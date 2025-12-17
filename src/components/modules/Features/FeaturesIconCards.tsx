"use client";

import {
  getSpacingClass,
  getBackgroundClass,
  renderIcon,
  splitTextWithGradient,
} from "./utils";

interface FeatureItem {
  icon?: string;
  title: string;
  description: string;
  link?: { text: string; url?: string; href?: string };
}

interface FeaturesIconCardsProps {
  badge?: string;
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  features?: FeatureItem[];
  spacing?: string;
  backgroundColor?: string;
}

// Neobrutalism accent colors for icons
const accentColors = [
  { bg: "#FFE566", text: "#000000" }, // Yellow
  { bg: "#FF6B6B", text: "#000000" }, // Coral
  { bg: "#9B8CFF", text: "#000000" }, // Violet
  { bg: "#00D4FF", text: "#000000" }, // Cyan
];

// Internal NeoBadge component
function NeoBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[2px] border-black shadow-[2px_2px_0_0_#000]">
      {children}
    </span>
  );
}

export default function FeaturesIconCards({
  badge,
  heading,
  headingHighlight,
  subheading,
  features = [],
  spacing = "lg",
  backgroundColor = "default",
}: FeaturesIconCardsProps) {
  const { beforeGradient, gradientPart, afterGradient } = splitTextWithGradient(
    heading,
    headingHighlight
  );

  return (
    <section className={`${getSpacingClass(spacing)} ${getBackgroundClass(backgroundColor)}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          {badge && (
            <div className="mb-6">
              <NeoBadge>{badge}</NeoBadge>
            </div>
          )}
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
            {beforeGradient}
            {gradientPart && (
              <span className="bg-[#FFE566] px-2 border-b-[4px] border-black">{gradientPart}</span>
            )}
            {afterGradient}
          </h2>
          {subheading && (
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">{subheading}</p>
          )}
        </div>

        {/* Icon Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colorIndex = index % accentColors.length;
            const accentColor = accentColors[colorIndex];

            return (
              <div
                key={index}
                className="group relative bg-white p-8 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
              >
                {/* Large Icon */}
                {feature.icon && (
                  <div
                    className="mb-6 w-16 h-16 flex items-center justify-center border-[3px] border-black"
                    style={{ backgroundColor: accentColor.bg }}
                  >
                    {renderIcon(feature.icon, {
                      className: "w-8 h-8 text-black",
                      "aria-hidden": "true",
                    })}
                  </div>
                )}

                {/* Content */}
                <h3 className="text-xl font-bold text-black mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-700 mb-4">{feature.description}</p>

                {/* Optional Link */}
                {feature.link && (
                  <a
                    href={feature.link.url || feature.link.href}
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-black hover:text-[#FF6B6B] transition-colors"
                  >
                    <span>{feature.link.text}</span>
                    {renderIcon("arrowRight", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                    })}
                  </a>
                )}

                {/* Accent color bar on top */}
                <div
                  className="absolute top-0 left-0 right-0 h-[4px]"
                  style={{ backgroundColor: accentColor.bg }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
