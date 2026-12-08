"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, ChevronDown, Loader2 } from "lucide-react";
import { JobPosition } from "@/data/careerData";
import { fetchJobPositions } from "@/lib/careerApi";
import JobApplicationModal from "@/components/JobApplicationModal";

// Same container as the header / industry visit band (logo -> Support button).
const CONTAINER = "max-w-[1440px] mx-auto px-4 sm:px-8 md:px-16";

interface CareerPositionsProps {
  data: {
    title: string;
    description: string;
    image: string;
    jobs: JobPosition[];
  };
}

export default function CareerPositions({ data }: CareerPositionsProps) {
  const [jobs, setJobs] = useState<JobPosition[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedJobForModal, setSelectedJobForModal] = useState<JobPosition | null>(null);
  const [team, setTeam] = useState<string>("all");

  useEffect(() => {
    let isMounted = true;
    async function loadJobs() {
      try {
        setIsLoading(true);
        const fetchedJobs = await fetchJobPositions();
        if (isMounted) {
          setJobs(fetchedJobs || []);
        }
      } catch (err) {
        console.error("Failed to load jobs from API:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    loadJobs();
    return () => {
      isMounted = false;
    };
  }, []);

  const departments = [...new Set(jobs.map((j) => j.department).filter(Boolean))] as string[];
  const shown = team === "all" ? jobs : jobs.filter((j) => j.department === team);
  const count = shown.length;

  return (
    // Job board in the boxy language of the industry band: header + toolbar, then full-width rows with
    // edge-to-edge lines (content in the header container), compact square Apply buttons and a CTA strip.
    <section className="w-full bg-white text-black pt-20 md:pt-28" aria-labelledby="open-positions-heading">
      <div className={`${CONTAINER} flex flex-col gap-4 md:gap-5 pb-8 md:pb-10`}>
        <span className="text-xs font-bold uppercase tracking-widest text-gray-500">We&apos;re hiring</span>
        <motion.h2
          id="open-positions-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none text-[#080B10]"
        >
          {data.title}
        </motion.h2>
        <p className="text-gray-600 text-sm md:text-lg leading-relaxed max-w-[640px]">{data.description}</p>
      </div>

      {/* Toolbar: team filter + role count */}
      {!isLoading && jobs.length > 0 && (
        <div className="border-t border-gray-200 bg-[#f9fafb]">
          <div className={`${CONTAINER} py-4 flex items-center justify-between gap-4`}>
            {departments.length > 1 ? (
              <div className="relative">
                <select
                  aria-label="Filter roles by team"
                  value={team}
                  onChange={(e) => setTeam(e.target.value)}
                  className={`appearance-none py-2.5 pl-4 pr-10 text-xs md:text-sm font-bold uppercase tracking-wider cursor-pointer border transition-colors focus:outline-none focus:border-black [&_option]:bg-white [&_option]:text-black [&_option]:normal-case ${team === "all" ? "bg-white border-gray-200 text-[#080B10] hover:border-black" : "bg-black border-black text-white"}`}
                >
                  <option value="all">All teams</option>
                  {departments.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className={`absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${team === "all" ? "text-gray-500" : "text-white"}`} />
              </div>
            ) : (
              <span />
            )}
            <span className="text-xs md:text-sm font-bold uppercase tracking-wider text-gray-500" aria-live="polite">
              {count} {count === 1 ? "open role" : "open roles"}
            </span>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="border-y border-gray-200">
          <div className={`${CONTAINER} py-16 flex items-center justify-center gap-2 text-gray-500`}>
            <Loader2 size={20} className="animate-spin text-black" />
            <span className="text-sm font-semibold">Loading open positions...</span>
          </div>
        </div>
      ) : jobs.length === 0 ? (
        <div className="border-y border-gray-200">
          <div className={`${CONTAINER} py-12`}>
            <div className="py-12 flex flex-col items-center justify-center gap-2 text-gray-500 border border-dashed border-gray-200 rounded-xl p-8 bg-gray-50/50">
              <Briefcase size={32} className="text-gray-400 mb-1" />
              <span className="text-base font-bold text-gray-800">No open positions currently available</span>
              <span className="text-xs text-gray-500 text-center max-w-sm">
                We are not actively hiring for new positions at this moment. Check back soon for new opportunities!
              </span>
            </div>
          </div>
        </div>
      ) : (
        <ul className="border-t border-gray-200">
          {shown.map((job, idx) => {
            const href = `/career/${job.slug || job.id}`;
            const spec = [job.department, job.type, job.location, job.experience, job.salaryRange].filter(Boolean);
            return (
              <motion.li
                key={job.id || idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: "easeOut" }}
                className="group border-b border-gray-200 hover:bg-[#f9fafb] transition-colors"
              >
                <div className={`${CONTAINER} py-7 md:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-10`}>
                  <div className="min-w-0 flex flex-col gap-3">
                    <a href={href} className="text-2xl md:text-3xl font-black uppercase tracking-tight leading-tight text-[#080B10] hover:text-gray-600 transition-colors">
                      {job.title}
                    </a>
                    {spec.length > 0 && (
                      <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm font-semibold text-gray-500" aria-label="Role details">
                        {spec.map((item, i) => (
                          <li key={i} className="flex items-center gap-3">
                            {i > 0 && <span aria-hidden className="w-px h-3.5 bg-gray-300" />}
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                    {job.skills && job.skills.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5" aria-label="Key skills">
                        {job.skills.slice(0, 4).map((sk) => (
                          <li key={sk} className="text-[11px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100 px-2.5 py-1">
                            {sk}
                          </li>
                        ))}
                        {job.skills.length > 4 && (
                          <li className="text-[11px] font-bold uppercase tracking-wider text-gray-400 px-1 py-1">+{job.skills.length - 4}</li>
                        )}
                      </ul>
                    )}
                  </div>
                  <div className="flex items-center gap-5 shrink-0">
                    <a href={href} className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-black transition-colors whitespace-nowrap">
                      Details
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedJobForModal(job)}
                      className="bg-black hover:bg-black/80 text-white font-bold text-xs md:text-sm uppercase tracking-wider px-5 py-3 inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      )}

      <div className="pb-20 md:pb-28" />

      {/* Application Modal */}
      {selectedJobForModal && (
        <JobApplicationModal
          isOpen={!!selectedJobForModal}
          onClose={() => setSelectedJobForModal(null)}
          jobTitle={selectedJobForModal.title}
          jobId={selectedJobForModal.numericId || selectedJobForModal.id}
        />
      )}
    </section>
  );
}
