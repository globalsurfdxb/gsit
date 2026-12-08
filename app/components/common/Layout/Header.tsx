"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { headerData } from "@/public/data/data";
import CustomButton from "@/app/components/common/CustomButton";
import { ChevronDown, Search } from 'lucide-react';
import { useLenis } from "@/app/components/common/Layout/LenisProvider";
import { usePathname } from "next/navigation";
import Breadcrumb, { type Crumb } from "@/app/components/common/Breadcrumb";
import { CompanyDropdown, MobileMenuSection, ProductsPanel, SolutionsPanel, type MenuKey } from "@/app/components/common/Layout/menu/MenuPanels";

// Breadcrumb from the URL: Home, then one crumb per path segment ("-" shown as a space).
// Each crumb links to the path up to that segment; the last one is the current page (no link). None on the home page.
function crumbsFor(pathname: string): Crumb[] | null {
  const parts = pathname.split("/").filter(Boolean);
  if (!parts.length) return null;
  return [
    { label: "Home", href: "/" },
    ...parts.map((part, i) => ({
      label: decodeURIComponent(part).replace(/-/g, " "),
      href: i < parts.length - 1 ? `/${parts.slice(0, i + 1).join("/")}` : undefined,
    })),
  ];
}
// capsule spacing values, in px — { top-margin, side-margin } per state
const SPACING = {
  top: { mobile: { mt: 24, mx: 16 }, desktop: { mt: 32, mx: 32 } },   // "mt-6 mx-4" / "lg:mt-8 lg:mx-8"
  scrolled: { mobile: { mt: 16, mx: 24 }, desktop: { mt: 16, mx: 48 } }, // "mt-4 mx-6" / "lg:mx-12"
};

export default function Header() {
  const pathname = usePathname();
  const crumbs = crumbsFor(pathname);
  // No "Contact Us" button on the page it links to.
  const showCta = pathname?.replace(/\/+$/, "") !== headerData.cta.href;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const { isHeaderPinned } = useLenis();
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  // Open desktop menu (Solutions / Product & licensing mega menus, Company dropdown) and open mobile section
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const openMenu = (key: MenuKey | null) => {
    cancelClose();
    setMenu(key);
  };
  // Short delay, so the pointer can cross the gap between the nav and the panel
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => setMenu(null), 180);
  };
  const closeAll = () => {
    cancelClose();
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  };

  // Close on navigation (adjusted during render, as React recommends), Escape and a click outside the header
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
    setMobileSection(null);
  }
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onDown = (e: MouseEvent) => {
      if (capsuleRef.current && !capsuleRef.current.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menu]);
  useEffect(() => () => cancelClose(), []);

  // track lg breakpoint (1024px) to pick the right spacing set
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const update = () => {
      const height = el.getBoundingClientRect().height;
      if (height > 0) setHeaderHeight(height);
    };

    update();
    const raf = requestAnimationFrame(update);

    const ro = new ResizeObserver(update);
    ro.observe(el);

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(update);
    }

    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const SCROLL_THRESHOLD = 10;
    const REVEAL_AFTER = 80;

    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 10);

      // An anchor/CTA-triggered scroll is in flight — force the header
      // out of view so the target lands flush at the top, unobstructed.
      if (isHeaderPinned.current) {
        setHidden(true);
        lastScrollY.current = currentY;
        return;
      }

      if (mobileOpen || menu || currentY < REVEAL_AFTER) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < SCROLL_THRESHOLD) return;

      setHidden(delta > 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mobileOpen, menu, isHeaderPinned]);

  const spacingSet = scrolled ? SPACING.scrolled : SPACING.top;
  const { mt, mx } = isDesktop ? spacingSet.desktop : spacingSet.mobile;

  return (
    <>
      <div style={{ height: headerHeight }} aria-hidden="true" />

      <section>
        <motion.header
          initial={false}
          animate={{ y: hidden ? "calc(-100% - 2rem)" : 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="fixed top-0 inset-x-0 z-[999]"
        >
          <motion.div
            animate={{ marginLeft: mx, marginRight: mx }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              ref={capsuleRef}
              onMouseLeave={closeSoon}
              onMouseEnter={cancelClose}
              animate={{ marginTop: mt }}
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              className={`rounded-lg lg:rounded-2xl w-full transition-[background-color,box-shadow] duration-300 ${
                menu === "solutions" || menu === "products"
                  ? "bg-[#FFFFFD] shadow-[0_24px_48px_rgb(17_24_39_/_0.10)]"
                  : scrolled ? "bg-[#FFFFFD] shadow-sm" : "bg-[#FFFFFD]"
              }`}
            >
              {/* The bar alone sets the spacer height, so an open menu overlays the page instead of pushing it down */}
              <div ref={headerRef} className=" p-4 md:px-6.5  lg:p-4">
                <div className="flex items-center justify-between ">

                  <div className="flex gap-[42px]">

                    <Link href="/" className="flex-shrink-0">
                      <Image
                        src={headerData.logo}
                        alt="GS.IT"
                        width={150}
                        height={45}
                        className="h-[20px] w-[66px] lg:h-[30px] lg:w-[110px] xl:h-[45px] xl:w-[150px] object-contain"
                      />
                    </Link>

                    {/* Desktop nav: menu items open their menu on hover or click; the rest are links */}
                    <nav className="hidden lg:flex items-center gap-5 xl:gap-7.5">
                      {headerData.nav.map((item) => {
                        const key = item.menu;
                        const label = "leading-[1.316] text-[14px] xl:text-19 font-medium transition-colors duration-300";
                        if (!key)
                          return (
                            <Link key={item.label} href={item.href} className={`${label} text-paragraph hover:text-primary`}>
                              {item.label}
                            </Link>
                          );
                        const open = menu === key;
                        return (
                          <div key={item.label} className="relative" onMouseEnter={() => openMenu(key)}>
                            <button
                              type="button"
                              aria-expanded={open}
                              aria-haspopup="true"
                              onClick={() => openMenu(open ? null : key)}
                              className={`${label} flex cursor-pointer items-center gap-[7px] ${open ? "text-primary" : "text-paragraph hover:text-primary"}`}
                            >
                              {item.label}
                              <ChevronDown
                                aria-hidden="true"
                                strokeWidth={1.2}
                                className={`size-4 xl:size-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                              />
                            </button>
                            {open && key === "company" && <CompanyDropdown onNavigate={closeAll} />}
                          </div>
                        );
                      })}
                    </nav>


                  </div>

                  {/* Right — search + CTA */}
                  <div className="hidden lg:flex items-center gap-2.5 ">
                    <div className="group">
                      <button className="w-[53px] h-[53px] cursor-pointer flex items-center justify-center border border-[#E0E0E087] rounded-full transition-all duration-300 ">
                        <Search strokeWidth={2} className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12 active:rotate-0" />
                      </button>
                    </div>
                    {showCta && (
                      <CustomButton
                        text={headerData.cta.label}
                        href={headerData.cta.href}
                        icon="/assets/images/icons/fullarrow.svg"
                        bgButton="bg-primary    !py-3   3xl:!py-4"
                        dark={true}
                      />
                    )}
                  </div>

                  {/* Mobile hamburger */}
                  <button
                    className="lg:hidden flex flex-col gap-[5px] p-1"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    aria-label="Toggle menu"
                  >
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
                    <span className={`block w-4.5 h-[2px] rounded-full bg-black transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
                  </button>

                </div>
              </div>

              {/* Desktop mega menus, under the bar inside the same card */}
              <AnimatePresence initial={false}>
                {(menu === "solutions" || menu === "products") && (
                  <motion.div
                    key={menu}
                    className="hidden lg:block"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {menu === "solutions" ? <SolutionsPanel onNavigate={closeAll} /> : <ProductsPanel onNavigate={closeAll} />}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mobile menu */}
              <div
                className={`lg:hidden bg-white  overflow-hidden transition-all duration-300 ${
                  mobileOpen ? "max-h-screen py-4" : "max-h-0"
                }`}
              >
                <div data-lenis-prevent className="container flex max-h-[calc(100dvh-120px)] flex-col gap-1 overflow-y-auto">
                  {headerData.nav.map((item) =>
                    item.menu ? (
                      <div key={item.label} className="border-b border-[#F0F0F0]">
                        <button
                          type="button"
                          aria-expanded={mobileSection === item.menu}
                          onClick={() => setMobileSection(mobileSection === item.menu ? null : item.menu!)}
                          className="flex w-full items-center justify-between px-3 py-3 text-left text-16 transition-colors duration-200 hover:text-primary"
                        >
                          {item.label}
                          <ChevronDown
                            aria-hidden="true"
                            strokeWidth={1.5}
                            className={`size-4 transition-transform duration-300 ${mobileSection === item.menu ? "rotate-180" : ""}`}
                          />
                        </button>
                        {mobileSection === item.menu && <MobileMenuSection menu={item.menu} onNavigate={closeAll} />}
                      </div>
                    ) : (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between px-3 py-3 text-16 border-b border-[#F0F0F0] hover:text-primary transition-colors duration-200"
                      >
                        {item.label}
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    ),
                  )}
                  {showCta && (
                    <div className="pt-4 pb-2">
                      <CustomButton
                        text={headerData.cta.label}
                        href={headerData.cta.href}
                        icon="/assets/images/icons/fullarrow.svg"
                        bgButton="bg-primary"
                        dark={true}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* {crumbs && <Breadcrumb crumbs={crumbs} />} */}
            </motion.div>
          </motion.div>
        </motion.header>
      </section>
    </>
  );
}