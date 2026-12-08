"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProductDetailsView, { ProductDetailsData } from '@/components/ProductDetailsView';
import { ArrowLeft, Plus } from 'lucide-react';
import Reveal from '@/components/Reveal';

const neosHrDetailsData: ProductDetailsData = {
  id: "neos-hr",
  name: "NeosHR Platform",
  price: "Enterprise Suite",
  category: "Human Resource Information System",
  imageSrc: "/platform_laptop.webp",
  description: "NeosHR is a next-generation SaaS HRIS that brings flexibility, scalability, and intelligence to every aspect of HR. From recruitment and attendance to payroll, performance, and analytics, everything comes together in one intelligent platform built for enterprise efficiency.",
  keyHighlights: [
    "17 modules covering the full Hire-to-Retire employee lifecycle",
    "45+ salary heads with native payroll engine and automated tax calculation",
    "Provident Fund Trust integration with Oracle ERP auto-synchronization",
    "Multi-concern platform support with role-based access management",
    "Mobile ESS + MSS app for on-the-go leave, attendance, payslips, and approvals",
    "Biometric device integration for real-time attendance tracking"
  ],
  specs: [
    { label: "Platform", value: "Web (Admin/HR) • Mobile App (ESS + MSS)" },
    { label: "Modules", value: "17 Modules • 45+ Salary Heads • Multi-Concern" },
    { label: "Integrations", value: "Oracle ERP • Biometric Devices • NBR Tax Engine" },
    { label: "Security", value: "RBAC • AES-256 Encryption • Audit Logs" }
  ]
};

const mabiDetailsData: ProductDetailsData = {
  id: "mabi",
  name: "MABI Market Audit",
  price: "Enterprise Solution",
  category: "Field Audit & Business Intelligence",
  imageSrc: "/MABI Dashboard.webp",
  description: "MABI is a comprehensive field audit platform that connects HQ management with field teams in real time. From outlet coverage and product presence to tour planning and geo-tagged audits, get full operational visibility nationwide with an offline-first architecture.",
  keyHighlights: [
    "Offline-first architecture — functions without signal, auto-syncs when reconnected",
    "Web Management Portal + Tablet App for field force operational tracking",
    "Real-time dashboards, GPS-verified presence, and geo-tagged outlet registration",
    "Structured questionnaire audits, damaged stock logging, and display compliance",
    "Route optimization and tour plan management with approval workflows",
    "Role-based access permissions and comprehensive regional audit reporting"
  ],
  specs: [
    { label: "Platform", value: "Web (Management) • Tablet App (Field Force)" },
    { label: "Architecture", value: "Offline-first sync engine • GPS-verified geo-tagging" },
    { label: "Deployment", value: "Live enterprise deployment across Bangladesh" },
    { label: "Features", value: "13 Web Modules • 11 Mobile App Features" }
  ]
};

interface HrPlatformSectionProps {
  activeSlide: number;
  setActiveSlide: React.Dispatch<React.SetStateAction<number>>;
  onHoverChange?: (hovered: boolean) => void;
}

export default function HrPlatformSection({ activeSlide, setActiveSlide, onHoverChange }: HrPlatformSectionProps) {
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

  const currentProduct = activeSlide === 0 ? neosHrDetailsData : mabiDetailsData;

  return (
    <>
      <div className={`hr-platform-slide max-md:relative max-md:h-auto max-md:pt-24 max-md:pb-24 max-md:w-full md:absolute md:inset-0 z-[48] pointer-events-auto max-md:translate-x-0 md:translate-x-[100vw] flex flex-col overflow-hidden`}>

        {/* Light Mode Base Gradient Background */}
        <div className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-[1500ms] z-[-2] bg-[radial-gradient(circle_at_bottom_left,_#A5C0DF_0%,_#D2E2F3_40%,_#E8F1FA_100%)] ${activeSlide === 0 ? 'opacity-100' : 'opacity-0'}`}></div>

        {/* Dark Mode Base Yellow Background */}
        <div className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-[1500ms] z-[-2] bg-[#FFE600] ${activeSlide === 1 ? 'opacity-100' : 'opacity-0'}`}></div>

        {/* Light Mode SVG Vectors */}
        <div className={`absolute inset-0 w-full h-full pointer-events-none transition-opacity duration-[1500ms] z-[-1] overflow-hidden ${activeSlide === 0 ? 'opacity-40' : 'opacity-0'}`}>
          {/* bg_vactor in the middle */}
          <img src="/bg_vactor.svg" alt="Background Vector Middle" className="absolute top-1/3 left-0 w-full h-auto object-cover transform -translate-y-1/2" />
          {/* bg_vactor 2 at the bottom */}
          <img src="/bg_vactor_2.svg" alt="Background Vector Bottom" className="absolute bottom-0 left-0 w-full h-auto object-cover" />
        </div>

        {/* Dark Mode Backgrounds Container */}
        <div className={`absolute inset-0 transition-all duration-[1500ms] pointer-events-none overflow-hidden z-[0] ${activeSlide === 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {/* Main Background Dome */}
          <div className="absolute top-0 left-[-15vw] right-[-15vw] h-[90vh] max-md:h-[calc(100%-9.4rem)] max-md:!rounded-[0_0_50%_50%/0_0_150px_150px] overflow-hidden" style={{ borderRadius: '0 0 50% 50%', background: 'radial-gradient(circle at 75% 40%, #46404F 0%, #2C2B30 60%)' }}>
            {/* Yellow Rounded Background Pattern */}
            <img src="/yellow_rounded.svg" alt="Yellow Rounded Background" className="absolute bottom-[18%] right-[10%] w-[80vw] max-w-[1020px] opacity-60 pointer-events-none transform translate-x-1/6" />
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative w-full h-full flex flex-col md:flex-row items-center justify-center px-6 md:px-20 max-md:gap-8 z-10">

          {/* Left Images Area (Full Height to anchor hand to bottom) */}
          <div className="w-full md:w-1/2 flex items-center justify-center relative max-md:h-[260px] h-[45%] md:h-full">
            <div className={`absolute top-0 bottom-0 left-0 right-0 transition-all duration-[1500ms] ease-in-out transform flex items-center justify-center ${activeSlide === 0 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-[50px] scale-95 pointer-events-none'}`}>
              <div className="relative w-full max-w-[600px] flex items-center justify-center">
                <Reveal from="left" className="w-[85%] relative z-10 mr-10"><img src="/platform_laptop.webp" alt="Platform Laptop" className="w-full object-contain drop-shadow-2xl" /></Reveal>
                <img src="/platform_mobile.webp" alt="Platform Mobile" className="w-[45%] object-contain drop-shadow-2xl absolute right-[-5%] bottom-[00%] z-20" />
              </div>
            </div>

            <div className={`absolute top-0 bottom-0 left-0 right-0 transition-all duration-[1500ms] ease-in-out transform flex items-center justify-center ${activeSlide === 1 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-[50px] scale-95 pointer-events-none'}`}>
              <div className="relative w-full h-full flex items-center justify-center">
                <img src="/MABI Dashboard.webp" alt="MABI Dashboard" className="w-[90%] max-w-[650px] object-contain drop-shadow-2xl relative z-10 ml-[10%]" />
                {/* Fixed the cut-off hand by anchoring exactly to bottom-0 of the full-height container */}
                <img src="/mabi mobile.webp" alt="MABI Mobile" className="w-[50%] max-w-[600px] object-contain drop-shadow-2xl absolute left-[-5%] bottom-0 z-20" />
              </div>
            </div>
          </div>

          {/* Right Text Area */}
          <div className="w-full md:w-1/2 flex flex-col justify-center max-md:h-auto h-[55%] md:h-full mt-0 md:mt-0 md:pl-10 lg:pl-20 relative z-30 text-left pt-0 md:pt-20 pb-4 md:pb-24">

            {/* Slide 0: NeosHR */}
            <div className={`transition-all duration-[1500ms] ease-in-out flex flex-col justify-center ${activeSlide === 0 ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-6 absolute pointer-events-none'}`}>
              <h2 className="font-sans font-black uppercase text-[28px] md:text-[40px] lg:text-[48px] leading-[1.1] mb-3 md:mb-6 text-[#1A1A1A] tracking-normal">
                One platform for every HR process, from hire to retire.
              </h2>
              <p className="font-medium text-[13px] md:text-[17px] leading-[1.5] md:leading-[1.7] mb-4 md:mb-10 max-w-[550px] text-[#4A4A4A]">
                NeosHR is a next-generation SaaS HRIS that brings flexibility, scalability, and intelligence to every
                aspect of HR. From recruitment and attendance to payroll, performance, and analytics,
                everything comes together in one intelligent platform
              </p>
            </div>

            {/* Slide 1: MABI Market Audit */}
            <div className={`transition-all duration-[1500ms] ease-in-out flex flex-col justify-center ${activeSlide === 1 ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-6 absolute pointer-events-none'}`}>
              <h2 className="font-sans font-black uppercase text-[28px] md:text-[40px] lg:text-[48px] leading-[1.1] mb-3 md:mb-6 text-white tracking-normal">
                Real-time market audit & field force intelligence.
              </h2>
              <p className="font-medium text-[13px] md:text-[17px] leading-[1.5] md:leading-[1.7] mb-4 md:mb-10 max-w-[550px] text-gray-300">
                MABI is a comprehensive field audit platform that connects HQ management with field teams in real time.
                From outlet coverage and product presence to tour planning and geo-tagged audits, get full operational visibility nationwide.
              </p>
            </div>

            <div className="flex flex-row gap-2 md:gap-4 max-md:mt-12 mt-2 md:mt-6 w-full relative z-20">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDetailsModal(true);
                }}
                className={`px-4 md:px-8 py-2.5 md:py-3 rounded-[6px] font-bold transition-all duration-[1500ms] border flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto text-[13px] md:text-[15px] cursor-pointer pointer-events-auto ${activeSlide === 0 ? 'border-gray-400 text-black hover:bg-gray-200' : 'border-white text-white hover:bg-white/10 max-md:border-black max-md:text-black max-md:hover:bg-black/5'}`}
              >
                Details <img src="/file.svg" alt="file" className={`w-3.5 h-3.5 md:w-4 md:h-4 inline transition-all duration-[1500ms] ${activeSlide === 1 ? 'invert max-md:invert-0' : ''}`} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowContactModal(true);
                }}
                className={`px-4 md:px-8 py-2.5 md:py-3 rounded-[6px] font-bold transition-all duration-[1500ms] flex items-center justify-center gap-2 whitespace-nowrap w-full sm:w-auto text-[13px] md:text-[15px] cursor-pointer pointer-events-auto ${activeSlide === 0 ? 'bg-[#000000] text-white hover:bg-gray-800' : 'bg-white text-black hover:bg-gray-200 max-md:bg-black max-md:text-white max-md:hover:bg-gray-800'}`}
              >
                See Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-all duration-[1500ms] md:w-[18px] md:h-[18px] ${activeSlide === 0 ? 'text-white' : 'text-black max-md:text-white'}`}>
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-10 left-0 right-0 flex items-center justify-center gap-6 z-40">
          <button
            onClick={() => setActiveSlide((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Previous Slide"
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${activeSlide === 0 ? 'bg-black/5 hover:bg-black/10' : 'bg-white/5 hover:bg-white/10 max-md:bg-black/10 max-md:hover:bg-black/15'}`}
          >
            <span className={`text-xl font-light ${activeSlide === 0 ? 'text-black' : 'text-white max-md:text-black'}`}>&lt;</span>
          </button>

          <div className="flex items-center gap-3">
            {[0, 1].map(idx => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${activeSlide === idx
                  ? (activeSlide === 0 ? 'w-8 bg-[#1A1A1A]' : 'w-8 bg-white max-md:bg-[#1A1A1A]')
                  : (activeSlide === 0 ? 'w-2 bg-black/20 hover:bg-black/40' : 'w-2 bg-white/30 hover:bg-white/50 max-md:bg-black/25')
                  }`}
              />
            ))}
          </div>

          <button
            onClick={() => setActiveSlide((prev) => (prev === 0 ? 1 : 0))}
            aria-label="Next Slide"
            className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${activeSlide === 0 ? 'bg-black/5 hover:bg-black/10' : 'bg-white/5 hover:bg-white/10 max-md:bg-black/10 max-md:hover:bg-black/15'}`}
          >
            <span className={`text-xl font-light ${activeSlide === 0 ? 'text-black' : 'text-white max-md:text-black'}`}>&gt;</span>
          </button>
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
                className="bg-white rounded-[32px] max-w-5xl w-full p-6 md:p-10 max-h-[82vh] overflow-y-auto shadow-2xl relative my-auto text-left text-black"
                onClick={(e) => e.stopPropagation()}
              >
                <ProductDetailsView
                  product={currentProduct}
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

      {/* Request Demo / Contact Modal Overlay Portal */}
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
                className="bg-white rounded-[36px] p-6 md:p-10 max-w-4xl w-full shadow-2xl relative max-h-[82vh] overflow-y-auto flex flex-col md:flex-row gap-8 my-auto text-left text-black"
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
                    <img src={currentProduct.imageSrc} alt={currentProduct.name} className="w-full h-full object-contain" />
                  </div>
                  <h2 className="text-black font-bold text-3xl mb-2">{currentProduct.name}</h2>
                  <p className="text-gray-600 text-sm mb-4">{currentProduct.price}</p>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Submit your request and our enterprise solutions team will reach out within 24 hours to schedule a live product demonstration.
                  </p>
                </div>

                <div className="flex-1 flex flex-col pt-2">
                  <h3 className="text-black font-extrabold text-2xl mb-6">Request Enterprise Demo</h3>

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
                        Submit Demo Request <Plus size={18} />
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
