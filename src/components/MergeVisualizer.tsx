import React from 'react';
import { motion } from 'motion/react';

interface MergeVisualizerProps {
  array: number[];
  highlights: number[];
  range: [number, number];
  depth: number;
  maxVal: number;
}

export const MergeVisualizer: React.FC<MergeVisualizerProps> = ({ 
  array, 
  highlights, 
  range, 
  depth, 
  maxVal 
}) => {
  const [start, end] = range;

  return (
    <div className="w-full h-full flex flex-col gap-4">
      {/* Recursive Context indicator */}
      <div className="flex justify-between items-center px-2">
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-colors ${i <= depth ? 'bg-[#A855F7]' : 'bg-[#334155]'}`} 
            />
          ))}
        </div>
        <span className="text-[10px] font-mono text-[#94A3B8] uppercase tracking-tighter">
          Depth {depth} | Range [{start}-{end}]
        </span>
      </div>

      <div className="flex-1 flex items-end justify-center gap-1 overflow-hidden relative">
        {array.map((value, idx) => {
          const isInRange = idx >= start && idx <= end;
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
                // If in range, use purple. If highlighted, use bright purple. If out of range, use dim gray.
                backgroundColor: isHighlighted 
                  ? '#D8B4FE' 
                  : isInRange 
                  ? '#A855F7' 
                  : '#334155',
                opacity: isInRange ? 1 : 0.2,
                scale: isHighlighted ? 1.1 : 1
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 1 }}
              className="flex-1 rounded-t-sm relative"
            >
              {/* Range boundary indicators */}
              {idx === start && (
                <div className="absolute -bottom-1 left-0 w-[2px] h-2 bg-[#A855F7]" />
              )}
              {idx === end && (
                <div className="absolute -bottom-1 right-0 w-[2px] h-2 bg-[#A855F7]" />
              )}
            </motion.div>
          );
        })}
        
        {/* Visual grouping overlay for the current range */}
        <motion.div 
          animate={{
            left: `${(start / array.length) * 100}%`,
            width: `${((end - start + 1) / array.length) * 100}%`
          }}
          className="absolute bottom-0 h-[2px] bg-[#A855F7]/30 pointer-events-none rounded-full"
        />
      </div>
    </div>
  );
};
