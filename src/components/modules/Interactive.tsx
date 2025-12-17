"use client";

import { useState, useCallback, useRef } from "react";
import { PortableText } from "@portabletext/react";
import { ChevronRightIcon } from "@/components/icons";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

// ============================================================================
// NEOBRUTALISM COLOR PALETTE
// ============================================================================

const colors = {
  yellow: "#FFE566",
  coral: "#FF6B6B",
  violet: "#9B8CFF",
  cyan: "#00D4FF",
  cream: "#FFF9F0",
  gray: "#F5F5F5",
};

const accentColors = [colors.yellow, colors.coral, colors.violet, colors.cyan];

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface PortableTextBlock {
  _type: string;
  children?: any[];
  [key: string]: any;
}

interface SanityImage {
  asset: {
    _ref: string;
    _type: string;
  };
  alt?: string;
  hotspot?: any;
}

interface TabItem {
  _key?: string;
  label: string;
  icon?: string;
  content?: PortableTextBlock[];
  image?: SanityImage;
}

interface AccordionItem {
  title: string;
  content?: PortableTextBlock[];
  defaultOpen?: boolean;
}

interface StepItem {
  title: string;
  description?: string;
  icon?: string;
  image?: SanityImage;
}

interface TimelineEvent {
  date: string;
  title: string;
  description?: string;
  image?: SanityImage;
  link?: {
    url: string;
    label: string;
  };
}

export interface TabsProps {
  title?: string;
  subtitle?: string;
  tabs: TabItem[];
  variant?: "default" | "pills" | "underline" | "vertical";
  defaultTab?: number;
  backgroundColor?: string;
  className?: string;
}

export interface AccordionProps {
  title?: string;
  subtitle?: string;
  items: AccordionItem[];
  allowMultiple?: boolean;
  variant?: "default" | "bordered" | "separated";
  backgroundColor?: string;
  className?: string;
}

export interface StepsProps {
  title?: string;
  subtitle?: string;
  steps: StepItem[];
  variant?: "numbered" | "icons" | "timeline" | "cards";
  orientation?: "horizontal" | "vertical";
  backgroundColor?: string;
  className?: string;
}

export interface TimelineProps {
  title?: string;
  subtitle?: string;
  events?: TimelineEvent[];
  badge?: string;
  heading?: string;
  headingHighlight?: string;
  subheading?: string;
  items?: TimelineEvent[];
  spacing?: string;
  variant?: "default" | "alternating" | "compact";
  orientation?: "vertical" | "horizontal";
  backgroundColor?: string;
  className?: string;
}

// ============================================================================
// SHARED COMPONENTS
// ============================================================================

const SectionHeader = ({
  title,
  subtitle,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  className?: string;
}) => {
  if (!title && !subtitle) return null;

  return (
    <div className={`text-center mb-12 ${className}`}>
      {title && (
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
          {title}
        </h2>
      )}
      {subtitle && <p className="text-lg text-gray-700">{subtitle}</p>}
    </div>
  );
};

// PortableText components for rendering rich content
const portableTextComponents = {
  block: {
    normal: ({ children }: any) => (
      <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-bold text-black mt-6 mb-3">{children}</h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="text-lg font-bold text-black mt-4 mb-2">{children}</h4>
    ),
  },
  marks: {
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        className="text-black font-bold underline decoration-[3px] decoration-[#FFE566] underline-offset-2 hover:decoration-[#FF6B6B] transition-colors"
        target={value.blank ? "_blank" : undefined}
        rel={value.blank ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    strong: ({ children }: any) => (
      <strong className="font-bold text-black">{children}</strong>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="space-y-2 mb-4 text-gray-700">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700">{children}</ol>
    ),
  },
};

// Simple icon renderer
const renderIcon = (iconName?: string, index: number = 0) => {
  if (!iconName) return null;
  const color = accentColors[index % accentColors.length];

  return (
    <div
      className="w-8 h-8 border-[2px] border-black flex items-center justify-center text-sm font-bold text-black"
      style={{ backgroundColor: color }}
    >
      {iconName.charAt(0).toUpperCase()}
    </div>
  );
};

const getBackgroundStyle = (backgroundColor?: string): string => {
  switch (backgroundColor) {
    case "muted":
    case "secondary":
      return colors.cream;
    case "accent":
    case "tertiary":
      return colors.yellow;
    case "white":
      return "#FFFFFF";
    default:
      return colors.gray;
  }
};

// ============================================================================
// TABS COMPONENT
// ============================================================================

export function Tabs({
  title,
  subtitle,
  tabs,
  variant = "default",
  defaultTab = 0,
  backgroundColor,
  className = "",
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isVertical = variant === "vertical";

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const isHorizontalNav = !isVertical;
      const prevKey = isHorizontalNav ? "ArrowLeft" : "ArrowUp";
      const nextKey = isHorizontalNav ? "ArrowRight" : "ArrowDown";

      if (e.key === nextKey) {
        e.preventDefault();
        const nextIndex = (activeTab + 1) % tabs.length;
        setActiveTab(nextIndex);
        tabRefs.current[nextIndex]?.focus();
      } else if (e.key === prevKey) {
        e.preventDefault();
        const prevIndex = (activeTab - 1 + tabs.length) % tabs.length;
        setActiveTab(prevIndex);
        tabRefs.current[prevIndex]?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        setActiveTab(0);
        tabRefs.current[0]?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        const lastIndex = tabs.length - 1;
        setActiveTab(lastIndex);
        tabRefs.current[lastIndex]?.focus();
      }
    },
    [activeTab, tabs.length, isVertical]
  );

  const getTabButtonClass = (index: number) => {
    const isActive = activeTab === index;
    const baseClass =
      "transition-all duration-200 font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2";

    switch (variant) {
      case "pills":
        return `${baseClass} px-6 py-3 border-[3px] border-black ${
          isActive
            ? "bg-[#FFE566] text-black shadow-[4px_4px_0_0_#000] translate-x-[-2px] translate-y-[-2px]"
            : "bg-white text-black hover:bg-[#F5F5F5] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000]"
        }`;
      case "underline":
        return `${baseClass} px-4 py-3 border-b-[4px] uppercase tracking-wider text-sm ${
          isActive
            ? "border-black text-black"
            : "border-transparent text-gray-500 hover:text-black hover:border-gray-300"
        }`;
      case "vertical":
        return `${baseClass} px-6 py-4 text-left w-full border-l-[4px] ${
          isActive
            ? "bg-[#FFE566] text-black border-black"
            : "bg-white text-gray-700 border-transparent hover:bg-[#F5F5F5] hover:border-gray-300"
        }`;
      default:
        return `${baseClass} px-6 py-3 border-[3px] border-black uppercase tracking-wider text-sm ${
          isActive
            ? "bg-black text-white"
            : "bg-white text-black hover:bg-[#FFE566]"
        }`;
    }
  };

  const currentTab = tabs[activeTab];

  return (
    <section
      className={`py-16 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={title} subtitle={subtitle} />

        <div
          className={`grid ${isVertical ? "md:grid-cols-[280px_1fr] gap-8" : "gap-8"}`}
        >
          {/* Tab Buttons */}
          <div
            ref={tablistRef}
            className={`flex ${isVertical ? "flex-col bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000]" : "flex-wrap"} ${
              variant === "underline"
                ? "border-b-[3px] border-black"
                : isVertical
                ? ""
                : "gap-2"
            } ${!isVertical ? "justify-center" : ""}`}
            role="tablist"
            aria-orientation={isVertical ? "vertical" : "horizontal"}
            onKeyDown={handleKeyDown}
          >
            {tabs.map((tab, index) => (
              <button
                key={tab._key || index}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                onClick={() => setActiveTab(index)}
                className={getTabButtonClass(index)}
                role="tab"
                aria-selected={activeTab === index}
                aria-controls={`tab-panel-${index}`}
                id={`tab-${index}`}
                tabIndex={activeTab === index ? 0 : -1}
              >
                <span className="flex items-center gap-2">
                  {tab.icon && renderIcon(tab.icon, index)}
                  <span>{tab.label}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div
            id={`tab-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
            className="min-h-[280px] focus:outline-none"
          >
            <div key={activeTab} className="animate-fade-in">
              {currentTab.image && (
                <div className="relative aspect-video mb-6 border-[4px] border-black shadow-[6px_6px_0_0_#000] overflow-hidden">
                  <Image
                    src={urlFor(currentTab.image).width(1200).height(675).url()}
                    alt={currentTab.image.alt || currentTab.label}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {currentTab.content && (
                <div className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] p-6">
                  <PortableText
                    value={currentTab.content}
                    components={portableTextComponents}
                  />
                </div>
              )}

              {!currentTab.image && !currentTab.content && (
                <div className="flex items-center justify-center h-[280px] text-gray-500 border-[3px] border-dashed border-black bg-white">
                  <p className="font-medium">No content for this tab</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// ACCORDION COMPONENT
// ============================================================================

export function Accordion({
  title,
  subtitle,
  items,
  allowMultiple = false,
  variant = "default",
  backgroundColor,
  className = "",
}: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>(() => {
    return items
      .map((item, index) => (item.defaultOpen ? index : -1))
      .filter((index) => index !== -1);
  });

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenIndices((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    } else {
      setOpenIndices((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  const isOpen = (index: number) => openIndices.includes(index);

  return (
    <section
      className={`py-16 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="max-w-3xl mx-auto">
        <SectionHeader title={title} subtitle={subtitle} />

        <div className="space-y-4">
          {items.map((item, index) => {
            const accentColor = accentColors[index % accentColors.length];
            const open = isOpen(index);

            return (
              <div
                key={index}
                className="bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-[#F5F5F5] transition-colors"
                  aria-expanded={open}
                >
                  <span className="text-lg font-bold text-black pr-4">
                    {item.title}
                  </span>
                  <div
                    className={`w-8 h-8 border-[2px] border-black flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${
                      open ? "rotate-180" : ""
                    }`}
                    style={{ backgroundColor: accentColor }}
                  >
                    <svg
                      className="w-5 h-5 text-black"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        strokeWidth={3}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    open ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                  style={{ overflow: "hidden" }}
                >
                  <div className="px-6 pb-6 pt-2 border-t-[2px] border-black">
                    {item.content && (
                      <PortableText
                        value={item.content}
                        components={portableTextComponents}
                      />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// STEPS COMPONENT
// ============================================================================

export function Steps({
  title,
  subtitle,
  steps,
  variant = "numbered",
  orientation = "horizontal",
  backgroundColor,
  className = "",
}: StepsProps) {
  const isHorizontal = orientation === "horizontal";
  const isCards = variant === "cards";

  const renderStepIndicator = (index: number, step: StepItem) => {
    const accentColor = accentColors[index % accentColors.length];

    switch (variant) {
      case "icons":
        return (
          <div
            className="w-14 h-14 border-[3px] border-black flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          >
            {step.icon ? (
              <span className="text-xl font-bold text-black">
                {step.icon.charAt(0).toUpperCase()}
              </span>
            ) : (
              <span className="text-xl font-bold text-black">{index + 1}</span>
            )}
          </div>
        );
      case "timeline":
        return (
          <div className="relative flex-shrink-0">
            <div
              className="w-6 h-6 border-[3px] border-black"
              style={{ backgroundColor: accentColor }}
            />
          </div>
        );
      default:
        return (
          <div
            className="w-14 h-14 border-[3px] border-black flex items-center justify-center text-2xl font-black flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          >
            {index + 1}
          </div>
        );
    }
  };

  const renderConnector = (index: number) => {
    if (index === steps.length - 1) return null;

    return isHorizontal ? (
      <div className="flex-1 h-[4px] bg-black mx-4 mt-5" />
    ) : (
      <div className="w-[4px] h-12 bg-black mx-auto" />
    );
  };

  return (
    <section
      className={`py-16 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={title} subtitle={subtitle} />

        <div
          className={`${
            isHorizontal && !isCards
              ? "flex items-start"
              : isCards
              ? `grid gap-6 ${isHorizontal ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-2xl mx-auto"}`
              : "space-y-8 max-w-2xl mx-auto"
          }`}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              className={`${
                isHorizontal && !isCards ? "flex-1" : ""
              } ${isCards ? "" : "flex items-start gap-4"} ${
                !isHorizontal && !isCards && variant === "timeline"
                  ? "relative pl-10"
                  : ""
              }`}
            >
              {!isHorizontal &&
                !isCards &&
                variant === "timeline" &&
                index !== steps.length - 1 && (
                  <div className="absolute left-[9px] top-6 bottom-0 w-[4px] bg-black" />
                )}

              {isCards ? (
                <div className="bg-white p-6 border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200 h-full">
                  <div className="mb-4">{renderStepIndicator(index, step)}</div>
                  {step.image && (
                    <div className="relative aspect-video mb-4 border-[2px] border-black overflow-hidden">
                      <Image
                        src={urlFor(step.image).width(600).height(400).url()}
                        alt={step.image.alt || step.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-black mb-2">
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className="text-gray-700">{step.description}</p>
                  )}
                </div>
              ) : (
                <>
                  {renderStepIndicator(index, step)}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-black mb-2">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="text-gray-700">{step.description}</p>
                    )}
                    {step.image && (
                      <div className="relative aspect-video mt-4 border-[3px] border-black shadow-[4px_4px_0_0_#000] overflow-hidden">
                        <Image
                          src={urlFor(step.image).width(600).height(400).url()}
                          alt={step.image.alt || step.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                  {isHorizontal && renderConnector(index)}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// TIMELINE COMPONENT
// ============================================================================

export function Timeline({
  title,
  subtitle,
  events,
  heading,
  subheading,
  items,
  variant = "default",
  orientation = "vertical",
  backgroundColor,
  className = "",
}: TimelineProps) {
  const displayTitle = title || heading;
  const displaySubtitle = subtitle || subheading;
  const displayEvents = events || items || [];

  const isVertical = orientation === "vertical";
  const isAlternating = variant === "alternating" && isVertical;
  const isCompact = variant === "compact";

  return (
    <section
      className={`py-16 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader title={displayTitle} subtitle={displaySubtitle} />

        <div
          className={`${
            isVertical
              ? "max-w-4xl mx-auto"
              : "flex overflow-x-auto pb-4 gap-8 -mx-4 px-4"
          }`}
        >
          {isVertical ? (
            <div className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-[17px] md:left-1/2 top-0 bottom-0 w-[4px] bg-black" />

              {displayEvents.map((event, index) => {
                const isLeft = isAlternating && index % 2 === 0;
                const isRight = isAlternating && index % 2 === 1;
                const accentColor = accentColors[index % accentColors.length];

                return (
                  <div
                    key={index}
                    className={`relative mb-12 last:mb-0 ${
                      isAlternating
                        ? `md:flex ${isRight ? "md:flex-row-reverse" : ""}`
                        : "flex items-start"
                    }`}
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute ${
                        isAlternating
                          ? "left-[11px] md:left-1/2 md:-translate-x-1/2"
                          : "left-[11px]"
                      } w-[16px] h-[16px] border-[3px] border-black z-10`}
                      style={{ backgroundColor: accentColor }}
                    />

                    {/* Date badge */}
                    <div
                      className={`${
                        isAlternating
                          ? "ml-12 md:ml-0 md:w-1/2 md:pr-12 mb-4 md:mb-0 md:text-right"
                          : "ml-12"
                      } ${isRight && isAlternating ? "md:pl-12 md:text-left" : ""}`}
                    >
                      <span
                        className={`inline-block px-4 py-2 bg-white border-[2px] border-black text-black text-sm font-bold uppercase tracking-wider ${
                          isCompact ? "mb-2" : "mb-4"
                        }`}
                      >
                        {event.date}
                      </span>
                    </div>

                    {/* Event content */}
                    <div
                      className={`${
                        isAlternating
                          ? "ml-12 md:ml-0 md:w-1/2 md:pl-12"
                          : "ml-12 flex-1"
                      } ${isRight && isAlternating ? "md:pr-12 md:pl-0" : ""}`}
                    >
                      <div
                        className={`${
                          isCompact
                            ? "bg-transparent"
                            : "bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] p-6 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
                        }`}
                      >
                        {event.image && !isCompact && (
                          <div className="relative aspect-video mb-4 border-[2px] border-black overflow-hidden">
                            <Image
                              src={urlFor(event.image).width(800).height(450).url()}
                              alt={event.image.alt || event.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <h3
                          className={`${
                            isCompact ? "text-lg" : "text-xl"
                          } font-bold text-black mb-2`}
                        >
                          {event.title}
                        </h3>
                        {event.description && (
                          <p className="text-gray-700 mb-4">{event.description}</p>
                        )}
                        {event.link && (
                          <a
                            href={event.link.url}
                            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-black hover:text-[#FF6B6B] transition-colors"
                          >
                            {event.link.label}
                            <ChevronRightIcon className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            // Horizontal timeline
            <div className="relative flex items-start gap-8 min-w-max">
              {/* Horizontal timeline line */}
              <div className="absolute top-8 left-0 right-0 h-[4px] bg-black" />

              {displayEvents.map((event, index) => {
                const accentColor = accentColors[index % accentColors.length];

                return (
                  <div key={index} className="relative w-72 flex-shrink-0">
                    {/* Timeline dot */}
                    <div
                      className="absolute top-[24px] left-1/2 -translate-x-1/2 w-[16px] h-[16px] border-[3px] border-black z-10"
                      style={{ backgroundColor: accentColor }}
                    />

                    {/* Date badge */}
                    <div className="text-center mb-16">
                      <span className="inline-block px-4 py-2 bg-white border-[2px] border-black text-black text-sm font-bold uppercase tracking-wider">
                        {event.date}
                      </span>
                    </div>

                    {/* Event content */}
                    <div
                      className={`${
                        isCompact
                          ? "bg-transparent"
                          : "bg-white border-[3px] border-black shadow-[4px_4px_0_0_#000] p-6 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
                      }`}
                    >
                      {event.image && !isCompact && (
                        <div className="relative aspect-video mb-4 border-[2px] border-black overflow-hidden">
                          <Image
                            src={urlFor(event.image).width(600).height(400).url()}
                            alt={event.image.alt || event.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                      <h3
                        className={`${
                          isCompact ? "text-lg" : "text-xl"
                        } font-bold text-black mb-2`}
                      >
                        {event.title}
                      </h3>
                      {event.description && (
                        <p className="text-gray-700 mb-4">{event.description}</p>
                      )}
                      {event.link && (
                        <a
                          href={event.link.url}
                          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-black hover:text-[#FF6B6B] transition-colors"
                        >
                          {event.link.label}
                          <ChevronRightIcon className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

export default {
  Tabs,
  Accordion,
  Steps,
  Timeline,
};
