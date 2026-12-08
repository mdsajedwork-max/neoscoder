"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes, and drop inline theme styles that page
  // animations (e.g. the home GSAP scenes) leave behind, so the class-based theme wins again.
  useEffect(() => {
    setIsOpen(false);
    document
      .querySelectorAll<HTMLElement>("#main-sidebar, .sidebar-light-bg, .sidebar-content")
      .forEach((el) => ["opacity", "filter", "transition", "border-color"].forEach((p) => el.style.removeProperty(p)));
  }, [pathname]);

  if (pathname?.startsWith('/neos-portal')) return null;

  const getLinkClass = (path: string) => {
    const isActive = path === '/' ? pathname === '/' : pathname?.startsWith(path);
    if (isActive) {
      return "text-white font-black text-2xl tracking-wide uppercase border-l-4 border-white pl-4 transition-all";
    }
    return "text-white/60 hover:text-white font-bold text-2xl tracking-wide uppercase pl-4 transition-all";
  };

  const isAccessories = pathname === '/accessories' || pathname?.startsWith('/accessories/');
  const isLight = pathname === '/about' || pathname?.startsWith('/about/') || pathname === '/career' || pathname?.startsWith('/career/') || pathname === '/news-events' || pathname?.startsWith('/news-events/');

  return (
    <>
      <div
        id="main-sidebar"
        className={`fixed left-0 top-0 bottom-0 w-16 md:w-20 bg-black/10 backdrop-blur-xl border-r z-50 pb-8 overflow-hidden transition-all duration-500 hidden md:flex flex-col ${isAccessories || isLight ? 'border-black/10' : 'border-white/10'
          }`}
      >

        {/* Sidebar Base Dark Gradient (as seen in Figma) */}
        <div className="absolute inset-0 z-0 pointer-events-none" style={{
          background: 'linear-gradient(180deg, transparent 40%, rgba(30, 27, 75, 0.4) 70%, rgba(79, 70, 150, 0.8) 100%)'
        }} />

        {/* Light Theme Background Gradient */}
        <div
          className={`sidebar-light-bg absolute inset-0 z-0 transition-opacity duration-500 ${isLight ? 'opacity-100' : 'opacity-0'}`}
          style={{
            background: 'linear-gradient(to bottom, #dacfc6 0%, #e2e3e5 50%, #acb3d1 100%)'
          }}
        />

        {/* Yellow Theme Background Gradient (Accessories) */}
        <div className={`sidebar-yellow-bg absolute inset-0 z-0 transition-opacity duration-500 bg-[#FFEEB8] ${isAccessories ? 'opacity-100' : 'opacity-0'}`} />

        {/* Content */}
        <div className={`sidebar-content relative z-10 w-full h-full flex flex-col items-center justify-between transition-all duration-500 ${isAccessories || isLight ? 'invert' : ''
          }`}>

          {/* Figma-matched solid dark menu block */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-full h-16 md:h-24 flex items-center justify-center bg-[#18181A] text-white/70 hover:text-white transition-colors cursor-pointer border-b border-white/5 shadow-xl"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex flex-col items-center gap-6">
            <a
              href="https://www.linkedin.com/company/neoscoder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
            <a
              href="https://www.facebook.com/neoscoderltd"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg>
            </a>
            <a
              href="https://www.instagram.com/neoscoder.limited?igsi=MTJkcjZqYnJsbDQ1Zw=="
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
            <a
              href="https://www.youtube.com/@Neoscoder"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Slide-out Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed left-16 md:left-20 top-0 bottom-0 right-0 bg-black/60 backdrop-blur-md z-[44]"
              onClick={() => setIsOpen(false)}
            />

            {/* Slide-out Mobile Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
              className="fixed left-16 md:left-20 top-0 bottom-0 right-0 bg-[#08080C]/95 backdrop-blur-2xl z-[45] flex flex-col justify-center px-8 md:px-16 border-l border-white/5"
              onClick={() => setIsOpen(false)}
            >
              <nav className="flex flex-col gap-8" onClick={(e) => e.stopPropagation()}>
                <Link href="/" className={getLinkClass('/')}>Home</Link>
                <Link href="/skybook" className={getLinkClass('/skybook')}>SkyBook</Link>
                <Link href="/accessories" className={getLinkClass('/accessories')}>Accessories</Link>
                <Link href="/software" className={getLinkClass('/software')}>Software</Link>
                <Link href="/news-events" className={getLinkClass('/news-events')}>News &amp; Events</Link>
                <Link href="/career" className={getLinkClass('/career')}>Career</Link>
                <Link href="/about" className={getLinkClass('/about')}>About us</Link>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
