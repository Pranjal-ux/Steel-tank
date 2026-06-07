import React from 'react';

export default function HeroSection() {
  const scrollToCollection = (e) => {
    e.preventDefault();
    const latestDropSection = document.getElementById('latest-drop');
    if (latestDropSection) {
      latestDropSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSpecs = (e) => {
    e.preventDefault();
    const specsSection = document.getElementById('tech-specs');
    if (specsSection) {
      specsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black z-10">
      {/* Background Image: Smoke Overlay */}
      <img
        alt="Cinematic Smoke Background"
        className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-overlay pointer-events-none"
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCku2a-xdoQbN_zNwDdlj5CRi1jgEeb8l1iYKKrbc-_92HO6aqL5qMa-x7gGtuUAP7HX0zjiLtFu85Xq2a888q_mT1xUfZ0L5zDvYnP4nKRTw8jkQq2Q7BbVqwh3ilB405KD_P_z1JQ0Roi65dQOkuUlIm14tsbGjrATkEsbbXwiiH6o3euKWrjmtKnBWkFRC9ezHEbjNezb41PvwylwkqcvFvRy1t3APbhdIbmBHf8QqUdmNpiDpNeUHdUjnMup3mwRhK5jGBQw6s"
      />

      {/* Floating Pump/Model Shirt Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <img
          alt="Steel Tank Oversized Tee"
          className="max-h-[80vh] md:max-h-[85vh] object-contain drop-shadow-[0_0_50px_rgba(255,255,255,0.15)] hover:scale-105 transition duration-1000 ease-out pointer-events-auto"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKpmu8IP3aR3YMnarmkftn_G3gkXxe_6GGw8zTnqo0PSn_5mueMyXP8J32-lIiqJxNC9P3MKYQ0_1zKaWWRNHsPwKtPttRE-VlK1w8uCi05yQLVQVXHP_e2JSKKVonZe8oQbUkHYZDKNa54VGPMuzR6lQombgAws-r9Nal-cyEdU76wIvmPAovpD7OEEBHJK8Bj-zaPJUmDVNy-5UuNvjtqcTz4LTYYzjCMm6OlZQiSlf7Uwl1QJT-eaNs4OypO9mqdGxjTPKlwF0"
        />
      </div>

      {/* Hero Typography */}
      <div className="relative z-20 text-center pointer-events-none select-none">
        <h1 className="text-[12vw] leading-none font-display font-black tracking-tighter opacity-10 text-white mb-[-2vw]">
          STEEL TANK
        </h1>
        <p className="text-xs md:text-sm tracking-[0.5em] font-bold uppercase text-white/80 pointer-events-auto">
          Heavy Oversized Streetwear
        </p>
      </div>

      {/* Bottom Buttons */}
      <div className="absolute bottom-12 left-0 w-full flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 z-30 px-6">
        <button
          onClick={scrollToCollection}
          className="w-full sm:w-auto px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-slate-200 transition-all duration-300 transform hover:-translate-y-1 shadow-[0_4px_12px_rgba(255,255,255,0.15)]"
        >
          Shop Collection
        </button>
        <button
          onClick={scrollToSpecs}
          className="w-full sm:w-auto px-8 py-4 glass text-white font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all duration-300 transform hover:-translate-y-1"
        >
          Explore Drop
        </button>
      </div>
    </section>
  );
}
