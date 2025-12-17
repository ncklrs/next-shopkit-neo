"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Image from "next/image";
import { QuoteIcon, CheckIcon, XIcon } from "@/components/icons";

// ═══════════════════════════════════════════════════════════════════════════
// NEOBRUTALISM COLOR PALETTE
// ═══════════════════════════════════════════════════════════════════════════

const colors = {
  yellow: "#FFE566",
  coral: "#FF6B6B",
  violet: "#9B8CFF",
  cyan: "#00D4FF",
  cream: "#FFF9F0",
  gray: "#F5F5F5",
};

const accentColors = [colors.yellow, colors.coral, colors.violet, colors.cyan];

// ═══════════════════════════════════════════════════════════════════════════
// SHARED TYPES
// ═══════════════════════════════════════════════════════════════════════════

interface BaseProps {
  backgroundColor?: "default" | "secondary" | "tertiary" | "white" | "cream" | "yellow";
  className?: string;
}

type PortableTextContent = any;

function getBackgroundStyle(bg: string = "default"): string {
  const bgMap: Record<string, string> = {
    default: colors.gray,
    secondary: colors.cream,
    tertiary: colors.yellow,
    white: "#FFFFFF",
    cream: colors.cream,
    yellow: colors.yellow,
  };
  return bgMap[bg] || bgMap.default;
}

// ═══════════════════════════════════════════════════════════════════════════
// RICH TEXT BLOCK COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

interface RichTextBlockProps extends BaseProps {
  title?: string;
  content: PortableTextContent;
  alignment?: "left" | "center";
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

export function RichTextBlock({
  title,
  content,
  alignment = "left",
  maxWidth = "lg",
  backgroundColor = "default",
  className = "",
}: RichTextBlockProps) {
  const maxWidthMap = {
    sm: "max-w-2xl",
    md: "max-w-3xl",
    lg: "max-w-4xl",
    xl: "max-w-5xl",
    full: "max-w-full",
  };

  const alignmentClasses = alignment === "center" ? "mx-auto text-center" : "";

  const portableTextComponents: PortableTextComponents = {
    block: {
      h1: ({ children }) => (
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-6 mt-12 first:mt-0">
          {children}
        </h1>
      ),
      h2: ({ children }) => (
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-5 mt-10 first:mt-0">
          {children}
        </h2>
      ),
      h3: ({ children }) => (
        <h3 className="text-2xl font-bold text-black mb-4 mt-8 first:mt-0">
          {children}
        </h3>
      ),
      h4: ({ children }) => (
        <h4 className="text-xl font-bold mb-3 mt-6 text-black">
          {children}
        </h4>
      ),
      normal: ({ children }) => (
        <p className="text-lg mb-6 leading-relaxed text-gray-700">
          {children}
        </p>
      ),
      blockquote: ({ children }) => (
        <blockquote className="border-l-[4px] border-black bg-[#FFE566] pl-6 pr-4 py-4 my-8 font-medium text-black">
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="space-y-3 mb-6 pl-6 list-none">
          {children}
        </ul>
      ),
      number: ({ children }) => (
        <ol className="space-y-3 mb-6 pl-6 list-decimal marker:text-black marker:font-bold">
          {children}
        </ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => (
        <li className="text-gray-700 pl-2 flex items-start gap-3">
          <span className="inline-block w-2 h-2 bg-black mt-2.5 flex-shrink-0" />
          <span>{children}</span>
        </li>
      ),
      number: ({ children }) => (
        <li className="text-gray-700 pl-2">{children}</li>
      ),
    },
    marks: {
      strong: ({ children }) => (
        <strong className="font-bold text-black">{children}</strong>
      ),
      em: ({ children }) => <em className="italic">{children}</em>,
      link: ({ children, value }) => (
        <a
          href={value?.href}
          className="text-black font-bold underline decoration-[3px] decoration-[#FFE566] underline-offset-2 hover:decoration-[#FF6B6B] transition-colors"
          target={value?.blank ? "_blank" : undefined}
          rel={value?.blank ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      ),
      code: ({ children }) => (
        <code className="px-2 py-1 bg-white border-[2px] border-black text-sm font-mono text-black">
          {children}
        </code>
      ),
    },
  };

  return (
    <section
      className={`py-20 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className={`container mx-auto ${maxWidthMap[maxWidth]} ${alignmentClasses}`}>
        {title && (
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-12">
            {title}
          </h2>
        )}
        <div>
          <PortableText value={content} components={portableTextComponents} />
        </div>
      </div>
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// QUOTE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

interface QuoteProps extends BaseProps {
  quote: string;
  attribution?: string;
  role?: string;
  image?: {
    src: string;
    alt: string;
  };
  variant?: "simple" | "large" | "with-image";
}

export function Quote({
  quote,
  attribution,
  role,
  image,
  variant = "simple",
  backgroundColor = "default",
  className = "",
}: QuoteProps) {
  if (variant === "simple") {
    return (
      <section
        className={`py-16 px-6 ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        <div className="container mx-auto max-w-3xl">
          <blockquote className="relative bg-white border-[4px] border-black shadow-[6px_6px_0_0_#000] p-8">
            <div className="absolute -top-6 -left-3 w-12 h-12 bg-[#FFE566] border-[3px] border-black flex items-center justify-center">
              <QuoteIcon className="w-6 h-6 text-black" />
            </div>
            <p className="text-xl md:text-2xl leading-relaxed text-black mb-6 font-medium">
              "{quote}"
            </p>
            {attribution && (
              <footer className="flex items-center gap-4">
                <div className="h-[3px] flex-1 bg-black" />
                <div className="text-right">
                  <cite className="not-italic font-bold text-black uppercase tracking-wider">
                    {attribution}
                  </cite>
                  {role && (
                    <p className="text-sm text-gray-600 mt-1">{role}</p>
                  )}
                </div>
              </footer>
            )}
          </blockquote>
        </div>
      </section>
    );
  }

  if (variant === "large") {
    return (
      <section
        className={`py-24 px-6 relative overflow-hidden ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#FFE566] border-[3px] border-black opacity-30 rotate-12" />
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-[#9B8CFF] border-[3px] border-black opacity-30 -rotate-12" />

        <div className="container mx-auto max-w-5xl relative z-10">
          <blockquote className="text-center">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-[#FFE566] border-[4px] border-black flex items-center justify-center shadow-[4px_4px_0_0_#000]">
                <QuoteIcon className="w-8 h-8 text-black" />
              </div>
            </div>
            <p className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-black mb-8">
              "{quote}"
            </p>
            {attribution && (
              <footer className="flex flex-col items-center gap-2">
                <cite className="not-italic font-bold text-xl text-black uppercase tracking-wider">
                  {attribution}
                </cite>
                {role && (
                  <p className="text-base text-gray-600">{role}</p>
                )}
              </footer>
            )}
          </blockquote>
        </div>
      </section>
    );
  }

  if (variant === "with-image") {
    return (
      <section
        className={`py-20 px-6 ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000] p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {image && (
                <div className="flex-shrink-0">
                  <div className="relative w-20 h-20 md:w-24 md:h-24 border-[3px] border-black overflow-hidden">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
              <blockquote className="flex-1">
                <div className="mb-4 w-10 h-10 bg-[#9B8CFF] border-[2px] border-black flex items-center justify-center">
                  <QuoteIcon className="w-5 h-5 text-black" />
                </div>
                <p className="text-lg md:text-xl leading-relaxed text-black mb-6 font-medium">
                  "{quote}"
                </p>
                {attribution && (
                  <footer>
                    <cite className="not-italic font-bold text-black uppercase tracking-wider">
                      {attribution}
                    </cite>
                    {role && (
                      <p className="text-sm text-gray-600 mt-1">{role}</p>
                    )}
                  </footer>
                )}
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return null;
}

// ═══════════════════════════════════════════════════════════════════════════
// STATS COUNTER COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

interface Stat {
  value: string | number;
  label: string;
  prefix?: string;
  suffix?: string;
}

interface StatsCounterProps extends BaseProps {
  title?: string;
  subtitle?: string;
  stats: Stat[];
  columns?: 2 | 3 | 4;
  variant?: "simple" | "cards" | "inline";
}

export function StatsCounter({
  title,
  subtitle,
  stats,
  columns = 3,
  variant = "simple",
  backgroundColor = "default",
  className = "",
}: StatsCounterProps) {
  const columnMap = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  if (variant === "simple") {
    return (
      <section
        className={`py-20 px-6 ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        <div className="container mx-auto max-w-6xl">
          {(title || subtitle) && (
            <div className="text-center mb-16">
              {title && (
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-lg text-gray-700">{subtitle}</p>
              )}
            </div>
          )}
          <div className={`grid grid-cols-1 ${columnMap[columns]} gap-12`}>
            {stats.map((stat, index) => (
              <StatItem key={index} stat={stat} index={index} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "cards") {
    return (
      <section
        className={`py-20 px-6 ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        <div className="container mx-auto max-w-7xl">
          {(title || subtitle) && (
            <div className="text-center mb-16">
              {title && (
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-lg text-gray-700">{subtitle}</p>
              )}
            </div>
          )}
          <div className={`grid grid-cols-1 ${columnMap[columns]} gap-6`}>
            {stats.map((stat, index) => {
              const accentColor = accentColors[index % accentColors.length];
              return (
                <div
                  key={index}
                  className="bg-white p-8 text-center border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200"
                >
                  <StatItem stat={stat} index={index} />
                  {/* Accent bar */}
                  <div
                    className="h-[4px] w-16 mx-auto mt-4"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "inline") {
    return (
      <section
        className={`py-16 px-6 ${className}`}
        style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
      >
        <div className="container mx-auto max-w-7xl">
          {(title || subtitle) && (
            <div className="text-center mb-12">
              {title && (
                <h2 className="text-3xl font-bold text-black mb-3">{title}</h2>
              )}
              {subtitle && (
                <p className="text-base text-gray-700">{subtitle}</p>
              )}
            </div>
          )}
          <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <StatItem stat={stat} index={index} compact />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return null;
}

// Helper component for stat item with animation
function StatItem({
  stat,
  index,
  compact = false,
}: {
  stat: Stat;
  index: number;
  compact?: boolean;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const accentColor = accentColors[index % accentColors.length];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const targetValue = typeof stat.value === "number" ? stat.value : 0;
    if (targetValue === 0) return;

    const duration = 2000;
    const steps = 60;
    const increment = targetValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetValue) {
        setCount(targetValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, stat.value]);

  const displayValue =
    typeof stat.value === "number" ? count.toLocaleString() : stat.value;

  return (
    <div ref={ref} className="text-center">
      <div
        className={`font-black ${
          compact ? "text-4xl mb-2" : "text-5xl md:text-6xl mb-3"
        }`}
        style={{ color: accentColor }}
      >
        {stat.prefix}
        {displayValue}
        {stat.suffix}
      </div>
      <div
        className={`font-bold uppercase tracking-wider ${
          compact ? "text-xs text-gray-600" : "text-sm text-gray-600"
        }`}
      >
        {stat.label}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPARISON TABLE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

interface Column {
  title: string;
  highlighted?: boolean;
  price?: string;
  buttonText?: string;
  buttonLink?: string;
}

interface Row {
  feature: string;
  tooltip?: string;
  values: Array<boolean | string | number | ReactNode>;
}

interface ComparisonTableProps extends BaseProps {
  title?: string;
  subtitle?: string;
  columns: Column[];
  rows: Row[];
}

export function ComparisonTable({
  title,
  subtitle,
  columns: rawColumns,
  rows: rawRows,
  backgroundColor = "default",
  className = "",
}: ComparisonTableProps) {
  const columns = rawColumns ?? [];
  const rows = rawRows ?? [];

  return (
    <section
      className={`py-20 px-6 ${className}`}
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="container mx-auto max-w-7xl">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && (
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-gray-700">{subtitle}</p>
            )}
          </div>
        )}

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <div className="bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b-[3px] border-black">
                  <th className="text-left p-6 font-bold text-black text-sm uppercase tracking-wider bg-[#F5F5F5]">
                    Features
                  </th>
                  {columns.map((column, index) => (
                    <th
                      key={index}
                      className={`p-6 text-center ${
                        column.highlighted
                          ? "bg-[#FFE566]"
                          : "bg-[#F5F5F5]"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <span className="font-bold text-lg text-black uppercase tracking-wider">
                          {column.title}
                        </span>
                        {column.price && (
                          <span className="text-2xl font-black text-black">
                            {column.price}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className={`border-b-[2px] border-black ${
                      rowIndex % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"
                    }`}
                  >
                    <td className="p-6 font-medium text-black">
                      {row.feature}
                      {row.tooltip && (
                        <span className="ml-2 text-xs text-gray-500 border border-black px-1">
                          ?
                        </span>
                      )}
                    </td>
                    {(row.values || []).map((value, colIndex) => (
                      <td
                        key={colIndex}
                        className={`p-6 text-center ${
                          columns[colIndex]?.highlighted
                            ? "bg-[#FFF9E6]"
                            : ""
                        }`}
                      >
                        {renderCellValue(value)}
                      </td>
                    ))}
                  </tr>
                ))}
                {/* CTA Row */}
                <tr className="bg-[#F5F5F5]">
                  <td className="p-6"></td>
                  {columns.map((column, index) => (
                    <td
                      key={index}
                      className={`p-6 ${
                        column.highlighted ? "bg-[#FFE566]" : ""
                      }`}
                    >
                      {column.buttonText && (
                        <a
                          href={column.buttonLink || "#"}
                          className={`inline-block w-full text-center px-6 py-3 font-bold uppercase tracking-wider border-[3px] border-black transition-all duration-200 ${
                            column.highlighted
                              ? "bg-black text-white hover:bg-[#FF6B6B] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000]"
                              : "bg-white text-black hover:bg-[#FFE566] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0_0_#000]"
                          }`}
                        >
                          {column.buttonText}
                        </a>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-6">
          {columns.map((column, colIndex) => (
            <div
              key={colIndex}
              className={`bg-white p-6 border-[4px] border-black shadow-[6px_6px_0_0_#000] ${
                column.highlighted ? "border-t-[8px] border-t-[#FFE566]" : ""
              }`}
            >
              <div className="text-center mb-6 pb-6 border-b-[3px] border-black">
                <h3 className="text-xl font-bold uppercase tracking-wider text-black mb-2">
                  {column.title}
                </h3>
                {column.price && (
                  <p className="text-3xl font-black text-black">
                    {column.price}
                  </p>
                )}
              </div>
              <div className="space-y-4 mb-6">
                {rows.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex items-center justify-between py-2 border-b border-gray-200"
                  >
                    <span className="text-sm font-medium text-black">
                      {row.feature}
                    </span>
                    <span>{renderCellValue((row.values || [])[colIndex])}</span>
                  </div>
                ))}
              </div>
              {column.buttonText && (
                <a
                  href={column.buttonLink || "#"}
                  className={`block w-full text-center px-6 py-3 font-bold uppercase tracking-wider border-[3px] border-black transition-all duration-200 ${
                    column.highlighted
                      ? "bg-black text-white hover:bg-[#FF6B6B]"
                      : "bg-white text-black hover:bg-[#FFE566]"
                  }`}
                >
                  {column.buttonText}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Helper function to render cell values with neobrutalism
function renderCellValue(value: boolean | string | number | ReactNode) {
  if (typeof value === "boolean") {
    return value ? (
      <div className="inline-flex items-center justify-center w-8 h-8 bg-[#00D4FF] border-[2px] border-black">
        <CheckIcon className="w-5 h-5 text-black" />
      </div>
    ) : (
      <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-200 border-[2px] border-black">
        <XIcon className="w-5 h-5 text-gray-400" />
      </div>
    );
  }
  if (typeof value === "string" || typeof value === "number") {
    return (
      <span className="text-sm font-bold text-black">{value}</span>
    );
  }
  return value;
}
