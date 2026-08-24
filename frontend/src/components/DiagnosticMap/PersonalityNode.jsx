import React from 'react';
import { UserCheck, Zap } from 'lucide-react';

export const PersonalityNode = ({ personality, description, powerWords = [], powerWordRatio = 70, weakPhrases = [] }) => {
  const getPersonaBadge = (name) => {
    switch (name) {
      case 'The Builder':
        return 'bg-sky-500/15 text-sky-400 border-sky-500/30';
      case 'The Specialist':
        return 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30';
      case 'The Generalist':
        return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
      default:
        return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-5 h-5 text-indigo-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            Career Persona & Power Verb Detector
          </h3>
        </div>
        <span className={`px-3.5 py-1 rounded-full font-semibold text-xs border ${getPersonaBadge(personality)}`}>
          {personality}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        
        {/* Personality Archetype */}
        <div className="space-y-3 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <h4 className="text-zinc-200 font-bold text-sm flex items-center gap-2">
            <span>Archetype:</span>
            <span className="text-indigo-400">{personality}</span>
          </h4>
          <p className="text-zinc-300 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Power Verb Ratio */}
        <div className="space-y-3 p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="font-bold text-zinc-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>POWER WORD DENSITY SCORE</span>
            </span>
            <span className="text-amber-400 font-extrabold text-sm">{powerWordRatio}%</span>
          </div>

          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-700"
              style={{ width: `${powerWordRatio}%` }}
            />
          </div>

          {/* Detected Power Words */}
          <div className="pt-2">
            <span className="text-[11px] text-zinc-400">Action Verbs Found: </span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {powerWords.slice(0, 8).map((word, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px]">
                  ✓ {word}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
