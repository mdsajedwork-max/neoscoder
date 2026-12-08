"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import SkybookCardsSection from "./SkybookCardsSection";
import Reveal from "@/components/Reveal";
import ModelCycler from "./ModelCycler";
import SkybookLineupsSection from "./SkybookLineupsSection";
import NewsletterSection from "@/components/sections/NewsletterSection";

export default function SkybookPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTlRef = useRef<gsap.core.Timeline | null>(null);
  const lockedScrollY = useRef<number | null>(null);

  const handleViewChange = (view: "CARDS" | "DETAILS" | "CONTACT") => {
    if (view !== "CARDS") {
      lockedScrollY.current = window.scrollY;
    } else {
      lockedScrollY.current = null;
    }
  };

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerWidth >= 768 &&
        lockedScrollY.current !== null &&
        window.scrollY !== lockedScrollY.current
      ) {
        window.scrollTo(0, lockedScrollY.current);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: false });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      // Mobile browsers fire `resize` when the address bar shows/hides
      // mid-scroll; without this, ScrollTrigger recalculates every pin
      // position on each one — expensive on this 24,000px timeline.
      ScrollTrigger.config({
        ignoreMobileResize: true,
        ...(window.innerWidth < 768 ? { autoRefreshEvents: "visibilitychange" } : {}),
      });
      // Smooths out iOS momentum/rubber-band scrolling fighting the pin —
      // GSAP's documented fix for pin+touch jank.
            if (ScrollTrigger.isTouch && window.innerWidth >= 768) {
        ScrollTrigger.normalizeScroll(true);
      }

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
      // --- 0. SETTLED STATE FIRST ---
      gsap.set(".skybook-laptop-container", {
        left: "50%",
        top: window.innerWidth < 768 ? "52%" : "55%",
        xPercent: -50,
        yPercent: -50,
        scale: window.innerWidth < 768 ? 1.35 : 0.85,
        rotation: 0,
      });
      gsap.set(".skybook-huge-text", {
        left: "50%",
        top: window.innerWidth < 768 ? "30%" : "33%",
        xPercent: -50,
        yPercent: -50,
        scale: 1,
        opacity: 1,
        rotation: 0,
      });
      gsap.set(".skybook-bottom-content", { opacity: 1, y: 0 });
      gsap.set(".skybook-lineups-section-wrapper", {
        xPercent: 100,
        opacity: 0,
        pointerEvents: "none",
      });
      gsap.set(".newsletter-slide", { y: "100vh" });
      gsap.set(".skybook-newsletter-wrapper", {
        opacity: 0,
        pointerEvents: "none",
      });
      gsap.set(".sidebar-light-bg", { opacity: 0 });
      gsap.set(".sidebar-content", { filter: "invert(0)" });

      // --- 1. SCROLL ANIMATION (EMPTY ON LOAD) ---
      // Created synchronously to establish the ScrollTrigger pin immediately.
      // Left empty so it doesn't fight the intro animation on page load.
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          // Same story, same relative pacing between phases — just less
          // physical scrolling required to get through it on mobile.
          end: window.innerWidth < 768 ? "+=14000" : "+=24000",
          pin: true,
          scrub: 1.2,
        },
      });
      scrollTlRef.current = scrollTl;

      // --- 2. INTRO ANIMATION ---
      // Gracefully animates elements from hidden state TO the settled state.
      const tl = gsap.timeline({ delay: 0.5 });

      tl.from(
        ".skybook-laptop-container",
        {
          scale: window.innerWidth < 768 ? 1.6 : 1.1,
          top: window.innerWidth < 768 ? "52%" : "50%",
          yPercent: -45,
          duration: 2.5,
          ease: "power3.inOut",
        },
        0,
      );

      tl.from(
        ".skybook-huge-text",
        {
          top: window.innerWidth < 768 ? "30%" : "50%",
          opacity: 0.2,
          duration: 2.5,
          ease: "power3.inOut",
        },
        0,
      );

      tl.from(
        ".skybook-bottom-content",
        {
          y: 50,
          opacity: 0,
          duration: 1.5,
          ease: "power3.out",
        },
        1,
      );

      // --- 3. POPULATE SCROLL ANIMATION AFTER INTRO ---
      tl.eventCallback("onComplete", () => {
        scrollTl
          .fromTo(
            ".skybook-bottom-content",
            { opacity: 1 },
            { opacity: 0, duration: 1 },
            0,
          )
          .fromTo(
            ".skybook-laptop-container",
            {
              left: "50%",
              top: window.innerWidth < 768 ? "52%" : "55%",
              rotation: 0,
              scale: window.innerWidth < 768 ? 1.35 : 0.85,
            },
            {
              left: window.innerWidth < 768 ? "85%" : "76%",
              top: "50%",
              rotation: 90,
              scale: window.innerWidth < 768 ? 1.2 : 0.75,
              duration: 2,
              ease: "power2.inOut",
            },
            0,
          )
          .fromTo(
            ".skybook-huge-text",
            {
              left: "50%",
              top: window.innerWidth < 768 ? "30%" : "33%",
              rotation: 0,
              scale: 1,
              opacity: 1,
            },
            {
              left: window.innerWidth < 768 ? "120%" : "86%",
              top: "50%",
              rotation: 90,
              scale: window.innerWidth < 768 ? 0.75 : 0.65,
              opacity: 0,
              duration: 2,
              ease: "power2.inOut",
            },
            0,
          )
          .fromTo(
            ".skybook-hollow-text-container",
            {
              left: "50%",
              top: window.innerWidth < 768 ? "30%" : "33%",
              xPercent: -50,
              yPercent: -50,
              rotation: 0,
              scale: 1,
              opacity: 0,
            },
            {
              left: window.innerWidth < 768 ? "92%" : "86%",
              top: "50%",
              rotation: 90,
              scale: window.innerWidth < 768 ? 1.0 : 0.65,
              opacity: window.innerWidth < 768 ? 0 : 1,
              duration: 2,
              ease: "power2.inOut",
            },
            0,
          )
          .fromTo(
            ".skybook-scroll-content",
            { opacity: 0, pointerEvents: "none" },
            { opacity: 1, pointerEvents: "auto", duration: 0.1 },
            1,
          )
          .fromTo(
            ".scroll-stagger-item",
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              stagger: 0.2,
              duration: 1.5,
              ease: "power2.out",
            },
            1,
          )
          .fromTo(
            ".skybook-video-container",
            { yPercent: 100, opacity: 0 },
            { yPercent: 82, opacity: 1, duration: 1.5, ease: "power2.out" },
            1,
          )
          .to(
            ".skybook-video-container",
            {
              yPercent: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              borderRadius: "0px",
              borderWidth: "0px",
              duration: 2,
              ease: "power2.inOut",
            },
            3,
          )
          .to(".skybook-scroll-content", { opacity: 0, duration: 1 }, 3)
          .to(".skybook-laptop-container", { opacity: 0, duration: 1 }, 3)
          .to(".skybook-hollow-text-container", { opacity: 0, duration: 1 }, 3)
          // Header turns dark to stay legible over the light laptopVideo background
          .to(
            document.querySelector(".header-dark-logo"),
            { opacity: 1, duration: 1 },
            4,
          )
          .to(
            document.querySelector(".header-light-logo"),
            { opacity: 0, duration: 1 },
            4,
          )
          .to(
            document.querySelector(".header-dark-bg"),
            { opacity: 0, duration: 1 },
            4,
          )
          .to(
            document.querySelector(".header-light-bg"),
            { opacity: 1, duration: 1 },
            4,
          )
          .to(
            document.querySelectorAll(".header-nav, .header-support-btn"),
            { filter: "invert(1)", duration: 1 },
            4,
          )
          // Timeline position 5.0: Video container shrinks and peeks to the top (mirroring how it entered from bottom)
          .to(
            ".skybook-video-container",
            {
              width: "70vw",
              height: "80vh",
              left: "15vw",
              borderRadius: "0 0 32px 32px",
              borderWidth: "24px",
              borderColor: "rgba(255, 255, 255, 0.2)",
              yPercent: -82,
              opacity: 1,
              duration: 1.5,
              ease: "power2.inOut",
            },
            5.0,
          )
          // Timeline position 6.0: Video container continues all the way UP off screen
          .to(
            ".skybook-video-container",
            {
              yPercent: -180,
              opacity: 0,
              duration: 1.5,
              ease: "power2.inOut",
            },
            6.0,
          )
          // Header reverts back to white text for dark ultra section
          .to(
            document.querySelector(".header-dark-logo"),
            { opacity: 0, duration: 1 },
            5.5,
          )
          .to(
            document.querySelector(".header-light-logo"),
            { opacity: 1, duration: 1 },
            5.5,
          )
          .to(
            document.querySelector(".header-dark-bg"),
            { opacity: 1, duration: 1 },
            5.5,
          )
          .to(
            document.querySelector(".header-light-bg"),
            { opacity: 0, duration: 1 },
            5.5,
          )
          .to(
            document.querySelectorAll(".header-nav, .header-support-btn"),
            { filter: "invert(0)", duration: 1 },
            5.5,
          )
          // SkyBook Ultra section container becomes active over background
          .fromTo(
            ".skybook-ultra-full-container",
            { opacity: 0, pointerEvents: "none" },
            { opacity: 1, pointerEvents: "auto", duration: 1 },
            5.5,
          )
          // 1. Vertical Accent Line grows down from top
          .fromTo(
            ".skybook-ultra-vertical-line",
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, duration: 1.0, ease: "power3.out" },
            5.7,
          )
          // 2. Paragraph Text appears like a WATER WAVE (word by word ripple)
          .fromTo(
            ".skybook-wave-word",
            { opacity: 0, y: 40, rotateX: -30 },
            {
              opacity: 1,
              y: 0,
              rotateX: 0,
              stagger: 0.03,
              duration: 0.8,
              ease: "back.out(1.5)",
            },
            5.9,
          )
          // 3. Central Laptop Lid Display Frame moves UP from bottom
          .fromTo(
            ".skybook-ultra-laptop-frame",
            { opacity: 0, y: 140 },
            { opacity: 1, y: 0, duration: 1.3, ease: "power3.out" },
            6.5,
          )
          // 4. NeosLogoSky image moves UP inside the Laptop Lid Display Frame
          .fromTo(
            ".skybook-ultra-logo",
            { opacity: 0, y: 60, scale: 0.8, xPercent: -50, yPercent: -50 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              xPercent: -50,
              yPercent: -50,
              duration: 1.1,
              ease: "back.out(1.4)",
            },
            7.0,
          )
          // 5. SKY, BOOK, UL, TRA Title overlay words move UP
          .fromTo(
            ".skybook-ultra-title-item",
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.2,
              duration: 1.0,
              ease: "power3.out",
            },
            7.4,
          )
          // --- 6. SCROLL TRANSITION FROM SKYBOOK ULTRA TO SKYBOOK EDGE ---
          // 6a. Ultra paragraph slides left & fades out
          .to(
            ".skybook-ultra-text-paragraph",
            { opacity: 0, x: -70, duration: 1.2, ease: "power2.inOut" },
            8.4,
          )
          // 6b. Edge paragraph comes from the right
          .fromTo(
            ".skybook-edge-text-paragraph",
            { opacity: 0, x: 80, pointerEvents: "none" },
            {
              opacity: 1,
              x: 0,
              pointerEvents: "auto",
              duration: 1.2,
              ease: "power2.out",
            },
            8.6,
          )
          // 6c. ULTRA word suffix slides UP & fades out
          .to(
            ".skybook-ultra-word-suffix",
            { opacity: 0, y: -50, duration: 1.0, ease: "power2.inOut" },
            8.4,
          )
          // 6d. EDGE word suffix comes from the bottom
          .fromTo(
            ".skybook-edge-word-suffix",
            { opacity: 0, y: 60, pointerEvents: "none" },
            {
              opacity: 1,
              y: 0,
              pointerEvents: "auto",
              duration: 1.2,
              ease: "power3.out",
            },
            8.7,
          )
          // --- 7. SCROLL TRANSITION FROM SKYBOOK EDGE TO SKYBOOK PRO ---
          // 7a. Edge paragraph slides left & fades out
          .to(
            ".skybook-edge-text-paragraph",
            { opacity: 0, x: -70, duration: 1.2, ease: "power2.inOut" },
            10.4,
          )
          // 7b. Pro paragraph comes from the left side
          .fromTo(
            ".skybook-pro-text-paragraph",
            { opacity: 0, x: -80, pointerEvents: "none" },
            {
              opacity: 1,
              x: 0,
              pointerEvents: "auto",
              duration: 1.2,
              ease: "power2.out",
            },
            10.6,
          )
          // 7c. EDGE word suffix slides UP & fades out
          .to(
            ".skybook-edge-word-suffix",
            { opacity: 0, y: -50, duration: 1.0, ease: "power2.inOut" },
            10.4,
          )
          // 7d. PRO word suffix comes from the bottom
          .fromTo(
            ".skybook-pro-word-suffix",
            { opacity: 0, y: 60, pointerEvents: "none" },
            {
              opacity: 1,
              y: 0,
              pointerEvents: "auto",
              duration: 1.2,
              ease: "power3.out",
            },
            10.7,
          )
          // --- 8. GENERATED VIDEO WATER WAVE REVEAL ---
          // 8a. Reveal video container from center with expanding circle (water wave)
          .fromTo(
            ".skybook-generated-video-container",
            {
              clipPath: "circle(0% at 50% 50%)",
              opacity: 1,
              pointerEvents: "none",
            },
            {
              clipPath: "circle(150% at 50% 50%)",
              pointerEvents: "auto",
              duration: 2.0,
              ease: "power2.inOut",
            },
            12.5,
          )
          // --- 9. CARDS SECTION REVEAL (Video disappears like a diamond) ---
          // 9a. Fade in Cards Section behind video
          .fromTo(
            ".skybook-cards-section-wrapper",
            { opacity: 0, pointerEvents: "none" },
            { opacity: 1, pointerEvents: "auto", duration: 0.1 },
            15.0,
          )
          // 9b. Invert header for light Cards Section
          .to(
            document.querySelector(".header-light-logo"),
            { opacity: 0, duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelector(".header-dark-logo"),
            { opacity: 1, duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelector(".header-dark-bg"),
            { opacity: 0, duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelector(".header-light-bg"),
            { opacity: 1, duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelectorAll(".header-nav, .header-support-btn"),
            { filter: "invert(1)", duration: 0.1 },
            15.0,
          )
          // 9c. Invert sidebar for light Cards Section
          .to(
            document.querySelector(".sidebar-light-bg"),
            { opacity: 1, duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelector(".sidebar-content"),
            { filter: "invert(1)", duration: 0.1 },
            15.0,
          )
          .to(
            document.querySelector("#main-sidebar"),
            { borderColor: "rgba(0,0,0,0.1)", duration: 0.1 },
            15.0,
          )
          // 9d. Hide the ultra text and graphic elements to avoid overlap
          .to(
            ".skybook-ultra-anim-text",
            { opacity: 0, pointerEvents: "none", duration: 0.5 },
            15.0,
          )
          .to(
            ".skybook-ultra-anim-graphic",
            { opacity: 0, pointerEvents: "none", duration: 0.5 },
            15.0,
          )
          // 9c. Video clip-path folds into a `< >` diamond gap, then slides apart!
          // Left half is > and moves left. Right half is < and moves right.
          // Using a 10-point polygon to safely separate the pieces without visible connecting diagonal lines.
          .fromTo(
            ".skybook-generated-video-container",
            {
              clipPath:
                "polygon(0% 0%, 50% 0%, 50% 50%, 50% 100%, 50% 100%, 50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%)",
            },
            {
              clipPath:
                "polygon(0% 0%, 25% 0%, 50% 50%, 25% 100%, 75% 100%, 50% 50%, 75% 0%, 100% 0%, 100% 100%, 0% 100%)",
              duration: 1.0,
              ease: "power2.inOut",
            },
            15.0,
          )
          .to(
            ".skybook-generated-video-container",
            {
              clipPath:
                "polygon(-50% 0%, -25% 0%, 0% 50%, -25% 100%, 125% 100%, 100% 50%, 125% 0%, 150% 0%, 150% 100%, -50% 100%)",
              opacity: 0,
              pointerEvents: "none",
              duration: 1.2,
              ease: "power2.inOut",
            },
            15.8,
          )
          // --- 10. SCROLL TRANSITION FROM CARDS TO LINEUPS ---
          .to(
            ".skybook-cards-section-wrapper",
            {
              xPercent: -100,
              opacity: 0,
              pointerEvents: "none",
              duration: 1.2,
              ease: "power2.inOut",
            },
            17.0,
          )
          .to(
            ".skybook-lineups-section-wrapper",
            {
              xPercent: 0,
              opacity: 1,
              pointerEvents: "auto",
              duration: 1.2,
              ease: "power2.inOut",
            },
            17.0,
          )
          // --- 11. SCROLL TRANSITION FROM LINEUPS TO NEWSLETTER ---
          .to(
            ".skybook-lineups-section-wrapper",
            {
              yPercent: -100,
              opacity: 0,
              pointerEvents: "none",
              duration: 2.0,
              ease: "power2.inOut",
            },
            19.5,
          )
          .to(
            ".newsletter-slide",
            { y: 0, duration: 2.0, ease: "power2.inOut" },
            19.5,
          )
          .to(
            ".skybook-newsletter-wrapper",
            {
              opacity: 1,
              pointerEvents: "auto",
              duration: 1.0,
              ease: "power2.inOut",
            },
            19.5,
          )
          // ---- PHASE 12: Footer Transition ----
          .to(
            document.querySelectorAll(
              "#main-sidebar, .header-nav, .header-dark-logo, .header-support-btn, .header-light-bg, .header-light-logo",
            ),
            { opacity: 0, duration: 2.0, ease: "power2.inOut" },
            22.5,
          )
          .to(
            ".newsletter-inner-content",
            { y: -100, opacity: 0, pointerEvents: "none", duration: 2.0, ease: "power2.inOut" },
            22.5,
          )
          .to(
            ".newsletter-slide",
            {
              paddingLeft: 0,
              paddingRight: 0,
              duration: 2.5,
              ease: "power3.inOut",
            },
            22.5,
          )
          .to(
            ".newsletter-card",
            {
              height: "100vh",
              width: "100vw",
              maxWidth: "100vw",
              borderRadius: 0,
              marginTop: 0,
              duration: 2.5,
              ease: "power3.inOut",
            },
            22.5,
          )
          .to(
            ".footer-content",
            { opacity: 1, y: 0, pointerEvents: "auto", duration: 2.0, ease: "power2.out" },
            23.5,
          )
          .to(".footer-bg-pattern", { opacity: 1, duration: 2.0 }, 23.5);

        // Force ScrollTrigger to recognize the newly added tweens
                ScrollTrigger.refresh();
      }); // end eventCallback
      }); // end mm.add desktop

      mm.add("(max-width: 767px)", () => {
         gsap.set([
           ".skybook-laptop-container", ".skybook-huge-text", ".skybook-bottom-content",
           ".skybook-cards-section-wrapper", ".skybook-lineups-section-wrapper", ".skybook-newsletter-wrapper",
           ".skybook-generated-video-container"
         ], {
           x: 0, y: 0, xPercent: 0, yPercent: 0, opacity: 1, pointerEvents: "auto", clearProps: "transform,clipPath", scale: 1, rotation: 0
         });
         
         gsap.set(".skybook-generated-video-container", {
            clipPath: "none"
         });

         gsap.set([".skybook-hollow-text-container"], {
            display: "none"
         });

      });
    },
    { scope: containerRef },
  );

  return (
    <>
      <div
        ref={containerRef}
        className="relative w-full h-screen max-md:h-auto max-md:overflow-visible overflow-hidden bg-black flex justify-center items-center flex-col max-md:block max-md:pt-28"
      >
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {/* Box 1: Top Right Warm/Bronze Glow */}
          <div className="absolute top-[-10%] right-[-5%] w-[45vw] h-[45vw] bg-[#a86a42] rounded-full mix-blend-screen filter blur-[130px] opacity-[0.5] will-change-transform" />

          {/* Right Ambient Magenta Glow (Emitted from screen top) */}
          <div className="absolute top-[20%] right-[10%] w-[40vw] h-[40vw] bg-[#ff007f] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.2] will-change-transform" />

          {/* Right Ambient Cyan Glow (Emitted from screen bottom) */}
          <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-[#00e5ff] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.2] will-change-transform" />

          {/* Box 3: Bottom Left Gray Navy Bluish Ambient (Centered on line) */}
          <div className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[20vw] bg-[#2d4373] rounded-[80%] mix-blend-screen filter blur-[120px] opacity-[0.9] will-change-transform" />
        </div>

        {/* Main Content Container */}
        <div className="relative z-10 w-full h-full max-md:h-auto flex flex-col items-center justify-center max-md:justify-start max-md:gap-6 max-md:pb-12">
          {/* HUGE SKY BOOK TEXT (Solid Intro) */}
          <h1
            className="skybook-huge-text sk-m-title absolute max-md:!static max-md:!translate-x-0 max-md:text-center font-sans font-black tracking-widest z-[50]"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #b2c5ff 0%, #d4b5eb 40%, #eea1c6 70%, #ff8c9f 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              fontSize: "clamp(40px, 14vw, 150px)",
              lineHeight: 1,
              whiteSpace: "nowrap",
              top: "50%",
              left: "50%",
            }}
          >
            SKY BOOK
          </h1>

          {/* HUGE SKY BOOK TEXT (Solid Gradient Fill for Scroll) - decorative duplicate, hidden from a11y/SEO */}
          <div
            className="skybook-hollow-text-container absolute z-10 pointer-events-none opacity-0 flex justify-center items-center"
            aria-hidden="true"
          >
            <h2
              className="font-sans font-black tracking-widest m-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #7d7590 0%, #7a6178 35%, #FF2B84 65%, #FF2B84 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                fontSize: "clamp(40px, 14vw, 150px)",

                lineHeight: 1,
                whiteSpace: "nowrap",
              }}
            >
              SKY BOOK
            </h2>
          </div>

          {/* Laptop Image */}
          <div
            className="skybook-laptop-container absolute max-md:!static max-md:overflow-hidden z-40 w-full flex justify-center items-center"
            style={{
              top: "50%",
              left: "50%",
            }}
          >
            <div className="sk-m-laptop relative w-[130%] max-md:w-[115%] max-w-none md:w-[80%] md:max-w-[1400px] flex justify-center">
              {/* Floor Reflection - Left Pink */}
              <div className="absolute bottom-[-2%] left-[12%] w-[35%] h-[15%] rounded-[100%] bg-[#ff007f] filter blur-[35px] opacity-[0.5] z-[-1] will-change-transform" />

              {/* Floor Reflection - Right Cyan */}
              <div className="absolute bottom-[-2%] right-[12%] w-[35%] h-[15%] rounded-[100%] bg-[#00e5ff] filter blur-[35px] opacity-[0.5] z-[-1] will-change-transform" />

              <img
                src="/sky_laptop.webp"
                alt="SkyBook Pro Laptop"
                className="w-full h-auto object-contain drop-shadow-2xl relative z-10"
              />
            </div>
          </div>

          {/* Bottom Content (Hidden initially) */}
          <div className="skybook-bottom-content absolute max-md:!static max-md:!translate-y-0 bottom-[10%] md:bottom-[4%] left-0 md:left-20 right-0 z-30 opacity-0 pointer-events-auto flex flex-col items-start transform translate-y-10">
            {/* White Background Bar from sidebar edge (increased width) */}
            <div className="bg-white w-[85vw] max-w-[850px] py-3.5 md:py-4 shadow-lg rounded-r-[16px] md:rounded-none">
              <div className="w-full max-w-[1440px] mx-auto px-8 md:px-64">
                <Reveal as="span" from="left" className="block">
                  <h3 className="text-black font-bold text-xl md:text-3xl tracking-wide">
                    Skybook Pro
                  </h3>
                </Reveal>
              </div>
            </div>

            {/* Paragraph Below White Bar */}
            <div className="w-full max-w-[1440px] mx-auto px-8 md:px-16 mt-4 md:mt-6">
              <Reveal from="right" delay={0.15}>
              <p className="text-white text-lg md:text-2xl leading-relaxed font-medium max-w-[750px]">
                Our most powerful laptop designed for heavy lifting,
                <br className="hidden md:block" />
                tailored to your unique style.
              </p>
              </Reveal>
            </div>
          </div>

          {/* Scroll Section Content (Hidden initially, appears on scroll) */}
          <div className="skybook-scroll-content absolute inset-0 z-20 w-full h-full flex items-start pt-[12vh] md:items-center md:pt-0 px-6 md:px-16 max-w-[1440px] mx-auto pointer-events-none opacity-0 max-md:hidden">
            <div className="w-full flex flex-col md:flex-row items-start pr-[25vw] max-md:pr-0 md:pr-0">
              {/* Left Sidebar (Products) */}
              <div className="w-full md:w-[28%] flex flex-col relative mt-[10px] ml-0 shrink-0">
                <div className="absolute left-[7px] top-3 h-[200vh] max-md:!h-[calc(100%-1.5rem)] w-[3px] bg-white/80"></div>

                <div className="scroll-stagger-item flex items-center mb-8 md:mb-16 relative z-10 opacity-0 transform translate-y-10 max-md:!opacity-100 max-md:!translate-y-0 pl-10">
                  <div className="absolute left-0 w-4 h-4 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"></div>
                  <Reveal as="span" from="left" className="block"><h3 className="text-white text-xl md:text-3xl lg:text-4xl font-normal">
                    Skybook Ultra
                  </h3></Reveal>
                </div>

                <div className="scroll-stagger-item flex items-center mb-8 md:mb-16 relative z-10 opacity-0 transform translate-y-10 max-md:!opacity-100 max-md:!translate-y-0 pl-10">
                  <Reveal as="span" from="left" delay={0.1} className="block"><h3 className="text-white text-xl md:text-3xl lg:text-4xl font-normal">
                    Skybook Edge
                  </h3></Reveal>
                </div>

                <div className="scroll-stagger-item flex items-center relative z-10 opacity-0 transform translate-y-10 max-md:!opacity-100 max-md:!translate-y-0 pl-10">
                  <Reveal as="span" from="left" delay={0.2} className="block"><h3 className="text-white text-xl md:text-3xl lg:text-4xl font-bold">
                    Skybook Pro
                  </h3></Reveal>
                </div>
              </div>

              {/* Middle Content */}
              <div className="w-full md:w-[40%] flex flex-col pl-10 pr-2 md:pr-0 mt-10 md:mt-0 relative z-10">
                <h2 className="scroll-stagger-item text-white text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 opacity-0 transform translate-y-10 max-md:!opacity-100 max-md:!translate-y-0 leading-none">
                  <Reveal as="span" from="right" className="block">Why SkyBook?</Reveal>
                </h2>
                <p className="scroll-stagger-item text-white/80 text-sm md:text-xl lg:text-2xl leading-relaxed font-light opacity-0 transform translate-y-10 max-md:!opacity-100 max-md:!translate-y-0 mt-1 md:mt-2">
                  <Reveal as="span" from="right" delay={0.15} className="block">SkyBook laptops make daily tasks smoother and faster. Each
                  model offers powerful performance, long battery life, and a
                  premium feel. Enjoy a reliable device that keeps up with your
                  pace.</Reveal>
                </p>
              </div>
            </div>
          </div>

          {/* Mobile: Why SkyBook + lineup (desktop uses the scroll section above) */}
          <section className="md:hidden w-full px-5 pt-4 pb-6 relative z-10">
            <Reveal from="left">
              <p className="text-white/50 text-xs font-semibold tracking-[0.3em] uppercase mb-3">The lineup</p>
            </Reveal>
            <Reveal from="right" delay={0.05}>
              <h2 className="text-white text-4xl font-black leading-[1.05] mb-4">Why SkyBook?</h2>
            </Reveal>
            <Reveal from="left" delay={0.1}>
              <p className="text-white/70 text-[15px] leading-relaxed">
                SkyBook laptops make daily tasks smoother and faster. Each model offers powerful
                performance, long battery life, and a premium feel. Enjoy a reliable device that
                keeps up with your pace.
              </p>
            </Reveal>
            <div className="grid grid-cols-3 gap-3 mt-7">
              {["Ultra", "Edge", "Pro"].map((m, i) => (
                <Reveal
                  key={m}
                  from={i % 2 ? "right" : "left"}
                  delay={0.08 * i}
                  className={`rounded-2xl px-3 py-4 text-center border ${i === 2 ? "bg-white text-black border-white" : "bg-white/5 text-white border-white/15"}`}
                >
                  <span className={`block text-[11px] font-semibold tracking-widest ${i === 2 ? "text-black/50" : "text-white/40"}`}>
                    0{i + 1}
                  </span>
                  <span className="block text-lg font-bold mt-1">{m}</span>
                  <span className={`block text-[9px] uppercase tracking-[0.2em] mt-0.5 ${i === 2 ? "text-black/50" : "text-white/40"}`}>
                    Skybook
                  </span>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Video Container (Peeks and Expands) */}
          <div
            className="skybook-video-container opacity-0 border-[24px] border-white/20 backdrop-blur-xl bg-white/10 absolute bottom-[80%] flex justify-center items-center overflow-hidden z-[60] shadow-2xl max-md:!static max-md:!w-[92%] max-md:!h-[220px] max-md:!left-auto max-md:!opacity-100 max-md:!border-[8px] max-md:!rounded-[20px] max-md:![transform:none] max-md:my-4"
            style={{
              width: "70vw",
              height: "80vh",
              left: "15vw",
              borderRadius: "32px 32px 0 0",
              transform: "translateY(100%)",
            }}
          >
            <video
              src="/laptop.webm"
              preload="metadata"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>

          {/* SKYBOOK ULTRA SECTION (Post Video Container Scroll Sequence) */}
          <div className="skybook-ultra-full-container absolute inset-0 w-full h-full z-[70] pointer-events-none opacity-0 flex flex-col justify-between overflow-hidden max-md:!static max-md:!h-auto max-md:!opacity-100 max-md:!overflow-visible max-md:!pointer-events-auto">
            {/* Background Gradients & Stardust Scatter (Blue glow strictly beside/below SKY text) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black max-md:hidden">
              {/* Bottom Left Blue-Indigo Glow (Only beside & below SKY text) */}
              <div className="absolute bottom-[-5%] left-0 w-[30vw] h-[20vw] bg-[#223670] rounded-full mix-blend-screen filter blur-[110px] opacity-[0.85] will-change-transform" />

              {/* Bottom Right Warm Bronze-Gold Glow */}
              <div className="absolute bottom-[-5%] right-[0%] w-[32vw] h-[32vw] bg-[#7c4d28] rounded-full mix-blend-screen filter blur-[140px] opacity-[0.55] will-change-transform" />

              {/* Dust / Stardust Particles on the lower-right side */}
              <div
                className="absolute right-0 bottom-0 w-[38vw] h-[50vh] opacity-35 mix-blend-screen pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 70% 60%, rgba(255,180,120,0.4) 0%, transparent 60%), radial-gradient(circle at 85% 40%, rgba(255,220,180,0.6) 1px, transparent 2px), radial-gradient(circle at 75% 75%, rgba(255,200,150,0.5) 1px, transparent 2px), radial-gradient(circle at 90% 65%, rgba(255,200,150,0.4) 1.5px, transparent 2px)`,
                  backgroundSize:
                    "100% 100%, 80px 80px, 120px 120px, 60px 60px",
                }}
              />
            </div>

            {/* Top Left Vertical Accent Line & Paragraph Container */}
            <div className="w-full max-w-[1440px] mx-auto px-8 md:px-16 relative z-10 pointer-events-auto max-md:order-1">
              <div className="skybook-ultra-anim-text flex flex-col items-start max-md:pt-10 max-md:pb-10 pt-[140px] md:pt-[150px] max-w-[900px] relative">
                {/* Thin Vertical Line aligned with NEOS logo */}
                <div
                  className="skybook-ultra-vertical-line absolute -left-4 md:-left-6 top-0 h-[650px] max-md:!h-full w-[3px]"
                  style={{
                    background:
                      "linear-gradient(to bottom, white 0%, white 85%, transparent 100%)",
                  }}
                />
                <div className="relative w-full min-h-[220px]">
                  {/* Ultra Paragraph Text */}
                  <p className="skybook-ultra-text-paragraph text-white/90 text-base md:text-lg lg:text-3xl font-semibold leading-relaxed tracking-wide flex flex-wrap">
                    {[
                      "SkyBook",
                      "Ultra",
                      "delivers",
                      "powerful",
                      "performance",
                      "in",
                      "a",
                      "sleek,",
                      "refined",
                      "design.",
                      "Built",
                      "with",
                      "next-generation",
                      "processing",
                      "and",
                      "all-day",
                      "battery",
                      "life,",
                      "it",
                      "gives",
                      "you",
                      "the",
                      "freedom",
                      "to",
                      "create,",
                      "work,",
                      "and",
                      "do",
                      "more",
                      "without",
                      "limits.",
                      "Its",
                      "lightweight",
                      "yet",
                      "durable",
                      "chassis",
                      "stays",
                      "cool,",
                      "even",
                      "when",
                      "the",
                      "work",
                      "gets",
                      "intense.",
                    ].map((word, idx) => (
                      <span
                        key={idx}
                        className="skybook-wave-word inline-block mr-[0.25em] origin-bottom"
                      >
                        {word}
                      </span>
                    ))}
                  </p>

                  {/* Edge Paragraph Text (Aligned right after vertical line) */}
                  <p className="skybook-edge-text-paragraph absolute top-0 left-0 text-white/90 text-base md:text-lg lg:text-3xl font-semibold leading-relaxed tracking-wide opacity-0 pointer-events-none">
                    SkyBook Edge brings together style, speed, and everyday
                    performance. With a sleek design and energy-efficient
                    architecture, it keeps work, creativity, and multitasking
                    running smoothly, so you can move through every task with
                    ease.
                  </p>

                  {/* Pro Paragraph Text */}
                  <p className="skybook-pro-text-paragraph absolute top-0 left-0 text-white/90 text-base md:text-lg lg:text-3xl font-semibold leading-relaxed tracking-wide opacity-0 pointer-events-none">
                    SkyBook Pro is built for work that demands more. From large
                    datasets and complex workflows to high-end creative tasks, it
                    delivers the performance and reliability professionals need.
                    Prograde graphics and a precision display bring every detail to
                    life with exceptional clarity and trueto-life color.
                  </p>
                </div>
              </div>
            </div>

            {/* Mobile: Ultra / Edge / Pro showcase (desktop uses the animated lid below) */}
            <div className="md:hidden order-2 w-full px-6 py-8 flex flex-col items-center gap-5">
              <Reveal from="right" className="w-[70%] max-w-[260px] aspect-[4/3] rounded-t-[24px] bg-black border-t-2 border-x-2 border-white/20 flex items-center justify-center shadow-[0_-10px_40px_rgba(120,90,255,0.2)]">
                <img src="/NeosLogoSky.png" alt="Neos Logo Sky" className="w-[70%] h-auto object-contain drop-shadow-[0_0_24px_rgba(255,255,255,0.3)]" />
              </Reveal>
              <Reveal from="left" delay={0.1}>
                <ModelCycler />
              </Reveal>
            </div>

            {/* Central Laptop Lid Display Frame */}
            <div className="skybook-ultra-anim-graphic max-md:hidden relative z-10 w-full flex flex-col items-center justify-end mt-auto pb-0">
              {/* Laptop Lid Container */}
              <div className="skybook-ultra-laptop-frame relative w-[48vw] max-w-[50vw] min-w-[320px] h-[55vh] max-h-[560px] bg-black rounded-t-[32px] md:rounded-t-[40px] border-t-[2px] border-x-[2px] border-white/20 shadow-[0_-15px_50px_rgba(45,67,115,0.45),0_0_35px_rgba(0,229,255,0.15)] flex flex-col items-center justify-between overflow-hidden mb-0">
                {/* Glowing Top Rim Accent Highlight */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 opacity-90" />

                {/* 3D Metallic Faceted Neos Diamond Logo Centered inside Lid */}
                <div className="skybook-ultra-logo absolute top-[50%] left-[50%] w-[28vw] max-w-[340px] h-[22vw] max-h-[280px] flex justify-center items-center z-10 pointer-events-none">
                  <img
                    src="/NeosLogoSky.png"
                    alt="Neos Logo Sky"
                    className="w-full h-auto object-contain filter drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                  />
                </div>

                {/* Slide Controls Pill < | > at bottom center of laptop lid */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 z-30 pointer-events-auto flex items-center gap-3 px-3 py-1 rounded-full bg-[#181818]/90 border border-white/15 text-white/80 shadow-lg backdrop-blur-md text-xs">
                  <button className="hover:text-white transition-colors cursor-pointer flex items-center justify-center p-0.5">
                    <ChevronLeft size={14} />
                  </button>
                  <div className="w-[1px] h-3 bg-white/20" />
                  <button className="hover:text-white transition-colors cursor-pointer flex items-center justify-center p-0.5">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* SKYBOOK ULTRA / EDGE Typography Overlaid across Section */}
              <div className="absolute inset-x-0 bottom-[12vh] z-30 w-full px-8 md:px-16 flex justify-center items-center pointer-events-none">
                <h2 className="font-sans font-black tracking-widest text-[6vw] md:text-[6.5vw] leading-none uppercase whitespace-nowrap flex items-center">
                  <span className="skybook-ultra-title-item inline-block text-white font-black">
                    SK
                  </span>
                  <span
                    className="skybook-ultra-title-item inline-block text-transparent font-black mx-2 md:mx-3"
                    style={{
                      WebkitTextStroke: "1.8px #FFFFFF",
                      fontFamily: "Arial, Helvetica, sans-serif",
                      fontWeight: 900,
                    }}
                  >
                    Y BOOK
                  </span>
                  <div className="skybook-ultra-title-item relative inline-flex items-center ml-[2vw]">
                    {/* ULTRA Suffix (Initial) */}
                    <span className="skybook-ultra-word-suffix inline-flex items-center">
                      <span
                        className="text-transparent font-black"
                        style={{
                          WebkitTextStroke: "1.8px #FFFFFF",
                          fontFamily: "Arial, Helvetica, sans-serif",
                          fontWeight: 900,
                        }}
                      >
                        U
                      </span>
                      <span className="text-white font-black">LTRA</span>
                    </span>

                    {/* EDGE Suffix (Comes from bottom on scroll down) */}
                    <span className="skybook-edge-word-suffix absolute left-0 inline-flex items-center opacity-0 pointer-events-none">
                      <span
                        className="text-transparent font-black capitalize"
                        style={{
                          WebkitTextStroke: "1.8px #FFFFFF",
                          fontFamily: "Arial, Helvetica, sans-serif",
                          fontWeight: 900,
                        }}
                      >
                        E
                      </span>
                      <span className="text-white font-black lowercase">
                        dge
                      </span>
                    </span>

                    {/* PRO Suffix (Comes from bottom on scroll down) */}
                    <span className="skybook-pro-word-suffix absolute left-0 inline-flex items-center opacity-0 pointer-events-none">
                      <span
                        className="text-transparent font-black uppercase"
                        style={{
                          WebkitTextStroke: "1.8px #FFFFFF",
                          fontFamily: "Arial, Helvetica, sans-serif",
                          fontWeight: 900,
                        }}
                      >
                        P
                      </span>
                      <span className="text-white font-black uppercase">
                        RO
                      </span>
                    </span>
                  </div>
                </h2>
              </div>
            </div>

            {/* Cards Section Overlay (Hidden until end of timeline) */}
            <div className="skybook-cards-section-wrapper max-md:order-4 max-md:relative md:absolute md:inset-0 z-[75] opacity-0 pointer-events-none max-md:!opacity-100 max-md:!pointer-events-auto">
              <SkybookCardsSection onViewChange={handleViewChange} />
            </div>

            {/* Other Lineups Section Overlay (Hidden until transitioned on scroll) */}
            <div className="skybook-lineups-section-wrapper max-md:order-5 max-md:relative md:absolute md:inset-0 z-[76] opacity-0 pointer-events-none max-md:!opacity-100 max-md:!pointer-events-auto">
              <SkybookLineupsSection />
            </div>

            {/* Newsletter and Footer Section Overlay (Hidden until transitioned on scroll) */}
            <div
              className="skybook-newsletter-wrapper max-md:order-6 max-md:relative md:absolute md:inset-0 z-[77] pointer-events-none bg-white max-md:!opacity-100 max-md:!pointer-events-auto"
              style={{
                backgroundImage:
                  "radial-gradient(#e5e7eb 4px, transparent 1.5px)",
                backgroundSize: "60px 60px",
              }}
            >
              <NewsletterSection />
            </div>

            {/* Intel Core i9 Generated Video Overlay */}
            <div
              className="skybook-generated-video-container max-md:order-3 max-md:relative max-md:h-[340px] max-md:![clip-path:none] max-md:![-webkit-clip-path:none] max-md:![transform:none] md:absolute md:inset-0 z-[80] overflow-hidden opacity-0 pointer-events-none max-md:!opacity-100 max-md:!pointer-events-auto"
              style={{
                clipPath: "circle(0% at 50% 50%)",
                WebkitClipPath: "circle(0% at 50% 50%)",
              }}
            >
              <video
                src="/generated_video.mp4"
                preload="metadata"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute bottom-[10%] md:bottom-[15%] left-0 z-10 flex flex-col items-start gap-1 md:gap-2 w-full">
                <div className="bg-[#fbf24c] w-[90vw] md:w-[75vw] pl-[8vw] md:pl-[105px] py-4 md:py-6">
                  <h3 className="text-black font-bold text-[22px] md:text-[32px] tracking-tight leading-none">
                    Intel core i9
                  </h3>
                </div>
                <p className="text-white text-[20px] md:text-[30px] pl-[8vw] md:pl-[105px] max-w-[95vw] md:max-w-[75vw] leading-[1.3] font-normal mt-2">
                  Work with flair and confidence, the power of the Intel{" "}
                  <br className="hidden md:block" /> Core i9 is at your
                  fingertips.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
