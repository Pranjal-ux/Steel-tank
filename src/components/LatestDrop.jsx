import React from 'react';

export default function LatestDrop({ addToCart, selectedSize }) {
  const products = [
    {
      id: 1,
      name: "Heavyweight Shark Tee",
      price: "65.00",
      description: "Carbon Black / Oversized",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCALBaJM2ODiLbOeiIGmOaB4hMiSV8eFO1xvvjd4WJvqywQ7wtfohcTKpaG6rAkHsEUT5JHCjMgHs_qIZc4T46VWTAvqgr-J8YNRjruVC1LZGDoG25s-P2ZQJ-dwXeTZf7ykhe5HCwztBai0ldx71kgqsi-8nSJJ0l8YIpYISAZmNZHASKgZCyh4xnEoYEC6CeaY5Q-rEExSCEsb9dcc3u5hSBlYcEiCmY7h6XJLIh5PnCMEKv1O8T24CXROHS0GotwDII-23s6Ye0",
      isNew: true,
      soldOut: false,
    },
    {
      id: 2,
      name: "Division Puff Print",
      price: "70.00",
      description: "Slate Grey / Box Fit",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOty4fCDApL3ijSoSWWQNmdMaiktL5RPlne38dZMuaCG_T8XyDaL5YGvc9Hb-ZSAHNdwO04f3-efQfI0em1A7Uib3yck9s_1N-_f3Ef5k-Vd3eGHKZ2Fe2q-mbi3jriORw6uncGRqG5vsdOtvVM9aG84x5TXVnWvzniSXw3AhNaWgUcu4H2Jlr19YFurSCaDSYNS-YpR6vs-8vsmJAwM2Z6Pe-k0CN-5DTudPgpAcD9CyM2nA_YaQzghtOqOxo5sNjWevGWIPGWPM",
      isNew: false,
      soldOut: false,
    },
    {
      id: 3,
      name: "Iron Lift Oversized",
      price: "65.00",
      description: "Graphite / Heavy",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1T6kv_6Y8yrXMuMiWy_WQnf_M720mdiOrlufanRnR7FtK_Qu92ln3JeooCPH2W2zc5FpBNLeh6Qv9u1kG3pZ1vGAjxqdo8Foh4a06z3lHK78ql4YgElXy12VpgqLNrg0xICncgB7t4E_kat-86xJqkGjLiyGD-nucK_zssKRMmOp1R0UDpuLVMMb49SXg03jWs_HEqAxtywYK5EVa7XSB2H4MScWXn0vzNbekmvDDx4dCoxfMtgZYC4jGAZAVemuYn_757ZU8H9Y",
      isNew: false,
      soldOut: true,
    }
  ];

  return (
    <section id="latest-drop" className="py-24 px-6 md:px-12 bg-background-light dark:bg-background-dark z-10 relative">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-gray-500 mb-2 block">
            Premium Selects
          </span>
          <h2 className="text-4xl font-display font-bold text-slate-900 dark:text-white">
            LATEST DROP
          </h2>
        </div>
        <a
          className="text-xs font-bold tracking-widest uppercase border-b border-black dark:border-white pb-1 hover:opacity-50 transition duration-300"
          href="#"
          onClick={(e) => e.preventDefault()}
        >
          View All
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="group relative flex flex-col">
            {/* Image container */}
            <div className="relative aspect-[3/4] bg-neutral-200 dark:bg-neutral-900 overflow-hidden mb-4 rounded border border-black/5 dark:border-white/5">
              {/* Badge label */}
              {product.isNew && (
                <div className="absolute top-4 left-4 z-10 bg-white text-black text-[10px] font-black px-3 py-1 tracking-widest uppercase">
                  NEW DROP
                </div>
              )}
              {product.soldOut && (
                <div className="absolute top-4 left-4 z-10 bg-neutral-800 text-neutral-400 text-[10px] font-black px-3 py-1 tracking-widest uppercase">
                  SOLD OUT
                </div>
              )}

              {/* Product Image */}
              <img
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  product.soldOut
                    ? 'grayscale opacity-40'
                    : 'grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105'
                }`}
                src={product.image}
              />

              {/* Slide-up add-to-cart panel on hover (only active items) */}
              {!product.soldOut && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6 z-20">
                  <button
                    onClick={() => addToCart(product.name, product.price, selectedSize)}
                    className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-neutral-200 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                  >
                    Add to Cart — Size {selectedSize}
                  </button>
                </div>
              )}
            </div>

            {/* Product description & pricing */}
            <div className="flex justify-between items-start mt-2">
              <div className={`${product.soldOut ? 'opacity-50' : ''}`}>
                <h3 className="font-bold text-lg uppercase tracking-wide text-slate-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {product.description}
                </p>
              </div>
              <span className={`font-bold text-lg text-slate-900 dark:text-white ${product.soldOut ? 'opacity-50' : ''}`}>
                ${product.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
