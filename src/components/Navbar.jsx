import React, { useState } from 'react';

export default function Navbar({ totalItems, onCartOpen }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleSearch = (e) => {
    e.stopPropagation();
    setIsSearchOpen(prev => !prev);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-6 flex justify-between items-center bg-transparent mix-blend-difference">
      {/* Brand logo */}
      <div className="text-2xl font-display font-bold tracking-tighter text-white select-none">
        STEEL TANK
      </div>

      {/* Navigation links - hidden on mobile */}
      <div className="hidden md:flex gap-8 text-xs font-bold tracking-[0.2em] uppercase text-white">
        <a className="hover:opacity-50 transition duration-300" href="#">Collections</a>
        <a className="hover:opacity-50 transition duration-300" href="#">About</a>
        <a className="hover:opacity-50 transition duration-300" href="#">Community</a>
      </div>

      {/* Action controls: Search and Shopping bag */}
      <div className="flex gap-4 items-center text-white">
        {/* Search drawer */}
        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="SEARCH DIVISION..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={`bg-transparent border-b border-white/30 text-xs font-bold tracking-widest text-white focus:outline-none focus:border-white transition-all duration-300 placeholder-white/40 ${
              isSearchOpen ? 'w-40 opacity-100 px-2 mr-2' : 'w-0 opacity-0 pointer-events-none'
            }`}
          />
          <span
            className="material-symbols-outlined cursor-pointer select-none hover:opacity-70 transition duration-300"
            onClick={toggleSearch}
          >
            search
          </span>
        </div>

        {/* Shopping bag trigger */}
        <button
          onClick={onCartOpen}
          className="relative flex items-center justify-center hover:opacity-70 transition duration-300 focus:outline-none"
          aria-label="Open Cart"
        >
          <span className="material-symbols-outlined select-none">
            shopping_bag
          </span>
          {/* Cart Badge */}
          <span
            id="cart-badge"
            className={`absolute -top-2 -right-2 bg-[#00f2fe] text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center transition-all duration-300 select-none shadow-[0_0_10px_rgba(0,242,254,0.6)] ${
              totalItems > 0 ? 'scale-100' : 'scale-0'
            }`}
          >
            {totalItems}
          </span>
        </button>
      </div>
    </nav>
  );
}
