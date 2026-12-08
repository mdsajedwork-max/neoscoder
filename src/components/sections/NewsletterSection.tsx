import React from "react";
import Link from "next/link";
import TypeText from "@/components/TypeText";
import { newsletterData, footerData } from "@/data/homeData";

// `content` replaces the card's inner content (image + text) while keeping the card, footer
// and the newsletter -> footer morph. Without it, the default Neos letter content renders.
export default function NewsletterSection({ content }: { content?: React.ReactNode } = {}) {
  return (
    <div className="newsletter-slide max-md:relative max-md:h-auto max-md:py-0 max-md:w-full md:absolute md:inset-0 z-[100] pointer-events-auto max-md:translate-y-0 md:translate-y-[100vh] flex items-center justify-center overflow-hidden bg-transparent pl-0 md:pl-20">
      {/* Top Right Blueish Gradient Layer */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at top right, #D8E4F0 0%, rgba(255,255,255,0) 50%)",
        }}
      />

      {/* Main Black Card Container */}
      <div className="newsletter-card w-[90vw] max-md:w-full max-w-[1300px] bg-[#030508] text-white rounded-[32px] max-md:rounded-none px-5 py-12 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden h-auto md:h-[650px] md:mt-10 transition-all">
        {/* Dotted Background for Footer (Fades in Phase 11) */}
        <div
          className="footer-bg-pattern absolute inset-0 opacity-0 pointer-events-none max-md:!opacity-100"
          style={{
            backgroundImage:
              "radial-gradient(circle, #3a3a3a 4px, transparent 4px)",
            backgroundSize: "calc(100vw / 15) calc(100vw / 15)",
            backgroundPosition: "center top",
          }}
        />

        {/* Newsletter Inner Content */}
        <div className="newsletter-inner-content w-full flex flex-col md:flex-row items-center justify-between z-10">
          {content ?? (
          <>
          {/* Left Side: Robot Image */}
          <div className="w-full md:w-1/2 flex justify-center items-center relative mb-6 md:mb-0">
            <div className="relative w-[220px] h-[220px] md:w-[480px] md:h-[480px] flex justify-center items-center">
              <img
                src="/neos-robot.webp"
                alt="Neos Robot"
                className="object-contain w-full h-full drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Right Side: Content & Form */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:pl-[5%] max-md:px-1">
            <h2 className="text-3xl md:text-5xl lg:text-[56px] font-bold mb-4 md:mb-8 tracking-tight text-white">
              <TypeText text={newsletterData.heading} />
            </h2>

            <p className="text-gray-300 text-base md:text-[20px] leading-[1.6] mb-6 md:mb-12 max-w-[500px]">
              {newsletterData.description}
            </p>

            <form className="w-full max-w-[600px] flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <label className="text-sm md:text-base text-gray-400 pl-1 mb-1">Enter your email</label>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full h-auto sm:h-[65px]">
                {/* Input Container using Flexbox so the icon cannot escape */}
                <div className="w-full h-[65px] sm:h-full sm:flex-1 shrink-0 bg-white rounded-[14px] flex items-center pr-5 focus-within:ring-4 focus-within:ring-gray-300/50 transition-shadow">
                  <input
                    type="email"
                    placeholder={newsletterData.placeholder}
                    className="flex-1 min-w-0 w-full h-full bg-transparent text-black pl-6 outline-none placeholder-gray-400 font-medium text-[16px] md:text-[18px] rounded-[14px]"
                  />
                  <div className="text-gray-500 pointer-events-none shrink-0 flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                      <path d="m2 4 10 8 10-8"></path>
                    </svg>
                  </div>
                </div>

                <button type="submit" className="shrink-0 h-[65px] sm:h-full px-8 bg-white text-black font-bold rounded-[14px] flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors whitespace-nowrap text-[16px] md:text-[18px]">
                  {newsletterData.buttonText}
                  <div className="bg-black text-white rounded-full p-1.5 flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 5v14"></path>
                      <path d="M5 12h14"></path>
                    </svg>
                  </div>
                </button>
              </div>
            </form>
          </div>
          </>
          )}
        </div>

        {/* Footer Content (Initially Hidden) */}
        <div className="footer-content max-md:relative max-md:h-auto max-md:w-full md:absolute md:inset-0 opacity-0 max-md:translate-y-0 md:translate-y-[100px] pointer-events-none flex flex-col justify-start md:justify-center items-center z-10 w-full h-full text-white pt-24 md:pt-10 overflow-y-auto pb-16 max-md:pt-10 max-md:pb-8 max-md:overflow-visible max-md:!opacity-100">
          <div className="w-full px-5 md:px-0 md:w-[75vw] max-w-[1200px] flex flex-col items-start gap-8 md:gap-20 relative">
            <div>
              <Link href="/">
                <img
                  src="/neos-logo.svg"
                  alt="NeosCoder"
                  className="h-10 md:h-16 cursor-pointer hover:opacity-80 transition-opacity"
                />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:flex lg:flex-row justify-between w-full relative lg:gap-6">
              {/* Corporate Office Address */}
              <div className="flex flex-col gap-2 md:gap-3 max-w-[320px] max-md:col-span-2 max-md:max-w-none">
                <h3 className="font-bold text-lg md:text-2xl mb-1 md:mb-2 text-white">
                  Corporate Office
                </h3>
                <div className="text-gray-300 text-sm md:text-base leading-relaxed space-y-1 bg-white/5 p-3 md:p-4 rounded-2xl border border-white/10">
                  <p className="text-gray-400">House NO -319/C</p>
                  <p className="text-gray-400">
                    East Monipur Senpara, Mirpur-10, Dhaka
                  </p>
                  <p className="text-white font-medium pt-2 border-t border-white/10">
                    Contact: +880 1340-975988
                  </p>
                </div>
              </div>

              {/* Important Links */}
              <div>
                <h3 className="font-bold text-lg md:text-2xl mb-3 md:mb-6">
                  Important links
                </h3>
                <ul className="flex flex-col gap-2 md:gap-4">
                  {footerData.importantLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.url}
                        className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-full md:w-[240px]"
                      >
                        <span className="text-sm md:text-lg font-medium">
                          {link.name}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M7 17L17 7" />
                            <path d="M7 7h10v10" />
                          </svg>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Follow us on */}
              <div>
                <h3 className="font-bold text-lg md:text-2xl mb-3 md:mb-6">
                  Follow us on
                </h3>
                <ul className="flex flex-col gap-2 md:gap-4">
                  {footerData.socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex justify-between items-center text-gray-300 hover:text-white transition-colors group pb-2 w-full md:w-[240px]"
                      >
                        <span className="text-sm md:text-lg font-medium">
                          {social.name}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black group-hover:bg-gray-200 transition-colors shrink-0">
                          {social.icon === "facebook" && (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                            </svg>
                          )}
                          {social.icon === "instagram" && (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <rect
                                x="2"
                                y="2"
                                width="20"
                                height="20"
                                rx="5"
                                ry="5"
                              ></rect>
                              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                              <line
                                x1="17.5"
                                y1="6.5"
                                x2="17.51"
                                y2="6.5"
                              ></line>
                            </svg>
                          )}
                          {social.icon === "linkedin" && (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                              <rect x="2" y="9" width="4" height="12"></rect>
                              <circle cx="4" cy="4" r="2"></circle>
                            </svg>
                          )}
                          {social.icon === "youtube" && (
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                            </svg>
                          )}
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div className="max-md:col-span-2">
                <h3 className="font-bold text-lg md:text-2xl mb-3 md:mb-6 text-white">
                  Certifications
                </h3>
                <div className="flex flex-row items-center gap-6 md:gap-8">
                  <img src="/basis.png" alt="BASIS Member" className="h-14 md:h-20 w-auto object-contain" />
                  <img src="/iso.png" alt="ISO Certified" className="h-16 md:h-24 w-auto object-contain" />
                </div>
              </div>
            </div>
          </div>

          <div className="md:absolute md:bottom-10 w-full text-center text-[#777] max-md:mt-6 pb-4 text-sm md:text-base font-medium">
            <p>{footerData.copyright}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
