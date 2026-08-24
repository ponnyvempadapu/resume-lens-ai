import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { 
  Scan, 
  Activity, 
  Target, 
  Zap, 
  GitCompare, 
  Sparkles, 
  Sun, 
  Moon,
  Layers
} from 'lucide-react';

export const DiagnosticHeader = () => {
  const { 
    activeTab, 
    setActiveTab, 
    analysisData, 
    loadDemoResume, 
    isScanning,
    theme,
    toggleTheme 
  } = useResume();

  const navItems = [
    { id: 'scanner', label: 'Scanner Station', icon: Scan },
    { id: 'diagnostic', label: 'Diagnostic Map', icon: Activity, disabled: !analysisData },
    { id: 'jobmatch', label: 'Job Description Matcher', icon: Target, disabled: !analysisData },
    { id: 'rewriter', label: 'Impact Rewriter', icon: Zap },
    { id: 'compare', label: 'Career Delta V1/V2', icon: GitCompare },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-obsidian-950/80 backdrop-blur-2xl border-b border-zinc-200 dark:border-zinc-800/90 px-4 lg:px-8 py-3.5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div 
          className="flex items-center space-x-3 cursor-pointer group"
          onClick={() => setActiveTab('scanner')}
        >
          <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 flex items-center justify-center font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight font-sans text-gradient-mono">
                ResumeLens
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 uppercase">
                GenZ Noir
              </span>
            </div>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans font-medium">
              Editorial Career Diagnostic Engine
            </p>
          </div>
        </div>

        {/* Minimalist B&W Pill Tab Bar */}
        <nav className="flex items-center bg-zinc-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-full p-1.5 space-x-1 overflow-x-auto max-w-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => !item.disabled && setActiveTab(item.id)}
                disabled={item.disabled || isScanning}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm'
                    : item.disabled
                    ? 'text-zinc-400 dark:text-zinc-600 cursor-not-allowed opacity-50'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle & Demo Actions */}
        <div className="flex items-center gap-3">
          
          {/* Light / Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Light and Dark Mode"
            className="p-2 rounded-full bg-zinc-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-800" />
            )}
          </button>

          {/* Demo Resume Button */}
          <button
            onClick={loadDemoResume}
            disabled={isScanning}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-90 transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try Demo</span>
          </button>

        </div>

      </div>
    </header>
  );
};
