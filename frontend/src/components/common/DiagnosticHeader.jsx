import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { 
  Scan, 
  Activity, 
  Target, 
  Zap, 
  GitCompare, 
  Sparkles, 
  Layers 
} from 'lucide-react';

export const DiagnosticHeader = () => {
  const { activeTab, setActiveTab, analysisData, loadDemoResume, isScanning } = useResume();

  const navItems = [
    { id: 'scanner', label: 'Scanner Station', icon: Scan },
    { id: 'diagnostic', label: 'Diagnostic Map', icon: Activity, disabled: !analysisData },
    { id: 'jobmatch', label: 'Job Description Matcher', icon: Target, disabled: !analysisData },
    { id: 'rewriter', label: 'Impact Rewriter', icon: Zap },
    { id: 'compare', label: 'Career Delta V1/V2', icon: GitCompare },
  ];

  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800/80 px-4 lg:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo & Tagline */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => setActiveTab('scanner')}
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-sky-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 group-hover:scale-105 transition-transform shadow-indigo-glow">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-zinc-100 font-sans">
                Resume<span className="text-gradient-indigo">Lens AI</span>
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                PRO 1.0
              </span>
            </div>
            <p className="text-[11px] text-zinc-400 font-sans font-medium">
              Intelligent Career Diagnostic Platform
            </p>
          </div>
        </div>

        {/* Floating Minimalist Tab Bar */}
        <nav className="flex items-center bg-zinc-900/90 border border-zinc-800/90 rounded-full p-1.5 space-x-1 overflow-x-auto max-w-full shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => !item.disabled && setActiveTab(item.id)}
                disabled={item.disabled || isScanning}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-md shadow-indigo-500/20 font-semibold'
                    : item.disabled
                    ? 'text-zinc-600 cursor-not-allowed opacity-50'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-zinc-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Demo Trigger Action */}
        <div className="flex items-center gap-2">
          <button
            onClick={loadDemoResume}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all shadow-emerald-glow"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Try Demo Resume</span>
          </button>
        </div>

      </div>
    </header>
  );
};
