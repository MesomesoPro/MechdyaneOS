
import React, { useState, useEffect } from 'react';
import { AppId } from '../App';

interface TaskbarProps {
  windows: any[];
  activeApp: AppId | null;
  onAppClick: (id: AppId) => void;
  onStartClick: () => void;
}

const Taskbar: React.FC<TaskbarProps> = ({ windows, activeApp, onAppClick, onStartClick }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const openWindows = windows.filter(w => w.isOpen);

  return (
    <div className="absolute bottom-0 left-0 w-full h-12 glass border-t border-white/5 flex items-center px-4 z-[9999]">
      {/* Start Button & Left Side */}
      <div className="flex-1 flex items-center gap-4">
        <button 
          onClick={onStartClick}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 hover:scale-110 transition-transform glow-blue shadow-lg shadow-blue-500/20"
        >
          <i className="fas fa-microchip text-white"></i>
        </button>
      </div>

      {/* Running Apps (Centered) */}
      <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded-2xl border border-white/5">
        {openWindows.map(win => (
          <button
            key={win.id}
            onClick={() => onAppClick(win.id)}
            className={`
              relative w-10 h-10 flex items-center justify-center rounded-lg transition-all
              ${activeApp === win.id ? 'bg-white/10 scale-110' : 'hover:bg-white/5'}
            `}
            title={win.title}
          >
            <i className={`fas ${win.icon} ${activeApp === win.id ? 'text-blue-400' : 'text-slate-400'}`}></i>
            {activeApp === win.id && (
              <div className="absolute bottom-1 w-1 h-1 bg-blue-400 rounded-full shadow-[0_0_5px_rgba(96,165,250,0.8)]"></div>
            )}
          </button>
        ))}
      </div>

      {/* System Tray (Right Side) */}
      <div className="flex-1 flex items-center justify-end gap-4">
        <div className="hidden md:flex items-center gap-3 text-slate-400 text-xs font-medium px-3 py-1 rounded-lg hover:bg-white/5 cursor-pointer">
          <i className="fas fa-wifi"></i>
          <i className="fas fa-volume-high"></i>
          <i className="fas fa-battery-three-quarters"></i>
        </div>
        <div className="text-right px-2 py-1 rounded-lg hover:bg-white/5 cursor-pointer">
          <p className="text-[11px] font-bold text-slate-200">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">
            {time.toLocaleDateString([], { month: 'short', day: 'numeric' })}
          </p>
        </div>
        <div className="w-[2px] h-full bg-white/5 ml-1"></div>
      </div>
    </div>
  );
};

export default Taskbar;
