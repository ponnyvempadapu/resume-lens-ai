import React from 'react';
import { Zap, Signal } from 'lucide-react';

export const KeywordSignalGrid = ({ signals = [] }) => {
  const highSignals = signals.filter(s => s.level === 'HIGH');
  const medSignals = signals.filter(s => s.level === 'MEDIUM');
  const lowSignals = signals.filter(s => s.level === 'LOW');

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Signal className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Keyword Signal & Skill Density Matrix
          </h3>
        </div>
        <span className="text-xs text-indigo-400 font-semibold px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20">
          {signals.length} Signals Detected
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
        
        {/* HIGH SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-indigo-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-indigo-400 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>HIGH SIGNAL ({highSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              CORE STACK
            </span>
          </div>

          <div className="space-y-2">
            {highSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-800/60 border border-zinc-700/60">
                <span className="font-semibold text-zinc-100">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                  <span>{sig.frequency}x</span>
                  <span className="text-indigo-400">[{sig.category}]</span>
                </div>
              </div>
            ))}
            {highSignals.length === 0 && (
              <p className="text-zinc-500 italic">No high-frequency signals found.</p>
            )}
          </div>
        </div>

        {/* MEDIUM SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-emerald-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-emerald-400 flex items-center gap-1.5">
              <span>MEDIUM SIGNAL ({medSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              SUPPORTING
            </span>
          </div>

          <div className="space-y-2">
            {medSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-800/60 border border-zinc-700/60">
                <span className="font-semibold text-zinc-200">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] text-zinc-400 font-mono">
                  <span>{sig.frequency}x</span>
                  <span className="text-emerald-400">[{sig.category}]</span>
                </div>
              </div>
            ))}
            {medSignals.length === 0 && (
              <p className="text-zinc-500 italic">No supporting signals found.</p>
            )}
          </div>
        </div>

        {/* LOW / MISSING SIGNAL */}
        <div className="p-5 rounded-2xl bg-zinc-900/60 border border-amber-500/30 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <span>LOW / MISSING SIGNAL ({lowSignals.length})</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
              TARGET GAPS
            </span>
          </div>

          <div className="space-y-2">
            {lowSignals.slice(0, 8).map((sig, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-zinc-800/60 border border-zinc-700/60">
                <span className="font-semibold text-zinc-300">{sig.skill}</span>
                <div className="flex items-center gap-2 text-[10px] text-amber-400 font-mono">
                  <span>[MISSING]</span>
                </div>
              </div>
            ))}
            {lowSignals.length === 0 && (
              <p className="text-zinc-500 italic">No gap signals detected.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
