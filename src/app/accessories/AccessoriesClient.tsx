"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Plus, FileText, Search, Keyboard } from "lucide-react";
import { accessoriesData, AccessoryProduct } from "@/data/accessoriesData";
import { footerData } from "@/data/homeData";
import AccessorySplitPanel from "@/components/AccessorySplitPanel";

export default function AccessoriesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    // 1. Set light theme classes on mount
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

  const openDetails = (item: {
    id?: string;
    title: string;
    model?: string;
    description: string;
    image: string;
    price?: string;
    bgImage?: string;
    category?: string;
    specs?: { label: string; value: string }[];
  }) => {
    const slug = item.id || item.model?.toLowerCase() || item.title.toLowerCase().replace(/[^a-z0-9]/g, "");
    router.push(`/accessories/${slug}`);
  };

  // Group accessoriesData.products into pairs of 2 for split panels
  const productPairs = [];
  for (let i = 0; i < accessoriesData.products.length; i += 2) {
    productPairs.push(accessoriesData.products.slice(i, i + 2));
  }

  const filteredProducts = accessoriesData.products.filter((item) => {
    const matchesCategory =
      selectedCategory === "all" ||
      item.title.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesSearch =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 relative">

      {/* 1. NKEYS HERO SECTION */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-between py-24 md:py-32 px-6 overflow-hidden border-b border-gray-100 bg-[#f9fafb]">
        <div
          className="absolute inset-0 z-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `url(${accessoriesData.nkeys.bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div className="z-10 text-center max-w-[800px] flex flex-col items-center gap-6 mt-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-[80px] font-black tracking-tight text-[#080B10] uppercase"
          >
            {accessoriesData.nkeys.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-600 text-base md:text-[18px] leading-[1.6] max-w-[680px]"
          >
            {accessoriesData.nkeys.description}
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
            src={accessoriesData.nkeys.image}
            alt={accessoriesData.nkeys.title}
            className="w-full h-auto object-contain max-h-[480px] drop-shadow-3xl transform hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
            onClick={() => openDetails(accessoriesData.nkeys)}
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
            onClick={() => openDetails(accessoriesData.nkeys)}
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

      {/* 2. DYNAMIC ACCESSORY SPLIT PANELS FOR ALL PRODUCTS (PULSE & NWAVE STYLE) */}
      {productPairs.map((pair, pairIdx) => (
        <React.Fragment key={pairIdx}>
          <section className="w-full min-h-[90vh] flex flex-col md:flex-row border-b border-gray-100">
            {pair.map((product, pIdx) => {
              const isSingle = pair.length === 1;

              return (
                <AccessorySplitPanel
                  key={product.title}
                  title={product.title}
                  description={product.description}
                  image={product.image}
                  bgImage={product.bgImage}
                  price={product.price}
                  isUpcoming={!product.price || (product as AccessoryProduct).tag === "UPCOMING"}
                  bordered={!isSingle && pIdx === 0}
                  fullWidth={isSingle}
                  onDetailsClick={() => openDetails(product)}
                  onContactClick={() => (window.location.href = "/support")}
                />
              );
            })}
          </section>
          <div className="w-full md:h-5 h-2 bg-white border-y border-gray-100/30" />
        </React.Fragment>
      ))}

      {/* 3. SEARCH & PRODUCTS GRID SECTION */}
      <section
        className="w-full min-h-[60vh] flex flex-col items-center justify-center py-24 px-6 relative overflow-hidden bg-[#fafafa]"
        style={{
          backgroundImage: `url(${accessoriesData.search.bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="z-10 text-center max-w-[1340px] w-full flex flex-col items-center gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-[56px] font-black tracking-tight text-[#080B10] uppercase leading-tight"
          >
            {accessoriesData.search.title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-600 text-base md:text-lg leading-[1.6] max-w-[700px]"
          >
            {accessoriesData.search.description}
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            onSubmit={(e) => e.preventDefault()}
            className="w-full max-w-[600px] mt-6 flex flex-col sm:flex-row items-center gap-4"
          >
            <div className="relative w-full h-[60px] shadow-sm">
              <input
                type="text"
                placeholder="Search Here"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-full bg-white text-black pl-6 pr-14 rounded-[12px] border border-gray-200 outline-none focus:ring-2 focus:ring-black/10 placeholder-gray-400 font-medium text-[16px] transition-all"
              />
              <div className="absolute right-5 top-[50%] -translate-y-1/2 text-gray-400">
                <Keyboard size={22} />
              </div>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto h-[60px] px-8 bg-black hover:bg-black/90 text-white font-bold rounded-[12px] flex items-center justify-center gap-3 transition-colors shadow-md whitespace-nowrap text-[16px] cursor-pointer"
            >
              <span>Search</span>
              <Search size={18} />
            </button>
          </motion.form>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
            {["all", "keyboard", "mouse", "headphone", "hub", "pos"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${selectedCategory === cat
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-600 border-gray-200 hover:border-black"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid of Catalog Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full mt-8">
            {filteredProducts.map((prodItem, idx) => {
              const prod = prodItem as AccessoryProduct;
              const isUpcoming = !prod.price || prod.tag === "UPCOMING";
              return (
                <div
                  key={idx}
                  onClick={() => openDetails(prod)}
                  className="bg-white rounded-[24px] border border-gray-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer text-left relative"
                >
                  <div className="w-full h-40 bg-[#f8f9fa] rounded-[16px] flex items-center justify-center p-4 mb-4 relative">
                    {isUpcoming && (
                      <span className="absolute top-3 right-3 text-[10px] font-extrabold uppercase tracking-wider bg-black text-white px-2.5 py-1 rounded-full shadow-sm z-10">
                        UPCOMING
                      </span>
                    )}
                    <img
                      src={prod.image}
                      alt={prod.title}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-black mb-1 group-hover:text-gray-700 transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                      {prod.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className={`font-bold text-sm ${isUpcoming ? "text-gray-700 bg-gray-100 px-2.5 py-1 rounded-full text-xs" : "text-black"}`}>
                      {prod.price || "UPCOMING"}
                    </span>
                    <div className="bg-black text-white p-2 rounded-full">
                      <FileText size={14} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer
        className="accessories-footer-section relative w-full bg-[#030508] text-white flex flex-col items-center justify-center overflow-hidden py-16 md:py-24 px-6"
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
                        {(social.icon === 'facebook' || social.icon?.toLowerCase() === 'facebook') && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>}
                        {(social.icon === 'instagram' || social.icon?.toLowerCase() === 'instagram') && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>}
                        {(social.icon === 'linkedin' || social.icon?.toLowerCase() === 'linkedin') && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>}
                        {(social.icon === 'tiktok' || social.icon?.toLowerCase() === 'tiktok') && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>}
                        {(social.icon === 'youtube' || social.icon?.toLowerCase() === 'youtube') && <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>}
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
