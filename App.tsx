
import React from 'react';
import RevenueAnalytics from './components/RevenueAnalytics';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-8">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Marketing Revenue Analytics</h1>
        <p className="text-slate-400">Modern Isometric Growth Illustration</p>
      </div>
      
      {/* Wrapper to center the component */}
      <div className="shadow-2xl shadow-blue-500/10 border border-slate-800 rounded-2xl p-4 bg-slate-800/50 backdrop-blur-sm">
        <RevenueAnalytics />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl text-sm text-slate-400">
        <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-800/30">
          <span className="text-blue-400 font-bold mb-1">STAGGERED GROWTH</span>
          <p>Sequential bar animations representing quarterly revenue gains.</p>
        </div>
        <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-800/30">
          <span className="text-indigo-400 font-bold mb-1">TREND TRACKING</span>
          <p>Real-time trend line overlay connecting performance peaks.</p>
        </div>
        <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-800/30">
          <span className="text-teal-400 font-bold mb-1">TARGET FEEDBACK</span>
          <p>Dynamic particle highlights upon achieving growth milestones.</p>
        </div>
      </div>
    </div>
  );
};

export default App;
