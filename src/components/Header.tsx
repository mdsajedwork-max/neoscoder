'use client';

import React, { useState, useEffect } from 'react';
import { Plus, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { headerData } from '@/data/headerData';

const lightPages = ['/accessories', '/about', '/career', '/news-events', '/software', '/support'];
const isLightPath = (path: string | null) =>
  !!path && lightPages.some((p) => path === p || path.startsWith(p + '/'));

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change, and drop inline theme styles that page
  // animations (e.g. the home GSAP scenes) leave behind, so isLight wins again.
  useEffect(() => {
    setIsMobileMenuOpen(false);
    const light = isLightPath(pathname);
    document
      .querySelectorAll<HTMLElement>("header, .header-dark-bg, .header-light-bg, .header-light-logo, .header-dark-logo")
      .forEach((el) => ["opacity", "filter", "transition"].forEach((p) => el.style.removeProperty(p)));
    document.querySelectorAll<HTMLElement>(".header-nav, .header-support-btn").forEach((el) => {
      el.style.removeProperty("opacity");
      el.style.removeProperty("transition");
      el.style.filter = light ? "invert(1)" : "none";
    });
  }, [pathname]);

  if (pathname?.startsWith('/neos-portal')) return null;

  const isLight = isLightPath(pathname);

  const getLinkClass = (path?: string) => {
    if (!path) return "text-white/70 hover:text-white transition-colors pb-1";
    const isActive = path === '/' ? pathname === '/' : pathname?.startsWith(path);
    if (isActive) {
      return "text-white border-b-2 border-white pb-1 font-medium";
    }
    return "text-white/70 hover:text-white transition-colors pb-1";
  };

  return (
    <>
      <header className={`fixed top-0 left-0 md:left-20 right-0 h-16 md:h-24 z-40 max-md:z-[120] transition-all duration-300 ${isLight ? 'header-light-theme' : ''
        }`}>
        {/* Dark Theme Glass Background Blur */}
        <div
          className={`header-dark-bg absolute inset-0 bg-[#030514]/75 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20 transition-opacity duration-500 pointer-events-none ${isLight ? "opacity-0" : "opacity-100"
            }`}
        />

        {/* Light Theme Glass Background Blur */}
        <div
          className={`header-light-bg absolute inset-0 bg-white/80 backdrop-blur-md border-b border-black/10 shadow-sm transition-opacity duration-500 pointer-events-none ${isLight ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Header main container */}
        <div className="relative w-full max-w-[1440px] mx-auto h-full flex items-center justify-between px-4 sm:px-8 md:px-16 z-30">

          <div className="flex items-center gap-4">
            {/* Hamburger Toggle (Mobile Only) */}
            <button
              className="header-nav md:hidden text-white hover:text-white/80 transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(true)}
              style={{ filter: isLight ? 'invert(1)' : 'none' }}
              aria-label="Open mobile menu"
            >
              <Menu size={24} />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 relative h-6 md:h-10 w-[120px] md:w-[150px] cursor-pointer">
              <img
                src={headerData.logoLight}
                alt="NEOS CODER Logo"
                className={`absolute inset-0 h-full w-auto header-light-logo transition-opacity duration-300 ${isLight ? "opacity-0" : "opacity-100"
                  }`}
              />
              <img
                src={headerData.logoDark}
                alt="NEOS CODER Dark Logo"
                className={`absolute inset-0 h-full w-auto header-dark-logo transition-opacity duration-300 ${isLight ? "opacity-100" : "opacity-0"
                  }`}
              />
            </Link>
          </div>

          {/* Navigation (Desktop) */}
          <nav
            className="header-nav hidden lg:flex items-center gap-4 xl:gap-8 whitespace-nowrap text-sm text-white/70 transition-all duration-300"
            style={{ filter: isLight ? 'invert(1)' : 'none' }}
          >
            {headerData.navLinks.map((link, idx) => (
              <Link key={idx} href={link.href || "/"} className={getLinkClass(link.href)}>
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Support Button */}
          <Link href={headerData.supportButton.href}>
            <button
              className="header-support-btn bg-white text-black px-3 py-1.5 md:px-4 md:py-2 font-medium text-xs md:text-sm flex items-center gap-1 md:gap-2 hover:bg-white/90 transition-colors rounded-sm cursor-pointer"
              style={{ filter: isLight ? 'invert(1)' : 'none' }}
            >
              <span className="hidden sm:inline">{headerData.supportButton.label}</span>
              <span className="sm:hidden">Support</span>
              <Plus size={16} className="w-3 h-3 md:w-4 md:h-4" />
            </button>
          </Link>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-[1000] bg-[#030514] text-white flex flex-col transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
          <Link href="/" className="relative h-6 w-[120px] cursor-pointer">
            <img src={headerData.logoLight} alt="NEOS CODER Logo" className="h-full w-auto" />
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-white/70 hover:text-white"
            aria-label="Close mobile menu"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col p-6 gap-6 text-xl overflow-y-auto">
          {headerData.navLinks.map((link, idx) => (
            <Link key={idx} href={link.href || "/"} className="border-b border-white/10 pb-4">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
