import React from 'react';
import { Zap, Signal } from 'lucide-react';

export const KeywordSignalGrid = ({ signals = [] }) => {
  const highSignals = signals.filter(s => s.level === 'HIGH');
  const medSignals = signals.filter(s => s.level === 'MEDIUM');
  const lowSignals = signals.filter(s => s.level === 'LOW');

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Signal className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Keyword Signal & Skill Matrix
          </h3>
        </div>
        <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
          {signals.length} Signals
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        
        {/* HIGH SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-300 dark:border-zinc-700 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
              <span>HIGH SIGNAL ({highSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
              CORE
            </span>
          </div>

          <div className="space-y-2">
            {highSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                  <span>{sig.frequency}x</span>
                  <span className="text-zinc-900 dark:text-zinc-100 font-semibold">[{sig.category}]</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MEDIUM SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-300 dark:border-zinc-700 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <span>MEDIUM SIGNAL ({medSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              SUPPORTING
            </span>
          </div>

          <div className="space-y-2">
            {medSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                  <span>{sig.frequency}x</span>
                  <span className="text-zinc-700 dark:text-zinc-300">[{sig.category}]</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LOW / MISSING SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-300 dark:border-zinc-700 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
              <span>LOW / MISSING ({lowSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-zinc-300 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-100">
              GAPS
            </span>
          </div>

          <div className="space-y-2">
            {lowSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700">
                <span className="font-semibold text-zinc-700 dark:text-zinc-300">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-400">
                  <span>[MISSING]</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
