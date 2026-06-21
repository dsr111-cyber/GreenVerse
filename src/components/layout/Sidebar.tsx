import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Leaf, Sparkles, Map, User } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export default function Sidebar() {
  const navItems = [
    { name: 'WORLD VIEW', path: '/simulator', icon: Map },
    { name: 'DASHBOARD', path: '/', icon: LayoutDashboard },
    { name: 'INSIGHTS', path: '/advisor', icon: Sparkles },
    { name: 'MISSIONS', path: '/evolution', icon: Leaf },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-sidebar_width pixel-sidebar z-50 flex flex-col py-lg px-md stepped-gradient text-on-surface" aria-label="Main Navigation">
      <div className="rivet-square top-2 left-2"></div>
      <div className="rivet-square top-2 right-2"></div>
      <div className="rivet-square bottom-2 left-2"></div>
      <div className="rivet-square bottom-2 right-2"></div>
      
      <div className="mb-xl flex flex-col items-center gap-4">
        <div className="w-20 h-20 voxel-panel-stone flex items-center justify-center bg-primary-dark">
          <Leaf className="w-10 h-10 text-white" />
        </div>
        <div className="text-center">
          <h1 className="font-pixel text-lg text-primary mb-2 tracking-tighter">GREENVERSE</h1>
          <p className="font-pixel text-[8px] text-white/60 uppercase tracking-widest">Build A Greener World</p>
        </div>
      </div>

      <nav className="flex-grow space-y-4">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => twMerge(
              'voxel-button w-full py-4 px-4 flex items-center gap-4 transition-colors focus:outline-none focus:ring-4 focus:ring-primary',
              isActive ? 'voxel-button-primary text-white' : 'text-white/80 hover:bg-stone-light/80'
            )}
          >
            <item.icon className="w-6 h-6" />
            <span className="font-pixel text-[10px]">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <button className="voxel-button-primary w-full voxel-button py-4 font-pixel text-[12px] focus:outline-none focus:ring-4 focus:ring-white" aria-label="Grow Island Action">
          GROW ISLAND
        </button>

        <div className="pixel-card p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border-4 border-black overflow-hidden flex items-center justify-center bg-dark-bg">
              <User className="w-8 h-8 text-white/60" />
            </div>
            <div>
              <p className="font-pixel text-[10px]">ALEX</p>
              <p className="text-primary text-sm">Level 12 • Eco-Adventurer</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-pixel mb-1 opacity-60">
              <span>XP</span>
              <span>720/1000</span>
            </div>
            <div className="pixel-progress-bg">
              <div className="pixel-progress-fill h-full w-[72%]"></div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
