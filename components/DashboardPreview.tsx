'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { IntelligenceChart } from './dashboard/IntelligenceChart';
import { AutomationList } from './dashboard/AutomationList';
import { TaskStats } from './dashboard/TaskStats';
import { MetricCard } from './dashboard/MetricCard';
import { Cpu, Network, Home, Box, Settings, Search, Bell, User, Layers } from 'lucide-react';

export const DashboardPreview = () => {
  return (
    <section className="py-20 md:py-40 relative px-6 md:px-12 bg-[#050505]">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-4xl md:text-5xl font-bold text-white mb-4"
           >
             Mission Control.
           </motion.h2>
           <p className="text-zinc-400 text-lg">Your central nervous system for total oversight.</p>
        </div>

        {/* Browser Window / App Shell */}
        <motion.div
           initial={{ opacity: 0, y: 40, scale: 0.95 }}
           whileInView={{ opacity: 1, y: 0, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative rounded-2xl border border-white/10 bg-[#0a0a0b] shadow-2xl overflow-hidden flex h-[600px] md:h-[800px]"
        >
            {/* Sidebar */}
            <div className="w-20 lg:w-64 border-r border-white/5 bg-zinc-950/50 flex flex-col p-4 z-20">
                <div className="flex items-center gap-3 mb-10 px-2 text-white">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                        <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
                    </div>
                    <span className="font-bold text-lg hidden lg:block tracking-tight">XAI OS</span>
                </div>

                <div className="space-y-1 flex-1">
                    {[
                        { icon: Home, label: "Overview", active: true },
                        { icon: Layers, label: "Neural Net", active: false },
                        { icon: Box, label: "Data Nodes", active: false },
                        { icon: Settings, label: "Settings", active: false },
                    ].map((item, i) => (
                        <div 
                           key={i} 
                           className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-all ${
                               item.active 
                               ? 'bg-blue-600/10 text-blue-400' 
                               : 'text-zinc-500 hover:text-white hover:bg-white/5'
                           }`}
                        >
                            <item.icon size={20} />
                            <span className="hidden lg:block text-sm font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>

                <div className="mt-auto pt-4 border-t border-white/5">
                     <div className="flex items-center gap-3 px-3 py-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500" />
                        <div className="hidden lg:block">
                            <p className="text-xs font-bold text-white">Dr. Aris</p>
                            <p className="text-[10px] text-zinc-500">Admin Access</p>
                        </div>
                     </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 bg-[#0a0a0b] relative">
                {/* Top Header */}
                <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-zinc-950/30">
                    <div className="flex items-center text-zinc-500 text-sm gap-2">
                        <span>Workspace</span>
                        <span>/</span>
                        <span className="text-white">Overview</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600" size={16} />
                            <input 
                              type="text" 
                              placeholder="Search modules..." 
                              className="bg-zinc-900 border border-white/5 rounded-full pl-9 pr-4 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500/50 w-64 transition-all"
                            />
                        </div>
                        <button className="text-zinc-400 hover:text-white relative">
                            <Bell size={18} />
                            <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0a0a0b]" />
                        </button>
                    </div>
                </div>

                {/* Dashboard Scroll Area */}
                <div className="flex-1 overflow-y-auto p-8 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                         {/* Stats Row */}
                         <div className="lg:col-span-8">
                             <IntelligenceChart />
                         </div>
                         <div className="lg:col-span-4 space-y-6">
                            <MetricCard 
                              label="System Load" 
                              value="92%" 
                              icon={Cpu} 
                              trend={5.4} 
                            />
                            <MetricCard 
                              label="Network Activity" 
                              value="4.8 TB" 
                              icon={Network} 
                              trend={18} 
                            />
                         </div>

                         {/* Bottom Row */}
                         <div className="lg:col-span-8">
                            <AutomationList />
                         </div>
                         <div className="lg:col-span-4">
                            <TaskStats />
                         </div>
                    </div>
                    
                    {/* Gradient overlay at bottom for smooth cutoff/feel */}
                    <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#0a0a0b] to-transparent pointer-events-none" />
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
};
