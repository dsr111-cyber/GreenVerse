import React from 'react';
import { motion } from 'framer-motion';

interface BreakdownItemProps {
  title: string;
  percent: number;
  color: string;
}

export const BreakdownItem = React.memo(({ title, percent, color }: BreakdownItemProps) => {
  return (
    <div>
      <div className="flex justify-between font-pixel text-[8px] mb-2 opacity-80">
        <span>{title}</span>
        <span>{percent}%</span>
      </div>
      <div className="pixel-progress-bg h-4">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1 }}
          className={`h-full ${color} image-rendering-pixelated border-r-[3px] border-black`}
        ></motion.div>
      </div>
    </div>
  );
});
