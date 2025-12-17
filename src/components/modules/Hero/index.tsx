"use client";

import { useState, useEffect, type ReactNode, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, CheckIcon, PlayIcon } from "@/components/icons";

// ═══════════════════════════════════════════════════════════════════════════
// NEOBRUTALIST HERO COMPONENTS
// Bold borders, hard shadows, high-contrast colors, playful geometric shapes
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Renders a heading with optional highlighted text in neobrutalist style.
 * Uses accent colors (yellow, coral, cyan) for highlights.
 */
function renderHeadingWithHighlight(heading: string, highlightText?: string, highlightColor?: string): ReactNode {
  if (!highlightText) return heading;

  const colorMap: Record<string, string> = {
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
  };
  const color = colorMap[highlightColor || "yellow"] || highlightColor || "#FFE566";

  // Pattern 1: highlightText is within heading - split and highlight
  if (heading.includes(highlightText)) {
    const parts = heading.split(highlightText);
    return (
      <>
        {parts[0]}
        <span style={{ color }}>{highlightText}</span>
        {parts[1]}
      </>
    );
  }

  // Pattern 2: highlightText is separate - concatenate with highlight
  return (
    <>
      {heading}{heading && highlightText ? " " : ""}
      <span style={{ color }}>{highlightText}</span>
    </>
  );
}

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
    <button onClick={onClick} className={classes}>
      {children}
      {icon}
    </button>
  );
}

// Neobrutalist Badge Component
function NeoBadge({
  children,
  variant = "default",
}: {
  children: ReactNode;
  variant?: "default" | "gradient" | "success" | "new";
}) {
  const variantClasses = {
    default: "bg-white text-black border-2 border-black",
    gradient: "bg-[#9B8CFF] text-white border-2 border-black",
    success: "bg-[#00D4FF] text-black border-2 border-black",
    new: "bg-[#FF6B6B] text-white border-2 border-black",
  };

  return (
    <span className={`inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0_0_#000] ${variantClasses[variant]}`}>
      {children}
    </span>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SHARED TYPES
// ═══════════════════════════════════════════════════════════════════════════

interface CTAButton {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  icon?: ReactNode;
}

interface Company {
  name: string;
  logo: string;
  width?: number;
  height?: number;
}

// Sanity button structure
interface SanityButton {
  text?: string;
  link?: string;
  variant?: "primary" | "secondary" | "outline";
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO DEFAULT - Neobrutalist
// ═══════════════════════════════════════════════════════════════════════════

export interface HeroDefaultProps {
  badge?: {
    text: string;
    variant?: "default" | "gradient" | "success" | "new";
  };
  heading?: string;
  headingHighlight?: string;
  headingGradientText?: string;
  highlightColor?: string;
  subheading?: string;
  primaryCTA?: CTAButton;
  secondaryCTA?: CTAButton;
  primaryButton?: SanityButton;
  secondaryButton?: SanityButton;
  backgroundStyle?: "default" | "geometric" | "dots" | "stripes";
  backgroundColor?: string;
  alignment?: "center" | "left";
}

export function HeroDefault({
  badge,
  heading = "",
  headingHighlight,
  headingGradientText,
  highlightColor,
  subheading = "",
  primaryCTA,
  secondaryCTA,
  primaryButton,
  secondaryButton,
  backgroundStyle = "default",
  backgroundColor,
  alignment = "center",
}: HeroDefaultProps) {
  const highlightText = headingGradientText || headingHighlight;
  const primary = primaryCTA || (primaryButton?.text ? {
    label: primaryButton.text,
    href: primaryButton.link,
    variant: primaryButton.variant as CTAButton["variant"],
  } : undefined);
  const secondary = secondaryCTA || (secondaryButton?.text ? {
    label: secondaryButton.text,
    href: secondaryButton.link,
    variant: secondaryButton.variant as CTAButton["variant"],
  } : undefined);
  const isCenter = alignment === "center";

  // Background color mapping
  const bgColorMap: Record<string, string> = {
    default: "#F5F5F5",
    white: "#FFFFFF",
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
    cream: "#FFF9F0",
  };
  const bgColor = bgColorMap[backgroundColor || "default"] || backgroundColor || "#F5F5F5";

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      {/* Geometric Background Elements */}
      {backgroundStyle === "geometric" && (
        <>
          <div className="absolute top-10 left-10 w-20 h-20 bg-[#FFE566] border-[3px] border-black rotate-12" />
          <div className="absolute bottom-20 right-20 w-32 h-32 bg-[#FF6B6B] border-[3px] border-black -rotate-6" />
          <div className="absolute top-1/3 right-10 w-16 h-16 bg-[#00D4FF] border-[3px] border-black rotate-45" />
        </>
      )}
      {backgroundStyle === "dots" && (
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: "radial-gradient(circle, #000 2px, transparent 2px)",
          backgroundSize: "24px 24px",
        }} />
      )}
      {backgroundStyle === "stripes" && (
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 20px)",
        }} />
      )}

      {/* Content */}
      <div className="container relative z-10">
        <div className={`max-w-5xl ${isCenter ? "mx-auto text-center" : ""}`}>
          {badge && (
            <div className={`mb-6 ${isCenter ? "flex justify-center" : ""}`}>
              <NeoBadge variant={badge.variant}>{badge.text}</NeoBadge>
            </div>
          )}

          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 uppercase tracking-tight">
            {renderHeadingWithHighlight(heading, highlightText, highlightColor)}
          </h1>

          <p className={`text-lg md:text-xl text-gray-700 mb-10 max-w-3xl ${isCenter ? "mx-auto" : ""}`}>
            {subheading}
          </p>

          <div className={`flex flex-wrap gap-4 ${isCenter ? "justify-center" : ""}`}>
            {primary && (
              <NeoButton
                href={primary.href}
                onClick={primary.onClick}
                variant={primary.variant || "primary"}
                size="lg"
                icon={primary.icon || <ArrowRightIcon className="w-5 h-5" />}
              >
                {primary.label}
              </NeoButton>
            )}
            {secondary && (
              <NeoButton
                href={secondary.href}
                onClick={secondary.onClick}
                variant={secondary.variant || "secondary"}
                size="lg"
                icon={secondary.icon}
              >
                {secondary.label}
              </NeoButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO CENTERED - Neobrutalist
// ═══════════════════════════════════════════════════════════════════════════

export interface HeroCenteredProps {
  badge?: {
    text: string;
    variant?: "default" | "gradient" | "success" | "new";
  };
  heading?: string;
  headingHighlight?: string;
  headingGradientText?: string;
  highlightColor?: string;
  subheading?: string;
  buttons?: (CTAButton | SanityButton)[];
  companies?: Company[];
  companiesHeading?: string;
  trustedByText?: string;
  trustedByLogos?: Array<{ asset?: any; alt?: string; companyName?: string }>;
  backgroundColor?: string;
}

export function HeroCentered({
  badge,
  heading = "",
  headingHighlight,
  headingGradientText,
  highlightColor,
  subheading = "",
  buttons,
  companies,
  companiesHeading = "Trusted by leading companies",
  trustedByText,
  trustedByLogos,
  backgroundColor,
}: HeroCenteredProps) {
  const safeButtons = buttons ?? [];
  const safeCompanies = companies ?? [];
  const safeLogos = trustedByLogos ?? [];
  const highlightText = headingGradientText || headingHighlight;
  const displayCompaniesHeading = trustedByText || companiesHeading;

  const mappedButtons: CTAButton[] = safeButtons.map((btn) => {
    if ('label' in btn) return btn as CTAButton;
    const sanityBtn = btn as SanityButton;
    return {
      label: sanityBtn.text || "",
      href: sanityBtn.link,
      variant: sanityBtn.variant as CTAButton["variant"],
    };
  }).filter(btn => btn.label);

  const bgColorMap: Record<string, string> = {
    default: "#F5F5F5",
    white: "#FFFFFF",
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
    cream: "#FFF9F0",
  };
  const bgColor = bgColorMap[backgroundColor || "cream"] || backgroundColor || "#FFF9F0";

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      {/* Decorative Elements */}
      <div className="absolute top-20 left-[10%] w-8 h-8 bg-[#FF6B6B] border-2 border-black rotate-45" />
      <div className="absolute bottom-20 right-[15%] w-12 h-12 bg-[#00D4FF] border-2 border-black" />
      <div className="absolute top-1/2 left-[5%] w-6 h-6 bg-[#FFE566] border-2 border-black rotate-12" />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {badge && (
            <div className="flex justify-center mb-6">
              <NeoBadge variant={badge.variant}>{badge.text}</NeoBadge>
            </div>
          )}

          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 uppercase tracking-tight">
            {renderHeadingWithHighlight(heading, highlightText, highlightColor)}
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            {subheading}
          </p>

          {mappedButtons.length > 0 && (
            <div className="flex flex-wrap gap-4 justify-center mb-16">
              {mappedButtons.map((button, index) => (
                <NeoButton
                  key={index}
                  href={button.href}
                  onClick={button.onClick}
                  variant={button.variant || (index === 0 ? "primary" : "secondary")}
                  size="lg"
                  icon={button.icon || (index === 0 ? <ArrowRightIcon className="w-5 h-5" /> : undefined)}
                >
                  {button.label}
                </NeoButton>
              ))}
            </div>
          )}

          {/* Logo Cloud - Neobrutalist */}
          {(safeCompanies.length > 0 || safeLogos.length > 0) && (
            <div className="pt-12 border-t-[3px] border-black">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-600 mb-8">
                {displayCompaniesHeading}
              </p>
              <div className="flex flex-wrap justify-center items-center gap-8">
                {safeCompanies.map((company, index) => (
                  <div key={index} className="p-3 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={company.width || 100}
                      height={company.height || 32}
                      className="grayscale hover:grayscale-0 transition-all"
                    />
                  </div>
                ))}
                {safeLogos.filter(logo => logo.asset?.url).map((logo, index) => (
                  <div key={`sanity-${index}`} className="p-3 bg-white border-2 border-black shadow-[2px_2px_0_0_#000]">
                    <Image
                      src={logo.asset.url}
                      alt={logo.alt || logo.companyName || "Company logo"}
                      width={100}
                      height={32}
                      className="grayscale hover:grayscale-0 transition-all"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO SPLIT - Neobrutalist
// ═══════════════════════════════════════════════════════════════════════════

export interface HeroSplitProps {
  badge?: {
    text: string;
    variant?: "default" | "gradient" | "success" | "new";
  };
  heading?: string;
  headingHighlight?: string;
  headingGradientText?: string;
  highlightColor?: string;
  subheading?: string;
  features?: Array<{
    icon?: ReactNode | string;
    text: string;
  }>;
  buttons?: (CTAButton | SanityButton)[];
  primaryCTA?: CTAButton;
  secondaryCTA?: CTAButton;
  primaryButton?: SanityButton;
  secondaryButton?: SanityButton;
  image?: {
    src?: string;
    alt?: string;
    asset?: any;
    width?: number;
    height?: number;
  };
  imagePosition?: "left" | "right";
  backgroundColor?: string;
}

export function HeroSplit({
  badge,
  heading = "",
  headingHighlight,
  headingGradientText,
  highlightColor,
  subheading = "",
  features = [],
  buttons = [],
  primaryCTA,
  secondaryCTA,
  primaryButton,
  secondaryButton,
  image,
  imagePosition = "right",
  backgroundColor,
}: HeroSplitProps) {
  const highlightText = headingGradientText || headingHighlight;

  let primary = primaryCTA || (primaryButton?.text ? {
    label: primaryButton.text,
    href: primaryButton.link,
    variant: primaryButton.variant as CTAButton["variant"],
  } : undefined);
  let secondary = secondaryCTA || (secondaryButton?.text ? {
    label: secondaryButton.text,
    href: secondaryButton.link,
    variant: secondaryButton.variant as CTAButton["variant"],
  } : undefined);

  if (buttons.length > 0 && !primary) {
    const mappedButtons = buttons.map((btn) => {
      if ('label' in btn) return btn as CTAButton;
      const sanityBtn = btn as SanityButton;
      return {
        label: sanityBtn.text || "",
        href: sanityBtn.link,
        variant: sanityBtn.variant as CTAButton["variant"],
      };
    }).filter(btn => btn.label);
    primary = mappedButtons[0];
    secondary = mappedButtons[1];
  }

  const imageOnLeft = imagePosition === "left";

  const bgColorMap: Record<string, string> = {
    default: "#F5F5F5",
    white: "#FFFFFF",
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
    cream: "#FFF9F0",
  };
  const bgColor = bgColorMap[backgroundColor || "default"] || backgroundColor || "#F5F5F5";

  return (
    <section className="py-16 md:py-24 relative overflow-hidden" style={{ backgroundColor: bgColor }}>
      <div className="container">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center`}>
          {/* Content Side */}
          <div className={imageOnLeft ? "lg:order-2" : ""}>
            {badge && (
              <div className="mb-6">
                <NeoBadge variant={badge.variant}>{badge.text}</NeoBadge>
              </div>
            )}

            <h1 className="font-black text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 uppercase tracking-tight">
              {renderHeadingWithHighlight(heading, highlightText, highlightColor)}
            </h1>

            <p className="text-lg text-gray-700 mb-8">
              {subheading}
            </p>

            {features.length > 0 && (
              <ul className="space-y-4 mb-10">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 bg-[#00D4FF] border-2 border-black flex items-center justify-center text-black font-bold shadow-[2px_2px_0_0_#000]">
                      {feature.icon || <CheckIcon className="w-4 h-4" />}
                    </span>
                    <span className="text-black font-medium text-lg pt-0.5">
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-4">
              {primary && (
                <NeoButton
                  href={primary.href}
                  onClick={primary.onClick}
                  variant={primary.variant || "primary"}
                  size="lg"
                  icon={primary.icon || <ArrowRightIcon className="w-5 h-5" />}
                >
                  {primary.label}
                </NeoButton>
              )}
              {secondary && (
                <NeoButton
                  href={secondary.href}
                  onClick={secondary.onClick}
                  variant={secondary.variant || "secondary"}
                  size="lg"
                  icon={secondary.icon}
                >
                  {secondary.label}
                </NeoButton>
              )}
            </div>
          </div>

          {/* Image Side - Neobrutalist Frame */}
          {image && (image.src || image.asset) && (
            <div className={`relative ${imageOnLeft ? "lg:order-1" : ""}`}>
              <div className="relative border-[4px] border-black shadow-[8px_8px_0_0_#000] overflow-hidden bg-white">
                <Image
                  src={image.src || (image.asset?.url) || ""}
                  alt={image.alt || ""}
                  width={image.width || 800}
                  height={image.height || 600}
                  className="w-full h-auto"
                  priority
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFE566] border-[3px] border-black rotate-12 z-[-1]" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#FF6B6B] border-[3px] border-black -rotate-6 z-[-1]" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO VIDEO - Neobrutalist
// ═══════════════════════════════════════════════════════════════════════════

export interface HeroVideoProps {
  badge?: {
    text: string;
    variant?: "default" | "gradient" | "success" | "new";
  };
  heading?: string;
  headingHighlight?: string;
  headingGradientText?: string;
  highlightColor?: string;
  subheading?: string;
  primaryCTA?: CTAButton;
  secondaryCTA?: CTAButton;
  buttons?: (CTAButton | SanityButton)[];
  video?: {
    src: string;
    poster?: string;
    autoplay?: boolean;
    loop?: boolean;
    muted?: boolean;
  };
  videoUrl?: string;
  videoPoster?: { asset?: any; alt?: string };
  overlay?: boolean;
  overlayOpacity?: number;
}

export function HeroVideo({
  badge,
  heading = "",
  headingHighlight,
  headingGradientText,
  highlightColor,
  subheading = "",
  primaryCTA,
  secondaryCTA,
  buttons = [],
  video,
  videoUrl,
  videoPoster,
  overlay = true,
  overlayOpacity = 0.5,
}: HeroVideoProps) {
  const highlightText = headingGradientText || headingHighlight;
  const videoSrc = video?.src || videoUrl || "";
  const videoPosterUrl = video?.poster || videoPoster?.asset?.url || "";
  const showOverlay = overlay !== false;

  let primary = primaryCTA;
  let secondary = secondaryCTA;

  if (buttons.length > 0 && !primary) {
    const mappedButtons = buttons.map((btn) => {
      if ('label' in btn) return btn as CTAButton;
      const sanityBtn = btn as SanityButton;
      return {
        label: sanityBtn.text || "",
        href: sanityBtn.link,
        variant: sanityBtn.variant as CTAButton["variant"],
      };
    }).filter(btn => btn.label);
    primary = mappedButtons[0];
    secondary = mappedButtons[1];
  }

  return (
    <section className="min-h-[80vh] flex items-center relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        {videoSrc && (
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={videoSrc}
            poster={videoPosterUrl || undefined}
            autoPlay={video?.autoplay !== false}
            loop={video?.loop !== false}
            muted={video?.muted !== false}
            playsInline
          />
        )}
        {showOverlay && (
          <div className="absolute inset-0 bg-black" style={{ opacity: overlayOpacity }} />
        )}
      </div>

      {/* Content */}
      <div className="container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center">
          {badge && (
            <div className="flex justify-center mb-6">
              <span className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[3px] border-black shadow-[3px_3px_0_0_#000]">
                {badge.text}
              </span>
            </div>
          )}

          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 uppercase tracking-tight text-white">
            {renderHeadingWithHighlight(heading, highlightText, highlightColor)}
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
            {subheading}
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            {primary && (
              <NeoButton
                href={primary.href}
                onClick={primary.onClick}
                variant="primary"
                size="lg"
                icon={primary.icon || <ArrowRightIcon className="w-5 h-5" />}
              >
                {primary.label}
              </NeoButton>
            )}
            {secondary && (
              <NeoButton
                href={secondary.href}
                onClick={secondary.onClick}
                variant="outline"
                size="lg"
                icon={secondary.icon || <PlayIcon className="w-5 h-5" />}
              >
                {secondary.label}
              </NeoButton>
            )}
          </div>
        </div>
      </div>

      {/* Border Frame */}
      <div className="absolute inset-4 border-[3px] border-white/30 pointer-events-none" />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO MINIMAL - Neobrutalist
// ═══════════════════════════════════════════════════════════════════════════

export interface HeroMinimalProps {
  announcement?: {
    text: string;
    link?: string | {
      label: string;
      href: string;
    };
  };
  heading?: string;
  headingHighlight?: string;
  headingGradientText?: string;
  highlightColor?: string;
  subheading?: string;
  cta?: CTAButton;
  singleButton?: SanityButton;
  backgroundColor?: string;
}

export function HeroMinimal({
  announcement,
  heading = "",
  headingHighlight,
  headingGradientText,
  highlightColor,
  subheading = "",
  cta,
  singleButton,
  backgroundColor,
}: HeroMinimalProps) {
  const highlightText = headingGradientText || headingHighlight;

  const ctaButton = cta || (singleButton?.text ? {
    label: singleButton.text,
    href: singleButton.link,
    variant: singleButton.variant as CTAButton["variant"],
  } : undefined);

  const announcementLink = announcement?.link
    ? (typeof announcement.link === 'string'
        ? { label: "Learn more", href: announcement.link }
        : announcement.link)
    : undefined;

  const bgColorMap: Record<string, string> = {
    default: "#F5F5F5",
    white: "#FFFFFF",
    yellow: "#FFE566",
    coral: "#FF6B6B",
    cyan: "#00D4FF",
    violet: "#9B8CFF",
    cream: "#FFF9F0",
  };
  const bgColor = bgColorMap[backgroundColor || "white"] || backgroundColor || "#FFFFFF";

  return (
    <section className="py-20 md:py-28 relative" style={{ backgroundColor: bgColor }}>
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          {announcement && (
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white border-[3px] border-black shadow-[3px_3px_0_0_#000]">
                <span className="text-sm font-bold text-black">
                  {announcement.text}
                </span>
                {announcementLink && (
                  <>
                    <span className="w-[2px] h-4 bg-black" />
                    <Link
                      href={announcementLink.href}
                      className="text-sm font-bold text-[#9B8CFF] hover:text-[#FF6B6B] transition-colors inline-flex items-center gap-1"
                    >
                      {announcementLink.label}
                      <ArrowRightIcon className="w-3 h-3" />
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}

          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight mb-6 uppercase tracking-tight">
            {renderHeadingWithHighlight(heading, highlightText, highlightColor)}
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
            {subheading}
          </p>

          {ctaButton && (
            <div className="flex justify-center">
              <NeoButton
                href={ctaButton.href}
                onClick={ctaButton.onClick}
                variant={ctaButton.variant || "primary"}
                size="lg"
                icon={ctaButton.icon || <ArrowRightIcon className="w-5 h-5" />}
              >
                {ctaButton.label}
              </NeoButton>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO TABBED SLIDER - New Neobrutalist Component
// Matches the Figma design with tabbed content and split image layout
// ═══════════════════════════════════════════════════════════════════════════

interface TabSlide {
  id: string;
  label: string;
  badge?: string;
  heading: string;
  headingHighlight?: string;
  subheading?: string;
  cta?: {
    label: string;
    href: string;
  };
  image?: {
    src?: string;
    alt?: string;
    asset?: any;
  };
  backgroundColor?: string;
  accentColor?: string;
}

export interface HeroTabbedSliderProps {
  tabs: TabSlide[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
  backgroundColor?: string;
}

export function HeroTabbedSlider({
  tabs = [],
  autoPlay = true,
  autoPlayInterval = 5000,
  backgroundColor = "#FFF9F0",
}: HeroTabbedSliderProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying || tabs.length <= 1) return;

    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % tabs.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [isPlaying, tabs.length, autoPlayInterval]);

  if (tabs.length === 0) {
    return (
      <section className="py-20 bg-[#F5F5F5]">
        <div className="container text-center">
          <p className="font-bold text-xl text-gray-600">No slides configured</p>
        </div>
      </section>
    );
  }

  const currentSlide = tabs[activeTab];
  const slideAccentColor = currentSlide.accentColor || "#1E40AF";
  const slideBgColor = currentSlide.backgroundColor || backgroundColor;

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: slideBgColor }}>
      {/* Decorative dots on right */}
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 flex flex-col justify-center gap-2 pr-4">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full ml-auto"
            style={{
              backgroundColor: i % 3 === 0 ? "#FF6B6B" : i % 3 === 1 ? "#FFE566" : "#9B8CFF",
              marginRight: `${(i % 4) * 8}px`,
            }}
          />
        ))}
      </div>

      <div className="container py-6 relative z-10">
        {/* Tab Navigation */}
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-8 flex-wrap">
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(index);
                setIsPlaying(false);
              }}
              className={`px-4 py-2 text-xs md:text-sm font-bold uppercase tracking-wider border-[3px] border-black transition-all ${
                activeTab === index
                  ? "bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]"
                  : "bg-white text-black shadow-[3px_3px_0_0_#000] hover:bg-[#FFE566] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_0_#000]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Slide Content */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch min-h-[400px]">
          {/* Text Content - Blue Box */}
          <div
            className="p-8 md:p-12 flex flex-col justify-center border-[4px] border-black shadow-[6px_6px_0_0_#000]"
            style={{ backgroundColor: slideAccentColor }}
          >
            {currentSlide.badge && (
              <span className="inline-block self-start px-4 py-1 text-xs font-bold uppercase tracking-wider bg-white text-black border-2 border-black shadow-[2px_2px_0_0_#000] mb-4">
                {currentSlide.badge}
              </span>
            )}

            <h2 className="font-black text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-4 uppercase">
              {currentSlide.headingHighlight ? (
                <>
                  <span className="text-[#FFE566]">{currentSlide.headingHighlight}</span>
                  <br />
                </>
              ) : null}
              {currentSlide.heading}
            </h2>

            {currentSlide.subheading && (
              <p className="text-white/90 text-lg mb-6">
                {currentSlide.subheading}
              </p>
            )}

            {currentSlide.cta && (
              <Link
                href={currentSlide.cta.href}
                className="inline-flex items-center gap-2 self-start bg-[#FFE566] text-black font-bold uppercase tracking-wider px-6 py-3 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all"
              >
                {currentSlide.cta.label}
                <ArrowRightIcon className="w-5 h-5" />
              </Link>
            )}
          </div>

          {/* Image */}
          <div className="relative border-[4px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden bg-[#FF6B6B]">
            {currentSlide.image && (currentSlide.image.src || currentSlide.image.asset?.url) ? (
              <Image
                src={currentSlide.image.src || currentSlide.image.asset?.url || ""}
                alt={currentSlide.image.alt || currentSlide.heading}
                fill
                className="object-cover object-center"
                priority={activeTab === 0}
              />
            ) : (
              <div className="w-full h-full min-h-[300px] flex items-center justify-center">
                <span className="font-black text-4xl text-white/50 uppercase">Image</span>
              </div>
            )}
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="flex items-center justify-center gap-3 mt-8">
          {tabs.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveTab(index);
                setIsPlaying(false);
              }}
              className={`w-3 h-3 border-2 border-black transition-all ${
                activeTab === index ? "bg-black" : "bg-white hover:bg-[#FFE566]"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
          {autoPlay && (
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="ml-4 w-8 h-8 flex items-center justify-center border-2 border-black bg-white shadow-[2px_2px_0_0_#000] hover:bg-[#FFE566] transition-all"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg width="12" height="12" fill="currentColor">
                  <rect x="1" y="1" width="4" height="10" />
                  <rect x="7" y="1" width="4" height="10" />
                </svg>
              ) : (
                <svg width="12" height="12" fill="currentColor">
                  <path d="M2 1v10l8-5z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default {
  HeroDefault,
  HeroCentered,
  HeroSplit,
  HeroVideo,
  HeroMinimal,
  HeroTabbedSlider,
};
