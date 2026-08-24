import React from 'react';
import { ScoreRing } from '../ScoreRing/ScoreRing';
import { RadarChartComponent } from '../common/RadarChartComponent';
import { Activity, ShieldCheck, Code, FileText, Zap } from 'lucide-react';

export const HealthIndexNode = ({ scores }) => {
  if (!scores) return null;

  const scoreItems = [
    { label: 'ATS Alignment', val: scores.ats_score, icon: ShieldCheck, color: 'text-indigo-400', bg: 'from-indigo-500/20 to-indigo-500' },
    { label: 'Technical Skills', val: scores.skills_score, icon: Code, color: 'text-emerald-400', bg: 'from-emerald-500/20 to-emerald-500' },
    { label: 'Readability Index', val: scores.readability_score, icon: FileText, color: 'text-amber-400', bg: 'from-amber-500/20 to-amber-500' },
    { label: 'Keyword Signal', val: scores.keyword_score, icon: Zap, color: 'text-sky-400', bg: 'from-sky-500/20 to-sky-500' },
  ];

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 font-sans">
        <div className="flex items-center gap-2.5">
          <Activity className="w-5 h-5 text-indigo-400" />
          <h2 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Resume Health Index & Radar Metrics
          </h2>
        </div>
        <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          COMPOSITE INDEX
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Central Score Ring */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
          <ScoreRing score={scores.overall_score} size={190} strokeWidth={14} />
          <div className="mt-3 text-xs text-zinc-400 font-medium">
            Overall Composite Health Score
          </div>
        </div>

        {/* Quick Category Metric Bars */}
        <div className="lg:col-span-4 space-y-4 font-sans">
          {scoreItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-zinc-300 font-medium">
                    <Icon className={`w-4 h-4 ${item.color}`} />
                    <span>{item.label}</span>
                  </span>
                  <span className={`font-bold ${item.color}`}>{item.val} / 100</span>
                </div>
                <div className="w-full h-2 bg-zinc-800/90 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${item.bg} rounded-full transition-all duration-1000`}
                    style={{ width: `${item.val}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Segmented Radar Chart */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center">
          <RadarChartComponent scores={scores} />
        </div>

      </div>

      {/* Logic Explanation Footer */}
      <div className="pt-4 border-t border-zinc-800/80 text-xs text-zinc-400 font-sans leading-relaxed">
        <span className="text-indigo-400 font-semibold">Scoring Logic: </span>
        <span>{scores.breakdown_logic?.overall}</span>
      </div>

    </div>
  );
};
