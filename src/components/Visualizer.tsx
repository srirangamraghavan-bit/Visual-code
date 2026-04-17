import React from 'react';
import { motion } from 'motion/react';

interface VisualizerProps {
  array: number[];
  highlights: number[];
  maxVal: number;
  variantColor: string;
}

export const Visualizer: React.FC<VisualizerProps> = ({ array, highlights, maxVal, variantColor }) => {
  return (
    <div className="w-full h-full flex items-end justify-center gap-1 overflow-hidden">
      {array.map((value, idx) => {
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
              backgroundColor: isHighlighted ? variantColor : '#94A3B8',
              opacity: isHighlighted ? 1 : 0.3
            }}
            transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 1 }}
            className={`flex-1 rounded-t-sm relative group`}
          />
        );
      })}
    </div>
  );
};
