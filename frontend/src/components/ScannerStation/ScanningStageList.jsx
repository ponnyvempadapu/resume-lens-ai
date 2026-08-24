import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Circle } from 'lucide-react';

export const ScanningStageList = ({ stages, currentStageIndex }) => {
  return (
    <div className="space-y-2.5 font-sans text-xs w-full max-w-sm mx-auto">
      {stages.map((stageLabel, idx) => {
        const isDone = idx < currentStageIndex;
        const isCurrent = idx === currentStageIndex;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.04 }}
            className={`flex items-center justify-between px-4 py-2.5 rounded-xl border transition-all duration-300 ${
              isDone
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-medium'
                : isCurrent
                ? 'bg-indigo-500/15 border-indigo-500/50 text-indigo-300 font-semibold shadow-indigo-glow'
                : 'bg-zinc-900/40 border-zinc-800/80 text-zinc-500'
            }`}
          >
            <div className="flex items-center gap-3">
              {isDone ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : isCurrent ? (
                <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
              ) : (
                <Circle className="w-4 h-4 text-zinc-600" />
              )}
              <span>{stageLabel}</span>
            </div>

            <span className="text-[10px] font-mono opacity-80">
              {isDone ? 'COMPLETED' : isCurrent ? 'PROCESSING' : 'QUEUED'}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
};
