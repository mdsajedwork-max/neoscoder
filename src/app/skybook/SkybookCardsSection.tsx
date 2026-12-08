"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Plus, FileText, ChevronDown } from "lucide-react";
import { skybookData, SkybookProductCard } from "@/data/skybookData";

import ProductDetailsView from "@/components/ProductDetailsView";

interface SkybookCardsSectionProps {
  onViewChange?: (view: "CARDS" | "DETAILS" | "CONTACT") => void;
}

export default function SkybookCardsSection({ onViewChange }: SkybookCardsSectionProps) {
  const [view, setView] = useState<"CARDS" | "DETAILS" | "CONTACT">("CARDS");
  const [selectedProduct, setSelectedProduct] = useState<SkybookProductCard | null>(null);
  const [activeTab, setActiveTab] = useState<"Description" | "Specification">("Description");
  const [exitingCardId, setExitingCardId] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const products = skybookData.cards;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Mobile: Details / Contact open as a full-screen overlay. The page behind
  // is locked, so only the overlay scrolls; closing it restores the page.
  const overlayOpen = isMobile && view !== "CARDS";
  useEffect(() => {
    if (!overlayOpen) return;
    const html = document.documentElement;
    const prevHtml = html.style.overflow;
    const prevBody = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [overlayOpen]);

  const handleDetailsClick = (product: SkybookProductCard) => {
    setExitingCardId(product.id);
    setSelectedProduct(product);
    setActiveImageIndex(0);
    setView("DETAILS");
    onViewChange?.("DETAILS");
  };

  const handleContactClick = (product: SkybookProductCard) => {
    setExitingCardId(product.id);
    setSelectedProduct(product);
    setView("CONTACT");
    onViewChange?.("CONTACT");
  };

  const handleBack = () => {
    setExitingCardId(null);
    setView("CARDS");
    onViewChange?.("CARDS");
    if (sectionRef.current) {
      sectionRef.current.scrollTop = 0;
    }
  };

  const exitingIndex = products.findIndex((p) => p.id === exitingCardId);

  const renderDetailViews = () => (
    <>
          {view === "DETAILS" && selectedProduct && (
            <ProductDetailsView
              product={selectedProduct}
              onBack={handleBack}
              onContactClick={() => handleContactClick(selectedProduct)}
            />
          )}

          {view === "CONTACT" && selectedProduct && (
            <motion.div
              key="contact-view"
              initial={{ opacity: 0, y: 50, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.98 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full bg-white rounded-[40px] p-8 md:p-12 shadow-sm flex flex-col md:flex-row gap-12 relative"
            >
              <button onClick={handleBack} className="absolute top-8 left-8 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-20 cursor-pointer">
                <ArrowLeft size={20} />
              </button>

              <div className="flex-1 flex flex-col mt-12 md:mt-0">
                <div className="bg-[#f8f8f8] rounded-[32px] p-8 w-full aspect-[4/3] flex justify-center items-center mb-8">
                  <img src={selectedProduct.imageSrc} alt={selectedProduct.name} className="w-full h-full object-contain mix-blend-multiply" />
                </div>
                <h2 className="text-black font-bold text-4xl mb-4">{selectedProduct.name}</h2>
                <p className="text-black text-sm mb-6 leading-relaxed">{selectedProduct.description}</p>
              </div>

              <div className="flex-1 flex flex-col md:pt-4">
                <h2 className="text-black font-bold text-4xl mb-8">Contact form</h2>
                <p className="text-black font-bold text-sm mb-6">Customer Information</p>

                <form className="flex flex-col gap-4 flex-grow">
                  <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                    <label className="text-[10px] text-gray-500 font-bold uppercase mb-1">Full Name</label>
                    <input type="text" placeholder="Enter full your name" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                  </div>

                  <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                    <label className="text-[10px] text-gray-500 font-bold uppercase mb-1">Organization Name</label>
                    <input type="text" placeholder="EG. Rampura, Dhaka" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                  </div>

                  <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                    <label className="text-[10px] text-gray-500 font-bold uppercase mb-1">Address</label>
                    <input type="text" placeholder="EG. Rampura, Dhaka" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                  </div>

                  <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                    <label className="text-[10px] text-gray-500 font-bold uppercase mb-1">Mobile</label>
                    <input type="tel" placeholder="01XXXXXXXXXX" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                  </div>

                  <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                    <label className="text-[10px] text-gray-500 font-bold uppercase mb-1">Email</label>
                    <input type="email" placeholder="example@email.com" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                  </div>

                  <div className="mt-auto pt-6 flex justify-end">
                    <button type="button" className="w-full md:w-auto px-12 py-4 bg-black text-white rounded-full font-medium flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer">
                      Submit <Plus size={16} />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
    </>
  );

  return (
    <div ref={sectionRef} className={`relative w-full h-full bg-white scroll-mt-0 pt-12 pb-12 md:pt-36 md:pb-24 px-4 md:px-8 lg:px-12 overflow-y-auto flex flex-col items-center`}>

      <div className="w-full max-w-[1400px] mx-auto relative h-full">
        <AnimatePresence mode="wait">
          {(view === "CARDS" || isMobile) && (
            <motion.div
              key="cards-view"
              className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 items-stretch"
            >
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  custom={{ productIndex: index, exitingIndex }}
                  variants={{
                    hidden: { opacity: 0, x: 100 },
                    visible: { opacity: 1, x: 0 },
                    exit: (custom) => {
                      const { productIndex, exitingIndex } = custom;
                      if (exitingIndex === -1) return { opacity: 0, x: 100 };
                      if (productIndex < exitingIndex) return { opacity: 0, x: -150 };
                      if (productIndex > exitingIndex) return { opacity: 0, x: 150 };
                      return { opacity: 0, scale: 0.9, y: -20 };
                    }
                  }}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="bg-[#f4f4f4] rounded-[24px] md:rounded-[32px] overflow-hidden relative flex flex-col shadow-sm border border-gray-100 cursor-pointer hover:shadow-2xl transition-shadow duration-300 group"
                  onClick={() => handleDetailsClick(product)}
                >
                  {/* Laptop Image (White Top Section) */}
                  <div className="w-full bg-white h-36 md:h-64 flex justify-center items-center p-4 md:p-8 relative">
                    <img src={product.imageSrc} alt={product.name} className="w-full h-full object-contain object-center relative z-10 transition-transform duration-500 group-hover:scale-105" />
                  </div>

                  {/* Most Popular Badge */}
                  {product.isPopular && (
                    <div
                      className="absolute right-0 top-[55%] -translate-y-1/2 bg-black text-white text-xs py-2 px-6 rounded-l-full font-medium z-10"
                      style={{ writingMode: 'vertical-rl' }}
                    >
                      Most popular
                    </div>
                  )}

                  {/* Text Content */}
                  <div className="flex flex-col flex-grow p-5 md:p-8">
                    <h3 className="text-black font-bold text-xl md:text-[28px] mb-2 md:mb-3 leading-tight group-hover:text-gray-700 transition-colors">{product.name}</h3>
                    <p className="text-gray-800 text-sm md:text-[15px] mb-3 md:mb-6 leading-relaxed pr-6">{product.description}</p>
                    <p className="text-black font-normal text-sm md:text-[15px] mb-2 md:mb-4">Key Specs:</p>
                    <ul className="text-gray-800 text-[13px] md:text-[15px] list-disc pl-5 mb-4 md:mb-8 space-y-0.5 md:space-y-1.5 pr-4 md:pr-6">
                      {product.specs.map((spec, i) => (
                        <li key={i}><span className="font-semibold text-black">{spec.label}:</span> {spec.value}</li>
                      ))}
                    </ul>

                    {/* Action Buttons */}
                    <div className="flex gap-3 md:gap-4 mt-auto pt-1 md:pt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDetailsClick(product);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 py-3 md:py-4 px-3 md:px-4 rounded-full whitespace-nowrap border border-black text-black font-bold text-[13px] md:text-sm hover:bg-black hover:text-white transition-colors cursor-pointer"
                      >
                        Details <FileText size={16} />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleContactClick(product);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 py-3 md:py-4 px-3 md:px-4 rounded-full whitespace-nowrap bg-black text-white font-bold text-[13px] md:text-sm hover:bg-gray-800 transition-colors cursor-pointer"
                      >
                        Contact Us <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {!isMobile && renderDetailViews()}
        </AnimatePresence>
      </div>

      {overlayOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[2000] bg-white overflow-y-auto overscroll-contain px-4 pt-6 pb-10"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {renderDetailViews()}
          </div>,
          document.body,
        )}
    </div>
  );
}
