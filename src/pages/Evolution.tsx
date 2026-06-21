import { evolutionStages, achievements } from '../data/constants';
import { Badge } from '../components/ui/Badge';

export default function Evolution() {
  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="voxel-panel-wood p-lg mb-8 text-center">
        <h2 className="font-pixel text-2xl text-primary mb-2">WORLD EVOLUTION</h2>
        <p className="font-body text-xl text-white/80">Track your long-term environmental progress</p>
        
        <div className="mt-8 flex justify-center gap-12">
          <div className="text-center">
             <p className="font-pixel text-[10px] text-white/60 mb-1">CURRENT LEVEL</p>
             <p className="font-pixel text-3xl text-white">12</p>
          </div>
          <div className="text-center">
             <p className="font-pixel text-[10px] text-white/60 mb-1">NEXT GOAL</p>
             <p className="font-pixel text-3xl text-primary">-50kg</p>
          </div>
        </div>
      </div>

      <div className="voxel-panel-stone p-md mb-8 overflow-x-auto">
        <div className="flex flex-col md:flex-row items-center justify-between min-w-[600px] relative py-8 px-4">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-2 bg-dark-bg -translate-y-1/2 z-0 hidden md:block border-y-2 border-black"></div>
          <div className="absolute top-1/2 left-0 w-[60%] h-2 bg-primary -translate-y-1/2 z-0 hidden md:block border-y-2 border-black"></div>

          {evolutionStages.map((stage, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center mb-8 md:mb-0">
              <div className={`w-16 h-16 border-4 border-black flex items-center justify-center font-pixel text-lg mb-4
                ${stage.active ? 'bg-primary-dark text-white' : 'bg-dark-bg text-white/40'}`}>
                {stage.level}
              </div>
              <p className={`font-pixel text-[10px] ${stage.active ? 'text-primary' : 'text-white/40'}`}>{stage.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="voxel-panel-wood p-md">
        <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">ACHIEVEMENTS</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {achievements.map((badge, idx) => (
            <Badge key={idx} name={badge.name} color={badge.color} unlocked={badge.unlocked} />
          ))}
        </div>
      </div>
    </div>
  );
}
