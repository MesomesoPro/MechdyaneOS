
import React, { useState, useEffect } from 'react';
import XPBar from '../components/XPBar';
import { INITIAL_MODULES } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { getLearningRecommendation } from '../services/geminiService';

const growthData = [
  { name: 'Mon', xp: 1200, focus: 65 },
  { name: 'Tue', xp: 1900, focus: 70 },
  { name: 'Wed', xp: 1500, focus: 55 },
  { name: 'Thu', xp: 2400, focus: 85 },
  { name: 'Fri', xp: 3200, focus: 90 },
  { name: 'Sat', xp: 2800, focus: 80 },
  { name: 'Sun', xp: 3500, focus: 95 },
];

const Dashboard: React.FC = () => {
  const [recommendation, setRecommendation] = useState<string>("Initializing neural advice...");

  useEffect(() => {
    const fetchRec = async () => {
      const rec = await getLearningRecommendation({ level: 12, xp: 4500 }, "Cognitive Psychology");
      setRecommendation(rec);
    };
    fetchRec();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-white mb-1">System Overview</h1>
          <p className="text-slate-400">Welcome back, User_082. Systems are optimal.</p>
        </div>
        <div className="flex gap-4">
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              <i className="fas fa-award text-purple-400"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Level</p>
              <p className="text-xl font-orbitron font-bold">12</p>
            </div>
          </div>
          <div className="glass px-6 py-3 rounded-2xl flex items-center gap-4 border-blue-500/30">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <i className="fas fa-bolt text-blue-400"></i>
            </div>
            <div>
              <p className="text-xs text-slate-500 font-bold uppercase">Global XP</p>
              <p className="text-xl font-orbitron font-bold">4,500</p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress Card */}
        <div className="lg:col-span-2 glass p-8 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <i className="fas fa-brain text-9xl"></i>
          </div>
          <h2 className="text-xl font-orbitron font-bold mb-6 flex items-center gap-3">
            <i className="fas fa-chart-line text-blue-500"></i>
            Cognitive Growth Trend
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Area type="monotone" dataKey="xp" stroke="#3b82f6" fillOpacity={1} fill="url(#colorXp)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="glass p-8 rounded-3xl bg-blue-600/5 border-blue-500/20">
          <h2 className="text-xl font-orbitron font-bold mb-6 flex items-center gap-3">
            <i className="fas fa-wand-magic-sparkles text-purple-400"></i>
            Mechdyane Advice
          </h2>
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <p className="text-sm text-slate-300 italic mb-4">"{recommendation}"</p>
              <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20">
                Accept Quest
              </button>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Modules</h3>
              {INITIAL_MODULES.slice(0, 3).map(m => (
                <div key={m.id} className="flex items-center justify-between gap-4 p-3 rounded-xl hover:bg-slate-800/50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <i className={`fas ${m.icon} text-xs text-slate-400 group-hover:text-white`}></i>
                    </div>
                    <span className="text-sm font-medium text-slate-200">{m.title}</span>
                  </div>
                  <span className="text-xs font-orbitron text-blue-400">{m.progress}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Quests', value: '42', icon: 'fa-book-open', color: 'blue' },
          { label: 'Time Focused', value: '18h 45m', icon: 'fa-clock', color: 'emerald' },
          { label: 'Current Streak', value: '12 Days', icon: 'fa-fire', color: 'orange' },
          { label: 'Skills Mastered', value: '7', icon: 'fa-graduation-cap', color: 'purple' },
        ].map((stat, i) => (
          <div key={i} className="glass p-6 rounded-2xl hover:translate-y-[-4px] transition-all">
            <div className={`w-12 h-12 rounded-xl bg-${stat.color}-500/20 flex items-center justify-center mb-4`}>
              <i className={`fas ${stat.icon} text-xl text-${stat.color}-400`}></i>
            </div>
            <p className="text-xs text-slate-500 font-bold uppercase mb-1 tracking-wider">{stat.label}</p>
            <p className="text-2xl font-orbitron font-bold text-slate-100">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
