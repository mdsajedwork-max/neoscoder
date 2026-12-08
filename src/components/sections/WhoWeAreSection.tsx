import React from 'react';
import { whoWeAreData } from '@/data/homeData';
import TypeText from '@/components/TypeText';

export default function WhoWeAreSection() {
  return (
    <div className="max-md:relative max-md:h-auto max-md:py-12 max-md:w-full md:absolute md:inset-0 z-[65] flex flex-col justify-center pl-[5vw] md:pl-[8vw] pr-[5vw] md:pr-[8vw] pointer-events-none max-md:pointer-events-auto">
      {/* Left-aligned heading per reference */}
      <div className="who-we-are opacity-0 max-md:!opacity-100">
        <h2
          className="font-sans font-black leading-[1.05] whitespace-pre-line"
          style={{ fontSize: 'clamp(40px, 7vw, 110px)', color: '#ffffff' }}
        >
          <TypeText text={whoWeAreData.heading} />
        </h2>
        <p
          className="text-white/60 mt-2 md:mt-4 max-w-[520px] leading-relaxed"
          style={{ fontSize: 'clamp(13px, 1.3vw, 19px)' }}
        >
          {whoWeAreData.description}
        </p>
      </div>

      {/* Stats with vertical dividers */}
      <div className="stats-container flex flex-nowrap items-start md:items-center mt-8 md:mt-12 gap-3 md:gap-0 opacity-0 max-md:!opacity-100">
        {whoWeAreData.stats.map((stat, index) => (
          <React.Fragment key={stat.label}>
            <div className={`flex flex-col justify-center ${index === 0 ? 'pr-4 md:pr-10' : index === whoWeAreData.stats.length - 1 ? 'pl-0 md:pl-10' : 'px-0 md:px-10'} max-md:flex-1 max-md:min-w-0 md:w-auto`}>
              <span
                className="font-sans font-black text-white"
                style={{ fontSize: 'clamp(32px, 6vw, 96px)', lineHeight: 1 }}
              >
                {stat.number}
              </span>
              <span className="text-white/50 text-[9px] leading-tight md:text-sm lg:text-base uppercase tracking-widest mt-1 md:mt-2">
                {stat.label}
              </span>
            </div>

            {index < whoWeAreData.stats.length - 1 && (
              <img
                src="/line.svg"
                alt="Divider"
                className="hidden md:block mx-4 md:mx-8 self-center"
                style={{ height: '255px', width: 'auto' }}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
