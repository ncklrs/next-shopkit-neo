"use client";

import { type ReactNode, type FormEvent, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@/components/icons";

// ============================================================================
// NEOBRUTALIST CTA COMPONENTS
// Bold borders, hard shadows, high-contrast colors
// ============================================================================

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface BaseButtonConfig {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

interface BaseSpacing {
  removeTopSpacing?: boolean;
  removeBottomSpacing?: boolean;
}

type BackgroundColor = "default" | "yellow" | "coral" | "cyan" | "violet" | "white" | "cream";

// Neobrutalist Button Component
function NeoButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  icon,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: ReactNode;
}) {
  const baseClasses = "inline-flex items-center gap-2 font-bold uppercase tracking-wider transition-all";

  const sizeClasses = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm",
  };

  const variantClasses = {
    primary: "bg-[#FFE566] text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000]",
    secondary: "bg-white text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:bg-[#F5F5F5] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000]",
    ghost: "bg-transparent text-black border-[3px] border-black hover:bg-[#FFE566]",
    outline: "bg-transparent text-white border-[3px] border-white shadow-[4px_4px_0_0_rgba(255,255,255,0.3)] hover:bg-white hover:text-black",
  };

  const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes} type="button">
      {children}
      {icon}
    </button>
  );
}

// Background color mapping
function getBackgroundColor(color?: BackgroundColor): string {
  const colorMap: Record<string, string> = {
    default: "#F5F5F5",
    white: "#FFFFFF",
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
    cream: "#FFF9F0",
  };
  return colorMap[color || "default"] || "#F5F5F5";
}

// ============================================================================
// CTA DEFAULT - Neobrutalist
// ============================================================================

export interface CTADefaultProps extends BaseSpacing {
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  buttons?: BaseButtonConfig[];
  note?: string;
  backgroundColor?: BackgroundColor;
  showDecorations?: boolean;
}

export function CTADefault({
  heading,
  headingHighlight,
  subheading,
  buttons = [],
  note,
  backgroundColor = "default",
  showDecorations = true,
  removeTopSpacing = false,
  removeBottomSpacing = false,
}: CTADefaultProps) {
  const bgColor = getBackgroundColor(backgroundColor);

  const renderHeading = () => {
    if (!headingHighlight || !heading.includes(headingHighlight)) {
      return <h2 className="font-black text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight mb-6">{heading}</h2>;
    }

    const parts = heading.split(headingHighlight);
    return (
      <h2 className="font-black text-3xl md:text-4xl lg:text-5xl uppercase tracking-tight mb-6">
        {parts[0]}
        <span className="text-[#FF6B6B]">{headingHighlight}</span>
        {parts[1]}
      </h2>
    );
  };

  return (
    <section
      className={`relative overflow-hidden ${removeTopSpacing ? "pt-0" : "py-16 md:py-24"} ${removeBottomSpacing ? "pb-0" : ""}`}
      style={{ backgroundColor: bgColor }}
    >
      {/* Decorative Elements */}
      {showDecorations && (
        <>
          <div className="absolute top-10 left-[5%] w-12 h-12 bg-[#FF6B6B] border-[3px] border-black rotate-12 hidden md:block" />
          <div className="absolute bottom-10 right-[8%] w-16 h-16 bg-[#00D4FF] border-[3px] border-black -rotate-6 hidden md:block" />
          <div className="absolute top-1/2 right-[3%] w-8 h-8 bg-[#FFE566] border-[3px] border-black rotate-45 hidden lg:block" />
        </>
      )}

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {renderHeading()}

          {subheading && (
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
              {subheading}
            </p>
          )}

          {buttons.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              {buttons.map((button, index) => (
                <NeoButton
                  key={index}
                  href={button.href}
                  onClick={button.onClick}
                  variant={button.variant || (index === 0 ? "primary" : "secondary")}
                  size={button.size || "lg"}
                  icon={index === 0 ? <ArrowRightIcon className="w-5 h-5" /> : undefined}
                >
                  {button.label}
                </NeoButton>
              ))}
            </div>
          )}

          {note && (
            <p className="text-sm font-medium text-gray-600 mt-6">
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CTA NEWSLETTER - Neobrutalist
// ============================================================================

export interface CTANewsletterProps extends BaseSpacing {
  heading: string;
  subheading?: string;
  inputPlaceholder?: string;
  buttonLabel?: string;
  privacyNote?: string;
  onSubmit?: (email: string) => void | Promise<void>;
  backgroundColor?: BackgroundColor;
}

export function CTANewsletter({
  heading,
  subheading,
  inputPlaceholder = "Enter your email",
  buttonLabel = "Subscribe",
  privacyNote,
  onSubmit,
  backgroundColor = "violet",
  removeTopSpacing = false,
  removeBottomSpacing = false,
}: CTANewsletterProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const bgColor = getBackgroundColor(backgroundColor);
  const isLightBg = ["white", "cream", "default", "yellow"].includes(backgroundColor);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    if (onSubmit && email) {
      setIsSubmitting(true);
      try {
        await onSubmit(email);
        setSubmitted(true);
        e.currentTarget.reset();
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section
      className={`relative overflow-hidden ${removeTopSpacing ? "pt-0" : "py-16 md:py-24"} ${removeBottomSpacing ? "pb-0" : ""}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000] p-8 md:p-12 text-center">
            <h2 className="font-black text-2xl md:text-3xl lg:text-4xl uppercase tracking-tight mb-4">
              {heading}
            </h2>

            {subheading && (
              <p className="text-gray-700 text-lg mb-8 max-w-xl mx-auto">
                {subheading}
              </p>
            )}

            {submitted ? (
              <div className="bg-[#00D4FF] border-[3px] border-black p-6 shadow-[4px_4px_0_0_#000]">
                <p className="font-bold text-lg text-black uppercase tracking-wider">
                  Thanks for subscribing!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mb-6">
                <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                  <input
                    type="email"
                    name="email"
                    placeholder={inputPlaceholder}
                    required
                    className="flex-1 px-5 py-4 text-base font-medium border-[3px] border-black bg-white shadow-[3px_3px_0_0_#000] focus:outline-none focus:shadow-[5px_5px_0_0_#FFE566] transition-shadow placeholder:text-gray-400"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-4 font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    {isSubmitting ? "..." : buttonLabel}
                  </button>
                </div>
              </form>
            )}

            {privacyNote && !submitted && (
              <p className="text-sm text-gray-600">
                {privacyNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CTA SPLIT - Neobrutalist
// ============================================================================

export interface CTASplitProps extends BaseSpacing {
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  buttons?: BaseButtonConfig[];
  image: {
    src: string;
    alt: string;
  };
  imagePosition?: "left" | "right";
  backgroundColor?: BackgroundColor;
}

export function CTASplit({
  heading,
  headingHighlight,
  subheading,
  buttons = [],
  image,
  imagePosition = "right",
  backgroundColor = "cream",
  removeTopSpacing = false,
  removeBottomSpacing = false,
}: CTASplitProps) {
  const bgColor = getBackgroundColor(backgroundColor);
  const imageOnLeft = imagePosition === "left";

  const renderHeading = () => {
    if (!headingHighlight || !heading.includes(headingHighlight)) {
      return <h2 className="font-black text-3xl md:text-4xl uppercase tracking-tight mb-6">{heading}</h2>;
    }

    const parts = heading.split(headingHighlight);
    return (
      <h2 className="font-black text-3xl md:text-4xl uppercase tracking-tight mb-6">
        {parts[0]}
        <span className="text-[#9B8CFF]">{headingHighlight}</span>
        {parts[1]}
      </h2>
    );
  };

  const ContentSection = () => (
    <div className="flex flex-col justify-center">
      {renderHeading()}

      {subheading && (
        <p className="text-lg text-gray-700 mb-8">
          {subheading}
        </p>
      )}

      {buttons.length > 0 && (
        <div className="flex flex-wrap items-center gap-4">
          {buttons.map((button, index) => (
            <NeoButton
              key={index}
              href={button.href}
              onClick={button.onClick}
              variant={button.variant || (index === 0 ? "primary" : "secondary")}
              size={button.size || "lg"}
              icon={index === 0 ? <ArrowRightIcon className="w-5 h-5" /> : undefined}
            >
              {button.label}
            </NeoButton>
          ))}
        </div>
      )}
    </div>
  );

  const ImageSection = () => (
    <div className="relative">
      <div className="border-[4px] border-black shadow-[8px_8px_0_0_#000] overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover min-h-[350px] max-h-[500px]"
        />
      </div>
      {/* Decorative elements */}
      <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFE566] border-[3px] border-black rotate-12 z-[-1]" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#FF6B6B] border-[3px] border-black -rotate-6 z-[-1]" />
    </div>
  );

  return (
    <section
      className={`relative overflow-hidden ${removeTopSpacing ? "pt-0" : "py-16 md:py-24"} ${removeBottomSpacing ? "pb-0" : ""}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {imageOnLeft ? (
            <>
              <ImageSection />
              <ContentSection />
            </>
          ) : (
            <>
              <ContentSection />
              <ImageSection />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CTA BANNER - Neobrutalist
// ============================================================================

export interface CTABannerProps {
  heading?: string;
  button?: BaseButtonConfig;
  backgroundColor?: "black" | "violet" | "coral" | "cyan";
  // Sanity field names
  text?: string;
  buttonText?: string;
  buttonLink?: string;
}

export function CTABanner({
  heading,
  button,
  backgroundColor = "black",
  text,
  buttonText,
  buttonLink,
}: CTABannerProps) {
  const displayHeading = heading || text || "";
  const displayButton = button || {
    label: buttonText || "Learn More",
    href: buttonLink,
  };

  const bgColorMap: Record<string, string> = {
    black: "#000000",
    violet: "#9B8CFF",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
  };

  const bgColor = bgColorMap[backgroundColor] || "#000000";
  const isLight = ["cyan"].includes(backgroundColor);

  return (
    <section
      className="relative overflow-hidden border-y-[4px] border-black"
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-8 md:py-10">
          <h2 className={`font-black text-xl md:text-2xl uppercase tracking-wide text-center md:text-left flex-1 ${isLight ? "text-black" : "text-white"}`}>
            {displayHeading}
          </h2>

          {displayButton.label && (
            <div className="flex-shrink-0">
              <NeoButton
                href={displayButton.href}
                onClick={displayButton.onClick}
                variant={isLight ? "ghost" : "primary"}
                size="md"
                icon={<ArrowRightIcon className="w-4 h-4" />}
              >
                {displayButton.label}
              </NeoButton>
            </div>
          )}
        </div>
      </div>

      {/* Decorative stripe pattern */}
      <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20 hidden md:block" style={{
        backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 12px)",
        color: isLight ? "#000" : "#fff",
      }} />
    </section>
  );
}

// ============================================================================
// CTA STATS - Neobrutalist
// ============================================================================

export interface StatItem {
  value: string;
  label: string;
}

export interface CTAStatsProps extends BaseSpacing {
  stats: StatItem[];
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  buttons?: BaseButtonConfig[];
  backgroundColor?: BackgroundColor;
}

export function CTAStats({
  stats,
  heading,
  headingHighlight,
  subheading,
  buttons = [],
  backgroundColor = "white",
  removeTopSpacing = false,
  removeBottomSpacing = false,
}: CTAStatsProps) {
  const bgColor = getBackgroundColor(backgroundColor);

  const renderHeading = () => {
    if (!headingHighlight || !heading.includes(headingHighlight)) {
      return <h2 className="font-black text-3xl md:text-4xl uppercase tracking-tight mb-6">{heading}</h2>;
    }

    const parts = heading.split(headingHighlight);
    return (
      <h2 className="font-black text-3xl md:text-4xl uppercase tracking-tight mb-6">
        {parts[0]}
        <span className="text-[#00D4FF]">{headingHighlight}</span>
        {parts[1]}
      </h2>
    );
  };

  return (
    <section
      className={`relative overflow-hidden ${removeTopSpacing ? "pt-0" : "py-16 md:py-24"} ${removeBottomSpacing ? "pb-0" : ""}`}
      style={{ backgroundColor: bgColor }}
    >
      <div className="container">
        <div className="max-w-5xl mx-auto">
          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
            {stats.map((stat, index) => {
              const colors = ["#FFE566", "#FF6B6B", "#00D4FF", "#9B8CFF"];
              const bgColor = colors[index % colors.length];
              return (
                <div
                  key={index}
                  className="text-center p-6 border-[3px] border-black shadow-[4px_4px_0_0_#000] bg-white"
                >
                  <div
                    className="font-black text-3xl md:text-4xl mb-2"
                    style={{ color: bgColor }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm font-bold uppercase tracking-wider text-gray-600">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Content */}
          <div className="text-center">
            {renderHeading()}

            {subheading && (
              <p className="text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
                {subheading}
              </p>
            )}

            {buttons.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-4">
                {buttons.map((button, index) => (
                  <NeoButton
                    key={index}
                    href={button.href}
                    onClick={button.onClick}
                    variant={button.variant || (index === 0 ? "primary" : "secondary")}
                    size={button.size || "lg"}
                    icon={index === 0 ? <ArrowRightIcon className="w-5 h-5" /> : undefined}
                  >
                    {button.label}
                  </NeoButton>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// CTA CARD - New Neobrutalist Component
// Compact CTA in a bordered card format
// ============================================================================

export interface CTACardProps {
  heading: string;
  subheading?: string;
  button?: BaseButtonConfig;
  accentColor?: "yellow" | "coral" | "cyan" | "violet";
}

export function CTACard({
  heading,
  subheading,
  button,
  accentColor = "yellow",
}: CTACardProps) {
  const colorMap: Record<string, string> = {
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
  };
  const color = colorMap[accentColor];

  return (
    <div className="bg-white border-[4px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden">
      {/* Accent bar */}
      <div className="h-2" style={{ backgroundColor: color }} />

      <div className="p-6 md:p-8">
        <h3 className="font-black text-xl md:text-2xl uppercase tracking-tight mb-3">
          {heading}
        </h3>

        {subheading && (
          <p className="text-gray-600 mb-6">
            {subheading}
          </p>
        )}

        {button && (
          <NeoButton
            href={button.href}
            onClick={button.onClick}
            variant={button.variant || "primary"}
            size="md"
            icon={<ArrowRightIcon className="w-4 h-4" />}
          >
            {button.label}
          </NeoButton>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

export default {
  Default: CTADefault,
  Newsletter: CTANewsletter,
  Split: CTASplit,
  Banner: CTABanner,
  Stats: CTAStats,
  Card: CTACard,
};
