import React from 'react';
import { DiagnosticBadge } from '../common/DiagnosticBadge';
import { ShieldAlert, ShieldCheck, AlertTriangle } from 'lucide-react';

export const ATSRiskScanCard = ({ risks = [] }) => {
  const highRisks = risks.filter(r => r.severity === 'HIGH');

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 font-sans space-y-6">
      
      {/* Node Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <ShieldAlert className="w-5 h-5 text-amber-400" />
          <h3 className="text-base font-semibold text-zinc-100 uppercase tracking-wide">
            ATS Risk Scan Telemetry
          </h3>
        </div>
        <div>
          {highRisks.length > 0 ? (
            <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-semibold border border-rose-500/20">
              {highRisks.length} High Risk Vector(s)
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ATS Compliant Structure</span>
            </span>
          )}
        </div>
      </div>

      {/* Risks List */}
      <div className="space-y-3 text-xs">
        {risks.map((item, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-2xl border space-y-2 transition-all ${
              item.severity === 'HIGH'
                ? 'bg-rose-500/5 border-rose-500/30 text-zinc-200'
                : item.severity === 'MEDIUM'
                ? 'bg-amber-500/5 border-amber-500/30 text-zinc-200'
                : 'bg-zinc-900/60 border-zinc-800 text-zinc-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-zinc-100 text-sm flex items-center gap-2">
                <AlertTriangle className={`w-4 h-4 ${item.severity === 'HIGH' ? 'text-rose-400' : 'text-amber-400'}`} />
                <span>{item.title}</span>
              </span>
              <DiagnosticBadge level={item.severity} />
            </div>

            <p className="text-zinc-300 leading-relaxed">{item.description}</p>

            <div className="pt-2 border-t border-zinc-800/80 text-[11px] text-sky-400 flex items-start gap-1.5">
              <span className="font-semibold text-indigo-400 flex-shrink-0">REMEDIATION:</span>
              <span>{item.remediation}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
