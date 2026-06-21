import React, { useState } from 'react';
import { CheckCircle, Circle } from 'lucide-react';

interface DailyQuestProps {
  highestCategory: 'transport' | 'food' | 'energy' | 'flights';
}

export const DailyQuestWidget = React.memo(({ highestCategory }: DailyQuestProps) => {
  const [completed, setCompleted] = useState(false);

  const getQuestDetails = () => {
    switch (highestCategory) {
      case 'transport':
        return { text: "Walk instead of driving for one short trip today.", xp: 50, savings: 2 };
      case 'food':
        return { text: "Have a completely plant-based lunch today.", xp: 40, savings: 3 };
      case 'energy':
        return { text: "Turn off all unused devices and lights for the day.", xp: 30, savings: 1 };
      case 'flights':
        return { text: "Audit your upcoming travel plans for virtual alternatives.", xp: 100, savings: 50 };
      default:
        return { text: "Complete an eco-action of your choice today.", xp: 20, savings: 1 };
    }
  };

  const quest = getQuestDetails();

  return (
    <div className="voxel-panel-wood p-md relative" data-testid="daily-quest-widget">
      <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">DAILY ECO QUEST</h3>
      
      <div 
        className={`pixel-card p-4 flex items-center gap-4 cursor-pointer transition-colors ${completed ? 'bg-primary-dark/40 border-primary' : 'hover:bg-black/20'}`}
        onClick={() => setCompleted(!completed)}
        role="button"
        tabIndex={0}
        aria-label="Toggle quest completion"
        onKeyDown={(e) => e.key === 'Enter' && setCompleted(!completed)}
      >
        <div className="flex-shrink-0">
          {completed ? <CheckCircle className="w-8 h-8 text-primary" /> : <Circle className="w-8 h-8 text-white/40" />}
        </div>
        <div className="flex-1">
          <p className={`font-body text-lg ${completed ? 'line-through text-white/60' : 'text-white'}`}>
            {quest.text}
          </p>
          <div className="flex gap-4 mt-2">
            <span className="font-pixel text-[8px] text-yellow-400">+{quest.xp} XP</span>
            <span className="font-pixel text-[8px] text-primary">-{quest.savings}kg CO₂</span>
          </div>
        </div>
        <div className="font-pixel text-[10px] opacity-60">
          {completed ? '1/1' : '0/1'}
        </div>
      </div>
    </div>
  );
});
