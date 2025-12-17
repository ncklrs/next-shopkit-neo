"use client";

import { useState, useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { PortableText, type PortableTextBlock } from "@portabletext/react";
import { XIcon } from "@/components/icons";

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

type BackgroundColor = "default" | "yellow" | "coral" | "violet" | "cyan" | "cream" | "white";

interface CTAConfig {
  text: string;
  url: string;
  variant?: "primary" | "secondary" | "ghost" | "outline";
}

function getBackgroundStyle(bg: BackgroundColor = "default"): string {
  const bgMap: Record<string, string> = {
    default: colors.gray,
    yellow: colors.yellow,
    coral: colors.coral,
    violet: colors.violet,
    cyan: colors.cyan,
    cream: colors.cream,
    white: "#FFFFFF",
  };
  return bgMap[bg] || bgMap.default;
}

// ============================================================================
// ANNOUNCEMENT BAR
// ============================================================================

export interface AnnouncementBarProps {
  message: string;
  link?: {
    text: string;
    url: string;
  };
  icon?: ReactNode;
  dismissible?: boolean;
  variant?: "default" | "yellow" | "coral" | "violet" | "black";
  backgroundColor?: string;
}

export function AnnouncementBar({
  message,
  link,
  icon,
  dismissible = true,
  variant = "default",
  backgroundColor,
}: AnnouncementBarProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("announcement-dismissed");
    if (dismissed === "true") {
      setIsDismissed(true);
    } else {
      setTimeout(() => setIsVisible(true), 100);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => {
      setIsDismissed(true);
      if (dismissible) {
        localStorage.setItem("announcement-dismissed", "true");
      }
    }, 300);
  };

  if (isDismissed) return null;

  const getVariantStyles = () => {
    if (backgroundColor) return { backgroundColor, borderColor: "#000000" };

    switch (variant) {
      case "yellow":
        return { backgroundColor: colors.yellow, borderColor: "#000000" };
      case "coral":
        return { backgroundColor: colors.coral, borderColor: "#000000" };
      case "violet":
        return { backgroundColor: colors.violet, borderColor: "#000000" };
      case "black":
        return { backgroundColor: "#000000", borderColor: "#000000" };
      default:
        return { backgroundColor: "#FFFFFF", borderColor: "#000000" };
    }
  };

  const isBlack = variant === "black";
  const styles = getVariantStyles();

  return (
    <div
      className="relative overflow-hidden transition-all duration-300 border-b-[3px]"
      style={{
        ...styles,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(-100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 py-3 px-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {icon && (
              <div className={`flex-shrink-0 w-6 h-6 ${isBlack ? "text-white" : "text-black"}`}>
                {icon}
              </div>
            )}
            <p className={`text-sm font-bold ${isBlack ? "text-white" : "text-black"}`}>
              {message}
            </p>
            {link && (
              <a
                href={link.url}
                className={`text-sm font-bold uppercase tracking-wider flex-shrink-0 inline-flex items-center gap-1 transition-colors underline decoration-2 underline-offset-2 ${
                  isBlack
                    ? "text-white hover:text-[#FFE566]"
                    : "text-black hover:text-[#FF6B6B]"
                }`}
              >
                {link.text}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                  <path strokeLinecap="square" strokeLinejoin="miter" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            )}
          </div>
          {dismissible && (
            <button
              onClick={handleDismiss}
              className={`flex-shrink-0 w-8 h-8 flex items-center justify-center border-[2px] border-black transition-colors ${
                isBlack
                  ? "text-white bg-transparent hover:bg-white hover:text-black"
                  : "text-black bg-transparent hover:bg-black hover:text-white"
              }`}
              aria-label="Dismiss announcement"
            >
              <XIcon className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COUNTDOWN
// ============================================================================

interface TimeUnit {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CountdownProps {
  title?: string;
  subtitle?: string;
  targetDate: Date | string;
  expiredMessage?: string;
  showDays?: boolean;
  showHours?: boolean;
  showMinutes?: boolean;
  showSeconds?: boolean;
  cta?: CTAConfig;
  variant?: "default" | "compact" | "hero";
  backgroundColor?: BackgroundColor;
}

export function Countdown({
  title,
  subtitle,
  targetDate,
  expiredMessage = "Event has started!",
  showDays = true,
  showHours = true,
  showMinutes = true,
  showSeconds = true,
  cta,
  variant = "default",
  backgroundColor = "default",
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeUnit>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);
  const [prevTime, setPrevTime] = useState<TimeUnit>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = typeof targetDate === "string" ? new Date(targetDate) : targetDate;
      const now = new Date();
      const difference = target.getTime() - now.getTime();

      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    const updateTimer = () => {
      const newTime = calculateTimeLeft();
      setPrevTime(timeLeft);
      setTimeLeft(newTime);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const CountdownUnit = ({ value, label, index, isChanging }: { value: number; label: string; index: number; isChanging: boolean }) => {
    const accentColor = accentColors[index % accentColors.length];

    if (variant === "compact") {
      return (
        <div className="inline-flex items-baseline gap-2">
          <span
            className={`text-4xl font-black transition-transform duration-200 ${isChanging ? "scale-110" : ""}`}
            style={{ color: accentColor }}
          >
            {String(value).padStart(2, "0")}
          </span>
          <span className="text-sm font-bold uppercase tracking-wider text-gray-600">{label}</span>
        </div>
      );
    }

    if (variant === "hero") {
      return (
        <div className="flex flex-col items-center">
          <div
            className={`text-6xl md:text-8xl font-black transition-all duration-300 ${isChanging ? "scale-110" : "scale-100"}`}
            style={{ color: accentColor }}
          >
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-lg md:text-xl font-bold uppercase tracking-widest mt-4 text-black">
            {label}
          </div>
        </div>
      );
    }

    // Default card variant
    return (
      <div className="bg-white p-6 min-w-[100px] text-center border-[3px] border-black shadow-[4px_4px_0_0_#000]">
        <div
          className={`text-5xl md:text-6xl font-black mb-2 transition-transform duration-200 ${isChanging ? "scale-110" : ""}`}
          style={{ color: accentColor }}
        >
          {String(value).padStart(2, "0")}
        </div>
        <div className="text-sm font-bold uppercase tracking-wider text-gray-600">
          {label}
        </div>
      </div>
    );
  };

  const units = [
    { value: timeLeft.days, label: "Days", show: showDays, prev: prevTime.days },
    { value: timeLeft.hours, label: "Hours", show: showHours, prev: prevTime.hours },
    { value: timeLeft.minutes, label: "Minutes", show: showMinutes, prev: prevTime.minutes },
    { value: timeLeft.seconds, label: "Seconds", show: showSeconds, prev: prevTime.seconds },
  ].filter(unit => unit.show);

  return (
    <section
      className="py-16 px-6"
      style={{ backgroundColor: getBackgroundStyle(backgroundColor) }}
    >
      <div className="max-w-6xl mx-auto">
        <div className={`${variant === "hero" ? "max-w-6xl" : "max-w-4xl"} mx-auto text-center`}>
          {title && (
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-lg text-gray-700 mb-12 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}

          {isExpired ? (
            <div className="bg-white p-12 border-[4px] border-black shadow-[6px_6px_0_0_#000]">
              <p className="text-3xl font-black text-[#FF6B6B]">{expiredMessage}</p>
            </div>
          ) : (
            <div className={`flex ${variant === "compact" ? "flex-wrap justify-center gap-6" : "flex-wrap md:flex-nowrap justify-center gap-4 md:gap-6"} mb-8`}>
              {units.map((unit, index) => (
                <CountdownUnit
                  key={unit.label}
                  value={unit.value}
                  label={unit.label}
                  index={index}
                  isChanging={unit.value !== unit.prev}
                />
              ))}
            </div>
          )}

          {cta && (
            <div className="mt-8">
              <a
                href={cta.url}
                className={`inline-block px-8 py-4 font-bold uppercase tracking-wider border-[3px] border-black transition-all duration-200 ${
                  cta.variant === "secondary"
                    ? "bg-white text-black hover:bg-[#F5F5F5]"
                    : cta.variant === "ghost"
                    ? "bg-transparent text-black hover:bg-[#FFE566]"
                    : cta.variant === "outline"
                    ? "bg-transparent text-black hover:bg-[#FFE566]"
                    : "bg-[#FFE566] text-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000]"
                }`}
              >
                {cta.text}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// STICKY CTA
// ============================================================================

export interface StickyCtaProps {
  id?: string;
  text: string;
  url: string;
  icon?: ReactNode;
  position?: "bottom-right" | "bottom-left" | "bottom-center";
  showAfterScroll?: number;
  variant?: "button" | "pill" | "expanded";
  dismissible?: boolean;
}

export function StickyCta({
  id,
  text,
  url,
  icon,
  position = "bottom-right",
  showAfterScroll = 300,
  variant = "button",
  dismissible = false,
}: StickyCtaProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (dismissible && id) {
      const dismissed = localStorage.getItem(`sticky-cta-dismissed-${id}`);
      if (dismissed === "true") {
        setIsDismissed(true);
      }
    }
  }, [dismissible, id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > showAfterScroll;
      setIsVisible(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showAfterScroll]);

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDismissed(true);
    if (id) {
      localStorage.setItem(`sticky-cta-dismissed-${id}`, "true");
    }
  };

  const getPositionClasses = () => {
    const base = "fixed z-50";
    switch (position) {
      case "bottom-left":
        return `${base} bottom-6 left-6`;
      case "bottom-center":
        return `${base} bottom-6 left-1/2 -translate-x-1/2`;
      default:
        return `${base} bottom-6 right-6`;
    }
  };

  if (isDismissed) return null;

  return (
    <div
      className={`${getPositionClasses()} transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {dismissible && (
        <button
          onClick={handleDismiss}
          className="absolute -top-3 -right-3 w-8 h-8 bg-white border-[2px] border-black text-black hover:bg-[#FF6B6B] hover:text-white flex items-center justify-center transition-colors z-10"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
      <a
        href={url}
        className={`block px-8 py-4 font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200 ${
          variant === "expanded" ? "flex items-center gap-3" : ""
        }`}
      >
        {icon && variant === "expanded" && (
          <div className="w-6 h-6 flex-shrink-0">{icon}</div>
        )}
        <span>{text}</span>
        {!icon && (
          <svg className="w-5 h-5 ml-2 inline" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        )}
      </a>
    </div>
  );
}

// ============================================================================
// MODAL
// ============================================================================

interface FormField {
  _key: string;
  name: string;
  label: string;
  type: 'text' | 'email' | 'phone' | 'textarea' | 'select';
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

interface FormModule {
  formType?: 'contact' | 'newsletter' | 'custom';
  customFields?: FormField[];
  submitButtonText?: string;
  successMessage?: string;
}

export interface ModalProps {
  id: string;
  title?: string;
  content: ReactNode | PortableTextBlock[];
  image?: string;
  cta?: CTAConfig;
  trigger?: "exit-intent" | "time-delay" | "scroll-depth" | "manual";
  triggerValue?: number;
  showOnce?: boolean;
  variant?: "default" | "fullscreen" | "slide-in";
  onClose?: () => void;
  formModule?: FormModule;
}

function isPortableText(content: any): content is PortableTextBlock[] {
  return Array.isArray(content) && content.length > 0 && content[0]?._type === "block";
}

// ============================================================================
// MODAL FORM SUB-COMPONENT
// ============================================================================

function ModalForm({ formModule }: { formModule: FormModule }) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Form submitted:', formData);
      setIsSuccess(true);
      setFormData({});
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#00D4FF] border-[3px] border-black mb-4">
          <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
            <path strokeLinecap="square" strokeLinejoin="miter" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="text-lg font-bold text-black">
          {formModule.successMessage || 'Thank you for your submission!'}
        </p>
      </div>
    );
  }

  const renderField = (field: FormField) => {
    const baseClasses = "w-full px-4 py-3 bg-white border-[3px] border-black text-black placeholder:text-gray-500 focus:outline-none focus:shadow-[3px_3px_0_0_#FFE566] transition-shadow";

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            name={field.name}
            id={field.name}
            placeholder={field.placeholder}
            required={field.required}
            value={formData[field.name] || ''}
            onChange={handleInputChange}
            rows={4}
            className={baseClasses}
          />
        );
      case 'select':
        return (
          <select
            name={field.name}
            id={field.name}
            required={field.required}
            value={formData[field.name] || ''}
            onChange={handleInputChange}
            className={`${baseClasses} appearance-none cursor-pointer`}
          >
            <option value="" disabled>
              {field.placeholder || 'Select an option'}
            </option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      default:
        return (
          <input
            type={field.type}
            name={field.name}
            id={field.name}
            placeholder={field.placeholder}
            required={field.required}
            value={formData[field.name] || ''}
            onChange={handleInputChange}
            className={baseClasses}
          />
        );
    }
  };

  const getFormFields = (): FormField[] => {
    if (formModule.formType === 'contact') {
      return [
        { _key: '1', name: 'name', label: 'Name', type: 'text', required: true, placeholder: 'Your name' },
        { _key: '2', name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'your@email.com' },
        { _key: '3', name: 'message', label: 'Message', type: 'textarea', required: true, placeholder: 'Your message...' },
      ];
    }

    if (formModule.formType === 'newsletter') {
      return [
        { _key: '1', name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'your@email.com' },
      ];
    }

    if (formModule.formType === 'custom' && formModule.customFields) {
      return formModule.customFields;
    }

    return [];
  };

  const fields = getFormFields();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field._key}>
          <label htmlFor={field.name} className="block text-sm font-bold uppercase tracking-wider text-black mb-2">
            {field.label}
            {field.required && <span className="text-[#FF6B6B] ml-1">*</span>}
          </label>
          {renderField(field)}
        </div>
      ))}

      {error && (
        <div className="p-4 bg-[#FF6B6B] border-[2px] border-black text-black text-sm font-medium">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full px-8 py-4 font-bold uppercase tracking-wider bg-[#FFE566] text-black border-[3px] border-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000]"
      >
        {isSubmitting ? 'Submitting...' : (formModule.submitButtonText || 'Submit')}
      </button>
    </form>
  );
}

// ============================================================================
// MODAL COMPONENT
// ============================================================================

export function Modal({
  id,
  title,
  content,
  image,
  cta,
  trigger = "manual",
  triggerValue = 3000,
  showOnce = true,
  variant = "default",
  onClose,
  formModule,
}: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  useEffect(() => {
    if (hasTriggeredRef.current) return;

    if (showOnce) {
      const wasShown = localStorage.getItem(`modal-${id}-shown`);
      if (wasShown === "true") return;
    }

    const handleTrigger = () => {
      if (hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      setIsOpen(true);
      if (showOnce) {
        localStorage.setItem(`modal-${id}-shown`, "true");
      }
    };

    if (trigger === "time-delay") {
      const timer = setTimeout(handleTrigger, triggerValue);
      return () => clearTimeout(timer);
    }

    if (trigger === "exit-intent") {
      const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 0) {
          handleTrigger();
        }
      };
      document.addEventListener("mouseleave", handleMouseLeave);
      return () => document.removeEventListener("mouseleave", handleMouseLeave);
    }

    if (trigger === "scroll-depth") {
      const handleScroll = () => {
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        if (scrollPercent >= (triggerValue || 50)) {
          handleTrigger();
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }
  }, [id, trigger, triggerValue, showOnce]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    onClose?.();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  useEffect(() => {
    if (trigger === "manual") {
      (window as any)[`openModal${id}`] = () => setIsOpen(true);
    }
  }, [id, trigger]);

  if (!isMounted || !isOpen) return null;

  const getVariantClasses = () => {
    switch (variant) {
      case "fullscreen":
        return "w-full h-full max-w-none";
      case "slide-in":
        return "h-full w-full max-w-2xl ml-auto";
      default:
        return "w-full max-w-2xl max-h-[90vh] overflow-y-auto";
    }
  };

  const getAnimationClasses = () => {
    switch (variant) {
      case "slide-in":
        return isOpen ? "translate-x-0" : "translate-x-full";
      default:
        return isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0";
    }
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300"
      onClick={handleBackdropClick}
      style={{ backgroundColor: "rgba(0, 0, 0, 0.85)" }}
    >
      <div
        className={`${getVariantClasses()} ${getAnimationClasses()} bg-white border-[4px] border-black shadow-[8px_8px_0_0_#000] transition-all duration-300 relative`}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white border-[3px] border-black text-black hover:bg-[#FF6B6B] hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <XIcon className="w-5 h-5" />
        </button>

        {/* Image */}
        {image && (
          <div className="relative w-full h-48 md:h-64 overflow-hidden border-b-[4px] border-black">
            <img
              src={image}
              alt={title || "Modal image"}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <div className={`p-8 ${image ? "md:p-12" : "md:p-16"}`}>
          {title && (
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-6">{title}</h2>
          )}
          <div className="text-lg text-gray-700 mb-8">
            {isPortableText(content) ? (
              <PortableText value={content} />
            ) : (
              content
            )}
          </div>

          {cta && (
            <a
              href={cta.url}
              className={`inline-block px-8 py-4 font-bold uppercase tracking-wider border-[3px] border-black transition-all duration-200 ${
                cta.variant === "secondary"
                  ? "bg-white text-black hover:bg-[#F5F5F5]"
                  : cta.variant === "ghost"
                  ? "bg-transparent text-black hover:bg-[#FFE566]"
                  : cta.variant === "outline"
                  ? "bg-transparent text-black hover:bg-[#FFE566]"
                  : "bg-[#FFE566] text-black shadow-[4px_4px_0_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_0_#000]"
              }`}
              onClick={handleClose}
            >
              {cta.text}
            </a>
          )}

          {/* Embedded Form */}
          {formModule?.formType && (
            <div className="mt-6 pt-6 border-t-[3px] border-black">
              <ModalForm formModule={formModule} />
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

// ============================================================================
// DEFAULT EXPORT
// ============================================================================

export default {
  AnnouncementBar,
  Countdown,
  StickyCta,
  Modal,
};
