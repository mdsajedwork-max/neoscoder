"use client";

import React from "react";
import { AboutData } from "@/data/aboutData";

interface AboutFooterProps {
  data: AboutData["footer"];
}

export default function AboutFooter({ data }: AboutFooterProps) {
  return (
    <footer
      className="relative w-full bg-[#030508] text-white flex flex-col items-center justify-center overflow-hidden py-16 md:py-24 px-6"
      style={{
        backgroundImage: 'radial-gradient(circle, #2a2a2d 1.5px, transparent 1.5px)',
        backgroundSize: '32px 32px'
      }}
    >
      <div className="w-[75vw] max-w-[1200px] flex flex-col items-start gap-16 md:gap-20 relative z-10">

        <div>
          <img src="/neos-logo.svg" alt="NeosCoder" className="h-12 md:h-14" />
        </div>

        <div className="flex flex-col lg:flex-row justify-between w-full relative gap-12 lg:gap-8">
          {/* Corporate Office Address */}
          <div className="flex flex-col gap-4 max-w-[340px]">
            <h3 className="font-bold text-xl md:text-2xl mb-2 text-white">Corporate Office</h3>
            <div className="text-gray-300 text-sm md:text-base leading-relaxed space-y-1 bg-white/5 p-5 rounded-2xl border border-white/10">
              <p className="text-gray-400">House NO -319/C</p>
              <p className="text-gray-400">East Monipur Senpara, Mirpur-10, Dhaka</p>
              <p className="text-white font-medium pt-2 border-t border-white/10">Contact: +880 1340-975988</p>
            </div>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8 text-white">Important links</h3>
            <ul className="flex flex-col gap-4">
              {data.importantLinks.map((link, idx) => (
                <li key={idx}>
                  <a href={link.url} className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-[240px] md:w-[260px] border-b border-white/10">
                    <span className="text-base md:text-lg font-medium">{link.name}</span>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us on Socials */}
          <div>
            <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8 text-white">Follow us on</h3>
            <ul className="flex flex-col gap-4">
              {data.socialLinks.map((social, idx) => {
                let iconMarkup = null;
                if (social.icon === 'facebook') {
                  iconMarkup = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
                } else if (social.icon === 'instagram') {
                  iconMarkup = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
                } else if (social.icon === 'linkedin') {
                  iconMarkup = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
                } else if (social.icon === 'youtube') {
                  iconMarkup = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;
                }

                return (
                  <li key={idx}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-[240px] md:w-[260px] border-b border-white/10"
                    >
                      <span className="text-base md:text-lg font-medium">{social.name}</span>
                      <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                        {iconMarkup}
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="font-bold text-xl md:text-2xl mb-6 md:mb-8 text-white">Certifications</h3>
            <div className="flex flex-row items-center gap-6 md:gap-8">
              <img src="/basis.png" alt="BASIS Member" className="h-14 md:h-20 w-auto object-contain" />
              <img src="/iso.png" alt="ISO Certified" className="h-16 md:h-24 w-auto object-contain" />
            </div>
          </div>
        </div>

        <div className="w-full flex justify-center border-t border-white/10 pt-8 mt-4 text-center">
          <span className="text-gray-500 text-xs md:text-sm">{data.copyright}</span>
        </div>

      </div>
    </footer>
  );
}
