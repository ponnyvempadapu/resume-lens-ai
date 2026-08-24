import React from 'react';
import { DiagnosticBadge } from '../common/DiagnosticBadge';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

export const ATSRiskScanCard = ({ risks = [] }) => {
  const highRisks = risks.filter(r => r.severity === 'HIGH');

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-zinc-900 dark:text-zinc-100" />
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
            ATS Risk Scan Telemetry
          </h3>
        </div>
        <div>
          {highRisks.length > 0 ? (
            <span className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold font-mono">
              {highRisks.length} High Risk Vector(s)
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold font-mono flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ATS Compliant Structure</span>
            </span>
          )}
        </div>
      </div>

      {/* Risks */}
      <div className="space-y-3 text-xs">
        {risks.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl border bg-zinc-100/60 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-zinc-900 dark:text-zinc-100 text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
                <span>{item.title}</span>
              </span>
              <DiagnosticBadge level={item.severity} />
            </div>

            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{item.description}</p>

            <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-800 dark:text-zinc-200 font-medium flex items-start gap-1.5">
              <span className="font-bold text-zinc-900 dark:text-zinc-100 flex-shrink-0">REMEDIATION:</span>
              <span>{item.remediation}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
