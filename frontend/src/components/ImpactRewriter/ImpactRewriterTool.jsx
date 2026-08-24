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
    if (lvl === 'High') return 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold';
    if (lvl === 'Medium') return 'bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 font-semibold';
    return 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 font-normal';
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4 space-y-8 font-sans">
      
      {/* Header */}
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
          <Zap className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          <span>Impact Rewriter & Bullet Tuner</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gradient-mono mt-1">
          Bullet Point Impact Optimizer
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          Analyze any sentence from your resume on 4 impact axes and generate metric-backed improvements.
        </p>
      </div>

      {/* Input Glass Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <label className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
            Bullet Point Text to Analyze:
          </label>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-500 font-mono text-[11px]">Samples:</span>
            {sampleBullets.slice(0, 2).map((b, idx) => (
              <button
                key={idx}
                onClick={() => { setBullet(b); handleRewrite(b); }}
                className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all"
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
          className="w-full h-28 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono"
        />

        {errorMsg && <p className="text-zinc-900 dark:text-zinc-100 text-xs font-mono">{errorMsg}</p>}

        <div className="flex justify-end">
          <button
            onClick={() => handleRewrite()}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all shadow-md"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Gauge className="w-4 h-4" />}
            <span>Analyze Bullet Impact</span>
          </button>
        </div>

      </div>

      {/* Output */}
      {result && (
        <div className="space-y-6">
          
          {/* 4-Axis Assessment */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4">
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
                4-AXIS IMPACT ASSESSMENT
              </span>
              <span className="text-xs font-extrabold px-3.5 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-mono">
                Impact Score: {result.overall_impact_score} / 100
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              
              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-500 font-mono font-semibold">ACTION VERB</div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-mono ${getLevelBadge(result.action_verb_level)}`}>
                  {result.action_verb_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-500 font-mono font-semibold">SPECIFICITY</div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-mono ${getLevelBadge(result.specificity_level)}`}>
                  {result.specificity_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-500 font-mono font-semibold">TECH STACK</div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-mono ${getLevelBadge(result.technology_level)}`}>
                  {result.technology_level}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-center space-y-1.5">
                <div className="text-[11px] text-zinc-500 font-mono font-semibold">METRIC IMPACT</div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-mono ${getLevelBadge(result.impact_level)}`}>
                  {result.impact_level}
                </div>
              </div>

            </div>

            <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800/80 leading-relaxed font-sans">
              {result.explanation}
            </p>
          </div>

          {/* Metric Rewrites */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800/80 pb-4 font-bold text-sm text-zinc-900 dark:text-zinc-100">
              <Sparkles className="w-5 h-5" />
              <span>High-Impact Metric Rewrites</span>
            </div>

            <div className="space-y-3 text-xs">
              {result.suggested_improvements.map((sugg, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 space-y-1 text-xs">
                  <div className="flex items-center gap-2 font-bold opacity-80 font-mono">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Option {idx + 1} (Quantified Metric):</span>
                  </div>
                  <p className="font-sans text-sm pl-6 leading-relaxed font-medium">{sugg}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
