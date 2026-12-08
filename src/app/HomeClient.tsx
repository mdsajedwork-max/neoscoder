"use client";
import React, { useRef, useState, useEffect } from "react";
import HeroSection from "@/components/sections/HeroSection";
import WhoWeAreSection from "@/components/sections/WhoWeAreSection";
import WhatWeDoSection from "@/components/sections/WhatWeDoSection";
import SkybookProSection from "@/components/sections/SkybookProSection";
import AccessoriesSection from "@/components/sections/AccessoriesSection";
import VCardSection from "@/components/sections/VCardSection";
import HrPlatformSection from "@/components/sections/HrPlatformSection";
import NeosNetworkSection from "@/components/sections/NeosNetworkSection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PipesBackground } from "@/components/Pipes";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// Mobile browsers fire `resize` when the address bar shows/hides mid-scroll;
// without this, ScrollTrigger recalculates every pin position on each one.
ScrollTrigger.config({
  ignoreMobileResize: true,
  // Phones run no scroll-pinned timelines, so skip ScrollTrigger's automatic
  // load/resize refresh there (each refresh forces a full layout measure).
  ...(typeof window !== "undefined" && window.innerWidth < 768
    ? { autoRefreshEvents: "visibilitychange" }
    : {}),
});

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const isCarouselHoveredRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isCarouselHoveredRef.current) return;
      setActiveSlide((prev) => (prev === 0 ? 1 : 0));
    }, 8000);
    return () => clearInterval(interval);
  }, []);
  // Synchronize the global header with the active slide specifically during the HR Platform section
  useEffect(() => {
    // Only run this synchronization if the user has scrolled down to the HR section
    if (typeof window === "undefined" || window.scrollY < 2000) return;

    const hrSlide = document.querySelector(".hr-platform-slide");
    if (!hrSlide) return;

    // Check if the HR slide is currently on-screen (translation is near 0)
    const transform = window.getComputedStyle(hrSlide).transform;
    if (transform !== "none") {
      try {
        const matrix = new DOMMatrixReadOnly(transform);
        if (Math.abs(matrix.m41) < 50) {
          const navElements = document.querySelectorAll(
            ".header-nav, .header-support-btn, .sidebar-content",
          );
          const lightLogo = document.querySelector(
            ".header-light-logo",
          ) as HTMLElement;
          const darkLogo = document.querySelector(
            ".header-dark-logo",
          ) as HTMLElement;

          navElements.forEach((el) => {
            (el as HTMLElement).style.transition = "filter 1.5s ease";
            (el as HTMLElement).style.filter =
              activeSlide === 0 ? "invert(1)" : "invert(0)";
          });

          if (lightLogo) {
            lightLogo.style.transition = "opacity 1.5s ease";
            lightLogo.style.opacity = activeSlide === 0 ? "0" : "1";
          }
          if (darkLogo) {
            darkLogo.style.transition = "opacity 1.5s ease";
            darkLogo.style.opacity = activeSlide === 0 ? "1" : "0";
          }
          const headerDarkBg = document.querySelector(".header-dark-bg") as HTMLElement;
          const headerLightBg = document.querySelector(".header-light-bg") as HTMLElement;
          if (headerDarkBg) {
            headerDarkBg.style.transition = "opacity 1.5s ease";
            headerDarkBg.style.opacity = activeSlide === 0 ? "0" : "1";
          }
          if (headerLightBg) {
            headerLightBg.style.transition = "opacity 1.5s ease";
            headerLightBg.style.opacity = activeSlide === 0 ? "1" : "0";
          }
        }
      } catch {
        // Ignore DOMMatrix errors on old browsers
      }
    }
  }, [activeSlide]);

  useGSAP(
    () => {
      // Smooths out iOS momentum/rubber-band scrolling fighting the pinned
      // sections — GSAP's documented fix for pin+touch jank.
      if (ScrollTrigger.isTouch && window.innerWidth >= 768) {
        ScrollTrigger.normalizeScroll(true);
      }

      if (typeof window !== "undefined") {
        if ("scrollRestoration" in window.history) {
          window.history.scrollRestoration = "manual";
        }
        window.scrollTo(0, 0);
        // Clear any lingering inline styles from sub-pages
        const targets = [
          ".header-light-logo", ".header-dark-logo", ".header-dark-bg", ".header-light-bg",
          ".sidebar-light-bg", ".sidebar-yellow-bg", ".sidebar-content", "#main-sidebar",
          ".header-nav", ".header-support-btn", "header"
        ];
        targets.forEach(sel => {
          document.querySelectorAll(sel).forEach(el => {
            const htmlEl = el as HTMLElement;
            htmlEl.style.opacity = "";
            htmlEl.style.filter = "";
            htmlEl.style.borderColor = "";
            htmlEl.style.transition = "";
          });
        });
      }
            const mm = gsap.matchMedia(containerRef);

      mm.add("(min-width: 768px)", (context) => {
          const isMobile = false;

          // ── 1. INITIAL STATE ─────────────────────────────────────────────────
          gsap.set(document.querySelector(".header-light-logo"), { opacity: 1 });
          gsap.set(document.querySelector(".header-dark-logo"), { opacity: 0 });
          gsap.set(document.querySelector(".header-dark-bg"), { opacity: 1 });
          gsap.set(document.querySelector(".header-light-bg"), { opacity: 0 });
          gsap.set(document.querySelectorAll(".header-nav, .header-support-btn, .sidebar-content"), { filter: "none" });
          gsap.set(document.querySelectorAll(".sidebar-light-bg, .sidebar-yellow-bg"), { opacity: 0 });
          gsap.set(document.querySelector("#main-sidebar"), { borderRightColor: "rgba(255,255,255,0.1)" });

          gsap.set(".hero-logo-part", { opacity: 1, y: 0 }); // Wrappers are neutral
          gsap.set(".coder-text", { opacity: 0, y: 250 });
          gsap.set(".neos-text", { opacity: 0, y: 300 });
          gsap.set(".tagline-text", { opacity: 0, y: 350 });
          gsap.set(".globe-container", {
            opacity: 0,
            y: 250,
            scale: isMobile ? 0.5 : 1,
            transformOrigin: "center bottom",
          });

          gsap.set(".who-we-are", { opacity: 0, y: 80 });
          gsap.set(".stats-container", { opacity: 0, y: 80 });
          gsap.set(".what-we-do", { opacity: 0, y: 80 });

          // Pipes swing in rotationally
          gsap.set(".pipe-top-left-intro", {
            opacity: 0,
            y: 0,
            x: 0,
            rotation: 90, // Reversed to come from the correct side
          });
          gsap.set(".pipe-bottom-right-intro", {
            opacity: 0,
            y: 0,
            x: 0,
            rotation: -90, // Reversed to come from the correct side
          });

          // ── 2. SMOOTH INTRO TRANSITION ─────────────────────────────────────────────
          const tl = gsap.timeline({ delay: 0.3 });

          tl.to(
            ".pipe-top-left-intro",
            {
              rotation: 0,
              opacity: 1,
              duration: 1.5,
              ease: "power3.inOut",
            },
            0.2, // Match NEOS CODER text timing
          )
            .to(
              ".pipe-bottom-right-intro",
              {
                rotation: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.inOut",
              },
              0.2, // Match NEOS CODER text timing
            )
            .to(
              ".coder-text",
              {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
              },
              0.2,
            )
            .to(
              ".globe-container",
              {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
              },
              0.4,
            )
            .to(
              ".neos-text",
              {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
              },
              0.6,
            )
            .to(
              ".tagline-text",
              {
                y: 0,
                opacity: 1,
                duration: 1.5,
                ease: "power3.out",
              },
              0.8,
            );

          // ── 3. SCROLL-PINNED TRANSITION ───────────────────────────────────────
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              // Same story, same relative pacing between phases — just less
              // physical scrolling required to get through it on mobile.
              end: isMobile ? "+=900%" : "+=1500%",
              pin: true,
              scrub: 1.2,
            },
          });

          scrollTl
            // Slide all hero logo elements (NEOS, CODER, Tagline) upward & fade out
            .fromTo(
              ".hero-logo-part",
              { y: 0, opacity: 1 },
              { y: -120, opacity: 0, duration: 1 },
              0,
            )

            // Rotate and fade out pipes
            .fromTo(
              ".pipe-top-left-scroll",
              { opacity: 1, rotation: 0 },
              { opacity: 0, rotation: -90, duration: 1 },
              0,
            )
            .fromTo(
              ".pipe-bottom-right-scroll",
              { opacity: 1, rotation: 0 },
              { opacity: 0, rotation: 90, duration: 1 },
              0,
            )

            // "Who we are..." rises from below
            .fromTo(
              ".who-we-are",
              { y: 100, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
              0.3,
            )

            // Stats rise slightly after
            .fromTo(
              ".stats-container",
              { y: 100, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
              0.55,
            )

            // Globe smoothly rounds and goes to the corner
            .fromTo(
              ".globe-container",
              { x: 0 },
              { x: isMobile ? "35vw" : "45vw", duration: 1, ease: "sine.in" },
              0,
            )
            .fromTo(
              ".globe-container",
              { y: 0, scale: isMobile ? 0.9 : 1 },
              {
                y: isMobile ? "-100vh" : "-130vh",
                scale: isMobile ? 1.0 : 1.3,
                duration: 1,
                ease: "sine.out",
              },
              0,
            );

          // ---- PHASE 2: Who We Are -> What We Do ----
          const phase2Start = 2.5;

          scrollTl
            // Fade out Who We Are and Stats
            .to(
              ".who-we-are",
              { y: -50, opacity: 0, duration: 1, ease: "power2.in" },
              phase2Start,
            )
            .to(
              ".stats-container",
              { y: -50, opacity: 0, duration: 1, ease: "power2.in" },
              phase2Start,
            )

            // Move Globe from Top-Right to Middle-Right
            .to(
              ".globe-container",
              {
                y: isMobile ? "-70vh" : "-70vh", // -80vh pushes the globe up from the bottom so it vertically centers
                x: isMobile ? "35vw" : "45vw", // Push right to align the orbital rings exactly as the design
                scale: isMobile ? 0.55 : 1.0, // Reduced scale to make globe smaller
                duration: 1.5,
                ease: "power2.inOut",
              },
              phase2Start,
            )

            // Hide orbitals and logos
            .to(
              ".static-orbitals",
              { opacity: 0, duration: 1.5, ease: "power2.inOut" },
              phase2Start,
            )
            .to(
              ".orbiting-logos",
              { opacity: 0, duration: 1.5, ease: "power2.inOut" },
              phase2Start,
            )

            // Shrink the shock ring so it hugs the globe even closer
            .to(
              ".shock-ring",
              {
                attr: { r: 360 },
                duration: 1.5,
                ease: "power2.inOut",
              },
              phase2Start,
            )

            // Change Globe background color and fade in world map
            .to(
              ".world-map-texture",
              {
                opacity: 1,
                duration: 1.5,
                ease: "power2.inOut",
              },
              phase2Start,
            )
            .to(
              ".globe-sphere",
              {
                background:
                  "radial-gradient(circle at 50% 25%, #182848 0%, #101935 45%, #050a18 100%)",
                duration: 1.5,
                ease: "power2.inOut",
              },
              phase2Start,
            )

            // Fade in What We Do
            .fromTo(
              ".what-we-do",
              { y: 100, opacity: 0 },
              { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
              phase2Start + 1,
            );
          const phase3Start = 5.0;
          scrollTl
            // Fade out What We Do
            .to(
              ".what-we-do",
              { y: -50, opacity: 0, pointerEvents: "none", duration: 1, ease: "power2.in" },
              phase3Start,
            )

            // Keep global vector frame but invert it for light mode
            .to(
              ".global-vector-frame",
              {
                filter: "invert(1) hue-rotate(180deg)",
                mixBlendMode: "multiply",
                opacity: 0.6,
                duration: 1,
              },
              phase3Start,
            )

            // Header transition (crossfade logos, invert text and button mid-slide)
            .fromTo(
              document.querySelector(".header-light-logo"),
              { opacity: 1 },
              { opacity: 0, duration: 0.5, immediateRender: false },
              phase3Start + 1.5,
            )
            .fromTo(
              document.querySelector(".header-dark-logo"),
              { opacity: 0 },
              { opacity: 1, duration: 0.5, immediateRender: false },
              phase3Start + 1.5,
            )
            .fromTo(
              document.querySelector(".header-dark-bg"),
              { opacity: 1 },
              { opacity: 0, duration: 0.5, immediateRender: false },
              phase3Start + 1.5,
            )
            .fromTo(
              document.querySelector(".header-light-bg"),
              { opacity: 0 },
              { opacity: 1, duration: 0.5, immediateRender: false },
              phase3Start + 1.5,
            )
            .fromTo(
              document.querySelectorAll(".header-nav, .header-support-btn"),
              { filter: 'invert(0)' },
              { filter: "invert(1)", duration: 1, immediateRender: false },
              phase3Start + 1.5,
            )

            // Sidebar transition (delayed until slide is almost complete)
            .fromTo(
              document.querySelector(".sidebar-light-bg"),
              { opacity: 0 },
              { opacity: 1, duration: 0.5, immediateRender: false },
              phase3Start + 2.2,
            )
            .fromTo(
              document.querySelector(".sidebar-content"),
              { filter: 'invert(0)' },
              { filter: "invert(1)", duration: 0.5, immediateRender: false },
              phase3Start + 2.2,
            )
            .fromTo(
              document.querySelector("#main-sidebar"),
              { borderRightColor: 'rgba(255,255,255,0.1)' },
              { borderRightColor: "transparent", duration: 0.5, immediateRender: false },
              phase3Start + 2.2,
            )

            // The globe moves from right to left and exits the screen
            .to(
              ".globe-container",
              {
                x: isMobile ? "-150vw" : "-100vw",
                duration: 2.5,
                ease: "power2.inOut",
              },
              phase3Start,
            )
            // Map texture rotates/moves right to left
            .to(
              ".world-map-texture",
              {
                xPercent: -50,
                duration: 2.5,
                ease: "power1.inOut",
              },
              phase3Start,
            )

            // Enable pointer events on the slide container early so it works when it arrives
            .set(".skybook-slide", { pointerEvents: "auto" }, phase3Start)

            // Slide the entire SkyBook section in from the right simultaneously
            .to('.skybook-slide', {
              x: '0vw',
              duration: 2.5,
              ease: 'power2.inOut'
            }, phase3Start)

            // Internal staggering for content to feel dynamic as it arrives
            .fromTo('.skybook-laptop',
              { x: 50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' },
              phase3Start + 1.0
            )
            .fromTo('.skybook-title',
              { x: 50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' },
              phase3Start + 1.2
            )
            .fromTo('.skybook-text',
              { x: 50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' },
              phase3Start + 1.4
            )
            .fromTo('.skybook-buttons',
              { x: 50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' },
              phase3Start + 1.6
            )

            // Slide up the sky vector softly
            .fromTo('.sky-vector',
              { y: '50%', opacity: 0 },
              { y: '0%', opacity: 1, duration: 1.5, ease: 'power2.out' },
              phase3Start + 1.0
            );
          // ---- PHASE 4: SkyBook Pro -> Accessories ----
          const phase4Start = 8.0;
          scrollTl
            // Slide out SkyBook Pro to the left
            .to('.skybook-slide', { x: '-100vw', duration: 2.5, ease: 'power2.inOut' }, phase4Start)

            // Sidebar transition (fade in yellow background)
            .fromTo(document.querySelector('.sidebar-yellow-bg'), { opacity: 0 }, { opacity: 1, duration: 1, immediateRender: false }, phase4Start + 1.5)

            // Enable pointer events
            .set('.accessories-slide', { pointerEvents: 'auto' }, phase4Start)

            // Slide Accessories in from right
            .to('.accessories-slide', { x: '0vw', duration: 2.5, ease: 'power2.inOut' }, phase4Start)

            // Stagger in the elements
            .fromTo('.acc-title', { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, phase4Start + 1.0)
            .fromTo('.acc-keyboard', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, phase4Start + 1.2)
            .fromTo('.acc-headphone', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: 'back.out(1.2)' }, phase4Start + 1.0)
            .fromTo('.acc-text', { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, phase4Start + 1.4)
            .fromTo('.acc-buttons', { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1.5, ease: 'power3.out' }, phase4Start + 1.6);
          // ---- PHASE 5: Accessories -> V Card ----
          const phase5Start = 11.0;

          scrollTl
            // Slide out Accessories to the left
            .to('.accessories-slide', { x: '-100vw', duration: 2.5, ease: 'power2.inOut' }, phase5Start)

            // Revert header to light mode (white text/logo)
            .fromTo(document.querySelector('.header-light-logo'), { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase5Start + 1.5)
            .fromTo(document.querySelector('.header-dark-logo'), { opacity: 1 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase5Start + 1.5)
            .fromTo(document.querySelector('.header-dark-bg'), { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase5Start + 1.5)
            .fromTo(document.querySelector('.header-light-bg'), { opacity: 1 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase5Start + 1.5)
            .fromTo(document.querySelectorAll('.header-nav, .header-support-btn'), { filter: 'invert(1)' }, { filter: 'invert(0)', duration: 1, immediateRender: false }, phase5Start + 1.5)

            // Revert global sideframe to white for dark theme
            .to('.global-vector-frame', { clearProps: 'filter,mixBlendMode', opacity: 1, duration: 1 }, phase5Start + 1.5)

            // Sidebar transition (fade out yellow & light backgrounds to reveal dark default)
            .fromTo(document.querySelector('.sidebar-yellow-bg'), { opacity: 1 }, { opacity: 0, duration: 1, immediateRender: false }, phase5Start + 1.5)
            .fromTo(document.querySelector('.sidebar-light-bg'), { opacity: 1 }, { opacity: 0, duration: 1, immediateRender: false }, phase5Start + 1.5)
            // Revert sidebar content to white icons
            .fromTo(document.querySelector('.sidebar-content'), { filter: 'invert(1)' }, { filter: 'invert(0)', duration: 1, immediateRender: false }, phase5Start + 1.5)

            // Enable pointer events
            .set('.vcard-slide', { pointerEvents: 'auto' }, phase5Start)

            // Slide V Card in from right
            .to(['.vcard-slide', '.vcard-slide-foreground'], { x: '0vw', duration: 2.5, ease: 'power2.inOut' }, phase5Start)

            // vtext.svg fades in from top
            .fromTo('.vcard-vtext', { y: '-50vh', opacity: 0 }, { y: '0vh', opacity: 1, duration: 2.5, ease: 'power3.out' }, phase5Start + 1.0)
            // Neos V Card text fades in from bottom
            .fromTo('.vcard-title', { y: '50vh', opacity: 0 }, { y: '0vh', opacity: 1, duration: 2.5, ease: 'power3.out' }, phase5Start + 1.2);
          // ---- PHASE 6: V Card Content Details ----
          const phase6Start = 14.0;
          scrollTl
            // Scale down the Neos V Card text and move it up smoothly
            .to('.vcard-title', {
              scale: 0.9,
              y: '-18vh',
              duration: 4,
              ease: 'power3.inOut'
            }, phase6Start)
            // Change V Card color to orange (Water fill effect from bottom)
            .to('.vcard-highlight', {
              backgroundPosition: '0% 100%',
              duration: 4,
              ease: 'power3.inOut'
            }, phase6Start)

            // Fade in paragraph and buttons slowly
            .fromTo('.vcard-content',
              { y: 50, opacity: 0 },
              { y: 0, opacity: 1, pointerEvents: 'auto', duration: 3.5, ease: 'power3.out' },
              phase6Start + 1.0
            )

            // Bring in CTO and User images from right/bottom gracefully
            .fromTo('.vcard-cto',
              { x: '30vw', y: '30vh', rotation: 45, transformOrigin: 'bottom right' },
              { x: '0vw', y: '0vh', rotation: 0, duration: 4, ease: 'power4.out' },
              phase6Start + 0.5
            )
            .fromTo('.vcard-user',
              { x: '30vw', y: '30vh', rotation: 45, transformOrigin: 'bottom right' },
              { x: '0vw', y: '0vh', rotation: 0, duration: 4, ease: 'power4.out' },
              phase6Start + 1.0
            );
          // ---- PHASE 7: HR Platform Slide In ----
          const phase7Start = 19.0;
          scrollTl
            // Slide in HR Platform section from right
            .to('.hr-platform-slide', { x: '0vw', duration: 2.5, ease: 'power2.inOut' }, phase7Start)
            // Slide out V-Card foreground so it doesn't linger for Phase 8
            .to('.vcard-slide-foreground', { x: '-100vw', duration: 2.5, ease: 'power2.inOut' }, phase7Start);

          scrollTl.to({}, {
            duration: 0.1,
            onStart: () => setActiveSlide(1),
            onReverseComplete: () => setActiveSlide(0)
          }, phase7Start + 1.5);

          // ---- PHASE 8: NEOS NETWORK Section ----
          const phase8Start = 24.0;
          scrollTl
            .to('.hr-platform-slide', { x: '-100vw', duration: 2.5, ease: 'power2.inOut' }, phase8Start)
            .to('.neos-network-slide', { x: 0, duration: 2.5, ease: 'power2.inOut' }, phase8Start)
            // Ensure Sidebar and Header are visible and white
            .fromTo(document.querySelector('.sidebar-content'), { filter: 'invert(0)' }, { filter: 'invert(0)', duration: 0.5, immediateRender: false }, phase8Start + 1.0)
            .fromTo(document.querySelectorAll('.header-nav, .header-support-btn'), { filter: 'invert(0)' }, { filter: 'invert(0)', duration: 0.5, immediateRender: false }, phase8Start + 1.0)
            .fromTo(document.querySelector('.header-light-logo'), { opacity: 1 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase8Start + 1.0)
            .fromTo(document.querySelector('.header-dark-logo'), { opacity: 0 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase8Start + 1.0)
            .fromTo(document.querySelector('.header-dark-bg'), { opacity: 1 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase8Start + 1.0)
            .fromTo(document.querySelector('.header-light-bg'), { opacity: 0 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase8Start + 1.0);

          // ---- PHASE 9: Neos Network Internal Animation ----
          const phase9Start = 26.5;
          scrollTl
            .to('.neos-network-text', { scale: 0.45, x: '-5vw', duration: 2, ease: 'power2.inOut' }, phase9Start)
            .to('.nn-content-right', { opacity: 1, x: '0vw', duration: 2, ease: 'power2.out' }, phase9Start + 0.5)
            .to('.nn-light-curve', { opacity: 1, y: '-10vh', duration: 2, ease: 'power2.out' }, phase9Start + 1);

          // ---- PHASE 10: Newsletter Section ----
          const phase10Start = 30.0;
          scrollTl
            .to('.nn-light-curve', { scale: 20, duration: 3, ease: 'power3.inOut' }, phase10Start)
            .to('.newsletter-slide', { y: 0, duration: 3, ease: 'power3.inOut' }, phase10Start)
            .fromTo(document.querySelector('.header-light-logo'), { opacity: 1 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase10Start + 2.0)
            .fromTo(document.querySelector('.header-dark-logo'), { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase10Start + 2.0)
            .fromTo(document.querySelector('.header-dark-bg'), { opacity: 1 }, { opacity: 0, duration: 0.5, immediateRender: false }, phase10Start + 2.0)
            .fromTo(document.querySelector('.header-light-bg'), { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, phase10Start + 2.0)
            .fromTo(document.querySelectorAll('.header-nav, .header-support-btn'), { filter: 'invert(0)' }, { filter: 'invert(1)', duration: 0.5, immediateRender: false }, phase10Start + 2.0);

          // ---- PHASE 11: Footer Transition ----
          const phase11Start = 34.0;
          scrollTl
            .fromTo(document.querySelectorAll('#main-sidebar, .header-nav, .header-dark-logo, .header-light-logo, .header-dark-bg, .header-light-bg, .global-vector-frame, .header-support-btn'), { opacity: 1 }, { opacity: 0, duration: 2, ease: 'power2.inOut', immediateRender: false }, phase11Start)
            .to('.newsletter-inner-content', { y: -100, opacity: 0, pointerEvents: 'none', duration: 2, ease: 'power2.inOut' }, phase11Start)
            .to('.newsletter-slide', { paddingLeft: 0, paddingRight: 0, duration: 2.5, ease: 'power3.inOut' }, phase11Start)
            .to('.newsletter-card', { height: '100vh', width: '100vw', maxWidth: '100vw', borderRadius: 0, marginTop: 0, duration: 2.5, ease: 'power3.inOut' }, phase11Start)
            .to('.footer-content', { opacity: 1, y: 0, pointerEvents: 'auto', duration: 2, ease: 'power2.out' }, phase11Start + 1)
            .to('.footer-bg-pattern', { opacity: 1, duration: 2 }, phase11Start + 1);

          if (typeof window !== "undefined") {
            requestAnimationFrame(() => {
              window.scrollTo(0, 0);
              try {
                scrollTl.progress(0, true);
                ScrollTrigger.refresh();
              } catch {
                // Ignore
              }
            });
          }
        }); // end mm.add desktop

      mm.add("(max-width: 767px)", () => {
         // Reset initial GSAP states
         gsap.set([
           ".hero-logo-part", ".who-we-are", ".stats-container", ".what-we-do",
           ".skybook-slide", ".accessories-slide", ".vcard-slide", ".hr-platform-slide",
           ".neos-network-slide", ".newsletter-slide", ".footer-content", ".footer-bg-pattern",
           ".skybook-laptop", ".skybook-title", ".skybook-text", ".skybook-buttons", ".sky-vector",
           ".acc-title", ".acc-keyboard", ".acc-headphone", ".acc-text", ".acc-buttons",
           ".vcard-vtext", ".vcard-title", ".vcard-content", ".vcard-cto", ".vcard-user",
           ".nn-content-right", ".nn-light-curve", ".newsletter-inner-content"
         ], {
           opacity: 1, x: 0, y: 0, xPercent: 0, yPercent: 0, scale: 1, rotation: 0, pointerEvents: "auto", clearProps: "transform"
         });
         
         gsap.set([".globe-container", ".pipes-wrapper", ".pipe-top-left-intro", ".pipe-bottom-right-intro", ".static-orbitals", ".orbiting-logos"], {
           display: "none"
         });

         // Simple scroll reveal
         const sections = [".who-we-are", ".what-we-do", ".skybook-slide", ".accessories-slide", ".vcard-slide", ".hr-platform-slide", ".neos-network-slide", ".newsletter-slide"];
         sections.forEach(sec => {
            gsap.fromTo(sec, 
               { opacity: 0, y: 30 }, 
               { 
                 opacity: 1, y: 0, duration: 0.8, ease: "power2.out", 
                 scrollTrigger: { trigger: sec, start: "top 85%" }
               }
            );
         });
      });

    },
    { scope: containerRef },
  );

  return (
    <div
      id="hero-scroll-container"
      ref={containerRef}
      className="relative w-full h-screen max-md:h-auto max-md:overflow-visible overflow-hidden bg-[#030514] font-sans"
    >
      {/* Global Vector Frame for all sections */}
      <div className="global-vector-frame absolute right-0 top-0 bottom-0 w-[30vw] max-md:hidden max-md:hidden max-w-[450px] pointer-events-none z-[50] flex items-center justify-end">
        {/* Static Mask Container */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{
            WebkitMaskImage: "url(/sideframe.svg)",
            WebkitMaskSize: "auto 150vh",
            WebkitMaskPosition: "right center",
            WebkitMaskRepeat: "no-repeat",
            maskImage: "url(/sideframe.svg)",
            maskSize: "auto 150vh",
            maskPosition: "right center",
            maskRepeat: "no-repeat",
          }}
        >
          {/* Moving Gradient Layer 1 */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.4) 20%, #ffffff 50%, rgba(59,130,246,0.4) 80%, transparent 100%)",
              animation: "translateLight 6s linear infinite",
            }}
          />
          {/* Moving Gradient Layer 2 for extra brightness and glow */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              background:
                "linear-gradient(180deg, transparent 0%, rgba(96,165,250,0.4) 20%, #ffffff 50%, rgba(96,165,250,0.4) 80%, transparent 100%)",
              filter: "blur(3px) drop-shadow(0 0 12px rgba(59,130,246,0.9))",
              animation: "translateLight 6s linear infinite",
            }}
          />
        </div>
      </div>
      <HeroSection />
      <WhoWeAreSection />
      <WhatWeDoSection />
      <SkybookProSection />
      <AccessoriesSection />
      <VCardSection />
      <HrPlatformSection
        activeSlide={activeSlide}
        setActiveSlide={setActiveSlide}
        onHoverChange={(hovered) => {
          isCarouselHoveredRef.current = hovered;
        }}
      />
      <NeosNetworkSection />
      <NewsletterSection />
    </div>
  );
}