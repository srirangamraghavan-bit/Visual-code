import React from 'react';
import { motion } from 'motion/react';

interface BubbleVisualizerProps {
  array: number[];
  highlights: number[];
  sortedIndex: number;
  maxVal: number;
}

export const BubbleVisualizer: React.FC<BubbleVisualizerProps> = ({ 
  array, 
  highlights, 
  sortedIndex, 
  maxVal 
}) => {
  return (
    <div className="w-full h-full flex flex-col gap-4">
      {/* Legend / Status indicator */}
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
             <div className="w-2 h-2 rounded-full bg-[#22D3EE]" />
             <span className="text-[10px] text-[#94A3B8] uppercase">Active</span>
          </div>
          <div className="flex items-center gap-1">
             <div className="w-2 h-2 rounded-full bg-[#10B981]" />
             <span className="text-[10px] text-[#94A3B8] uppercase">Sorted</span>
          </div>
        </div>
        <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-tighter">
          Unsorted Bound: {sortedIndex}
        </span>
      </div>

      <div className="flex-1 flex items-end justify-center gap-1 overflow-hidden relative">
        {array.map((value, idx) => {
          const isSorted = idx >= sortedIndex;
          const isHighlighted = highlights.includes(idx);
          const heightPercent = maxVal === 0 ? 0 : (value / maxVal) * 100;
          
          return (
            <motion.div
              key={idx}
              layout
              initial={{ scaleY: 0 }}
              animate={{ 
                height: `${Math.max(heightPercent, 5)}%`,
                scaleY: 1,
                backgroundColor: isHighlighted 
                  ? '#A5F3FC' // Lighter cyan for current comparison
                  : isSorted 
                  ? '#10B981' // Green for confirmed sorted
                  : '#22D3EE', // Standard cyan for unsorted
                opacity: isHighlighted ? 1 : isSorted ? 1 : 0.4,
                scale: isHighlighted ? 1.1 : 1,
                // Add a subtle border to sorted elements
                borderTop: isSorted ? '1px solid rgba(255,255,255,0.2)' : 'none'
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 1 }}
              className="flex-1 rounded-t-sm relative"
            />
          );
        })}

        {/* Guideline for the sorted boundary */}
        <motion.div 
          animate={{
            left: `${(sortedIndex / array.length) * 100}%`,
            width: `${((array.length - sortedIndex) / array.length) * 100}%`
          }}
          className="absolute bottom-0 h-[2px] bg-[#10B981]/30 border-t border-dashed border-[#10B981]/50 pointer-events-none rounded-full"
        />
      </div>
    </div>
  );
};
