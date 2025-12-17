"use client";

import { useEffect, useRef, useState } from "react";
import { urlFor } from "@/lib/sanity";
import {
  getSpacingClass,
  getBackgroundClass,
  renderIcon,
  splitTextWithGradient,
} from "./utils";

interface AlternatingFeature {
  heading: string;
  description: string;
  bullets?: string[];
  image?: { src?: string; alt?: string; asset?: any };
  features?: string[];
}

function getImageUrl(image?: { src?: string; asset?: any }): string {
  if (!image) return "";
  if (image.src) return image.src;
  if (image.asset) return urlFor(image).width(800).url();
  return "";
}

interface FeaturesAlternatingProps {
  badge?: string;
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  items?: AlternatingFeature[];
  spacing?: string;
  backgroundColor?: string;
}

// Internal NeoBadge component
function NeoBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[2px] border-black shadow-[2px_2px_0_0_#000]">
      {children}
    </span>
  );
}

// Neobrutalism accent colors for checkmarks
const checkColors = ["#FFE566", "#FF6B6B", "#9B8CFF", "#00D4FF"];

export default function FeaturesAlternating({
  badge,
  heading,
  headingHighlight,
  subheading,
  items,
  spacing = "lg",
  backgroundColor = "default",
}: FeaturesAlternatingProps) {
  const { beforeGradient, gradientPart, afterGradient } = splitTextWithGradient(
    heading,
    headingHighlight
  );

  const features = items || [];

  return (
    <section className={`${getSpacingClass(spacing)} ${getBackgroundClass(backgroundColor)}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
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

        {/* Alternating Features */}
        <div className="space-y-20">
          {features.map((feature, index) => (
            <FeatureRow key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureRow({
  feature,
  index,
}: {
  feature: AlternatingFeature;
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 !== 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => {
      if (rowRef.current) {
        observer.unobserve(rowRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={rowRef}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Content Side */}
      <div className={`${isReversed ? "lg:order-2" : ""}`}>
        <h3 className="text-2xl md:text-3xl font-bold text-black mb-4">{feature.heading}</h3>
        <p className="text-lg text-gray-700 mb-6">{feature.description}</p>

        {/* Bullet List - supports both 'bullets' and 'features' field names from Sanity */}
        {((feature.bullets && feature.bullets.length > 0) || (feature.features && feature.features.length > 0)) && (
          <ul className="space-y-3">
            {(feature.bullets || feature.features || []).map((bullet, bulletIndex) => {
              const checkColor = checkColors[bulletIndex % checkColors.length];
              return (
                <li key={bulletIndex} className="flex items-start gap-3">
                  <div
                    className="flex-shrink-0 w-6 h-6 mt-0.5 flex items-center justify-center border-[2px] border-black"
                    style={{ backgroundColor: checkColor }}
                  >
                    {renderIcon("check", {
                      className: "w-4 h-4 text-black",
                      "aria-hidden": "true",
                    })}
                  </div>
                  <span className="text-gray-700 leading-relaxed">
                    {bullet}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Image Side */}
      <div className={`relative ${isReversed ? "lg:order-1" : ""}`}>
        <div className="relative border-[4px] border-black shadow-[8px_8px_0_0_#000] bg-white overflow-hidden">
          {feature.image && (
            <img
              src={getImageUrl(feature.image)}
              alt={feature.image.alt || ""}
              className="w-full h-auto"
              loading="lazy"
            />
          )}
        </div>
        {/* Decorative element */}
        <div
          className="absolute -bottom-3 -right-3 w-16 h-16 border-[3px] border-black -z-10"
          style={{ backgroundColor: checkColors[index % checkColors.length] }}
        />
      </div>
    </div>
  );
}
