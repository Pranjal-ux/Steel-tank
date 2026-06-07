import React from 'react';

export default function PowerStatement() {
  return (
    <section className="py-32 bg-black text-white relative overflow-hidden z-10">
      {/* Editorial Watermark Text */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <h1 className="text-[40vw] font-display font-black leading-none absolute -bottom-20 -left-20 text-white">
          POWER
        </h1>
      </div>

      {/* Narrative container */}
      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-5xl md:text-8xl font-display font-bold mb-8 leading-none tracking-tighter">
          FORGED IN STRENGTH.<br />DEFINED BY POWER.
        </h2>
        <p className="text-lg md:text-2xl text-white/60 font-light leading-relaxed mb-12">
          We design for those who live in the iron sanctuary. Every piece is engineered with a custom 240 GSM heavy-knit fabric, tailored for the maximum pump and an elite oversized aesthetic.
        </p>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-12 opacity-50 text-[10px] sm:text-xs font-bold tracking-[0.4em] uppercase">
          <span>Gym Culture</span>
          <span>Premium Quality</span>
          <span>Oversized Fit</span>
        </div>
      </div>
    </section>
  );
}
