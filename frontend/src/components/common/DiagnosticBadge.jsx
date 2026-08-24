import React from 'react';

export const DiagnosticBadge = ({ level = 'HIGH', text, className = '' }) => {
  const styles = {
    HIGH: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    MEDIUM: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    LOW: 'bg-zinc-800/80 text-zinc-400 border-zinc-700/80',
    OK: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    CYAN: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    INDIGO: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
  };

  const currentStyle = styles[level] || styles.LOW;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${currentStyle} ${className}`}>
      {text || level}
    </span>
  );
};
