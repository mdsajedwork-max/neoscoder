"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, FileText, Search } from "lucide-react";
import { softwareData, SoftwareProductItem } from "@/data/softwareData";
import { footerData } from "@/data/homeData";
import AccessorySplitPanel from "@/components/AccessorySplitPanel";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

export default function SoftwarePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    // 1. Set light theme header & sidebar styles on mount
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

  const openDetails = (item: SoftwareProductItem) => {
    router.push(`/software/${item.id}`);
  };

  // Group software products into pairs of 2 for side-by-side split panels
  const filteredProducts = softwareData.products.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" ||
      item.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      item.title.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const productPairs = [];
  for (let i = 0; i < filteredProducts.length; i += 2) {
    productPairs.push(filteredProducts.slice(i, i + 2));
  }

  const categories = ["all", "Retail", "Enterprise", "Payroll", "Healthcare", "Mobility", "Food & Beverage", "Signage", "Digital"];

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 relative">
      <Header />
      <Sidebar />

      {/* 1. SOFTWARE FEATURED HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-between py-24 md:py-32 px-6 overflow-hidden border-b border-gray-100 bg-[#f9fafb]">
        <div
          className="absolute inset-0 z-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url(${softwareData.hero.bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="z-10 text-center max-w-[850px] flex flex-col items-center gap-6 mt-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-[76px] font-black tracking-tight text-[#080B10] uppercase"
          >
            {softwareData.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-600 text-base md:text-[18px] leading-[1.6] max-w-[720px]"
          >
            {softwareData.hero.description}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
          className="w-full max-w-[1050px] flex justify-center items-center my-8 z-10"
        >
          <img
            src={softwareData.hero.image}
            alt={softwareData.products[0].title}
            className="w-full h-auto object-contain max-h-[460px] drop-shadow-3xl transform hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
            onClick={() => openDetails(softwareData.products[0])}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-row items-center justify-center gap-4 z-10 w-full"
        >
          <button
            onClick={() => openDetails(softwareData.products[0])}
            className="border border-black/30 hover:border-black text-black transition-all px-8 py-3.5 rounded-[4px] flex items-center justify-center gap-2.5 font-bold text-sm md:text-base bg-transparent hover:bg-black/5 cursor-pointer"
          >
            <span>Details</span>
            <FileText size={18} className="text-black/70" />
          </button>
          <a
            href="/support"
            className="bg-black hover:bg-black/90 text-white transition-all px-8 py-3.5 rounded-[4px] flex items-center justify-center gap-2.5 font-bold text-sm md:text-base shadow-md cursor-pointer"
          >
            <span>Contact Us</span>
            <div className="bg-white text-black rounded-full p-0.5 flex items-center justify-center">
              <Plus size={14} strokeWidth={3} />
            </div>
          </a>
        </motion.div>
      </section>

      <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" />

      {/* 2. DYNAMIC SOFTWARE SPLIT PANELS FOR ALL PRODUCTS */}
      {productPairs.map((pair, pairIdx) => (
        <React.Fragment key={pairIdx}>
          <section className="w-full min-h-[90vh] flex flex-col md:flex-row border-b border-gray-100">
            {pair.map((item, itemIdx) => {
              const isSingle = pair.length === 1;

              return (
                <AccessorySplitPanel
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  image={item.image}
                  bgImage={item.bgImage}
                  bordered={!isSingle && itemIdx === 0}
                  fullWidth={isSingle}
                  onDetailsClick={() => openDetails(item)}
                  onContactClick={() => (window.location.href = "/support")}
                />
              );
            })}
          </section>

          <div className="w-full h-2 md:h-5 bg-white border-y border-gray-100/30" />
        </React.Fragment>
      ))}

      {/* 3. SEARCH & CATEGORY CATALOG GRID */}
      <section className="w-full py-20 px-6 md:px-12 max-w-[1340px] mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-gray-200">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-black uppercase">
              SOFTWARE CATALOG
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-1">
              Browse our comprehensive lineup of intelligent enterprise solutions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative flex-1 md:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search software..."
                className="w-full bg-gray-100 border border-transparent rounded-full py-2.5 pl-4 pr-10 text-sm text-black focus:outline-none focus:bg-white focus:border-black transition-all"
              />
              <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${selectedCategory === cat
                    ? "bg-black text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                  {cat === "all" ? "All Suites" : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group bg-[#f9fafb] border border-gray-200/80 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl hover:border-black/20 transition-all duration-300 relative overflow-hidden"
            >
              {/* Background Thumbnail Image */}
              <div
                className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                style={{
                  backgroundImage: `url(${item.bgImage})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-700 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-gray-200/90 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-black/80" />
                    {item.category}
                  </span>
                </div>

                <div className="h-48 w-full flex items-center justify-center my-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                    onClick={() => openDetails(item)}
                  />
                </div>

                <div>
                  {(() => {
                    const parts = item.title.split(/ — | - /);
                    const mainTitle = parts[0];
                    const subtitle = parts.slice(1).join(" — ");

                    return (
                      <div className="flex flex-col gap-1">
                        <h3 className="text-2xl font-black tracking-tight text-black group-hover:text-gray-800 transition-colors">
                          {mainTitle}
                        </h3>
                        {subtitle && (
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                            {subtitle}
                          </p>
                        )}
                      </div>
                    );
                  })()}
                  <p className="text-gray-600 text-sm leading-relaxed mt-2.5 line-clamp-3 font-normal">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-6 mt-6 border-t border-gray-200/60">
                <span className="text-sm font-bold text-black">{item.price || "Enterprise"}</span>
                <button
                  onClick={() => openDetails(item)}
                  className="bg-black hover:bg-black/80 text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Details</span>
                  <FileText size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. FOOTER SECTION */}
      <footer
        className="software-footer-section relative w-full bg-[#030508] text-white flex flex-col items-center justify-center overflow-hidden py-16 md:py-24 px-6"
        style={{
          backgroundImage: 'radial-gradient(circle, #2a2a2d 1.5px, transparent 1.5px)',
          backgroundSize: '60px 60px',
        }}
      >
        <div className="w-[75vw] max-w-[1200px] flex flex-col items-start gap-16 md:gap-20 relative z-10">
          <div>
            <img src="/neos-logo.svg" alt="NeosCoder" className="h-12 md:h-14" />
          </div>

          <div className="flex flex-col lg:flex-row justify-between w-full relative gap-12 lg:gap-8">
            {/* Corporate Office Address */}
            <div className="flex flex-col gap-4 max-w-[340px]">
              <h3 className="font-bold text-xl md:text-2xl mb-2 text-white">Corporate Office</h3>
              <div className="text-gray-300 text-sm md:text-base leading-relaxed space-y-1 bg-white/5 p-5 rounded-2xl border border-white/10">
                <p className="text-gray-400">House NO -319/C</p>
                <p className="text-gray-400">East Monipur Senpara, Mirpur-10, Dhaka</p>
                <p className="text-white font-medium pt-2 border-t border-white/10">Contact: +880 1340-975988</p>
              </div>
            </div>

            {/* Important Links */}
            <div>
              <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8">Important links</h3>
              <ul className="flex flex-col gap-4">
                {footerData.importantLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.url} className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-[240px] md:w-[260px] border-b border-white/10">
                      <span className="text-base md:text-lg font-medium">{link.name}</span>
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8">Follow us on</h3>
              <ul className="flex flex-col gap-4">
                {footerData.socialLinks.map(social => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-[240px] md:w-[260px] border-b border-white/10"
                    >
                      <span className="text-base md:text-lg font-medium">{social.name}</span>
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                        {social.icon === 'facebook' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>}
                        {social.icon === 'instagram' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>}
                        {social.icon === 'linkedin' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>}
                        {social.icon === 'youtube' && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>}
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8 text-white">Certifications</h3>
              <div className="flex flex-row items-center gap-6 md:gap-8">
                <img src="/basis.png" alt="BASIS Member" className="h-14 md:h-20 w-auto object-contain" />
                <img src="/iso.png" alt="ISO Certified" className="h-16 md:h-24 w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>

        <div className="w-full text-center text-[#777] mt-16 md:mt-24 text-sm font-medium z-10">
          <p>{footerData.copyright}</p>
        </div>
      </footer>

    </div>
  );
}
