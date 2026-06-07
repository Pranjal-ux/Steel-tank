import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 px-6 md:px-12 bg-white dark:bg-background-dark border-t border-black/5 dark:border-white/5 text-[10px] font-bold uppercase tracking-[0.3em] flex flex-col md:flex-row justify-between items-center gap-8 z-10 relative">
      <div className="flex gap-8 text-slate-800 dark:text-slate-200">
        <a className="hover:opacity-50 transition duration-300" href="#" onClick={(e) => e.preventDefault()}>Terms</a>
        <a className="hover:opacity-50 transition duration-300" href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
        <a className="hover:opacity-50 transition duration-300" href="#" onClick={(e) => e.preventDefault()}>Contact</a>
      </div>
      <div className="text-gray-400 select-none">
        © 2026 STEEL TANK DIV. ALL RIGHTS RESERVED.
      </div>
      <div className="flex gap-8 text-slate-800 dark:text-slate-200">
        <a className="hover:opacity-50 transition duration-300" href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
        <a className="hover:opacity-50 transition duration-300" href="https://tiktok.com" target="_blank" rel="noopener noreferrer">TikTok</a>
        <a className="hover:opacity-50 transition duration-300" href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
      </div>
    </footer>
  );
}
