
import React from 'react';
import { AppId } from '../App';

interface StartMenuProps {
  onClose: () => void;
  onLaunch: (id: AppId) => void;
}

const StartMenu: React.FC<StartMenuProps> = ({ onClose, onLaunch }) => {
  const apps: { id: AppId; name: string; icon: string }[] = [
    { id: 'dashboard', name: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'modules', name: 'Modules', icon: 'fa-cubes' },
    { id: 'assistant', name: 'Core AI', icon: 'fa-robot' },
    { id: 'emotions', name: 'Emotions', icon: 'fa-heart-pulse' },
    { id: 'build', name: 'Build Lab', icon: 'fa-screwdriver-wrench' },
    { id: 'profile', name: 'Identity', icon: 'fa-user-circle' },
    { id: 'settings', name: 'Settings', icon: 'fa-cog' },
  ];

  return (
    <div 
      className="absolute bottom-14 left-1/2 -translate-x-1/2 w-[540px] glass rounded-2xl border border-white/10 shadow-[0_32px_64px_rgba(0,0,0,0.5)] z-[10000] animate-in slide-in-from-bottom-8 duration-300"
      onMouseLeave={onClose}
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pinned Systems</h2>
          <button className="text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded border border-white/5 transition-colors">
            All Apps >
          </button>
        </div>

        <div className="grid grid-cols-6 gap-2">
          {apps.map(app => (
            <button
              key={app.id}
              onClick={() => onLaunch(app.id)}
              className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900/80 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform">
                <i className={`fas ${app.icon} text-lg text-blue-400`}></i>
              </div>
              <span className="text-[10px] font-medium text-slate-400 group-hover:text-white">{app.name}</span>
            </button>
          ))}
        </div>

        <div className="mt-12">
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Recommended Quests</h2>
          <div className="space-y-2">
            {[
              { title: 'Neural Pathways 1.2', time: '5m ago', icon: 'fa-brain' },
              { title: 'Strategic Communication', time: '2h ago', icon: 'fa-comment' }
            ].map((rec, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/10">
                  <i className={`fas ${rec.icon} text-blue-400`}></i>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">{rec.title}</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase">{rec.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile Bar */}
      <div className="bg-white/5 border-t border-white/5 p-4 flex items-center justify-between rounded-b-2xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 p-[1px]">
            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
              <i className="fas fa-user text-xs text-blue-400"></i>
            </div>
          </div>
          <p className="text-sm font-bold text-slate-200">Explorer_082</p>
        </div>
        <button className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-red-400 transition-all">
          <i className="fas fa-power-off text-xs"></i>
        </button>
      </div>
    </div>
  );
};

export default StartMenu;
