"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AboutData } from "@/data/aboutData";

interface AboutJoinProps {
  data: AboutData["joinSection"];
}

export default function AboutJoin({ data }: AboutJoinProps) {
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  useEffect(() => {
    const el = videoContainerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 bg-gradient-to-r from-[#dbe1ff]/70 via-[#f5f7ff]/40 to-white overflow-hidden">
      <div className="mx-auto flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">

        {/* Left Column: Text + Landscape Rectangular Video */}
        <div className="w-full lg:w-[54%] flex flex-col justify-between gap-12">

          {/* Top Text Block */}
          <div className="flex flex-col gap-6 max-w-[800px]">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl md:text-5xl font-black uppercase text-[#080B10] tracking-tight leading-tight"
            >
              {data.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-gray-900 text-sm md:text-base leading-[1.6]"
            >
              {data.description}
            </motion.p>
          </div>

          {/* Bottom Media: Rectangular Video */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-full aspect-[16/10] overflow-hidden shadow-md bg-gray-50 rounded-lg relative"
          >
            <div ref={videoContainerRef} className="w-full h-full">
              {shouldLoadVideo && (
                <video
                  src={data.video || "/neos_building.mp4"}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="none"
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </motion.div>

        </div>

        {/* Right Column: Tall Portrait Team Image */}
        <div className="w-full lg:w-[46%] flex">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            className="w-full h-full min-h-[400px] overflow-hidden shadow-lg bg-gray-50 rounded-lg"
          >
            <img
              src={data.images.left || data.images.right}
              alt="Join Our Team"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
