import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';

interface CalculationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalculationModal = React.memo(({ isOpen, onClose }: CalculationModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 px-4"
          data-testid="calculation-modal"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="voxel-panel-stone p-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto relative"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 voxel-button hover:bg-black/20 focus:ring-4 focus:ring-primary"
              aria-label="Close modal"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="flex items-center gap-4 mb-8 border-b-4 border-black/20 pb-4">
              <div className="w-12 h-12 bg-blue-500 border-4 border-black flex items-center justify-center">
                <Info className="w-6 h-6 text-white" />
              </div>
              <h2 className="font-pixel text-2xl text-white">HOW WE CALCULATE</h2>
            </div>

            <div className="space-y-6 text-white/80 font-body">
              <p className="text-lg text-white">
                GreenVerse uses standardized emission factors to estimate your monthly carbon footprint. Here is exactly where your numbers come from:
              </p>

              <div className="pixel-card p-4 bg-black/20">
                <h3 className="font-pixel text-primary mb-2 text-sm">🚗 TRANSPORTATION</h3>
                <p>We assume an average passenger vehicle emits roughly <strong>0.12 kg CO₂e per kilometer</strong> driven. We multiply this by your weekly driving distance and scale it for the month.</p>
              </div>

              <div className="pixel-card p-4 bg-black/20">
                <h3 className="font-pixel text-warning mb-2 text-sm">🍽️ DIET & FOOD</h3>
                <p>Agricultural emissions vary heavily. A meat-heavy diet has a much higher carbon cost. We estimate each meat-based meal costs roughly <strong>5 kg CO₂e</strong> to produce and transport.</p>
              </div>

              <div className="pixel-card p-4 bg-black/20">
                <h3 className="font-pixel text-blue-400 mb-2 text-sm">⚡ HOME ENERGY</h3>
                <p>The global average grid electricity produces about <strong>0.4 kg CO₂e per kWh</strong>. If you use renewable energy, this multiplier drops significantly.</p>
              </div>

              <div className="pixel-card p-4 bg-black/20">
                <h3 className="font-pixel text-purple-400 mb-2 text-sm">✈️ FLIGHTS</h3>
                <p>Aviation is incredibly carbon intensive. We estimate that every hour spent on a commercial flight adds <strong>90 kg CO₂e</strong> to your footprint.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
