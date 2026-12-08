'use client';

import React from 'react';

export function PipesBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Top Left Pipe */}
      <div 
        className="pipe-top-left-scroll absolute w-[100vw] md:w-[45vw] min-w-[300px] md:min-w-[550px] -top-20 md:-top-[10%] -left-20 md:-left-[3%]"
        style={{ transformOrigin: 'top left' }}
      >
        <img
          src="/Blend Group 3.svg"
          alt="Pipe Top Left"
          className="pipe-top-left-intro w-full h-auto"
          style={{ transformOrigin: 'top left' }}
        />
      </div>

      {/* Bottom Right Pipe */}
      <div 
        className="pipe-bottom-right-scroll absolute w-[100vw] md:w-[45vw] min-w-[300px] md:min-w-[550px] -bottom-20 md:-bottom-[10%] -right-20 md:-right-[1%]"
        style={{ transformOrigin: 'bottom right' }}
      >
        <img
          src="/Blend Group 2.svg"
          alt="Pipe Bottom Right"
          className="pipe-bottom-right-intro w-full h-auto"
          style={{ transformOrigin: 'bottom right' }}
        />
      </div>
    </div>
  );
}

export function PipesForeground() {
  return null;
}
