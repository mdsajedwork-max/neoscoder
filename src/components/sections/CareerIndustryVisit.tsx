"use client";

import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { VisitArea, VisitRules } from "@/data/careerData";
import IndustryVisitRequestModal from "@/components/IndustryVisitRequestModal";
import SideFramePattern from "@/components/SideFramePattern";

interface Props {
  data: {
    eyebrow: string;
    title: string;
    description: string;
    areas: VisitArea[];
    rules: VisitRules;
    ctaLabel: string;
  };
}

// Slim black band = tone shift between the white hiring sections. Content sits in the header's container
// (max-w-[1440px], md:px-16) so it lines up with the logo and Support button; lines are white/10.
const CONTAINER = "max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16";

export default function CareerIndustryVisit({ data }: Props) {
  const [open, setOpen] = useState(false);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const { rules } = data;

  // Each value is a list of lines, so long values break where we choose (days / hours), never mid-phrase.
  const ruleCells = [
    { label: "Group size", value: [`${rules.minStudents}–${rules.maxStudents} students`] },
    { label: "Notice", value: [`At least ${rules.minNoticeDays} days`] },
    { label: "Days & hours", value: [rules.visitDaysLabel, rules.hours] },
    { label: "Faculty", value: [`1 per ${rules.studentsPerFaculty} students`] },
  ];

  return (
    <section className="relative overflow-hidden w-full bg-black text-white py-10 md:py-12 lg:py-0" aria-labelledby="industry-visit-heading">
      {/* Home page's circuit side-frame pattern with its sweeping light, on the right edge */}
      <SideFramePattern />
      {/* Left: header + area cards. Right (lg+): full-height column split by hairlines that run edge to edge (top/bottom of the section, no box border). */}
      <div className={`relative z-10 ${CONTAINER} grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 lg:gap-12 lg:items-stretch`}>
        <div className="flex flex-col gap-6 md:gap-8 min-w-0 lg:py-12">
          <div className="flex flex-col gap-2 md:gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/50">{data.eyebrow}</span>
            <h2 id="industry-visit-heading" className="text-3xl md:text-5xl font-black uppercase tracking-tight leading-none">
              {data.title}
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-[640px]">{data.description}</p>
          </div>

          {/* Areas: one row of vertical cards (image on top); on phones the row scrolls sideways. */}
          <ul className="flex-1 flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:-mx-8 sm:px-8 md:mx-0 md:px-0 [scrollbar-width:none]">
            {data.areas.map((a) => (
              <li
                key={a.id}
                className="snap-start shrink-0 w-[78%] sm:w-[45%] md:w-auto relative flex flex-col gap-3 pb-4 bg-white/5 border border-white/10 hover:z-10 md:hover:shadow-[0_0_0_16px_#fff,0_32px_0_16px_#fff] transition-shadow duration-300"
              >
                <div className="relative w-full aspect-[4/3] bg-white/5 overflow-hidden">
                  <img src={a.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="flex flex-col gap-1 min-w-0 px-4">
                  <h3 className="text-base md:text-lg font-black uppercase tracking-tight leading-tight">{a.title}</h3>
                  <p className="text-white/60 text-xs md:text-sm leading-snug line-clamp-2">{a.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col lg:border-x border-white/10 divide-y divide-white/10 bg-white/5 lg:pt-12">
          <dl className="flex-[4] flex flex-col divide-y divide-white/10">
            {ruleCells.map((r) => (
              <div key={r.label} className="flex-1 flex flex-col justify-center gap-1 px-5 py-4">
                <dt className="text-[11px] font-extrabold uppercase tracking-wider text-white/40">{r.label}</dt>
                {r.value.map((line) => (
                  <dd key={line} className="text-sm md:text-base font-bold leading-snug">
                    {line}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          <div className="flex-1 flex flex-col gap-2 pb-4">
            <button
              ref={ctaRef}
              type="button"
              onClick={() => setOpen(true)}
              className="group w-full bg-white text-black hover:bg-gray-200 font-bold text-xs md:text-sm uppercase tracking-wider px-5 py-4 inline-flex items-center justify-between gap-6 transition-colors cursor-pointer"
            >
              {data.ctaLabel}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
            <p className="px-5 text-white/50 text-xs">We reply within {rules.responseDays} working days.</p>
          </div>
        </div>
      </div>

      <IndustryVisitRequestModal
        open={open}
        onClose={() => {
          setOpen(false);
          ctaRef.current?.focus();
        }}
        areas={data.areas}
        rules={rules}
      />
    </section>
  );
}
