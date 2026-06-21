import { Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function EcoBotFab() {
  const navigate = useNavigate();
  return (
    <div className="fixed bottom-gutter right-gutter z-50">
      <div 
        role="button"
        tabIndex={0}
        aria-label="Open EcoBot Advisor"
        onClick={() => navigate('/advisor')}
        onKeyDown={(e) => e.key === 'Enter' && navigate('/advisor')}
        className="voxel-panel-stone p-4 flex items-center gap-4 cursor-pointer hover:scale-105 focus:outline-none focus:ring-4 focus:ring-primary transition-transform text-on-surface"
        id="ecobot"
      >
        <div className="w-12 h-12 bg-primary flex items-center justify-center border-4 border-black">
          <Bot className="w-6 h-6 text-black" />
        </div>
        <div>
          <p className="font-pixel text-[8px] text-primary">ECOBOT ADVISOR</p>
          <p className="text-sm text-white/80">"Blocky world, green heart!"</p>
        </div>
      </div>
    </div>
  );
}
