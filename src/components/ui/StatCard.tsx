import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  icon: LucideIcon;
  value: string | number;
  percent: number;
  color: string;
}

export const StatCard = React.memo(({ title, icon: Icon, value, percent, color }: StatCardProps) => {
  return (
    <motion.div whileHover={{ y: -4 }} className="voxel-panel-stone p-md relative overflow-hidden group">
      <div className="flex justify-between items-start mb-4">
        <span className="font-pixel text-[8px] text-white/60 tracking-widest">{title}</span>
        <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
      </div>
      <div className="flex items-baseline gap-2 mb-4">
        <span className="font-pixel text-2xl">{value}</span>
        <span className="text-sm opacity-60">kg</span>
      </div>
      <div className="pixel-progress-bg">
        <div className={`h-full ${color} image-rendering-pixelated border-r-[3px] border-black`} style={{ width: `${percent}%` }}></div>
      </div>
    </motion.div>
  );
});
