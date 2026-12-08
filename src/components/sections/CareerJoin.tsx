"use client";

import React from "react";
import { motion } from "framer-motion";
import { JoinCard } from "@/data/careerData";

interface CareerJoinProps {
  data: {
    title: string;
    description: string;
    cards: JoinCard[];
  };
}

export default function CareerJoin({ data }: CareerJoinProps) {
  return (
    <section className="w-full py-20 md:py-28 px-6 bg-gradient-to-r from-[#dbe1ff]/70 via-[#f5f7ff]/40 to-white overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-stretch">

        {/* Left Column: Title info + Horizontal Card */}
        <div className="w-full lg:w-[58%] flex flex-col justify-between gap-12">

          {/* Title / Description Block */}
          <div className="flex flex-col items-start gap-5">
            <motion.h2
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-3xl md:text-5xl font-black tracking-tight text-[#080B10] uppercase leading-tight"
            >
              {data.title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-gray-900 text-sm md:text-base leading-[1.6] max-w-[620px]"
            >
              {data.description}
            </motion.p>
          </div>

          {/* Horizontal Card 1 */}
          {data.cards[0] && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full border-[3px] border-black bg-white flex flex-col sm:flex-row items-stretch overflow-hidden shadow-md"
            >
              {/* Text content */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <h3 className="text-xl md:text-2xl font-black uppercase text-[#080B10] leading-snug">
                    {data.cards[0].title}
                  </h3>
                  <p className="text-gray-900 text-sm leading-[1.6]">
                    {data.cards[0].description}
                  </p>
                </div>
                <div>
                  <button className="border border-black text-black px-6 py-2.5 font-bold text-xs md:text-sm hover:bg-black hover:text-white transition-all duration-300">
                    Learn More
                  </button>
                </div>
              </div>
              {/* Image side */}
              <div className="w-full sm:w-[42%] min-h-[200px] border-t-[3px] sm:border-t-0 sm:border-l-[3px] border-black overflow-hidden bg-gray-50">
                <img
                  src={data.cards[0].image}
                  alt="Employee collaboration"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Column: Tall Vertical Card 2 */}
        {data.cards[1] && (
          <div className="w-full lg:w-[42%] flex">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="w-full border-[3px] border-black bg-white flex flex-col justify-between overflow-hidden shadow-md"
            >
              {/* Text top */}
              <div className="p-6 md:p-8 flex flex-col gap-4">
                <h3 className="text-xl md:text-2xl font-black uppercase text-[#080B10] leading-snug">
                  {data.cards[1].title}
                </h3>
                <p className="text-gray-900 text-sm leading-[1.6]">
                  {data.cards[1].description}
                </p>
              </div>

              {/* Image bottom with double border look */}
              <div className="p-6 md:p-8 pt-2">
                <div className="border-2 border-black overflow-hidden bg-gray-50 aspect-[4/3] sm:aspect-video lg:aspect-[4/3]">
                  <img
                    src={data.cards[1].image}
                    alt="Team workspace"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
}
