"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays } from "lucide-react";
import { NewsEventItem, formatNewsDate } from "@/data/newsEventsData";

// Software-catalog card styling, adapted for stories (sentence-case title, "Read story").
export default function NewsCard({ item }: { item: NewsEventItem }) {
  const href = `/news-events/${item.slug}`;
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group bg-[#f9fafb] border border-gray-200/80 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl hover:border-black/20 transition-all duration-300 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundImage: `url(${item.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />

      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-gray-700 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-gray-200/90 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-black/80" />
            {item.type === "event" ? "Event" : "News"}
          </span>
          {item.brand && <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-400">{item.brand}</span>}
        </div>

        <Link href={href} className="block h-48 w-full rounded-xl overflow-hidden bg-gray-100 my-2" tabIndex={-1}>
          <img
            src={item.image}
            alt=""
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div>
          <h3 className="text-xl font-black tracking-tight text-black leading-snug">
            <Link href={href} className="hover:text-gray-700 transition-colors">
              {item.title}
            </Link>
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mt-2.5 line-clamp-3 font-normal">{item.excerpt}</p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between pt-6 mt-6 border-t border-gray-200/60">
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-black">
          <CalendarDays size={14} /> {formatNewsDate(item.date)}
        </span>
        <Link
          href={href}
          className="bg-black hover:bg-black/80 text-white font-semibold text-xs px-5 py-2.5 rounded-full transition-all flex items-center gap-1.5"
          aria-label={`Read story: ${item.title}`}
        >
          <span>Read story</span>
          <ArrowRight size={14} />
        </Link>
      </div>
    </motion.article>
  );
}
