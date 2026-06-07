import React from 'react';

export default function MarqueeBanner() {
  const marqueeText = "STEEL TANK • OVERSIZED • STREETWEAR • POWER • LIMITED DROP • ";

  return (
    <div className="bg-black py-6 border-y border-white/10 overflow-hidden whitespace-nowrap z-10 relative">
      <div className="animate-marquee inline-block">
        <span className="text-4xl md:text-6xl font-display font-bold text-white/20 mx-4 tracking-tighter select-none">
          {marqueeText}
        </span>
        <span className="text-4xl md:text-6xl font-display font-bold text-white/20 mx-4 tracking-tighter select-none">
          {marqueeText}
        </span>
        <span className="text-4xl md:text-6xl font-display font-bold text-white/20 mx-4 tracking-tighter select-none">
          {marqueeText}
        </span>
        <span className="text-4xl md:text-6xl font-display font-bold text-white/20 mx-4 tracking-tighter select-none">
          {marqueeText}
        </span>
      </div>
    </div>
  );
}
