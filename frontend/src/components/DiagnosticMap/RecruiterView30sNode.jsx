import React from 'react';
import { Eye, Clock, Sparkles, AlertTriangle } from 'lucide-react';

export const RecruiterView30sNode = ({ recruiterView }) => {
  if (!recruiterView) return null;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Eye className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            30-Second Recruiter View Summary
          </h3>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-semibold border border-indigo-500/20">
          <Clock className="w-3.5 h-3.5" />
          <span>{recruiterView.summary_tag}</span>
        </div>
      </div>

      {/* Impression Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        
        {/* First Impression */}
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
          <div className="text-indigo-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>FIRST IMPRESSION</span>
          </div>
          <p className="text-zinc-300 leading-relaxed">
            {recruiterView.first_impression}
          </p>
        </div>

        {/* Standout Factors */}
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
          <div className="text-emerald-400 font-bold flex items-center gap-1.5">
            <span>STANDOUT FACTORS</span>
          </div>
          <ul className="space-y-1.5 text-zinc-300 list-disc list-inside leading-relaxed">
            {recruiterView.standout_factors.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Possible Concerns */}
        <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
          <div className="text-amber-400 font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            <span>POSSIBLE CONCERNS</span>
          </div>
          <ul className="space-y-1.5 text-zinc-300 list-disc list-inside leading-relaxed">
            {recruiterView.possible_concerns.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
};
