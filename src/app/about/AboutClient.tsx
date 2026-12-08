"use client";

import React, { useEffect } from "react";
import { aboutData } from "@/data/aboutData";
import AboutHero from "@/components/sections/AboutHero";
import AboutLeaders from "@/components/sections/AboutLeaders";
import AboutJoin from "@/components/sections/AboutJoin";
import AboutAkij from "@/components/sections/AboutAkij";
import AboutThankYou from "@/components/sections/AboutThankYou";
import AboutFooter from "@/components/sections/AboutFooter";

export default function AboutPage() {
  useEffect(() => {
    // 1. Force light theme header and sidebar styles on mount
    const headerLight = document.querySelector(".header-light-logo") as HTMLElement;
    const headerDark = document.querySelector(".header-dark-logo") as HTMLElement;
    const headerDarkBg = document.querySelector(".header-dark-bg") as HTMLElement;
    const headerLightBg = document.querySelector(".header-light-bg") as HTMLElement;
    const headerNav = document.querySelectorAll(".header-nav, .header-support-btn");
    const sidebarLightBg = document.querySelector(".sidebar-light-bg") as HTMLElement;
    const sidebarContent = document.querySelector(".sidebar-content") as HTMLElement;
    const mainSidebar = document.querySelector("#main-sidebar") as HTMLElement;
    const header = document.querySelector("header") as HTMLElement;

    if (header) {
      header.style.transition = "opacity 0.5s ease, filter 0.5s ease";
    }
    if (mainSidebar) {
      mainSidebar.style.transition = "opacity 0.5s ease, border-color 0.5s ease";
    }

    if (headerLight) headerLight.style.opacity = "0";
    if (headerDark) headerDark.style.opacity = "1";
    if (headerDarkBg) headerDarkBg.style.opacity = "0";
    if (headerLightBg) headerLightBg.style.opacity = "1";
    headerNav.forEach((el) => {
      (el as HTMLElement).style.filter = "invert(1)";
    });
    if (sidebarLightBg) sidebarLightBg.style.opacity = "1";
    if (sidebarContent) sidebarContent.style.filter = "invert(1)";
    if (mainSidebar) mainSidebar.style.borderColor = "rgba(0,0,0,0.1)";

    return () => {
      // Revert styles on unmount
      if (headerLight) headerLight.style.opacity = "";
      if (headerDark) headerDark.style.opacity = "";
      if (headerDarkBg) headerDarkBg.style.opacity = "";
      if (headerLightBg) headerLightBg.style.opacity = "";
      headerNav.forEach((el) => {
        (el as HTMLElement).style.filter = "";
      });
      if (sidebarLightBg) sidebarLightBg.style.opacity = "";
      if (sidebarContent) sidebarContent.style.filter = "";
      if (mainSidebar) {
        mainSidebar.style.borderColor = "";
        mainSidebar.style.opacity = "";
      }
      if (header) header.style.opacity = "";
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 overflow-x-hidden">

      {/* 1. HERO SECTION */}
      <AboutHero data={aboutData.hero} />

      {/* Section Divider */}
      {/* <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" /> */}

      {/* 1.5. LEADERS SECTION */}
      {/* <AboutLeaders /> */}

      {/* Section Divider */}
      <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" />

      {/* 2. JOIN TEAM SECTION */}
      <AboutJoin data={aboutData.joinSection} />

      {/* Section Divider */}
      <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" />

      {/* 3. AKIJ VENTURE SECTION */}
      <AboutAkij data={aboutData.akijSection} />

      {/* Section Divider */}
      <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" />

      {/* 4. THANK YOU SECTION */}
      <AboutThankYou data={aboutData.thankYouSection} />

      {/* 5. FOOTER SECTION */}
      <AboutFooter data={aboutData.footer} />

    </div>
  );
}
