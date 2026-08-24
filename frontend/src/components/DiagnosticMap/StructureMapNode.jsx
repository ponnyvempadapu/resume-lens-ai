import React from 'react';
import { Layers, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export const StructureMapNode = ({ sections = [] }) => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4 font-sans">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Resume Structure & Section Map
          </h3>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold">
          {sections.filter(s => s.detected).length} of {sections.length} Detected
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-sans text-xs">
        {sections.map((sec, idx) => {
          const isOk = sec.status === 'OK';
          const isWarn = sec.status === 'WARNING';

          return (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all ${
                isOk
                  ? 'bg-zinc-100/80 dark:bg-zinc-900/80 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 font-medium'
                  : isWarn
                  ? 'bg-zinc-100/50 dark:bg-zinc-900/50 border-zinc-300 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                  : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-400 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-zinc-900 dark:text-zinc-100">{sec.name}</span>
                {isOk ? (
                  <CheckCircle2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
                ) : isWarn ? (
                  <AlertTriangle className="w-4 h-4 text-zinc-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-zinc-400" />
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono">
                <span>Status: {sec.status}</span>
                <span>{sec.word_count} words</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
