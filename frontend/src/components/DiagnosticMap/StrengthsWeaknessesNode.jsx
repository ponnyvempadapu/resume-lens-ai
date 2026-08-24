import React from 'react';
import { ThumbsUp, AlertCircle, ArrowRight } from 'lucide-react';

export const StrengthsWeaknessesNode = ({ strengths = [], weaknesses = [] }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Strengths Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 font-sans">
        <div className="flex items-center gap-2.5 border-b border-zinc-800/80 pb-4">
          <ThumbsUp className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Resume Strengths
          </h3>
        </div>

        <div className="space-y-4">
          {strengths.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <span>✓ {item.title}</span>
              </div>
              <p className="text-zinc-300 leading-relaxed">{item.description}</p>
              <div className="text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/60">
                <span className="text-emerald-400 font-semibold">Why it matters: </span>
                <span>{item.why_it_matters}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Weaknesses Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 font-sans">
        <div className="flex items-center gap-2.5 border-b border-zinc-800/80 pb-4">
          <AlertCircle className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Attention Needed
          </h3>
        </div>

        <div className="space-y-4">
          {weaknesses.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <span>⚠ {item.title}</span>
              </div>
              
              <p className="text-zinc-300 leading-relaxed">{item.description}</p>

              <div className="text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/60 space-y-1.5">
                <div>
                  <span className="text-amber-400 font-semibold">Why it matters: </span>
                  <span>{item.why_it_matters}</span>
                </div>
                {item.how_to_improve && (
                  <div className="flex items-start gap-1.5 text-sky-400 pt-1">
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                    <span><strong>How to Fix:</strong> {item.how_to_improve}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
