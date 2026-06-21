import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Sidebar from './Sidebar';
import EcoBotFab from './EcoBotFab';

export default function AppLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const profile = localStorage.getItem('greenverse_profile');
    if (!profile) {
      navigate('/onboarding');
    }
  }, [navigate]);
  return (
    <div className="flex h-screen overflow-hidden bg-dark-bg">
      <Sidebar />
      <main id="main-content" tabIndex={-1} className="flex-1 relative overflow-y-auto px-gutter py-xl stepped-gradient ml-sidebar_width focus:outline-none">
        <Outlet />
      </main>
      <EcoBotFab />
    </div>
  );
}
