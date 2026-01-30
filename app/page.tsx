'use client';

import React, { useState, useEffect } from 'react';
import { ThreeHero } from '@/components/ThreeHero';
import { SignatureInteraction } from '@/components/SignatureInteraction';
import { InsightFlow } from '@/components/InsightFlow';
import { DashboardPreview } from '@/components/DashboardPreview';
import { motion } from 'framer-motion';

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      // Clamp between 0 and 1
      const progress = Math.min(Math.max(currentScroll / totalScroll, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] text-white">
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
        <ThreeHero scrollProgress={scrollProgress} />
        
        {/* Hero Overlay Content */}
        <div className="relative z-10 text-center space-y-6 md:space-y-8 max-w-4xl px-6 pointer-events-none">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1, ease: "easeOut" }}
             className="inline-block"
          >
             <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium tracking-widest uppercase text-zinc-300 mb-6">
                System Online • v2.0.4
             </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold tracking-tighter leading-[0.95] md:leading-[0.9]"
          >
            Accelerating <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">
              Human Discovery.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            The world&apos;s most advanced neural interface. 
            Decoding the universe, one synapse at a time.
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1, duration: 1 }}
           className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
           <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">Scroll to Explore</span>
           <div className="w-px h-12 bg-gradient-to-b from-zinc-500 to-transparent" />
        </motion.div>
      </section>

      {/* Signature Interaction (3D Torus/Sphere) */}
      <SignatureInteraction />

      {/* Insight Flow (Neural Visualization) */}
      <InsightFlow />

      {/* Dashboard Preview (Bento Grid) */}
      <DashboardPreview />

    </main>
  );
}
