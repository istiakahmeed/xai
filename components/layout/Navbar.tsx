'use client'

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-8 py-6 md:py-10 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[4px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-white/10">
            <div className="w-5 h-5 bg-black rounded-md rotate-[25deg]" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white">XAI</span>
        </div>

        <div className="hidden lg:flex items-center gap-10 text-[13px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
          <a href="#" className="hover:text-white transition-all cursor-pointer">Workspace</a>
          <a href="#" className="hover:text-white transition-all cursor-pointer">Analytics</a>
          <a href="#" className="hover:text-white transition-all cursor-pointer">Intelligence</a>
          <a href="#" className="hover:text-white transition-all cursor-pointer">Protocol</a>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden sm:block text-[13px] font-bold text-zinc-400 hover:text-white transition-colors">Log in</button>
          <button className="hidden md:flex bg-white text-black px-7 py-3 rounded-full text-[13px] font-bold hover:bg-zinc-200 transition-all items-center gap-2 shadow-xl shadow-white/5">
            Join Waitlist <ArrowRight size={16} />
          </button>
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-12 lg:hidden"
          >
            {/* Close Button */}
            <button 
              className="absolute top-8 right-6 text-white/50 hover:text-white transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>

            <div className="flex flex-col items-center gap-8">
              {['Workspace', 'Analytics', 'Intelligence', 'Protocol', 'Pricing'].map((item, i) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-4xl font-bold tracking-tight text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
            
            <div className="flex flex-col gap-4 mt-8 w-64">
                <button className="bg-white text-black px-10 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 w-full">
                  Join Waitlist <ArrowRight size={20} />
                </button>
                <button className="text-zinc-500 font-bold hover:text-white transition-colors py-2 text-center">
                  Log in
                </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
