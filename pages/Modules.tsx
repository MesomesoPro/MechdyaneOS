
import React, { useState } from 'react';
import { INITIAL_MODULES } from '../constants';
import { ModuleCategory } from '../types';

const Modules: React.FC = () => {
  const [filter, setFilter] = useState<ModuleCategory | 'All'>('All');

  const filteredModules = filter === 'All' 
    ? INITIAL_MODULES 
    : INITIAL_MODULES.filter(m => m.category === filter);

  return (
    <div className="space-y-8 p-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-white mb-1">Knowledge Modules</h1>
          <p className="text-slate-400">Expand your cognitive boundaries.</p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {['All', ...Object.values(ModuleCategory)].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                filter === cat 
                  ? 'bg-blue-600 border-blue-500 text-white glow-blue' 
                  : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
        {filteredModules.map((module) => (
          <div key={module.id} className="glass p-6 rounded-2xl group hover:border-blue-500/30 transition-all flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <i className={`fas ${module.icon} text-xl text-slate-400 group-hover:text-white`}></i>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase ${
                module.difficulty === 'Beginner' ? 'bg-emerald-500/10 text-emerald-400' :
                module.difficulty === 'Intermediate' ? 'bg-amber-500/10 text-amber-400' :
                'bg-rose-500/10 text-rose-400'
              }`}>
                {module.difficulty}
              </span>
            </div>
            
            <h3 className="text-lg font-orbitron font-bold mb-2 text-slate-100">{module.title}</h3>
            <p className="text-sm text-slate-400 mb-6 flex-1">{module.description}</p>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase text-slate-500">
                <span>Completion</span>
                <span>{module.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-500"
                  style={{ width: `${module.progress}%` }}
                />
              </div>
            </div>
            
            <button className="mt-6 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-xs font-bold transition-all uppercase tracking-widest text-slate-300">
              Access Node
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Modules;
