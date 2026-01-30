'use client'

import React from 'react';

const automations = [
  { name: 'Supply Chain Sync', trigger: 'Data Change', status: 'Healthy', time: '2m ago' },
  { name: 'Sentiment Analysis', trigger: 'Webhook', status: 'Processing', time: 'Now' },
  { name: 'Revenue Prediction', trigger: 'Scheduled', status: 'Healthy', time: '1h ago' }
];

export const AutomationList = () => {
  return (
    <div className="p-8 bg-zinc-900/40 border border-white/5 rounded-3xl backdrop-blur-md space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-zinc-100">Recent Automations</h3>
        <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-medium">Auto-sync active</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs text-zinc-500">
          <thead>
            <tr className="border-b border-white/5">
              <th className="pb-4 font-medium uppercase tracking-widest text-[9px]">Name</th>
              <th className="pb-4 font-medium uppercase tracking-widest text-[9px]">Status</th>
              <th className="pb-4 font-medium uppercase tracking-widest text-[9px] text-right">Last Run</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {automations.map((row, i) => (
              <tr key={i} className="group cursor-pointer">
                <td className="py-4">
                  <p className="text-zinc-100 font-medium group-hover:text-white transition-colors">{row.name}</p>
                  <p className="text-[10px] text-zinc-600">{row.trigger}</p>
                </td>
                <td className="py-4">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    row.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                  }`}>
                    {row.status}
                  </span>
                </td>
                <td className="py-4 text-right text-zinc-400 font-mono text-[10px]">{row.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
