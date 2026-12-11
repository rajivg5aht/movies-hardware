"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/data/categories";
import { siteConfig, whatsappLink } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { useLanguage } from "@/lib/language-context";

const CATEGORY_GROUPS = [
  {
    titleKey: "menuBathroomSanitary",
    categoryIds: ["sanitaryware", "bathroom-fittings", "faucets", "showers"],
  },
  { titleKey: "menuTilesSurfaces", categoryIds: ["tiles"] },
  {
    titleKey: "menuPumpsMachinery",
    categoryIds: ["water-pumps", "machinery", "urban-biogas"],
  },
] as const;

export function SiteHeader() {
  const { t, isNepali, toggleLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [comingSoonFeature, setComingSoonFeature] = useState<"cart" | "profile" | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isScrolledRef = useRef(false);
  const isScrollingRef = useRef(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    menuTriggerRef.current?.focus();
  };
  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      pathname !== "/"
    ) {
      return;
    }

    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "instant" });
    window.dispatchEvent(new Event("msttl:restart-hero"));
  };

  useEffect(() => {
    const closeOnHistoryNavigation = () => setMenuOpen(false);
    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => window.removeEventListener("popstate", closeOnHistoryNavigation);
  }, []);

  useEffect(() => {
    let idleTimer = 0;

    const setScrolling = (scrolling: boolean) => {
      if (isScrollingRef.current === scrolling) return;

      isScrollingRef.current = scrolling;
      setIsScrolling(scrolling);
    };

    const updateScrollBrand = () => {
      const scrolled = window.scrollY > 120;
      if (isScrolledRef.current !== scrolled) {
        isScrolledRef.current = scrolled;
        setIsScrolled(scrolled);
      }

      setScrolling(true);
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => setScrolling(false), 220);
    };

    const frameId = window.requestAnimationFrame(updateScrollBrand);
    window.addEventListener("scroll", updateScrollBrand, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(idleTimer);
      window.removeEventListener("scroll", updateScrollBrand);
    };
  }, []);

  useEffect(() => {
    if (!comingSoonFeature) return;

    const timeoutId = window.setTimeout(() => setComingSoonFeature(null), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [comingSoonFeature]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuTriggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const menuCategoryGroups = CATEGORY_GROUPS.map(({ titleKey, categoryIds }) => ({
    title: t[titleKey],
    categories: categories.filter((category) =>
      categoryIds.some((categoryId) => categoryId === category.id)
    ),
  }));

  return (
    <>
      <div className={`utility-bar${isHome ? " utility-bar-home" : ""}`}>
        <div className="shell utility-inner">
          <p>
            <Icon name="pin" size={15} /> {siteConfig.location}
          </p>
          <div className="utility-actions">
            <a href={`tel:${siteConfig.phones.primary}`}>
              <Icon name="phone" size={15} /> {siteConfig.phones.primary}
            </a>
            <a
              href={whatsappLink(
                "Hello Movies Sanitary and Tiles Trade Link, I would like to enquire about a product."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="message" size={15} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <header
        className={`site-header${isHome ? " site-header-home" : ""}${
          isScrolled ? " is-scrolled" : ""
        }${isScrolling ? " is-scrolling" : ""}`}
      >
        <div className="shell nav-wrap nav-wrap-menu">
          <button
            ref={menuTriggerRef}
            className="menu-trigger"
            type="button"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.closeMenu : t.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="menu" size={21} />
            <span>{t.menu}</span>
          </button>

          <Link
            href="/"
            className="brand brand-wordmark"
            aria-label="MSTTL home"
            onClick={handleBrandClick}
          >
            <span className="brand-copy">
              <strong>MSTTL</strong>
            </span>
          </Link>

          <div className="header-actions">
            <button
              className="language-switch"
              onClick={toggleLanguage}
              aria-label="Switch language"
            >
              <span className={!isNepali ? "active" : ""}>EN</span>
              <i>/</i>
              <span className={isNepali ? "active nepali" : ""}>नेपाली</span>
            </button>
            <Link
              href="/products"
              className="header-contact-link"
              aria-label={t.searchProducts}
              title={t.searchProducts}
            >
              <Icon name="search" size={21} />
            </Link>
            <button
              className="header-contact-link header-cart"
              type="button"
              aria-label={t.cart}
              title={t.cart}
              onClick={() => setComingSoonFeature("cart")}
            >
              <Icon name="cart" size={21} />
              <span className="header-cart-count" aria-hidden="true">0</span>
            </button>
            <button
              className="header-contact-link"
              type="button"
              aria-label={t.profile}
              title={t.profile}
              onClick={() => setComingSoonFeature("profile")}
            >
              <Icon name="profile" size={20} />
            </button>
          </div>
          {comingSoonFeature && (
            <span className="header-coming-soon" role="status" aria-live="polite">
              {comingSoonFeature === "cart" ? t.cartComingSoon : t.profileComingSoon}
            </span>
          )}
        </div>
      </header>

      {isHome && (
        <Link
          href="/"
          className={`scroll-brand-badge${isScrolled ? " is-visible" : ""}`}
          aria-label="MSTTL home"
          aria-hidden={!isScrolled}
          tabIndex={isScrolled ? 0 : -1}
          onClick={handleBrandClick}
        >
          MSTTL
        </Link>
      )}

      {menuOpen && (
        <div
          className="mega-menu-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <div
            id="site-menu"
            className="mega-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.menu}
          >
            <aside className="mega-menu-sidebar">
              <button
                ref={closeButtonRef}
                className="menu-close"
                type="button"
                onClick={closeMenu}
              >
                <Icon name="close" size={20} />
                <span>{t.closeMenu}</span>
              </button>

              <nav className="menu-sidebar-links" aria-label={t.menu}>
                <Link
                  href="/products"
                  className="menu-sidebar-link menu-sidebar-current"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.exploreByCategory}
                  <Icon name="chevron" size={17} />
                </Link>
                <Link
                  href="/brands"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.brands}
                </Link>
                <Link
                  href="/blogs"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.blogs}
                </Link>
                <Link
                  href="/about"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.about}
                </Link>
                <Link
                  href="/professionals"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.professionals}
                </Link>
                <Link
                  href="/contact"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.contact}
                </Link>
                <Link
                  href="/faq"
                  className="menu-sidebar-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.faq}
                </Link>
              </nav>

              <div className="menu-sidebar-contact">
                <span>{siteConfig.location}</span>
                <a href={`tel:${siteConfig.phones.primary}`}>
                  <Icon name="phone" size={16} />
                  {siteConfig.phones.primary}
                </a>
              </div>
            </aside>

            <section className="mega-menu-main" aria-labelledby="menu-heading">
              <div className="mega-menu-heading">
                <div>
                  <p className="eyebrow">{t.productCategories}</p>
                  <h2 id="menu-heading">{t.exploreByCategory}</h2>
                </div>
                <Link
                  href="/products"
                  className="menu-all-products"
                  onClick={() => setMenuOpen(false)}
                >
                  {t.viewAllProducts}
                  <Icon name="arrow" size={17} />
                </Link>
              </div>

              <div className="menu-category-grid">
                {menuCategoryGroups.map((group) => (
                  <div className="menu-category-column" key={group.title}>
                    <h3>{group.title}</h3>
                    {group.categories.map((category) => (
                      <Link
                        href={`/products/${category.slug}`}
                        key={category.id}
                        onClick={() => setMenuOpen(false)}
                      >
                        {isNepali ? category.nepali : category.name}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </>
  );
}
