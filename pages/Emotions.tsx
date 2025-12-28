
import React from 'react';

const Emotions: React.FC = () => {
  const moods = [
    { type: 'focused', icon: 'fa-brain', color: 'blue' },
    { type: 'inspired', icon: 'fa-lightbulb', color: 'amber' },
    { type: 'happy', icon: 'fa-smile', color: 'emerald' },
    { type: 'anxious', icon: 'fa-bolt', color: 'rose' },
    { type: 'tired', icon: 'fa-moon', color: 'indigo' },
  ];

  return (
    <div className="p-8 space-y-8 h-full bg-[#020617]/60">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <h2 className="text-xl font-orbitron font-bold text-white mb-4">Current state</h2>
          <p className="text-slate-400 text-sm">Logging your emotional state allows Mechdyane to adjust your learning trajectory.</p>
          
          <div className="grid grid-cols-5 gap-3">
            {moods.map(mood => (
              <button key={mood.type} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-900/50 border border-white/5 hover:border-blue-500/30 transition-all group">
                <i className={`fas ${mood.icon} text-xl text-${mood.color}-400 group-hover:scale-125 transition-transform`}></i>
                <span className="text-[10px] font-bold uppercase text-slate-500">{mood.type}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Self-Reflection</h3>
            <textarea 
              className="w-full bg-slate-900/50 border border-white/5 rounded-2xl p-4 text-sm text-slate-200 focus:outline-none focus:border-blue-500/30 min-h-[120px]"
              placeholder="What mental nodes are firing today?"
            ></textarea>
            <button className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl transition-all">
              Save Reflection
            </button>
          </div>
        </section>

        <section className="glass rounded-3xl p-6 border-white/5">
          <h2 className="text-xl font-orbitron font-bold text-white mb-6">Engagement History</h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex gap-4 p-4 rounded-2xl bg-slate-900/40 border border-white/5">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                  <i className="fas fa-brain text-blue-400"></i>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-slate-300">FOCUSED</span>
                    <span className="text-[10px] text-slate-500">• 2h ago</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed italic">"Feeling significant progress in Quantum Mechanics modules. Flow state achieved."</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Emotions;
