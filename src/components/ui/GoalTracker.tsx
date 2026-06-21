import React from 'react';
import { motion } from 'framer-motion';

interface GoalTrackerProps {
  current: number;
  target: number;
}

export const GoalTracker = React.memo(({ current, target }: GoalTrackerProps) => {
  const remaining = Math.max(0, current - target);
  const progressPercent = current === 0 ? 100 : Math.min(100, Math.round((target / current) * 100));

  return (
    <div className="voxel-panel-stone p-md relative overflow-hidden" data-testid="goal-tracker">
      <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">MONTHLY GOAL</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <p className="font-pixel text-[8px] text-white/60 mb-1">CURRENT</p>
          <p className="font-pixel text-xl text-warning">{current}kg</p>
        </div>
        <div>
          <p className="font-pixel text-[8px] text-white/60 mb-1">TARGET</p>
          <p className="font-pixel text-xl text-primary">{target}kg</p>
        </div>
        <div>
          <p className="font-pixel text-[8px] text-white/60 mb-1">REMAINING</p>
          <p className="font-pixel text-xl text-white">{remaining}kg</p>
        </div>
        <div>
          <p className="font-pixel text-[8px] text-white/60 mb-1">PROGRESS</p>
          <p className="font-pixel text-xl text-primary">{progressPercent}%</p>
        </div>
      </div>

      <div className="pixel-progress-bg" aria-label={`Goal progress: ${progressPercent} percent`}>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="h-full bg-primary image-rendering-pixelated border-r-[3px] border-black"
        />
      </div>
    </div>
  );
});
