import React from 'react';
import { SortingStats } from '../types';

interface ResultCardProps {
  title: string;
  stats: SortingStats | null;
  tagColor: string;
  isMerge?: boolean;
}

export const ResultCard: React.FC<ResultCardProps> = ({ title, stats, tagColor, isMerge }) => {
  return (
    <div className="bg-[#1E293B] border border-[#334155] rounded-2xl p-6 flex flex-col h-full relative overflow-hidden group">
      <div className="mb-4">
        <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2 py-1 rounded bg-white/5 ${tagColor}`}>
          Execution
        </span>
        <h3 className="text-xl font-semibold mt-2 text-[#F8FAFC]">{title}</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-auto">
        <div className="flex flex-col">
          <span className="text-[11px] text-[#94A3B8] uppercase">Time</span>
          <span className="font-mono text-xl text-[#F8FAFC]">
            {stats ? `${stats.executionTime.toFixed(2)}ms` : '--'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-[11px] text-[#94A3B8] uppercase">
            {isMerge ? 'Space' : 'Swaps'}
          </span>
          <span className="font-mono text-xl text-[#F8FAFC]">
            {stats ? (isMerge ? 'O(n)' : stats.swaps) : '--'}
          </span>
        </div>
        <div className="flex flex-col col-span-2 mt-2">
          <span className="text-[11px] text-[#94A3B8] uppercase">Total Comparisons</span>
          <span className="font-mono text-xl text-[#F8FAFC]">
            {stats ? stats.comparisons : '--'}
          </span>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 pointer-events-none group-hover:bg-white/10 transition-colors" />
    </div>
  );
};
