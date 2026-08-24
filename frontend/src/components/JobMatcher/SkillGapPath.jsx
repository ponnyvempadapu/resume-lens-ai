import React from 'react';
import { ArrowDown, BookOpen, Rocket } from 'lucide-react';

export const SkillGapPath = ({ roadmap = [] }) => {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Rocket className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Skill Gap Learning Roadmap
          </h3>
        </div>
        <span className="text-xs text-emerald-400 font-semibold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          {roadmap.length} Skill Gap Pathways
        </span>
      </div>

      {/* Pathway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        {roadmap.map((step, idx) => (
          <div key={idx} className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-4 flex flex-col justify-between">
            
            {/* Step 1: Missing Skill */}
            <div className="space-y-1">
              <div className="text-[10px] text-amber-400 font-mono uppercase font-semibold">
                STEP 1: TARGET MISSING SKILL
              </div>
              <div className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span>{step.missing_skill}</span>
              </div>
              <span className="text-[11px] text-zinc-400">Category: {step.category}</span>
            </div>

            <div className="flex justify-center my-1 text-zinc-600">
              <ArrowDown className="w-4 h-4 text-indigo-400 animate-bounce" />
            </div>

            {/* Step 2: Suggested Learning */}
            <div className="space-y-1 bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
              <div className="text-[10px] text-indigo-400 font-mono uppercase font-semibold flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>SUGGESTED LEARNING</span>
              </div>
              <p className="text-zinc-300 leading-relaxed">{step.suggested_learning}</p>
            </div>

            <div className="flex justify-center my-1 text-zinc-600">
              <ArrowDown className="w-4 h-4 text-emerald-400" />
            </div>

            {/* Step 3: Portfolio Project */}
            <div className="space-y-1 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
              <div className="text-[10px] text-emerald-400 font-mono uppercase font-semibold flex items-center gap-1">
                <Rocket className="w-3.5 h-3.5" />
                <span>RECOMMENDED PORTFOLIO PROJECT</span>
              </div>
              <p className="text-zinc-200 font-medium leading-relaxed">{step.portfolio_project}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
