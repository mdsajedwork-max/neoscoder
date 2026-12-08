"use client";

import React, { RefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import NewsletterSection from "@/components/sections/NewsletterSection";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Newsletter -> footer ending shared by the News & Events list and article pages: same card + morph
// as the home page, scrubbed while pinned (desktop only; NewsletterSection already stacks newsletter
// and footer on mobile).
//
// `watch` = the block of content ABOVE this footer. The pin's start is measured once, so it is
// re-measured whenever that block changes height (pagination, filters, images, fonts); otherwise the
// card pins at a stale position and overlaps the content. Only that block is observed: the pin
// spacer itself changes the page height, so observing the whole page would loop.
export default function NewsletterFooter({ watch, content }: { watch: RefObject<HTMLElement | null>; content?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(ref).add("(min-width: 768px)", () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: ref.current, start: "top top", end: "+=150%", pin: true, scrub: 1 },
          })
          .to(document.querySelectorAll("#main-sidebar, .header-nav, .header-dark-logo, .header-light-logo, .header-dark-bg, .header-light-bg, .header-support-btn"), { opacity: 0, duration: 2, ease: "power2.inOut" }, 0)
          .to(".newsletter-inner-content", { y: -100, opacity: 0, pointerEvents: "none", duration: 2, ease: "power2.inOut" }, 0)
          .to(".newsletter-slide", { paddingLeft: 0, paddingRight: 0, duration: 2.5, ease: "power3.inOut" }, 0)
          .to(".newsletter-card", { height: "100vh", width: "100vw", maxWidth: "100vw", borderRadius: 0, marginTop: 0, duration: 2.5, ease: "power3.inOut" }, 0)
          .to(".footer-content", { opacity: 1, y: 0, pointerEvents: "auto", duration: 2, ease: "power2.out" }, 1)
          .to(".footer-bg-pattern", { opacity: 1, duration: 2 }, 1);
      });
    },
    { scope: ref }
  );

  useEffect(() => {
    const el = watch.current;
    if (!el) return;
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [watch]);

  // Offsets the page's md:pl-20 sidebar padding; the slide adds its own.
  return (
    <div ref={ref} className="relative w-full md:w-[calc(100%+5rem)] md:-ml-20 md:h-screen bg-white md:[&_.newsletter-slide]:translate-y-0">
      <NewsletterSection content={content} />
    </div>
  );
}
