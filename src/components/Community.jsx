import React, { useState } from 'react';

export default function Community() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
    }, 2000);
  };

  return (
    <section className="py-24 px-6 bg-neutral-100 dark:bg-black border-t border-black/5 dark:border-white/5 z-10 relative">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 uppercase text-slate-900 dark:text-white">
          Join The Community
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 tracking-wide">
          Be the first to access limited drops and exclusive content. No spam, just power.
        </p>
        
        {submitted ? (
          <div className="p-4 border border-[#00f2fe]/30 bg-[#00f2fe]/5 rounded text-[#00f2fe] font-mono text-sm tracking-widest uppercase animate-pulse">
            ACCESS GRANTED. CORRIDOR ESTABLISHED. CHECK INBOX...
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <input
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-transparent border-black/10 dark:border-white/10 border p-4 text-xs font-bold tracking-widest focus:ring-0 focus:border-black dark:focus:border-white dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 rounded"
              placeholder="ENTER YOUR EMAIL"
              type="email"
            />
            <button
              type="submit"
              className="px-10 py-4 bg-black dark:bg-white text-white dark:text-black font-bold uppercase tracking-widest text-xs hover:shadow-[0_0_20px_rgba(0,242,254,0.4)] transition-all duration-300 rounded"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
