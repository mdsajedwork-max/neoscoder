"use client";
import Reveal from "@/components/Reveal";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductDetailsView, { ProductDetailsData } from '@/components/ProductDetailsView';
import { ArrowLeft, Plus } from 'lucide-react';

const skybookProDetailsData: ProductDetailsData = {
  id: "skybook-pro",
  name: "SkyBook Pro",
  price: "৳ 85,000",
  category: "Laptops & Workstations",
  imageSrc: "/neos-laptop.webp",
  description: "SkyBook Pro is built for work that demands more. From large datasets and complex workflows to high-end creative tasks, it delivers the performance and reliability professionals need. Prograde graphics and a precision display bring every detail to life with exceptional clarity and trueto-life color.",
  keyHighlights: [
    "Next-gen Intel Core i9 Ultra processor engineered for heavy workloads",
    "64GB DDR5 RAM for high-speed multitasking and 3D rendering",
    "2TB NVMe PCIe Gen4 SSD ultra-fast storage",
    "16\" 120Hz ProMotion OLED display with pro-grade color accuracy",
    "Advanced vapor chamber liquid cooling architecture for quiet performance"
  ],
  specs: [
    { label: "Processor", value: "Intel Core i9 Ultra 14th Gen" },
    { label: "Memory (RAM)", value: "64GB DDR5 5600MHz" },
    { label: "Storage", value: "2TB NVMe SSD" },
    { label: "Display", value: '16" 120Hz ProMotion OLED (3840 x 2400)' },
    { label: "Graphics", value: "NVIDIA GeForce RTX 4080 12GB" },
    { label: "Battery Life", value: "99.9Wh (Up to 18 hours)" },
    { label: "Weight", value: "1.98 kg" },
  ]
};

export default function SkybookProSection() {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (showDetailsModal || showContactModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [showDetailsModal, showContactModal]);

  return (
    <>
      <div className="skybook-slide max-md:relative max-md:h-auto max-md:pt-6 max-md:pb-0 max-md:w-full md:absolute md:inset-0 z-[40] pointer-events-none max-md:translate-x-0 md:translate-x-[100vw] flex overflow-hidden max-md:pointer-events-auto">
        
        {/* Exact Background Gradient */}
        <div className="absolute inset-0 z-0" style={{
          background: 'radial-gradient(ellipse at top right, #e8efff 0%, #ffffff 60%)'
        }} />

        {/* Main Content */}
        <div className="relative z-20 w-full h-full flex flex-col md:flex-row items-center justify-between px-[5vw] md:px-[8vw] pb-20 max-md:pb-24 pointer-events-auto">
          {/* Left: Laptop */}
          <div className="w-full md:w-1/2 flex justify-center items-center relative max-md:mt-0 md:mt-0 pointer-events-none">
            <Reveal from="left" className="w-[90%] md:w-[110%] max-w-[900px]"><img src="/neos-laptop.webp" alt="SkyBook Pro Laptop" className="w-full h-auto object-contain drop-shadow-2xl skybook-laptop opacity-0 pointer-events-auto max-md:!opacity-100" /></Reveal>
          </div>
          {/* Right: Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center pl-0 md:pl-12 mt-10 md:mt-0 relative z-30 pointer-events-auto">
            <h2 className="font-sans font-black leading-[1.05] text-[#0f172a] skybook-title opacity-0 max-md:!opacity-100" style={{ fontSize: 'clamp(40px, 6vw, 90px)' }}>
              <Reveal as="span" from="right" className="block">SKYBOOK PRO</Reveal>
            </h2>
            <p className="text-[#334155] mt-4 md:mt-6 max-w-[550px] leading-relaxed font-semibold skybook-text opacity-0 max-md:!opacity-100" style={{ fontSize: 'clamp(14px, 1.2vw, 18px)' }}>
              SkyBook Pro is built for work that demands more. From large datasets and complex workflows to high-end creative tasks, it delivers the performance and reliability professionals need. Prograde graphics and a precision display bring every detail to life with exceptional clarity and trueto-life color.
            </p>
            <div className="flex gap-4 mt-6 md:mt-8 skybook-buttons opacity-0 relative z-40 pointer-events-auto max-md:!opacity-100">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDetailsModal(true);
                }}
                className="relative z-50 flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 border-2 border-gray-400 text-gray-800 rounded-sm font-bold hover:bg-gray-100 transition-colors cursor-pointer pointer-events-auto"
              >
                Details 
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowContactModal(true);
                }}
                className="relative z-50 flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-black text-white rounded-sm font-bold hover:bg-gray-800 transition-colors cursor-pointer pointer-events-auto"
              >
                Order Now
                <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom splash */}
        <div className="sky-vector absolute bottom-[-1px] left-0 right-0 w-full pointer-events-none z-[1] flex opacity-0 transform translate-y-[50%] max-md:!opacity-100 max-md:!translate-y-0 max-md:!transform-none">
          <img src="/sky_vactor.svg" alt="Splash" className="w-full max-md:h-auto h-[15vh] md:h-[35vh] object-cover object-right pointer-events-none" />
        </div>
      </div>

      {/* Details View Modal Overlay Portal */}
      {mounted && createPortal(
        <AnimatePresence>
          {showDetailsModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10 pt-20 md:pt-28 pb-6 md:pb-10 overflow-y-auto pointer-events-auto"
              onClick={() => setShowDetailsModal(false)}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[32px] max-w-5xl w-full p-6 md:p-10 max-h-[82vh] overflow-y-auto shadow-2xl relative my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <ProductDetailsView
                  product={skybookProDetailsData}
                  onBack={() => setShowDetailsModal(false)}
                  onContactClick={() => {
                    setShowDetailsModal(false);
                    setShowContactModal(true);
                  }}
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Order / Contact Form Modal Overlay Portal */}
      {mounted && createPortal(
        <AnimatePresence>
          {showContactModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10 pt-20 md:pt-28 pb-6 md:pb-10 overflow-y-auto pointer-events-auto"
              onClick={() => setShowContactModal(false)}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[36px] p-6 md:p-10 max-w-4xl w-full shadow-2xl relative max-h-[82vh] overflow-y-auto flex flex-col md:flex-row gap-8 my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setShowContactModal(false)}
                  className="absolute top-6 left-6 w-10 h-10 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors z-20 cursor-pointer"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="flex-1 flex flex-col mt-8 md:mt-0">
                  <div className="bg-[#f8f8f8] rounded-[28px] p-6 w-full aspect-[4/3] flex justify-center items-center mb-6">
                    <img src="/neos-laptop.webp" alt="SkyBook Pro" className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  <h2 className="text-black font-bold text-3xl mb-2">SkyBook Pro</h2>
                  <p className="text-gray-600 text-sm mb-4">Starting at ৳ 85,000</p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Submit your request and our enterprise team will reach out within 24 hours to confirm your order details and options.
                  </p>
                </div>

                <div className="flex-1 flex flex-col pt-2">
                  <h3 className="text-black font-extrabold text-2xl mb-6">Order SkyBook Pro</h3>

                  <form className="flex flex-col gap-3.5 flex-grow" onSubmit={(e) => { e.preventDefault(); setShowContactModal(false); }}>
                    <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                      <label className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Full Name</label>
                      <input type="text" required placeholder="Enter full name" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                    </div>

                    <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                      <label className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Organization</label>
                      <input type="text" placeholder="Company / Organization name" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                    </div>

                    <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                      <label className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Phone Number</label>
                      <input type="tel" required placeholder="01XXXXXXXXXX" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                    </div>

                    <div className="flex flex-col border border-gray-300 rounded-xl px-4 py-2 hover:border-black transition-colors focus-within:border-black">
                      <label className="text-[10px] text-gray-500 font-bold uppercase mb-0.5">Email Address</label>
                      <input type="email" required placeholder="example@email.com" className="text-sm outline-none bg-transparent placeholder:text-gray-400 text-black" />
                    </div>

                    <div className="mt-4 pt-2 flex justify-end">
                      <button type="submit" className="w-full py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer shadow-lg">
                        Submit Order Request <Plus size={18} />
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
