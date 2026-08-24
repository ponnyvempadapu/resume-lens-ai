import React from 'react';
import { ArrowDown, BookOpen, Rocket } from 'lucide-react';

export const SkillGapPath = ({ roadmap = [] }) => {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Rocket className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Skill Gap Learning Roadmap
          </h3>
        </div>
        <span className="text-xs text-zinc-900 dark:text-zinc-100 font-bold font-mono px-3 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800">
          {roadmap.length} Pathways
        </span>
      </div>

      {/* Pathway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
        {roadmap.map((step, idx) => (
          <div key={idx} className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-4 flex flex-col justify-between">
            
            {/* Step 1 */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono font-bold text-zinc-500 uppercase">
                STEP 1: TARGET MISSING SKILL
              </div>
              <div className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                <span>{step.missing_skill}</span>
              </div>
              <span className="text-[11px] text-zinc-500">Category: {step.category}</span>
            </div>

            <div className="flex justify-center my-1 text-zinc-400">
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </div>

            {/* Step 2 */}
            <div className="space-y-1 bg-white dark:bg-zinc-950 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <div className="text-[10px] font-mono font-bold text-zinc-900 dark:text-zinc-100 uppercase flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>SUGGESTED LEARNING</span>
              </div>
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{step.suggested_learning}</p>
            </div>

            <div className="flex justify-center my-1 text-zinc-400">
              <ArrowDown className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="space-y-1 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 p-3 rounded-xl">
              <div className="text-[10px] font-mono font-bold uppercase flex items-center gap-1 opacity-80">
                <Rocket className="w-3.5 h-3.5" />
                <span>PORTFOLIO PROJECT</span>
              </div>
              <p className="font-semibold leading-relaxed text-xs">{step.portfolio_project}</p>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
