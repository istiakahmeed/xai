'use client'

import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer 
} from 'recharts';
import { Activity } from 'lucide-react';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 200 },
  { name: 'Apr', value: 278 },
  { name: 'May', value: 189 },
  { name: 'Jun', value: 239 },
  { name: 'Jul', value: 349 },
];

export const TaskStats = () => {
  return (
    <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-3xl backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-zinc-100">Task Completion</h3>
          <p className="text-xs text-zinc-500">Autonomous operation velocity</p>
        </div>
        <div className="p-2 bg-blue-500/10 rounded-xl">
          <Activity size={16} className="text-blue-500" />
        </div>
      </div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff0a" />
            <XAxis dataKey="name" hide />
            <YAxis hide />
            <Bar 
              dataKey="value" 
              fill="#ffffff" 
              radius={[6, 6, 6, 6]} 
              barSize={12} 
              opacity={0.8}
              animationDuration={2500}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
