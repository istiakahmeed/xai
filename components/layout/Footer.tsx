'use client'

import React from 'react';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="py-40 px-8 border-t border-white/5 bg-black">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-start gap-24">
          <div className="space-y-8 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
                <div className="w-5 h-5 bg-black rounded-md rotate-[25deg]" />
              </div>
              <span className="text-3xl font-bold tracking-tighter text-white">XAI</span>
            </div>
            <p className="text-zinc-500 leading-relaxed text-lg">
              Crafting tools for the next generation of high-stakes thinkers. We turn raw chaos into crystalline actionable strategy through intentional design.
            </p>
            <div className="flex gap-6">
              <Github className="text-zinc-600 hover:text-white cursor-pointer transition-colors" size={24} />
              <Twitter className="text-zinc-600 hover:text-white cursor-pointer transition-colors" size={24} />
              <Linkedin className="text-zinc-600 hover:text-white cursor-pointer transition-colors" size={24} />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-24">
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">System</h4>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">Workspace</li>
                <li className="hover:text-white cursor-pointer transition-colors">Intelligence</li>
                <li className="hover:text-white cursor-pointer transition-colors">Protocol</li>
                <li className="hover:text-white cursor-pointer transition-colors">Enterprise</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30">Laboratory</h4>
              <ul className="space-y-4 text-sm text-zinc-500 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-white cursor-pointer transition-colors">Manifesto</li>
                <li className="hover:text-white cursor-pointer transition-colors">Research</li>
                <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-zinc-700 uppercase tracking-[0.3em] font-bold">
          <p>© 2026 Xai Intelligence Hub. Intentionally Crafted.</p>
          <div className="flex gap-8">
            <span className="hover:text-zinc-400 cursor-pointer">Security</span>
            <span className="hover:text-zinc-400 cursor-pointer">Privacy</span>
          </div>
        </div>
      </footer>
  );
};
