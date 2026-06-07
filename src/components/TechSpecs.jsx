import React from 'react';

export default function TechSpecs({ selectedSize, setSelectedSize, addToCart }) {
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    addToCart('STEEL TANK V2 TEE', '65.00', selectedSize);
  };

  return (
    <section id="tech-specs" className="py-24 px-6 md:px-12 bg-white dark:bg-neutral-900 z-10 relative">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Gallery / Detail Images */}
        <div className="grid grid-cols-2 gap-4">
          <div className="overflow-hidden rounded aspect-square bg-neutral-100 dark:bg-neutral-800 border border-black/5 dark:border-white/5">
            <img
              alt="Fabric Detail"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700 hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOCszRlRGuVsYVx9M3No1L-i05pTjznC_fV37WEkFXZPiB4xfrl6v-WXUSnQJ1CRX6pBsHAxqor8zS-60U4fQ4GJWNSxXlKz9owfhv2F41TZeIPmL9eNAq-5xI1xJbKOzNPgpEW4wGoxcfTzaeLYHFwIenE8RtAVLIkYghHKWHD5fJTH9zN-qzazMnlroTcG5-_t2fXtzahE3UOkvHHXIY3kxXgFPQTQ3wCdWTs_DezS590UKIqoEGhMvprfQblGkLLEm-y3hKWSw"
            />
          </div>
          <div className="overflow-hidden rounded aspect-square bg-neutral-100 dark:bg-neutral-800 border border-black/5 dark:border-white/5">
            <img
              alt="Printing Detail"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700 hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbuw2Y5Q_cd_NIgM63x98NKuxvQl_pQUo3tw3WdT6WF6Q-Ga4-suZHn3wA78uB7z1Yazz4T9tiaKhapsE0Ft2g1Zfq6MofI_ZW3i51ikYd9uti-DJK1gsGCOMwA64lg3Q-pDuQA-UlZdmKsB4FqYQuvKAsKhTqltHiGGV27Rw_qsk2lzgMQHNejO6KrpOhsnGVnDw2yfQ0tvPS3K9MwyqZxT3wyY_QdBzUUE08HgmpI7IfNK9Lien0QXfUtsdOsKdA2ArtJ1e5OjE"
            />
          </div>
        </div>

        {/* Specifications and Sizing details */}
        <div>
          <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">
            Tech Specs
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6 text-slate-900 dark:text-white uppercase">
            STEEL TANK V2 TEE
          </h2>

          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white bg-black dark:bg-white dark:text-black p-1 text-xs select-none">
                check
              </span>
              <span className="text-lg text-slate-800 dark:text-slate-200">
                240 GSM Luxury Cotton
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white bg-black dark:bg-white dark:text-black p-1 text-xs select-none">
                check
              </span>
              <span className="text-lg text-slate-800 dark:text-slate-200">
                3D High-Density Puff Print
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-white bg-black dark:bg-white dark:text-black p-1 text-xs select-none">
                check
              </span>
              <span className="text-lg text-slate-800 dark:text-slate-200">
                Signature Drop-Shoulder Fit
              </span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest mb-4 block text-slate-500 dark:text-slate-400">
              Select Size
            </span>
            <div className="flex gap-3 sm:gap-4 flex-wrap">
              {sizes.map((size) => {
                const isActive = size === selectedSize;
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border font-bold transition duration-300 ${
                      isActive
                        ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black shadow-[0_4px_12px_rgba(0,0,0,0.15)]'
                        : 'border-black/10 dark:border-white/10 text-slate-800 dark:text-slate-200 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add To Cart Callout */}
          <button
            onClick={handleAddToCart}
            className="w-full py-5 bg-black dark:bg-white dark:text-black text-white font-bold uppercase tracking-widest text-sm hover:opacity-85 transition duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.15)] dark:shadow-[0_4px_20px_rgba(255,255,255,0.05)]"
          >
            Add to Cart — $65.00
          </button>
        </div>
      </div>
    </section>
  );
}
