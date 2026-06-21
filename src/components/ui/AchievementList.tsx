import React from 'react';
import { motion } from 'framer-motion';

interface AchievementData {
  id: string;
  name: string;
  description: string;
  condition: string;
  progress: number;
  total: number;
  rewardXP: number;
  unlocked: boolean;
  color: string;
}

const detailedAchievements: AchievementData[] = [
  { id: '1', name: 'Tree Planter', description: 'Log 5 days of zero-emission commuting.', condition: '5/5 Days', progress: 5, total: 5, rewardXP: 100, unlocked: true, color: 'bg-primary' },
  { id: '2', name: 'Energy Saver', description: 'Reduce monthly energy usage by 10%.', condition: '10/10%', progress: 10, total: 10, rewardXP: 150, unlocked: true, color: 'bg-yellow-500' },
  { id: '3', name: 'Green Commuter', description: 'Take public transit 10 times.', condition: '7/10 Trips', progress: 7, total: 10, rewardXP: 200, unlocked: false, color: 'bg-blue-500' },
  { id: '4', name: 'Plant Hero', description: 'Eat 15 plant-based meals in a week.', condition: '4/15 Meals', progress: 4, total: 15, rewardXP: 300, unlocked: false, color: 'bg-warning' },
  { id: '5', name: 'Carbon Reducer', description: 'Hit your monthly carbon reduction target.', condition: '78/100%', progress: 78, total: 100, rewardXP: 500, unlocked: false, color: 'bg-purple-500' }
];

export const AchievementList = React.memo(() => {
  return (
    <div className="space-y-4" data-testid="achievement-list">
      {detailedAchievements.map((ach) => {
        const percent = Math.round((ach.progress / ach.total) * 100);
        
        return (
          <motion.div 
            key={ach.id} 
            whileHover={{ x: 4 }} 
            className={`pixel-card p-4 transition-all ${ach.unlocked ? '' : 'opacity-70 grayscale hover:grayscale-0'}`}
          >
            <div className="flex gap-4">
              <div className={`w-12 h-12 flex-shrink-0 border-4 border-black ${ach.color} flex items-center justify-center`}>
                {ach.unlocked && <span className="font-pixel text-white text-xs">UNLOCKED</span>}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-pixel text-[10px] text-white">{ach.name}</h4>
                  <span className="font-pixel text-[8px] text-yellow-400">+{ach.rewardXP} XP</span>
                </div>
                
                <p className="text-xs text-white/60 font-body mb-3">{ach.description}</p>
                
                <div className="flex items-center justify-between font-pixel text-[8px] text-white/80 mb-1">
                  <span>PROGRESS</span>
                  <span>{ach.condition} ({percent}%)</span>
                </div>
                
                <div className="h-2 w-full bg-black/40 border border-black/20">
                  <div 
                    className={`h-full ${ach.unlocked ? ach.color : 'bg-gray-400'}`} 
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
});
