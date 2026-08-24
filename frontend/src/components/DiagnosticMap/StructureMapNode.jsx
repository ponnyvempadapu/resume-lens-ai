import React from 'react';
import { Layers, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

export const StructureMapNode = ({ sections = [] }) => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 font-sans">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Resume Structure & Section Map
          </h3>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
          {sections.filter(s => s.detected).length} of {sections.length} Headings Detected
        </span>
      </div>

      {/* Grid of Sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 font-sans text-xs">
        {sections.map((sec, idx) => {
          const isOk = sec.status === 'OK';
          const isWarn = sec.status === 'WARNING';

          return (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border transition-all ${
                isOk
                  ? 'bg-zinc-900/60 border-emerald-500/30 text-zinc-200'
                  : isWarn
                  ? 'bg-zinc-900/60 border-amber-500/30 text-zinc-200'
                  : 'bg-zinc-900/30 border-rose-500/20 text-zinc-500 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-zinc-100">{sec.name}</span>
                {isOk ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : isWarn ? (
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400" />
                )}
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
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
