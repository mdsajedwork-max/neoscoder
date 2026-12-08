"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Search,
  Download,
  SlidersHorizontal,
  Bot,
  ArrowLeft,
  CheckCircle2,
  Mail,
  Phone,
  MessageSquare,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import SupportCard from "@/components/SupportCard";
import { supportData, DriverItem } from "@/data/supportData";

export default function SupportPage() {
  const [viewState, setViewState] = useState<"SUPPORT" | "DRIVERS" | "REACH_OUT">("SUPPORT");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Reach out form state
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");

  useEffect(() => {
    // Force light theme header and sidebar styles on mount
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

  const filteredDrivers = useMemo(() => {
    if (!searchQuery.trim()) return supportData.driversList;
    const query = searchQuery.toLowerCase();
    return supportData.driversList.filter(
      (driver: DriverItem) =>
        driver.name.toLowerCase().includes(query) ||
        driver.date.toLowerCase().includes(query) ||
        driver.category.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleDownload = (driverName: string) => {
    setToastMessage(`Downloading ${driverName}...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage("Your question has been submitted successfully! We will get back to you shortly.");
    setEmail("");
    setTopic("");
    setDetails("");
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const { overview, driversView, reachOutView, liveChat } = supportData;

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 overflow-x-hidden relative flex flex-col justify-between">

      {/* Download Feedback Toast */}
      {toastMessage && (
        <div className="fixed top-24 right-8 z-50 bg-black text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <CheckCircle2 size={18} className="text-green-400" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-[1340px] mx-auto px-6 md:px-12 pt-24 md:pt-28 pb-16 flex flex-col justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          {viewState === "SUPPORT" && (
            /* ========================================================= */
            /* 1. SUPPORT OVERVIEW PAGE                                  */
            /* ========================================================= */
            <motion.div
              key="support-overview"
              initial={{ opacity: 0, y: 15, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col gap-6"
            >
              {/* Two Cards Grid using Dynamic supportData */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">

                {/* CARD 1: Drivers Card */}
                <SupportCard
                  imageSrc={overview.card1.imageSrc}
                  imageAlt={overview.card1.imageAlt}
                  badgeText={overview.card1.badgeText}
                  title={overview.card1.title}
                  description={overview.card1.description}
                >
                  <button
                    onClick={() => setViewState("DRIVERS")}
                    className="w-full bg-white text-black border border-black/80 rounded-full py-3.5 px-6 font-semibold text-sm md:text-base flex items-center justify-center gap-2 hover:bg-black hover:text-white active:scale-[0.99] transition-all shadow-sm cursor-pointer"
                  >
                    <span>{overview.card1.buttonText}</span>
                    <SlidersHorizontal size={18} className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </SupportCard>

                {/* CARD 2: Expert Support Card */}
                <SupportCard
                  imageSrc={overview.card2.imageSrc}
                  imageAlt={overview.card2.imageAlt}
                  subtitle={overview.card2.subtitle}
                  title={overview.card2.title}
                  description={overview.card2.description}
                >
                  <button
                    onClick={() => setViewState("REACH_OUT")}
                    className="w-full bg-black text-white border border-black rounded-full py-4 px-8 font-bold text-base md:text-lg flex items-center justify-center gap-3 hover:bg-black/90 active:scale-[0.99] transition-all shadow-md cursor-pointer"
                  >
                    <span>{overview.card2.contactButtonText || "Contact us"}</span>
                    <img
                      src="/contact_us_logo.png"
                      alt="Contact us logo"
                      className="w-6 h-6 object-contain"
                    />
                  </button>
                </SupportCard>

              </div>
            </motion.div>
          )}

          {viewState === "DRIVERS" && (
            /* ========================================================= */
            /* 2. GET DRIVERS PAGE                                       */
            /* ========================================================= */
            <motion.div
              key="get-drivers"
              initial={{ opacity: 0, x: 25, scale: 0.99 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -25, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col gap-6"
            >
              {/* Navigation back button */}
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={() => setViewState("SUPPORT")}
                  className="flex items-center gap-2 text-sm md:text-base font-semibold text-black hover:opacity-75 transition-opacity cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <ArrowLeft size={18} />
                  </div>
                  <span>{driversView.backButtonText}</span>
                </button>
              </div>

              {/* Grid Container */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                {/* Left Column: Overlapping Laptops Mockup */}
                <div className="lg:col-span-5 flex items-center justify-center py-4">
                  <img
                    src={driversView.imageSrc}
                    alt={driversView.imageAlt}
                    className="w-full max-w-[480px] lg:max-w-none h-auto object-contain drop-shadow-2xl hover:scale-102 transition-transform duration-500"
                  />
                </div>

                {/* Right Column: Driver Search & Downloads List */}
                <div className="lg:col-span-7 flex flex-col">
                  <h1 className="text-2xl sm:text-3xl md:text-[32px] font-bold text-black tracking-tight leading-snug mb-3">
                    {driversView.heading}
                  </h1>

                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6 md:mb-8">
                    {driversView.description}
                  </p>

                  {/* Search Bar Input */}
                  <div className="relative mb-6 md:mb-8 w-full">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={driversView.searchPlaceholder}
                      className="w-full bg-white border border-gray-300 rounded-full py-3.5 pl-6 pr-12 text-sm md:text-base text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors shadow-sm"
                    />
                    <Search size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  </div>

                  {/* Drivers List Container */}
                  <div className="flex flex-col gap-1 md:gap-1.5 max-h-[440px] overflow-y-auto pr-1">
                    {filteredDrivers.length > 0 ? (
                      filteredDrivers.map((driver: DriverItem, index: number) => {
                        const isEven = index % 2 === 1;
                        return (
                          <div
                            key={driver.id}
                            className={`flex items-center justify-between py-3.5 px-6 md:px-8 rounded-lg transition-colors ${isEven ? "bg-[#f3f4f6]" : "bg-transparent hover:bg-gray-50"
                              }`}
                          >
                            <span className="text-sm md:text-base font-medium text-gray-800 tracking-tight">
                              {driver.name} - {driver.date}
                            </span>
                            <button
                              onClick={() => handleDownload(driver.name)}
                              title={`Download ${driver.name}`}
                              className="text-gray-700 hover:text-black transition-colors p-1 cursor-pointer"
                            >
                              <Download size={20} className="w-4 h-4 md:w-5 md:h-5" />
                            </button>
                          </div>
                        );
                      })
                    ) : (
                      <div className="py-8 text-center text-gray-500 text-sm">
                        {driversView.noResultsText.replace("{query}", searchQuery)}
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </motion.div>
          )}

          {viewState === "REACH_OUT" && (
            /* ========================================================= */
            /* 3. REACH OUT TO US FORM PAGE                              */
            /* ========================================================= */
            <motion.div
              key="reach-out"
              initial={{ opacity: 0, x: 25, scale: 0.99 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -25, scale: 0.99 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col gap-6"
            >
              {/* Navigation back button */}
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={() => setViewState("SUPPORT")}
                  className="flex items-center gap-2 text-sm md:text-base font-semibold text-black hover:opacity-75 transition-opacity cursor-pointer group"
                >
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                    <ArrowLeft size={18} />
                  </div>
                  <span>{reachOutView.backButtonText}</span>
                </button>
              </div>

              {/* Grid Container */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

                {/* Left Column: Customer Support Illustration */}
                <div className="lg:col-span-5 flex items-center justify-center py-4">
                  <img
                    src="/support-illustration.png"
                    alt="Reach out to us illustration"
                    className="w-full max-w-[440px] lg:max-w-none h-auto object-contain drop-shadow-xl"
                  />
                </div>

                {/* Right Column: Reach out form & contact options */}
                <div className="lg:col-span-7 flex flex-col">
                  <h1 className="text-3xl sm:text-4xl font-bold text-black tracking-tight leading-tight mb-2">
                    {reachOutView.heading}
                  </h1>

                  <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-6">
                    {reachOutView.description}
                  </p>

                  {/* Contact Action Pills */}
                  <div className="flex flex-wrap items-center gap-3 mb-8">
                    <a
                      href={reachOutView.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-black text-black hover:bg-black hover:text-white transition-all px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <div className="w-5 h-5 rounded-full bg-black text-white text-[11px] font-extrabold flex items-center justify-center">
                        B
                      </div>
                      <span>{reachOutView.whatsappText}</span>
                    </a>

                    <a
                      href={`mailto:${reachOutView.emailAddress}`}
                      className="border border-black text-black hover:bg-black hover:text-white transition-all px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <span className="font-bold text-sm">@</span>
                      <span>{reachOutView.emailText}</span>
                    </a>

                    <a
                      href={`tel:${reachOutView.phoneNumber}`}
                      className="bg-black text-white hover:bg-black/90 transition-all px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 cursor-pointer shadow-sm"
                    >
                      <Phone size={15} />
                      <span>{reachOutView.callText}</span>
                    </a>
                  </div>

                  {/* Or Submit a Question Form */}
                  <h2 className="text-xl md:text-2xl font-bold text-black tracking-tight mb-4">
                    {reachOutView.formHeading}
                  </h2>

                  <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                    {/* Email Input */}
                    <div>
                      <label className="block text-xs font-bold text-black mb-1.5 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full bg-white border border-gray-300 rounded-full py-3.5 px-6 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors shadow-sm"
                      />
                    </div>

                    {/* Category Select Dropdown */}
                    <div>
                      <label className="block text-xs font-bold text-black mb-1.5 uppercase tracking-wider">
                        What is this about?
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-full py-3.5 pl-6 pr-12 text-sm text-black appearance-none focus:outline-none focus:border-black transition-colors shadow-sm cursor-pointer"
                        >
                          <option value="" disabled>
                            Select an option
                          </option>
                          {reachOutView.options.map((opt, i) => (
                            <option key={i} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                        />
                      </div>
                    </div>

                    {/* Details Textarea */}
                    <div>
                      <label className="block text-xs font-bold text-black mb-1.5 uppercase tracking-wider">
                        Details
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Describe your question or issue in detail..."
                        className="w-full bg-white border border-gray-300 rounded-[20px] p-4 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:border-black transition-colors shadow-sm resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-black hover:bg-black/90 text-white font-bold py-4 px-8 rounded-full transition-all shadow-md mt-2 cursor-pointer text-base"
                    >
                      Submit
                    </button>
                  </form>

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating Bottom Right "Live chat" Widget */}
      <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50">
        <button
          onClick={() => setToastMessage(liveChat.connectingMessage)}
          className="bg-black text-white px-5 py-2.5 rounded-full text-sm font-medium flex items-center gap-2.5 shadow-2xl hover:bg-black/90 active:scale-95 transition-all cursor-pointer border border-white/10"
        >
          <span>{liveChat.buttonText}</span>
          <Bot size={18} className="w-4 h-4 text-white" />
        </button>
      </div>

    </div>
  );
}
