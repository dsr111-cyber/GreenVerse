import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { simulatorActions } from '../data/constants';

export default function Simulator() {
  const [actions, setActions] = useState(simulatorActions);

  const toggleAction = (id: string) => {
    setActions(actions.map(a => a.id === id ? { ...a, active: !a.active } : a));
  };

  const baseFootprint = 312;
  const totalSavings = useMemo(() => actions.reduce((acc, a) => a.active ? acc + a.savings : acc, 0), [actions]);
  const projectedFootprint = baseFootprint - totalSavings;

  return (
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-gutter h-full">
      {/* LEFT: Current World */}
      <div className="w-full md:w-1/3 flex flex-col">
        <div className="voxel-panel-stone p-md flex-1 flex flex-col items-center justify-center relative border-r-0 md:border-r-4">
          <h3 className="font-pixel text-[10px] text-white/60 mb-4 absolute top-4 left-4">CURRENT WORLD</h3>
          
          <div className="w-48 h-48 bg-wood-dark border-4 border-black relative">
             <div className="absolute inset-0 opacity-50 bg-amber-900/40 mix-blend-color"></div>
             <p className="text-center mt-20 font-body text-white/60">Brown terrain<br/>Sparse trees</p>
          </div>

          <div className="mt-8 text-center">
            <p className="font-pixel text-[10px] text-white/40 mb-2">CURRENT FOOTPRINT</p>
            <p className="font-pixel text-4xl text-warning">{baseFootprint}kg</p>
          </div>
        </div>
      </div>

      {/* CENTER: Actions Panel */}
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <div className="voxel-panel-wood p-md flex-1">
          <h3 className="font-pixel text-xs text-white mb-6 border-b-4 border-black/20 pb-4">SELECT ACTIONS</h3>
          
          <div className="space-y-4">
            {actions.map(action => (
              <div 
                key={action.id}
                onClick={() => toggleAction(action.id)}
                className={`pixel-card p-4 cursor-pointer transition-colors border-l-4 ${action.active ? 'bg-primary-dark/40 border-l-primary' : 'hover:bg-black/20 border-l-transparent'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 border-2 border-black flex items-center justify-center ${action.active ? 'bg-primary' : 'bg-dark-bg'}`}>
                    {action.active && <div className="w-3 h-3 bg-black"></div>}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-pixel text-[10px] text-white">{action.label}</h4>
                    <p className="font-body text-sm text-white/60 mt-1">-{action.savings}kg CO₂</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pixel-card bg-dark-bg p-4 text-center">
             <p className="font-pixel text-[10px] text-white/60">TOTAL SAVINGS</p>
             <p className="font-pixel text-2xl text-primary mt-2">{totalSavings}kg</p>
          </div>
        </div>
      </div>

      {/* RIGHT: Future World */}
      <div className="w-full md:w-1/3 flex flex-col">
        <div className="voxel-panel-stone p-md flex-1 flex flex-col items-center justify-center relative">
          <h3 className="font-pixel text-[10px] text-white/60 mb-4 absolute top-4 left-4">FUTURE WORLD</h3>
          
          <motion.div 
            animate={{ backgroundColor: totalSavings > 0 ? '#4CAF50' : '#3e2723' }}
            className="w-48 h-48 border-4 border-black relative overflow-hidden"
          >
             {totalSavings > 0 ? (
               <div className="absolute inset-0 bg-green-500/20 mix-blend-color flex flex-col items-center justify-center">
                  <p className="font-body text-white text-center">Green forests<br/>Clean rivers</p>
               </div>
             ) : (
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <p className="font-body text-white/40">Select actions</p>
               </div>
             )}
          </motion.div>

          <div className="mt-8 text-center">
            <p className="font-pixel text-[10px] text-white/40 mb-2">PROJECTED FOOTPRINT</p>
            <motion.p 
              key={projectedFootprint}
              initial={{ scale: 1.5, color: '#fff' }}
              animate={{ scale: 1, color: '#4CAF50' }}
              className="font-pixel text-4xl"
            >
              {projectedFootprint}kg
            </motion.p>
          </div>
        </div>
      </div>
    </div>
  );
}
