"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Award, Clock, MapPin, Users, GraduationCap, Building2 } from "lucide-react";
import { JobPosition } from "@/data/careerData";
import { footerData } from "@/data/homeData";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import CareerFooter from "@/components/sections/CareerFooter";
import JobApplicationModal from "@/components/JobApplicationModal";

interface CareerDetailClientProps {
  jobId: string;
  initialJob: JobPosition | null;
}

const DUMMY_HERO_IMAGES = [
  "/career_1.webp",
  "/career_2.webp",
  "/career_3.webp",
  "/career-4.webp",
  "/together-1.png",
  "/together-2.png",
  "/pm_img.webp",
  "/position.webp",
];

function getJobHeroImage(heroImg: string | undefined, id: string): string {
  if (heroImg && heroImg.startsWith("/") && !heroImg.includes("career-office")) {
    return heroImg;
  }
  let hash = 0;
  const str = id || "career";
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return DUMMY_HERO_IMAGES[Math.abs(hash) % DUMMY_HERO_IMAGES.length];
}

export default function CareerDetailClient({ jobId, initialJob }: CareerDetailClientProps) {
  const job = initialJob;
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  useEffect(() => {
    // Force light theme sidebar styles on mount
    const sidebarLightBg = document.querySelector(".sidebar-light-bg") as HTMLElement;
    const sidebarContent = document.querySelector(".sidebar-content") as HTMLElement;
    const mainSidebar = document.querySelector("#main-sidebar") as HTMLElement;

    if (mainSidebar) {
      mainSidebar.style.transition = "opacity 0.5s ease, border-color 0.5s ease";
    }

    if (sidebarLightBg) sidebarLightBg.style.opacity = "1";
    if (sidebarContent) sidebarContent.style.filter = "invert(1)";
    if (mainSidebar) mainSidebar.style.borderColor = "rgba(0,0,0,0.1)";

    return () => {
      if (sidebarLightBg) sidebarLightBg.style.opacity = "";
      if (sidebarContent) sidebarContent.style.filter = "";
      if (mainSidebar) {
        mainSidebar.style.borderColor = "";
        mainSidebar.style.opacity = "";
      }
    };
  }, []);

  if (!job) {
    return (
      <div className="w-full min-h-screen bg-white text-black font-sans flex flex-col items-center justify-center p-6 text-center">
        <Header />
        <Sidebar />
        <div className="max-w-md flex flex-col items-center gap-4 py-20">
          <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
            <Briefcase size={32} />
          </div>
          <h2 className="text-2xl font-black uppercase text-gray-900 tracking-tight">Position Not Found</h2>
          <p className="text-gray-600 text-sm">
            The job position you are looking for does not exist or is no longer accepting applications.
          </p>
          <a
            href="/career"
            className="mt-2 bg-black text-white font-extrabold text-sm px-6 py-3 rounded-md hover:bg-black/90 transition-colors"
          >
            Back to Open Positions
          </a>
        </div>
      </div>
    );
  }

  const currentJob = job;

  return (
    <div className="w-full min-h-screen bg-white text-black font-sans pl-0 md:pl-20 overflow-x-hidden">
      <Header />
      <Sidebar />

      {/* 1. HERO SECTION */}
      <section className="w-full min-h-[75vh] md:min-h-[85vh] flex flex-col lg:flex-row pt-20 md:pt-24 border-b border-gray-100">
        {/* Left Column: Job Title & Badges */}
        <div className="w-full lg:w-1/2 p-8 md:p-14 lg:p-20 flex flex-col justify-between bg-white relative">
          <div className="flex flex-col items-start gap-6">
            {/* Top Outline Briefcase Icon */}
            <div className="w-14 h-14 border-2 border-gray-300 rounded-[18px] flex items-center justify-center text-gray-700 bg-white shadow-xs transform -rotate-3">
              <Briefcase size={26} strokeWidth={1.8} />
            </div>

            {/* Position Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-[50px] font-black tracking-tight text-[#080B10] uppercase leading-tight"
            >
              {currentJob.title}
            </motion.h1>

            {/* Meta Tags: Location, Type, Vacancy */}
            <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold text-gray-600">
              <span className="flex items-center gap-1.5 bg-gray-100 px-3.5 py-1.5 rounded-full">
                <MapPin size={14} className="text-gray-500" />
                {currentJob.location || "Dhaka"}
              </span>
              <span className="flex items-center gap-1.5 bg-gray-100 px-3.5 py-1.5 rounded-full">
                <Clock size={14} className="text-gray-500" />
                {currentJob.type === "FULL_TIME" ? "Full Time" : currentJob.type || "Full Time"}
              </span>
              {currentJob.vacancy && (
                <span className="flex items-center gap-1.5 bg-gray-100 px-3.5 py-1.5 rounded-full">
                  <Users size={14} className="text-gray-500" />
                  Vacancy: {currentJob.vacancy}
                </span>
              )}
            </div>

            {/* Skills Subtitle & Badges */}
            {currentJob.skills && currentJob.skills.length > 0 && (
              <div className="w-full mt-2 relative">
                <h3 className="font-extrabold text-gray-900 text-base md:text-lg mb-3">
                  Key Technical Competencies
                </h3>

                <div className="flex flex-wrap gap-2 max-w-[500px]">
                  {currentJob.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="bg-[#f0f0f0] text-gray-800 text-xs md:text-sm font-semibold px-4 py-2 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Row */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-10 pt-4">
            <div className="border border-black px-6 py-3.5 text-black font-extrabold text-xs md:text-sm flex items-center justify-center bg-white min-w-[200px]">
              {currentJob.salaryRange || "Negotiable"}
            </div>

            <button
              onClick={() => setIsApplyModalOpen(true)}
              className="bg-black hover:bg-black/90 text-white font-extrabold text-xs md:text-sm px-8 py-3.5 flex items-center justify-center gap-2.5 transition-colors shadow-sm cursor-pointer rounded-[4px]"
            >
              <span>Apply for the Position</span>
              <Award size={16} />
            </button>
          </div>
        </div>

        {/* Right Column: Hero Graphic */}
        <div className="w-full lg:w-1/2 relative bg-[#080B10] min-h-[400px] lg:min-h-full overflow-hidden flex items-center justify-center">
          <img
            src={getJobHeroImage(currentJob.heroImage, jobId)}
            alt={currentJob.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 2. OVERVIEW & SPECIFICATIONS SECTION */}
      <section className="w-full bg-white py-16 md:py-24 px-6 md:px-12 lg:px-16 border-b border-gray-100 relative overflow-hidden">
        {/* Soft Circular Background Effect */}
        <div className="absolute -top-20 left-[15%] lg:left-[30%] w-[500px] lg:w-[850px] h-[500px] lg:h-[850px] bg-[radial-gradient(circle,_rgba(215,225,255,0.95)_0%,_rgba(230,237,255,0.65)_45%,_rgba(255,255,255,0)_70%)] rounded-full blur-xl pointer-events-none z-0" />

        <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-16 items-start relative z-10">
          {/* Left Content Column */}
          <div className="w-full lg:w-[60%] flex flex-col gap-12 text-black">
            {/* Overview & Summary */}
            <div className="flex flex-col gap-8 text-black">
              {currentJob.companyOverview && (
                <div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-3">
                    COMPANY OVERVIEW
                  </h2>
                  <p className="text-gray-800 text-sm md:text-base leading-relaxed font-normal">
                    {currentJob.companyOverview}
                  </p>
                </div>
              )}

              {currentJob.jobSummary && (
                <div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-3">
                    JOB SUMMARY
                  </h2>
                  <p className="text-gray-800 text-sm md:text-base leading-relaxed font-normal">
                    {currentJob.jobSummary}
                  </p>
                </div>
              )}
            </div>

            {/* Key Responsibilities Section */}
            {currentJob.responsibilities && currentJob.responsibilities.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-5">
                  KEY RESPONSIBILITIES
                </h2>
                <ol className="flex flex-col gap-3.5 text-gray-800 text-sm md:text-base leading-relaxed font-normal">
                  {currentJob.responsibilities.map((item, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <span className="font-bold text-black shrink-0">{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Requirements & Qualifications */}
            {currentJob.requirements && currentJob.requirements.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-5">
                  JOB REQUIREMENTS
                </h2>
                <ul className="flex flex-col gap-3 text-gray-800 text-sm md:text-base leading-relaxed font-normal">
                  {currentJob.requirements.map((item, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 size={18} className="text-blue-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits & Facilities */}
            {currentJob.benefits && currentJob.benefits.length > 0 && (
              <div>
                <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-[#080B10] mb-4">
                  COMPENSATION & BENEFITS
                </h2>
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col gap-3">
                  {currentJob.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm md:text-base text-gray-800 font-medium">
                      <div className="w-2 h-2 rounded-full bg-black shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Apply CTA */}
            <div className="pt-4">
              <button
                onClick={() => setIsApplyModalOpen(true)}
                className="bg-black hover:bg-black/90 text-white font-extrabold text-sm md:text-base px-10 py-4 rounded-full flex items-center gap-3 transition-colors shadow-md cursor-pointer"
              >
                <span>Submit Your Application</span>
                <Award size={18} />
              </button>
            </div>
          </div>

          {/* Right Column: Key Details & Office Card */}
          <div className="w-full lg:w-[40%] flex flex-col gap-6 sticky top-24">
            {/* Highlights Card */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-4">
              <h3 className="font-extrabold text-lg text-black border-b border-gray-100 pb-3 flex items-center gap-2">
                <Building2 size={20} className="text-blue-600" />
                Job Summary Details
              </h3>

              {currentJob.education && (
                <div className="flex items-start gap-3">
                  <GraduationCap size={18} className="text-gray-400 mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Education</p>
                    <p className="text-sm font-semibold text-gray-800">{currentJob.education}</p>
                  </div>
                </div>
              )}

              {currentJob.experience && (
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-gray-400 mt-1 shrink-0" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Experience</p>
                    <p className="text-sm font-semibold text-gray-800">{currentJob.experience}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gray-400 mt-1 shrink-0" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-400">Job Location</p>
                  <p className="text-sm font-semibold text-gray-800">{currentJob.location || "Dhaka, Bangladesh"}</p>
                </div>
              </div>
            </div>

            <div className="w-full overflow-hidden rounded-2xl shadow-sm border border-gray-100">
              <img
                src={currentJob.buildingImage || "/about-hero.webp"}
                alt="Company Office Building"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAREER FOOTER SECTION */}
      <CareerFooter data={footerData} />

      {/* 4. APPLICATION MODAL */}
      <JobApplicationModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        jobTitle={currentJob.title}
        jobId={currentJob.numericId || currentJob.id}
      />
    </div>
  );
}
