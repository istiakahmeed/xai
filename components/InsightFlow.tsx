'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Database, Network, Brain, Cpu, Zap, Activity, Radio, Box } from 'lucide-react';

const bentoItems = [
  {
    id: '01',
    title: "Ingestion Core",
    desc: "Multi-modal data streams absorbed by distributed sensory nodes.",
    icon: Database,
    className: "bg-blue-950/10 border-blue-500/20",
    delay: 0.1,
  },
  {
    id: '02',
    title: "Latent Vectorization",
    desc: "Real-time tensor transformation.",
    icon: Network,
    className: "bg-cyan-950/10 border-cyan-500/20",
    delay: 0.2,
  },
  {
    id: '03',
    title: "Recursive Logic",
    desc: "Pattern recognition matrix.",
    icon: Brain,
    className: "bg-indigo-950/10 border-indigo-500/20",
    delay: 0.3,
  },
  {
    id: '04', 
    title: "Self-Optimization",
    desc: "Feedback loops for error minimization and hyper-parameter tuning.",
    icon: Cpu,
    className: "bg-purple-950/10 border-purple-500/20",
    delay: 0.4,
  },
  {
    id: '05', 
    title: "Edge Execution",
    desc: "Low-latency model deployment to active execution environments.",
    icon: Zap,
    className: "bg-pink-950/10 border-pink-500/20",
    delay: 0.5,
  }
];

export const InsightFlow = () => {
  return (
    <section className="py-16 md:py-32 bg-[#050505] relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent opacity-50 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 max-w-2xl"
        >
           <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
             The <span className="text-blue-500">Neural Grid.</span>
           </h2>
           <p className="text-zinc-400 text-lg leading-relaxed">
             A modular architecture designed for parallel processing and infinite scalability.
           </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
           {bentoItems.map((item) => (
             <motion.div
               key={item.id}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               whileHover={{ scale: 1.02 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: item.delay, ease: "easeOut" }}
               className={`group relative rounded-3xl border p-8 flex flex-col justify-between overflow-hidden backdrop-blur-md hover:border-white/20 transition-colors ${item.className}`}
               style={{ willChange: 'transform' }} // Performance optimization
             >
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="relative z-10">
                   <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                         <item.icon className="text-white/80" size={24} />
                      </div>
                      <span className="text-[10px] font-mono text-white/30 tracking-widest uppercase">ID-{item.id}</span>
                   </div>
                   
                   <div>
                       <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                       <p className="text-sm text-zinc-400 leading-relaxed font-medium">
                         {item.desc}
                       </p>
                   </div>
                </div>
             </motion.div>
           ))}

        </div>
      </div>
    </section>
  );
};
