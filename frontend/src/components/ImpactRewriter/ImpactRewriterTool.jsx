import React, { useState } from 'react';
import { improveBulletPoint } from '../../services/api';
import { Zap, Sparkles, CheckCircle2, Loader2, Gauge } from 'lucide-react';

export const ImpactRewriterTool = () => {
  const [bullet, setBullet] = useState('Worked on a web application for managing student data.');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const sampleBullets = [
    "Worked on a student management system.",
    "Responsible for fixing bugs in the database.",
    "Helped with building a React user interface.",
    "Developed backend API endpoints using Python."
  ];

  const handleRewrite = async (textToUse = bullet) => {
    if (!textToUse || textToUse.trim().length < 5) {
      setErrorMsg("Please enter a bullet point to analyze.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await improveBulletPoint(textToUse);
      setResult(res);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to run Impact Rewriter analysis.");
    } finally {
      setLoading(false);
    }
  };

  const getLevelBadge = (lvl) => {
    if (lvl === 'High') return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    if (lvl === 'Medium') return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-8 font-sans">
      
      {/* Header */}
      <div className="border-b border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider">
          <Zap className="w-4 h-4" />
          <span>Impact Rewriter & Bullet Point Tuner</span>
        </div>
        <h1 className="text-3xl font-extrabold text-zinc-100 mt-1">
          Bullet Point Impact Optimizer
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Analyze any sentence from your resume on 4 impact axes and generate metric-backed improvements.
        </p>
      </div>

      {/* Input Glass Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <label className="text-xs font-semibold text-zinc-200">
            Bullet Point Text to Analyze:
          </label>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-500">Samples:</span>
            {sampleBullets.slice(0, 2).map((b, idx) => (
              <button
                key={idx}
                onClick={() => { setBullet(b); handleRewrite(b); }}
                className="px-2.5 py-1 rounded-full bg-zinc-800 text-indigo-400 border border-zinc-700 text-xs hover:border-indigo-500 transition-all"
              >
                Sample {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={bullet}
          onChange={(e) => setBullet(e.target.value)}
          placeholder="e.g., Developed a full-stack web application using React and Spring Boot..."
          className="w-full h-28 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500"
        />

        {errorMsg && <p className="text-rose-400 text-xs">{errorMsg}</p>}

        <div className="flex justify-end">
          <button
            onClick={() => handleRewrite()}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 transition-all"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Gauge className="w-4 h-4" />}
            <span>Analyze Bullet Impact</span>
          </button>
        </div>

      </div>

      {/* Output Glass Cards */}
      {result && (
        <div className="space-y-6">
          
          {/* 4-Axis Meter */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4">
              <span className="text-xs font-semibold text-zinc-200 uppercase tracking-wide">
                4-Axis Impact Meter Assessment
              </span>
              <span className="text-xs font-extrabold text-amber-400 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                Score: {result.overall_impact_score} / 100
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-400">ACTION VERB</div>
                <div className={`px-2.5 py-1 rounded-full font-bold border text-xs ${getLevelBadge(result.action_verb_level)}`}>
                  {result.action_verb_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-400">SPECIFICITY</div>
                <div className={`px-2.5 py-1 rounded-full font-bold border text-xs ${getLevelBadge(result.specificity_level)}`}>
                  {result.specificity_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-400">TECH STACK</div>
                <div className={`px-2.5 py-1 rounded-full font-bold border text-xs ${getLevelBadge(result.technology_level)}`}>
                  {result.technology_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-400">METRIC IMPACT</div>
                <div className={`px-2.5 py-1 rounded-full font-bold border text-xs ${getLevelBadge(result.impact_level)}`}>
                  {result.impact_level}
                </div>
              </div>

            </div>

            <p className="text-xs text-zinc-400 pt-2 border-t border-zinc-800/80 leading-relaxed">
              {result.explanation}
            </p>
          </div>

          {/* Metric-Enhanced Rewrites */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800/80 pb-4 text-emerald-400 font-bold text-sm">
              <Sparkles className="w-5 h-5" />
              <span>Quantified High-Impact Rewrites</span>
            </div>

            <div className="space-y-3 text-xs">
              {result.suggested_improvements.map((sugg, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5 text-zinc-200">
                  <div className="flex items-center gap-2 text-emerald-400 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Option {idx + 1} (Quantified Metric):</span>
                  </div>
                  <p className="text-zinc-100 font-sans text-sm pl-6 leading-relaxed">{sugg}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
