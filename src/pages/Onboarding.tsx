import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { VoxelLoader } from '../components/ui/VoxelLoader';
import { safeValidateProfile } from '../utils/validation';
import type { UserCarbonProfile } from '../utils/validation';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // State for user input
  const [profile, setProfile] = useState<UserCarbonProfile>({
    transportDistanceKm: 0,
    electricityKwh: 0,
    flightHours: 0,
    meatMealsPerWeek: 0,
  });

  const [error, setError] = useState<string | null>(null);

  const handleNext = () => {
    setError(null);
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Validate before generating
      const result = safeValidateProfile(profile);
      if (!result.success) {
        setError(result.error.issues[0].message);
        return;
      }
      
      // Store in localStorage or global state context ideally,
      // For MVP, we will simulate storing and push to dashboard
      localStorage.setItem('greenverse_profile', JSON.stringify(profile));
      
      setIsGenerating(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 3000);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-dark-bg flex items-center justify-center stepped-gradient">
        <VoxelLoader message="Generating Your GreenVerse Profile..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg text-on-surface flex items-center justify-center p-gutter stepped-gradient">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="voxel-panel-stone max-w-2xl w-full p-xl relative"
      >
        <div className="text-center mb-8">
          <h1 className="font-pixel text-3xl text-primary mb-2">WELCOME TO GREENVERSE</h1>
          <p className="text-white/60 font-body">Complete your sustainability profile to generate your personalized world.</p>
        </div>

        <div className="mb-8">
          <div className="flex justify-between font-pixel text-[10px] text-white/40 mb-2">
            <span>STEP {step} OF 4</span>
            <span>{step * 25}%</span>
          </div>
          <div className="h-4 w-full bg-black/40 border-2 border-black pixel-progress-bg">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${step * 25}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 border-2 border-warning bg-warning/20 text-warning font-pixel text-xs text-center">
            {error}
          </div>
        )}

        <div className="min-h-[200px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-pixel text-xl mb-6 text-white">🚗 TRANSPORTATION</h2>
                <label className="block font-pixel text-xs text-white/80 mb-2">Weekly Driving Distance (km)</label>
                <input 
                  type="number" 
                  value={profile.transportDistanceKm || ''}
                  onChange={(e) => setProfile({ ...profile, transportDistanceKm: Number(e.target.value) })}
                  className="w-full bg-black/40 border-4 border-black p-4 text-white font-pixel focus:outline-none focus:border-primary transition-colors"
                  placeholder="e.g. 150"
                  min="0"
                />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-pixel text-xl mb-6 text-warning">🍽️ DIET</h2>
                <label className="block font-pixel text-xs text-white/80 mb-2">Meat Meals Per Week</label>
                <input 
                  type="number" 
                  value={profile.meatMealsPerWeek || ''}
                  onChange={(e) => setProfile({ ...profile, meatMealsPerWeek: Number(e.target.value) })}
                  className="w-full bg-black/40 border-4 border-black p-4 text-white font-pixel focus:outline-none focus:border-warning transition-colors"
                  placeholder="e.g. 5"
                  min="0"
                  max="21"
                />
                <p className="text-xs text-white/40 mt-2 font-body">Assume 3 meals a day (Max 21).</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-pixel text-xl mb-6 text-blue-400">⚡ HOME ENERGY</h2>
                <label className="block font-pixel text-xs text-white/80 mb-2">Monthly Electricity Usage (kWh)</label>
                <input 
                  type="number" 
                  value={profile.electricityKwh || ''}
                  onChange={(e) => setProfile({ ...profile, electricityKwh: Number(e.target.value) })}
                  className="w-full bg-black/40 border-4 border-black p-4 text-white font-pixel focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="e.g. 300"
                  min="0"
                />
              </motion.div>
            )}

            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="font-pixel text-xl mb-6 text-purple-400">✈️ FLIGHTS</h2>
                <label className="block font-pixel text-xs text-white/80 mb-2">Flight Hours Per Month</label>
                <input 
                  type="number" 
                  value={profile.flightHours || ''}
                  onChange={(e) => setProfile({ ...profile, flightHours: Number(e.target.value) })}
                  className="w-full bg-black/40 border-4 border-black p-4 text-white font-pixel focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="e.g. 2"
                  min="0"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex justify-between mt-12 border-t-4 border-black/20 pt-6">
          <button 
            onClick={handlePrev}
            className={`voxel-button px-6 py-4 font-pixel text-xs transition-opacity ${step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:bg-black/20 text-white'}`}
          >
            BACK
          </button>
          <button 
            onClick={handleNext}
            className="voxel-button-primary px-8 py-4 font-pixel text-xs text-white focus:outline-none focus:ring-4 focus:ring-white"
          >
            {step === 4 ? 'GENERATE WORLD' : 'NEXT'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
