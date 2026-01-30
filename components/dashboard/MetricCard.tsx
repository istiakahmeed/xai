'use client'

import React from 'react';
import { ChevronUp, ChevronDown, LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  trend: number;
  icon?: LucideIcon;
}

export const MetricCard = ({ label, value, trend, icon: Icon }: MetricCardProps) => (
  <div className="p-6 bg-zinc-900/40 border border-white/5 rounded-3xl backdrop-blur-md space-y-2 transition-all hover:bg-zinc-900/60 group">
    <div className="flex items-center justify-between">
      <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-medium">{label}</p>
      {Icon && <Icon size={14} className="text-zinc-600 group-hover:text-white transition-colors" />}
    </div>
    <div className="flex items-end justify-between">
      <h4 className="text-2xl font-bold tracking-tight text-zinc-100">{value}</h4>
      <span className={`flex items-center text-[10px] font-bold px-2 py-1 rounded-full ${trend > 0 ? 'text-emerald-400 bg-emerald-400/10' : 'text-rose-400 bg-rose-400/10'}`}>
        {trend > 0 ? <ChevronUp size={10} strokeWidth={3} /> : <ChevronDown size={10} strokeWidth={3} />}
        {Math.abs(trend)}%
      </span>
    </div>
  </div>
);
