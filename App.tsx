
import React, { useState, useEffect } from 'react';
import Taskbar from './components/Taskbar';
import Desktop from './components/Desktop';
import Window from './components/Window';
import StartMenu from './components/StartMenu';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import Assistant from './pages/Assistant';
import Emotions from './pages/Emotions';
import Build from './pages/Build';

export type AppId = 'dashboard' | 'modules' | 'assistant' | 'emotions' | 'build' | 'profile' | 'settings';

interface WindowState {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}

const App: React.FC = () => {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>({
    dashboard: { id: 'dashboard', title: 'System Overview', icon: 'fa-chart-pie', isOpen: true, isMinimized: false, isMaximized: false, zIndex: 10 },
    modules: { id: 'modules', title: 'Knowledge Modules', icon: 'fa-cubes', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    assistant: { id: 'assistant', title: 'Mechdyane Core AI', icon: 'fa-robot', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    emotions: { id: 'emotions', title: 'Emotion Log', icon: 'fa-heart-pulse', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    build: { id: 'build', title: 'Build Lab', icon: 'fa-screwdriver-wrench', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    profile: { id: 'profile', title: 'User Profile', icon: 'fa-user-circle', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
    settings: { id: 'settings', title: 'OS Settings', icon: 'fa-cog', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 10 },
  });

  const [activeApp, setActiveApp] = useState<AppId | null>('dashboard');
  const [isStartOpen, setIsStartOpen] = useState(false);
  const [maxZ, setMaxZ] = useState(20);

  const openApp = (id: AppId) => {
    setMaxZ(prev => prev + 1);
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isOpen: true, isMinimized: false, zIndex: maxZ + 1 }
    }));
    setActiveApp(id);
    setIsStartOpen(false);
  };

  const closeApp = (id: AppId) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false }
    }));
    if (activeApp === id) setActiveApp(null);
  };

  const toggleMinimize = (id: AppId) => {
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: !prev[id].isMinimized }
    }));
  };

  const focusApp = (id: AppId) => {
    setMaxZ(prev => prev + 1);
    setWindows(prev => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: false, zIndex: maxZ + 1 }
    }));
    setActiveApp(id);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#020617] text-slate-200 select-none">
      {/* Background Decor */}
      <div className="absolute inset-0 os-grid opacity-30 pointer-events-none"></div>
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>

      {/* Desktop Workspace */}
      <main className="relative w-full h-[calc(100vh-48px)] p-4">
        <Desktop onIconClick={openApp} />

        {/* Render Windows */}
        {(Object.values(windows) as WindowState[]).map((win) => (
          win.isOpen && !win.isMinimized && (
            <Window
              key={win.id}
              title={win.title}
              icon={win.icon}
              zIndex={win.zIndex}
              isActive={activeApp === win.id}
              onClose={() => closeApp(win.id)}
              onMinimize={() => toggleMinimize(win.id)}
              onFocus={() => focusApp(win.id)}
            >
              {win.id === 'dashboard' && <Dashboard />}
              {win.id === 'modules' && <Modules />}
              {win.id === 'assistant' && <Assistant />}
              {win.id === 'emotions' && <Emotions />}
              {win.id === 'build' && <Build />}
              {win.id === 'profile' && <div className="p-8">User Profile Content Coming Soon...</div>}
              {win.id === 'settings' && <div className="p-8">OS Settings Coming Soon...</div>}
            </Window>
          )
        ))}
      </main>

      {/* Overlays */}
      {isStartOpen && (
        <StartMenu 
          onClose={() => setIsStartOpen(false)} 
          onLaunch={openApp}
        />
      )}

      {/* Taskbar */}
      <Taskbar 
        windows={Object.values(windows)} 
        activeApp={activeApp}
        onAppClick={(id) => {
          if (windows[id].isMinimized || activeApp !== id) {
            focusApp(id);
          } else {
            toggleMinimize(id);
          }
        }}
        onStartClick={() => setIsStartOpen(!isStartOpen)}
      />
    </div>
  );
};

export default App;
