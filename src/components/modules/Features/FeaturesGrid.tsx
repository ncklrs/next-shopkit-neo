"use client";

import {
  getSpacingClass,
  getBackgroundClass,
  getGridColumnsClass,
  renderIcon,
  splitTextWithGradient,
} from "./utils";

interface FeaturesGridProps {
  badge?: string;
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  features: Array<{
    icon?: string;
    title: string;
    description: string;
    link?: { text: string; href: string };
  }>;
  columns?: number;
  spacing?: string;
  backgroundColor?: string;
}

// Neobrutalism accent colors
const accentColors = ["#FFE566", "#FF6B6B", "#9B8CFF", "#00D4FF"];

// Internal NeoBadge component
function NeoBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[2px] border-black shadow-[2px_2px_0_0_#000]">
      {children}
    </span>
  );
}

export default function FeaturesGrid({
  badge,
  heading,
  headingHighlight,
  subheading,
  features,
  columns = 3,
  spacing = "lg",
  backgroundColor = "default",
}: FeaturesGridProps) {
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

        {/* Features Grid */}
        <div className={`grid gap-6 ${getGridColumnsClass(columns)}`}>
          {features.map((feature, index) => {
            const accentColor = accentColors[index % accentColors.length];

            return (
              <div
                key={index}
                className="group bg-white p-6 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
              >
                {/* Icon */}
                {feature.icon && (
                  <div
                    className="mb-4 w-12 h-12 flex items-center justify-center border-[2px] border-black"
                    style={{ backgroundColor: accentColor }}
                  >
                    {renderIcon(feature.icon, {
                      className: "w-6 h-6 text-black",
                      "aria-hidden": "true",
                    })}
                  </div>
                )}

                {/* Content */}
                <h3 className="text-lg font-bold text-black mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>

                {/* Optional Link */}
                {feature.link && (
                  <a
                    href={feature.link.href}
                    className="inline-flex items-center gap-2 mt-4 text-sm font-bold uppercase tracking-wider text-black hover:text-[#FF6B6B] transition-colors"
                  >
                    {feature.link.text}
                    {renderIcon("arrowRight", {
                      className: "w-4 h-4",
                      "aria-hidden": "true",
                    })}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
