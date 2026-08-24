import React from 'react';
import { ScoreRing } from '../ScoreRing/ScoreRing';
import { RadarChartComponent } from '../common/RadarChartComponent';
import { Activity, ShieldCheck, Code, FileText, Zap } from 'lucide-react';

export const HealthIndexNode = ({ scores }) => {
  if (!scores) return null;

  const scoreItems = [
    { label: 'ATS Alignment', val: scores.ats_score, icon: ShieldCheck },
    { label: 'Technical Skills', val: scores.skills_score, icon: Code },
    { label: 'Readability Index', val: scores.readability_score, icon: FileText },
    { label: 'Keyword Signal', val: scores.keyword_score, icon: Zap },
  ];

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4 font-sans">
        <div className="flex items-center gap-2.5">
          <Activity className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Resume Health Index & Radar Metrics
          </h2>
        </div>
        <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 uppercase">
          HEALTH INDEX
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Score Ring */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
          <ScoreRing score={scores.overall_score} size={190} strokeWidth={14} />
          <div className="mt-3 text-xs text-zinc-500 font-medium">
            Overall Composite Health Score
          </div>
        </div>

        {/* Category Bars */}
        <div className="lg:col-span-4 space-y-4 font-sans">
          {scoreItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 font-medium">
                    <Icon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-100">{item.val} / 100</span>
                </div>
                <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full transition-all duration-1000"
                    style={{ width: `${item.val}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Radar Chart */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <RadarChartComponent scores={scores} />
        </div>

      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800/80 text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
        <span className="text-zinc-900 dark:text-zinc-100 font-bold">Scoring Logic: </span>
        <span>{scores.breakdown_logic?.overall}</span>
      </div>

    </div>
  );
};
