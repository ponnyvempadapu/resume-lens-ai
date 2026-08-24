import React from 'react';
import { UserCheck, Zap } from 'lucide-react';

export const PersonalityNode = ({ personality, description, powerWords = [], powerWordRatio = 70, weakPhrases = [] }) => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <UserCheck className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            Career Persona & Action Verb Detector
          </h3>
        </div>
        <span className="px-3.5 py-1 rounded-full font-bold text-xs bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
          {personality}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        
        {/* Archetype */}
        <div className="space-y-3 p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
          <h4 className="text-zinc-900 dark:text-zinc-100 font-bold text-sm flex items-center gap-2">
            <span>Archetype:</span>
            <span className="underline">{personality}</span>
          </h4>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action Power Verbs */}
        <div className="space-y-3 p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
              <span>POWER WORD DENSITY SCORE</span>
            </span>
            <span className="font-extrabold text-sm">{powerWordRatio}%</span>
          </div>

          <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-zinc-900 dark:bg-zinc-100 transition-all duration-700"
              style={{ width: `${powerWordRatio}%` }}
            />
          </div>

          {/* Verbs */}
          <div className="pt-2">
            <span className="text-[11px] text-zinc-500">Action Verbs Found: </span>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {powerWords.slice(0, 8).map((word, idx) => (
                <span key={idx} className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[11px] font-bold">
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
