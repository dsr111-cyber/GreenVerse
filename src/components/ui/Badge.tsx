import React from 'react';
import { motion } from 'framer-motion';

interface BadgeProps {
  name: string;
  color: string;
  unlocked: boolean;
}

export const Badge = React.memo(({ name, color, unlocked }: BadgeProps) => {
  return (
    <motion.div whileHover={{ scale: 1.05 }} className={`pixel-card p-4 text-center ${unlocked ? '' : 'opacity-40 grayscale'}`}>
      <div className={`w-12 h-12 mx-auto border-4 border-black mb-4 ${color}`}></div>
      <p className="font-pixel text-[8px] text-white">{name}</p>
    </motion.div>
  );
});
