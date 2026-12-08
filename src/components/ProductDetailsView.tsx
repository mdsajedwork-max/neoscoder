"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Plus, Sparkles } from "lucide-react";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface FeatureItem {
  name: string;
  description: string;
}

export interface FeatureGroup {
  title: string;
  items: FeatureItem[];
}

export interface ProductDetailsData {
  id?: string;
  name: string;
  price?: string;
  description: string;
  imageSrc: string;
  category?: string;
  keyHighlights?: string[];
  specs?: ProductSpec[];
  featureGroups?: FeatureGroup[];
}

export interface ProductDetailsViewProps {
  product: ProductDetailsData;
  onBack: () => void;
  onContactClick?: (product: ProductDetailsData) => void;
  className?: string;
}

export default function ProductDetailsView({
  product,
  onBack,
  onContactClick,
  className = "",
}: ProductDetailsViewProps) {
  const [activeTab, setActiveTab] = useState<"Description" | "Features & Modules" | "Specification">("Description");

  const specsList = product.specs || [];
  const keyHighlights = product.keyHighlights || [];
  const featureGroups = product.featureGroups || [];

  return (
    <motion.div
      key="product-details-view"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`w-full flex flex-col md:flex-row gap-8 md:gap-12 relative text-left text-black ${className}`}
    >
      {/* Sticky Back Button */}
      <div className="sticky top-4 left-4 z-30 self-start shrink-0">
        <button
          onClick={onBack}
          className="w-11 h-11 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          aria-label="Go back"
        >
          <ArrowLeft size={22} />
        </button>
      </div>

      {/* Left Column: Image & Action — sticks as one unit to the modal/page scroll */}
      <div className="flex-1 flex flex-col justify-between gap-6 mt-2 md:mt-0 md:sticky md:top-4 md:self-start">
        <div className="bg-[#f8fafc] rounded-[28px] p-8 w-full aspect-[4/3] flex justify-center items-center overflow-hidden border border-gray-100/80 shadow-inner">
          <img
            src={product.imageSrc}
            alt={product.name}
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="mt-4">
          <button
            onClick={() => onContactClick && onContactClick(product)}
            className="w-full flex items-center justify-center gap-2.5 py-4 px-8 rounded-full bg-black text-white font-bold hover:bg-gray-900 transition-all cursor-pointer shadow-lg hover:shadow-xl active:scale-[0.99]"
          >
            <span>Contact Us</span>
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Right Column: Information & Specifications — scrolls with the page/modal, no own scrollbar */}
      <div className="flex-1 flex flex-col md:pt-2">
        {/* {product.category && (
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-blue-600" />
            <span className="text-xs font-black text-blue-600 uppercase tracking-widest">
              {product.category}
            </span>
          </div>
        )} */}
        <h2 className="text-black font-black text-3xl md:text-4xl lg:text-[40px] mb-2 leading-tight tracking-tight">
          {product.name}
        </h2>
        {product.price && (
          <p className="text-gray-500 text-base md:text-lg mb-6 font-bold">
            {product.price}
          </p>
        )}

        {/* Tab Headers */}
        <div className="sticky top-0 bg-white z-10 flex border-b border-gray-200 mb-6 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab("Description")}
            className={`pb-3.5 px-4 font-bold text-sm transition-all relative cursor-pointer whitespace-nowrap ${activeTab === "Description" ? "text-black border-b-2 border-black" : "text-gray-400 hover:text-gray-600"
              }`}
          >
            Overview
          </button>

          {featureGroups.length > 0 && (
            <button
              onClick={() => setActiveTab("Features & Modules")}
              className={`pb-3.5 px-4 font-bold text-sm transition-all relative cursor-pointer whitespace-nowrap ${activeTab === "Features & Modules" ? "text-black border-b-2 border-black" : "text-gray-400 hover:text-gray-600"
                }`}
            >
              Features & Modules ({featureGroups.length})
            </button>
          )}

          <button
            onClick={() => setActiveTab("Specification")}
            className={`pb-3.5 px-4 font-bold text-sm transition-all relative cursor-pointer whitespace-nowrap ${activeTab === "Specification" ? "text-black border-b-2 border-black" : "text-gray-400 hover:text-gray-600"
              }`}
          >
            Specification
          </button>
        </div>

        {/* Tab Content (no inner scroll containers — the parent column scrolls) */}
        <div className="flex-grow">
          {activeTab === "Description" && (
            <div className="text-black space-y-6">
              <div>
                <h3 className="font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">Description</h3>
                <p className="text-sm md:text-base leading-relaxed text-gray-700">
                  {product.description}
                </p>
              </div>

              {keyHighlights.length > 0 && (
                <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-100">
                  <h3 className="font-extrabold text-xs uppercase tracking-wider text-black mb-3.5 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600 inline-block" />
                    Key Highlights
                  </h3>
                  <ul className="space-y-2.5 text-sm text-gray-800">
                    {keyHighlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 size={16} className="text-blue-600 mt-0.5 shrink-0" />
                        <span className="leading-snug text-gray-700 font-medium">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === "Features & Modules" && (
            <div className="text-black space-y-6">
              {featureGroups.map((group, gIdx) => (
                <div key={gIdx} className="space-y-3">
                  <h3 className="text-sm font-black text-black uppercase tracking-wider border-b border-gray-100 pb-2">
                    {group.title}
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5">
                    {group.items.map((item, iIdx) => (
                      <div key={iIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                        <h4 className="font-bold text-sm text-black mb-1 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 inline-block" />
                          {item.name}
                        </h4>
                        <p className="text-xs md:text-sm text-gray-600 leading-relaxed pl-3.5">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "Specification" && (
            <div className="text-black space-y-2">
              {specsList.length > 0 ? (
                specsList.map((s, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row border-b border-gray-100 py-3 text-sm px-3 rounded-lg hover:bg-slate-50 transition-colors gap-1 sm:gap-4"
                  >
                    <div className="sm:w-1/3 text-gray-500 font-medium">{s.label}</div>
                    <div className="sm:w-2/3 text-black font-semibold">{s.value}</div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-400 italic py-4">
                  No additional technical specifications listed for this item.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}