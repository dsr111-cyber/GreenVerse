import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';

const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const EcoBotAdvisor = React.lazy(() => import('./pages/EcoBotAdvisor'));
const Simulator = React.lazy(() => import('./pages/Simulator'));
const Evolution = React.lazy(() => import('./pages/Evolution'));
const Onboarding = React.lazy(() => import('./pages/Onboarding'));

function App() {
  return (
    <Suspense fallback={<div className="h-screen w-full flex items-center justify-center font-pixel text-primary text-xl bg-dark-bg">LOADING...</div>}>
      <Routes>
        {/* Onboarding uses standard layout without Sidebar */}
        <Route path="/onboarding" element={<Onboarding />} />
        
        {/* Main App Layout */}
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="advisor" element={<EcoBotAdvisor />} />
          <Route path="simulator" element={<Simulator />} />
          <Route path="evolution" element={<Evolution />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
