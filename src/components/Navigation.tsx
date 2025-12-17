"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { User } from "lucide-react";
import { Button, NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from "@/components/ui";
import { MenuIcon, XIcon, LuxLogo, ChevronDownIcon, ChevronUpIcon, ArrowRightIcon } from "@/components/icons";
import { CartButton } from "@/components/CartButton";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { urlFor } from "@/lib/sanity";

const BUTTON_VARIANT_CLASSES: Record<string, string> = {
  primary: "btn btn-primary",
  secondary: "btn btn-secondary",
  ghost: "btn btn-ghost",
  outline: "btn border border-[var(--border-hairline)] bg-transparent text-[var(--foreground)] hover:bg-[var(--surface)]",
};

const BUTTON_SIZE_CLASSES: Record<string, string> = {
  sm: "btn-sm",
  md: "",
  lg: "btn-lg",
};

interface BaseNavLink {
  label: string;
  linkType: "internal" | "external" | "relative" | "anchor";
  internalLink?: { _type?: string; slug: { current: string } };
  externalUrl?: string;
  relativeUrl?: string;
  anchor?: string;
  description?: string;
  icon?: string;
}

interface NavColumn {
  title?: string;
  links?: BaseNavLink[];
}

interface FeaturedItem {
  title?: string;
  description?: string;
  image?: any;
  link?: BaseNavLink;
}

interface NavLink extends BaseNavLink {
  dropdownStyle?: "simple" | "columns";
  children?: BaseNavLink[];
  columns?: NavColumn[];
  featuredItem?: FeaturedItem;
}

interface CtaButton {
  label: string;
  linkType: "internal" | "external" | "relative";
  internalLink?: { _type?: string; slug: { current: string } };
  externalUrl?: string;
  relativeUrl?: string;
  openInNewTab?: boolean;
  variant: "primary" | "secondary" | "ghost" | "outline";
  size: "sm" | "md" | "lg";
  icon?: string;
}

interface HeaderNavigation {
  logo?: any;
  navLinks?: NavLink[];
  ctaButtons?: CtaButton[];
  showCta?: boolean;
}

export interface NavigationProps {
  settings?: {
    title?: string;
    headerNavigation?: HeaderNavigation;
    logo?: any;
    mainNavigation?: NavLink[];
  };
}

function getInternalLinkHref(internalLink?: { _type?: string; slug: { current: string } }) {
  if (!internalLink?.slug?.current) return "/";

  const slug = internalLink.slug.current;

  // Route based on document type
  switch (internalLink._type) {
    case "product":
      return `/products/${slug}`;
    case "collection":
      return `/collections/${slug}`;
    case "page":
    default:
      return `/${slug}`;
  }
}

function getNavHref(item: BaseNavLink) {
  switch (item.linkType) {
    case "internal":
      return getInternalLinkHref(item.internalLink);
    case "external":
      return item.externalUrl || "#";
    case "relative":
      return item.relativeUrl || "#";
    case "anchor":
      return item.anchor || "#";
    default:
      return "#";
  }
}

function getCtaHref(button: CtaButton) {
  switch (button.linkType) {
    case "internal":
      return getInternalLinkHref(button.internalLink);
    case "external":
      return button.externalUrl || "#";
    case "relative":
      return button.relativeUrl || "#";
    default:
      return "#";
  }
}

function hasDropdown(item: NavLink): boolean {
  if (item.dropdownStyle === "columns") {
    return (item.columns && item.columns.length > 0) || false;
  }
  return (item.children && item.children.length > 0) || false;
}

// Simple dropdown link item
function DropdownLinkItem({ item, onClick }: { item: BaseNavLink; onClick?: () => void }) {
  const href = getNavHref(item);
  const isExternal = item.linkType === "external";

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className="group block select-none p-5 leading-none no-underline outline-none transition-all border-2 border-black bg-white hover:bg-[#FFE566] shadow-[3px_3px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_black]"
    >
      <div className="flex items-start gap-5">
        {item.icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-black bg-white text-black group-hover:bg-[#FF6B6B] transition-all">
            <span className="text-base font-bold">{item.icon}</span>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="text-sm font-bold tracking-wide text-black uppercase">
            {item.label}
          </div>
          {item.description && (
            <p className="mt-2 text-xs leading-relaxed tracking-wide text-black line-clamp-2">
              {item.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

// Column-based mega menu content
function MegaMenuContent({ item }: { item: NavLink }) {
  const columns = item.columns || [];
  const featured = item.featuredItem;
  const hasFeature = featured?.title || featured?.image;

  // Calculate grid columns based on content
  const columnCount = columns.length + (hasFeature ? 1 : 0);
  const gridCols = columnCount <= 2 ? "md:grid-cols-2" : columnCount <= 3 ? "md:grid-cols-3" : "md:grid-cols-4";

  return (
    <div className={`grid gap-8 p-10 w-[min(90vw,900px)] ${gridCols}`}>
      {/* Featured Item - First */}
      {hasFeature && (
        <div className="relative overflow-hidden border-3 border-black bg-[#00D4FF] shadow-[6px_6px_0_black] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_black]">
          {featured.image && (
            <div className="aspect-[16/9] relative overflow-hidden border-b-3 border-black">
              <Image
                src={urlFor(featured.image).width(400).height(225).url()}
                alt={featured.title || "Featured"}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="p-5">
            {featured.title && (
              <h4 className="font-bold tracking-wide text-black uppercase">{featured.title}</h4>
            )}
            {featured.description && (
              <p className="mt-2 text-xs tracking-wide leading-relaxed text-black line-clamp-2">
                {featured.description}
              </p>
            )}
            {featured.link && (
              <Link
                href={getNavHref(featured.link)}
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-black hover:gap-3 transition-all border-2 border-black bg-white px-3 py-1.5 shadow-[2px_2px_0_black] hover:bg-[#FFE566]"
              >
                {featured.link.label || "Learn more"}
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Navigation Columns */}
      {columns.map((column, colIndex) => (
        <div key={colIndex} className="space-y-5">
          {column.title && (
            <h3 className="text-xs font-bold uppercase tracking-widest text-black px-5 border-b-2 border-black pb-2">
              {column.title}
            </h3>
          )}
          <div className="space-y-2">
            {column.links?.map((link, linkIndex) => (
              <Link
                key={linkIndex}
                href={getNavHref(link)}
                target={link.linkType === "external" ? "_blank" : undefined}
                className="group flex items-start gap-5 p-5 transition-all border-2 border-black bg-white hover:bg-[#FFE566] shadow-[3px_3px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_black]"
              >
                {link.icon && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-black bg-white text-black group-hover:bg-[#FF6B6B] transition-all">
                    <span className="text-sm font-bold">{link.icon}</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold tracking-wide text-black uppercase">
                    {link.label}
                  </div>
                  {link.description && (
                    <p className="mt-2 text-xs leading-relaxed tracking-wide text-black line-clamp-2">
                      {link.description}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Simple dropdown content - single column list
function SimpleDropdownContent({ children }: { children: BaseNavLink[] }) {
  return (
    <div className="flex flex-col gap-3 p-8 w-[380px] bg-white">
      {children.map((child, childIndex) => (
        <DropdownLinkItem key={childIndex} item={child} />
      ))}
    </div>
  );
}

// Mobile column section
function MobileColumnSection({
  column,
  onLinkClick
}: {
  column: NavColumn;
  onLinkClick: () => void;
}) {
  return (
    <div className="space-y-2">
      {column.title && (
        <h4 className="text-xs font-bold uppercase tracking-wider text-black px-3 pt-2 border-b-2 border-black pb-1">
          {column.title}
        </h4>
      )}
      {column.links?.map((link, linkIndex) => (
        <Link
          key={linkIndex}
          href={getNavHref(link)}
          className="block py-2 px-3 text-black border-2 border-transparent hover:border-black hover:bg-[#FFE566] transition-all font-semibold"
          onClick={onLinkClick}
          target={link.linkType === "external" ? "_blank" : undefined}
        >
          <div className="flex items-center gap-3">
            {link.icon && (
              <span className="text-black font-bold">{link.icon}</span>
            )}
            <div>
              <div className="font-bold text-sm uppercase">{link.label}</div>
              {link.description && (
                <div className="text-xs text-black mt-0.5 line-clamp-1">
                  {link.description}
                </div>
              )}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function Navigation({ settings }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const pathname = usePathname();
  const { totalQuantity } = useCart();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
    setExpandedItems(new Set());
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
      // Update CSS variable for mega menu positioning
      document.documentElement.style.setProperty(
        '--nav-height',
        isScrolled ? 'var(--nav-height-scrolled)' : '5rem'
      );
    };
    handleScroll(); // Check initial scroll position
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileMenuOpen]);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
    setExpandedItems(new Set());
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const toggleExpanded = useCallback((index: number) => {
    setExpandedItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  const isActiveLink = (item: BaseNavLink): boolean => {
    const href = getNavHref(item);
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const headerNav = settings?.headerNavigation;
  const logo = headerNav?.logo || settings?.logo;
  const navItems = headerNav?.navLinks || settings?.mainNavigation || [];
  const ctaButtons = headerNav?.ctaButtons || [];
  const showCta = headerNav?.showCta !== false;

  return (
    <nav className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="flex items-center border-3 border-black bg-white px-4 py-2 shadow-[4px_4px_0_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_black] transition-all">
          {logo ? (
            <Image
              src={urlFor(logo).width(120).url()}
              alt={settings?.title || "Logo"}
              width={120}
              height={32}
            />
          ) : (
            <LuxLogo />
          )}
        </Link>

        {/* Desktop Navigation + CTA + Cart */}
        <div className="nav-show-desktop items-center gap-10">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              {navItems.map((item, index) => (
                <NavigationMenuItem key={index}>
                  {hasDropdown(item) ? (
                    <>
                      <NavigationMenuTrigger className="nav-link tracking-widest uppercase text-xs font-bold border-[3px] border-black px-5 py-2.5 bg-white hover:bg-[#FFE566] shadow-[3px_3px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_black] transition-all">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent className="animate-in fade-in-0 zoom-in-95 duration-300 border-3 border-black shadow-[6px_6px_0_black] bg-white">
                        {item.dropdownStyle === "columns" ? (
                          <MegaMenuContent item={item} />
                        ) : (
                          <SimpleDropdownContent children={item.children || []} />
                        )}
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={getNavHref(item)}
                        className={`nav-link tracking-widest uppercase text-xs font-bold border-[3px] border-black px-5 py-2.5 bg-white hover:bg-[#FFE566] shadow-[3px_3px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_black] transition-all ${isActiveLink(item) ? "bg-[#00D4FF]" : ""}`}
                        target={item.linkType === "external" ? "_blank" : undefined}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA Buttons */}
          {showCta && ctaButtons.length > 0 && (
            <div className="flex items-center gap-3">
              {ctaButtons.map((button, index) => (
                <Link
                  key={index}
                  href={getCtaHref(button)}
                  target={button.openInNewTab ? "_blank" : undefined}
                  rel={button.openInNewTab ? "noopener noreferrer" : undefined}
                  className={`${BUTTON_VARIANT_CLASSES[button.variant] || BUTTON_VARIANT_CLASSES.primary} ${BUTTON_SIZE_CLASSES[button.size] || ""}`}
                >
                  {button.label}
                </Link>
              ))}
            </div>
          )}

          {/* Account/Login Button */}
          <Link
            href={isAuthenticated ? "/account" : "/account/login"}
            className="flex items-center gap-2.5 text-xs font-bold tracking-widest uppercase border-2 border-black bg-white px-4 py-2 shadow-[3px_3px_0_black] hover:bg-[#FF6B6B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_black] transition-all"
          >
            <User className="h-5 w-5" />
            <span className={authLoading ? "opacity-50" : ""}>
              {isAuthenticated ? "Account" : "Login"}
            </span>
          </Link>

          {/* Cart Button - visible when items in cart */}
          {totalQuantity > 0 && (
            <div className="border-l-3 border-black pl-8 ml-4">
              <CartButton onOpen={() => setCartDrawerOpen(true)} />
            </div>
          )}
        </div>

        {/* Mobile Cart + Account + Menu Buttons */}
        <div className="nav-show-mobile items-center gap-2">
          <Link
            href={isAuthenticated ? "/account" : "/account/login"}
            className="p-2 border-2 border-black bg-white shadow-[2px_2px_0_black] hover:bg-[#FF6B6B] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_black] transition-all"
            aria-label={isAuthenticated ? "My Account" : "Login"}
          >
            <User className="h-5 w-5" />
          </Link>
          {totalQuantity > 0 && (
            <CartButton onOpen={() => setCartDrawerOpen(true)} />
          )}
          <button
            className="p-2 border-2 border-black bg-white shadow-[2px_2px_0_black] hover:bg-[#FFE566] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0_black] transition-all"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with Submenu Support */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-3 border-black shadow-[6px_6px_0_black] max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col p-8">
            {navItems.map((item, index) => (
              <div key={index} className="border-b-2 border-black last:border-b-0">
                {hasDropdown(item) ? (
                  <div>
                    <button
                      onClick={() => toggleExpanded(index)}
                      className="flex items-center justify-between w-full py-5 px-4 text-left text-black font-bold tracking-wide hover:bg-[#FFE566] border-2 border-transparent hover:border-black transition-all"
                      aria-expanded={expandedItems.has(index)}
                    >
                      <span className="text-sm uppercase tracking-widest">{item.label}</span>
                      {expandedItems.has(index) ? (
                        <ChevronUpIcon className="w-4 h-4 transition-transform" />
                      ) : (
                        <ChevronDownIcon className="w-4 h-4 transition-transform" />
                      )}
                    </button>

                    {/* Submenu items with smooth expand animation */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ease-out ${
                        expandedItems.has(index) ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="pl-2 pb-2 space-y-1">
                        {item.dropdownStyle === "columns" ? (
                          // Render columns for mobile
                          <>
                            {item.columns?.map((column, colIndex) => (
                              <MobileColumnSection
                                key={colIndex}
                                column={column}
                                onLinkClick={closeMobileMenu}
                              />
                            ))}
                            {/* Featured item in mobile */}
                            {(item.featuredItem?.title || item.featuredItem?.image) && (
                              <div className="mt-4 pt-4 border-t-2 border-black">
                                <Link
                                  href={item.featuredItem.link ? getNavHref(item.featuredItem.link) : "#"}
                                  className="block overflow-hidden border-2 border-black bg-[#00D4FF] shadow-[4px_4px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_black] transition-all"
                                  onClick={closeMobileMenu}
                                >
                                  {item.featuredItem.image && (
                                    <div className="aspect-[16/9] relative overflow-hidden border-b-2 border-black">
                                      <Image
                                        src={urlFor(item.featuredItem.image).width(400).height(225).url()}
                                        alt={item.featuredItem.title || "Featured"}
                                        fill
                                        className="object-cover"
                                      />
                                    </div>
                                  )}
                                  <div className="p-3">
                                    {item.featuredItem.title && (
                                      <div className="font-bold text-sm text-black uppercase">
                                        {item.featuredItem.title}
                                      </div>
                                    )}
                                    {item.featuredItem.description && (
                                      <div className="text-xs text-black mt-0.5 line-clamp-2">
                                        {item.featuredItem.description}
                                      </div>
                                    )}
                                  </div>
                                </Link>
                              </div>
                            )}
                          </>
                        ) : (
                          // Render simple children for mobile
                          item.children?.map((child, childIndex) => (
                            <Link
                              key={childIndex}
                              href={getNavHref(child)}
                              className="block py-2.5 px-3 text-black border-2 border-transparent hover:border-black hover:bg-[#FFE566] transition-all font-semibold"
                              onClick={closeMobileMenu}
                              target={child.linkType === "external" ? "_blank" : undefined}
                            >
                              <div className="flex items-center gap-3">
                                {child.icon && (
                                  <span className="text-black font-bold">{child.icon}</span>
                                )}
                                <div>
                                  <div className="font-bold text-sm uppercase">{child.label}</div>
                                  {child.description && (
                                    <div className="text-xs text-black mt-0.5">
                                      {child.description}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </Link>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={getNavHref(item)}
                    className={`block py-5 px-4 font-bold tracking-widest uppercase text-sm border-2 transition-all ${
                      isActiveLink(item)
                        ? "text-black bg-[#00D4FF] border-black"
                        : "text-black hover:bg-[#FFE566] border-transparent hover:border-black"
                    }`}
                    onClick={closeMobileMenu}
                    aria-current={isActiveLink(item) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile CTA Buttons */}
            {showCta && (
              <div className="pt-6 mt-6 border-t-3 border-black flex flex-col gap-3">
                {ctaButtons.length > 0 ? (
                  ctaButtons.map((button, index) => (
                    <Link
                      key={index}
                      href={getCtaHref(button)}
                      target={button.openInNewTab ? "_blank" : undefined}
                      rel={button.openInNewTab ? "noopener noreferrer" : undefined}
                      onClick={closeMobileMenu}
                      className={`${BUTTON_VARIANT_CLASSES[button.variant] || BUTTON_VARIANT_CLASSES.primary} w-full justify-center border-2 border-black shadow-[4px_4px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_black] font-bold uppercase transition-all`}
                    >
                      {button.label}
                    </Link>
                  ))
                ) : (
                  <Link
                    href={isAuthenticated ? "/account" : "/account/login"}
                    onClick={closeMobileMenu}
                    className="btn btn-primary w-full justify-center border-2 border-black shadow-[4px_4px_0_black] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[3px_3px_0_black] font-bold uppercase transition-all"
                  >
                    <User className="h-4 w-4 mr-2" />
                    {isAuthenticated ? "My Account" : "Login"}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
    </nav>
  );
}

export default Navigation;
