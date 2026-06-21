import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Smile, ArrowDown, Zap, Leaf } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import { dashboardMissions } from '../data/constants';
import { StatCard } from '../components/ui/StatCard';
import { GoalTracker } from '../components/ui/GoalTracker';
import { DailyQuestWidget } from '../components/ui/DailyQuestWidget';
import { AchievementList } from '../components/ui/AchievementList';
import { ChevronRight } from 'lucide-react';
import { Bus, Utensils, ShoppingBag } from 'lucide-react';

const getIcon = (name: string) => {
  switch (name) {
    case 'bus': return Bus;
    case 'utensils': return Utensils;
    case 'zap': return Zap;
    case 'shopping': return ShoppingBag;
    default: return Leaf;
  }
};

export default function Dashboard() {
  const carbonCount = useCountUp(312);

  const renderedMissions = useMemo(() => {
    return dashboardMissions.map((mission) => {
      const MissionIcon = getIcon(mission.iconName);
      return (
        <motion.div key={mission.id} whileHover={{ x: 4 }} className="pixel-card p-4 hover:bg-black/20 transition-colors cursor-pointer group focus:outline-none focus:ring-4 focus:ring-primary" tabIndex={0} role="button" aria-label={`Mission: ${mission.title}`}>
          <div className="flex gap-4">
            <div className={`w-12 h-12 voxel-panel-stone flex items-center justify-center ${mission.color}`}>
              <MissionIcon className="text-white w-6 h-6" />
            </div>
            <div className="flex-1">
              <h4 className={`font-pixel text-[10px] ${mission.textColor}`}>{mission.title}</h4>
              <p className="text-xs text-white/60">Save {mission.savings}kg CO₂</p>
            </div>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <span className={`font-pixel text-[8px] px-2 py-1 ${mission.badgeColor}`}>{mission.impact} IMPACT</span>
            <ChevronRight className="w-4 h-4 opacity-40" />
          </div>
        </motion.div>
      );
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto text-on-surface">
      {/* Hero Section: Carbon Footprint (Stone Tablet Style) */}
      <div className="max-w-4xl mx-auto flex flex-col items-center mb-xl">
        <div className="voxel-panel-stone px-12 py-8 flex flex-col items-center relative">
          <div className="rivet-square -top-2 -left-2"></div>
          <div className="rivet-square -top-2 -right-2"></div>
          <div className="rivet-square -bottom-2 -left-2"></div>
          <div className="rivet-square -bottom-2 -right-2"></div>
          <h2 className="font-pixel text-[10px] text-white/60 mb-4 tracking-widest">YOUR CARBON FOOTPRINT</h2>
          
          <div className="flex items-baseline gap-4 mb-6">
            <span className="font-pixel text-5xl text-primary">{carbonCount}</span>
            <span className="font-pixel text-[12px] text-white/40">KG CO₂ / MO</span>
          </div>
          
          <div className="flex gap-4">
            <div className="pixel-card bg-primary-dark/30 border-primary px-4 py-2 flex items-center gap-2">
              <Smile className="text-primary w-5 h-5" />
              <span className="font-pixel text-[8px]">MODERATE IMPACT</span>
            </div>
            <div className="pixel-card bg-red-900/30 border-red-500 px-4 py-2 flex items-center gap-2 text-red-400">
              <ArrowDown className="w-5 h-5" />
              <span className="font-pixel text-[8px]">12% DECREASE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-xl">
        <div className="col-span-1 md:col-span-6">
          <GoalTracker current={carbonCount} target={250} />
        </div>
        <div className="col-span-1 md:col-span-6">
          <DailyQuestWidget highestCategory="transport" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Center Visual: Floating Island */}
        <div className="col-span-1 md:col-span-8 relative min-h-[500px] flex items-center justify-center">
          <motion.div 
            animate={{ y: [0, -16, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="relative z-20 drop-shadow-[0_40px_0_rgba(0,0,0,0.3)]"
          >
            <div className="w-[300px] h-[300px] md:w-[500px] md:h-[400px] flex items-center justify-center relative">
              <div className="w-full h-full bg-wood-accent voxel-panel-wood rounded-lg flex items-center justify-center">
                 <Leaf className="w-32 h-32 text-primary" />
              </div>
              
              <motion.div whileHover={{ scale: 1.1 }} className="absolute top-1/4 left-1/4 voxel-panel-stone p-3 cursor-pointer">
                <Zap className="text-yellow-400 w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>

          <div className="absolute inset-0 -z-10 flex flex-wrap opacity-20 pointer-events-none">
            <div className="w-32 h-12 bg-white/20 absolute top-20 left-10"></div>
            <div className="w-40 h-16 bg-white/20 absolute top-40 right-20"></div>
            <div className="w-24 h-10 bg-white/20 absolute bottom-40 left-32"></div>
          </div>
        </div>

        {/* Right Sidebar: Achievements & Breakdowns */}
        <div className="col-span-1 md:col-span-4 flex flex-col gap-gutter">
          <div className="voxel-panel-wood p-gutter flex-none">
            <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">ECO MISSIONS</h3>
            <div className="space-y-4">
              {renderedMissions}
            </div>
          </div>
          
          <div className="voxel-panel-stone p-gutter flex-1">
            <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">ACHIEVEMENTS</h3>
            <AchievementList />
          </div>
        </div>
      </div>

      {/* Bottom Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter mt-lg pb-10">
        <StatCard title="TRANSPORT" icon={Bus} value={180} percent={58} color="bg-primary" />
        <StatCard title="FOOD" icon={Utensils} value={82} percent={26} color="bg-warning" />
        <StatCard title="ENERGY" icon={Zap} value={50} percent={16} color="bg-blue-400" />
        <StatCard title="SHOPPING" icon={ShoppingBag} value={25} percent={8} color="bg-purple-400" />
      </div>
    </div>
  );
}
