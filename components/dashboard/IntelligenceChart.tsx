'use client'

import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Zap } from 'lucide-react';

const data = [
  { name: 'Jan', growth: 240 },
  { name: 'Feb', growth: 139 },
  { name: 'Mar', growth: 980 },
  { name: 'Apr', growth: 390 },
  { name: 'May', growth: 480 },
  { name: 'Jun', growth: 380 },
  { name: 'Jul', growth: 430 },
];

export const IntelligenceChart = () => {
  return (
    <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-3xl backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-zinc-100">Intelligence Growth</h3>
          <p className="text-xs text-zinc-500">Neural density expansion over time</p>
        </div>
        <div className="p-2 bg-yellow-500/10 rounded-xl">
          <Zap size={16} className="text-yellow-500" />
        </div>
      </div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fff" stopOpacity={0.15}/>
                <stop offset="95%" stopColor="#fff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
            <XAxis 
              dataKey="name" 
              hide 
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(9, 9, 11, 0.9)', 
                border: '1px solid rgba(255, 255, 255, 0.1)', 
                borderRadius: '16px', 
                fontSize: '11px',
                backdropFilter: 'blur(10px)'
              }} 
              itemStyle={{ color: '#fff' }}
              cursor={{ stroke: 'rgba(255, 255, 255, 0.1)', strokeWidth: 1 }}
            />
            <Area 
              type="monotone" 
              dataKey="growth" 
              stroke="#fff" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorGrowth)" 
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
