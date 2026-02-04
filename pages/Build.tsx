import React from 'react';

const steps = [
  {
    title: 'Install dependencies',
    detail: 'npm install',
    hint: 'Fetches UI packages and build tooling.'
  },
  {
    title: 'Configure environment',
    detail: 'Add GEMINI_API_KEY to .env.local',
    hint: 'Unlocks Mechdyane intelligence.'
  },
  {
    title: 'Launch the learning OS',
    detail: 'npm run dev',
    hint: 'Run the lab in real time.'
  },
  {
    title: 'Create a production build',
    detail: 'npm run build',
    hint: 'Outputs optimized assets to /dist.'
  },
  {
    title: 'Preview locally',
    detail: 'npm run preview',
    hint: 'Serve the production bundle.'
  }
];

const Build: React.FC = () => {
  return (
    <div className="p-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-blue-400/80 font-semibold">Build Lab</p>
          <h1 className="text-3xl font-semibold text-slate-100 mt-2">Launch Mechdyane</h1>
          <p className="text-sm text-slate-400 mt-2 max-w-xl">
            Ready your learning OS for CBC-ready adventures. Follow the quest line to boot, build, and preview the experience.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-full text-xs text-blue-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Lab online
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.25)]"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-300 font-semibold">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">{step.title}</p>
                  <p className="text-xs text-slate-500">{step.hint}</p>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-full">
                Ready
              </span>
            </div>
            <div className="bg-slate-900/80 border border-white/5 rounded-xl px-4 py-3 font-mono text-sm text-blue-200">
              {step.detail}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
        <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Learning OS</span>
        <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">CBC-aligned</span>
        <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">Quest-ready</span>
      </div>
    </div>
  );
};

export default Build;
