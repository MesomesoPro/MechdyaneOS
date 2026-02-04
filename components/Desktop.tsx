
import React from 'react';
import { AppId } from '../App';

interface DesktopProps {
  onIconClick: (id: AppId) => void;
}

const Desktop: React.FC<DesktopProps> = ({ onIconClick }) => {
  const icons: { id: AppId; label: string; icon: string; color: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie', color: 'blue' },
    { id: 'modules', label: 'Modules', icon: 'fa-cubes', color: 'purple' },
    { id: 'assistant', label: 'Core AI', icon: 'fa-robot', color: 'emerald' },
    { id: 'emotions', label: 'Emotions', icon: 'fa-heart-pulse', color: 'rose' },
    { id: 'build', label: 'Build Lab', icon: 'fa-screwdriver-wrench', color: 'sky' },
    { id: 'profile', label: 'Identity', icon: 'fa-user-circle', color: 'amber' },
  ];

  return (
    <div className="grid grid-cols-1 grid-rows-8 gap-4 w-fit h-full">
      {icons.map((item) => (
        <button
          key={item.id}
          onClick={() => onIconClick(item.id)}
          className="group flex flex-col items-center gap-1 w-24 p-2 rounded-xl hover:bg-white/5 transition-all active:scale-95"
        >
          <div className={`
            w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-lg
            bg-slate-900/50 border border-white/5 group-hover:border-${item.color}-500/30 group-hover:scale-105
          `}>
            <i className={`fas ${item.icon} text-2xl text-${item.color}-400 group-hover:drop-shadow-[0_0_8px_rgba(96,165,250,0.5)]`}></i>
          </div>
          <span className="text-[11px] font-semibold text-slate-400 group-hover:text-white transition-colors tracking-wide uppercase">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
};

export default Desktop;
