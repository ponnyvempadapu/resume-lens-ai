import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { compareResumes } from '../../services/api';
import { GitCompare, TrendingUp, PlusCircle, Loader2, Sparkles } from 'lucide-react';

export const VersionComparer = () => {
  const { currentResume, comparisonData, setComparisonData } = useResume();
  const [v1Text, setV1Text] = useState(currentResume?.text || '');
  const [v2Text, setV2Text] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const sampleV2 = `ALEXANDER R. MORGAN
San Francisco, CA | alex.morgan@email.com | linkedin.com/in/alexmorgan-dev

SUMMARY
Principal Full-Stack Architect with 6+ years experience scaling cloud services, microservices, and AI integrations.

TECHNICAL SKILLS
Languages: Python, Go, TypeScript, SQL, Bash
Backend: FastAPI, Spring Boot, Node.js, GraphQL, gRPC
Cloud & DevOps: AWS, Docker, Kubernetes, Terraform, CI/CD, Redis, Kafka

EXPERIENCE
Principal Engineer | TechPulse Solutions | 2022 - Present
- Architected high-concurrency microservices using FastAPI, Go, and PostgreSQL processing 5M+ daily requests.
- Automated multi-cloud infrastructure deployment with Terraform and Kubernetes (EKS), cutting hosting costs by 35%.
- Integrated Redis caching and Kafka streaming to reduce latency by 50%.`;

  const handleCompare = async () => {
    if (!v1Text || v1Text.trim().length < 20) {
      setErrorMsg("Please provide text for Resume Version 1.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);

    try {
      const targetV2 = v2Text || sampleV2;
      const res = await compareResumes(v1Text, targetV2);
      setComparisonData(res);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to run version comparison.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8 font-sans">
      
      {/* Header */}
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
          <GitCompare className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          <span>Career Delta – Version Comparison</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gradient-mono mt-1">
          Differential Score & Skill Matrix
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          Compare two resume versions side-by-side to measure score gains and newly added skills.
        </p>
      </div>

      {/* Split Editors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Version 1 */}
        <div className="glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <span>VERSION 1 (ORIGINAL)</span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              BEFORE
            </span>
          </div>
          <textarea
            value={v1Text}
            onChange={(e) => setV1Text(e.target.value)}
            placeholder="Paste Resume V1 raw text..."
            className="w-full h-44 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono"
          />
        </div>

        {/* Version 2 */}
        <div className="glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-900 dark:text-zinc-100">
            <span>VERSION 2 (REVISED)</span>
            <button
              onClick={() => setV2Text(sampleV2)}
              className="text-[11px] text-zinc-900 dark:text-zinc-100 font-bold underline"
            >
              Load Sample V2
            </button>
          </div>
          <textarea
            value={v2Text}
            onChange={(e) => setV2Text(e.target.value)}
            placeholder="Paste Resume V2 updated text..."
            className="w-full h-44 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono"
          />
        </div>

      </div>

      {errorMsg && <p className="text-zinc-900 dark:text-zinc-100 text-xs font-mono">{errorMsg}</p>}

      <div className="flex justify-center">
        <button
          onClick={handleCompare}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all shadow-md"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitCompare className="w-4 h-4" />}
          <span>Compare Versions & Compute Delta</span>
        </button>
      </div>

      {/* Results */}
      {comparisonData && (
        <div className="space-y-8">
          
          {/* Banner */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-4 text-xs font-bold text-zinc-900 dark:text-zinc-100">
              <span className="flex items-center gap-2 font-mono">
                <TrendingUp className="w-4 h-4" />
                <span>VERSION DELTA RESULTS</span>
              </span>
              <span className="font-mono px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                {comparisonData.overall_delta >= 0 ? `+${comparisonData.overall_delta}` : comparisonData.overall_delta} Score Shift
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
              
              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-500 font-mono">OVERALL HEALTH</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {comparisonData.v1_score} → {comparisonData.v2_score}
                </div>
                <div className="text-[11px] font-bold font-mono">
                  {comparisonData.overall_delta >= 0 ? `+${comparisonData.overall_delta}` : comparisonData.overall_delta} pts
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-500 font-mono">ATS ALIGNMENT</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {comparisonData.ats_delta >= 0 ? `+${comparisonData.ats_delta}` : comparisonData.ats_delta}
                </div>
                <div className="text-[11px] text-zinc-500">Points Shift</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-500 font-mono">KEYWORD SIGNAL</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  {comparisonData.keyword_delta_pct >= 0 ? `+${comparisonData.keyword_delta_pct}%` : `${comparisonData.keyword_delta_pct}%`}
                </div>
                <div className="text-[11px] text-zinc-500">Density Shift</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-500 font-mono">NEW SKILLS ADDED</div>
                <div className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                  +{comparisonData.new_skills_added.length}
                </div>
                <div className="text-[11px] text-zinc-500">Technologies</div>
              </div>

            </div>

            <p className="text-xs text-zinc-700 dark:text-zinc-300 pt-2 border-t border-zinc-200 dark:border-zinc-800/80 leading-relaxed">
              {comparisonData.delta_summary}
            </p>
          </div>

          {/* Added Skills & Key Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            {/* Added Skills */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 font-bold text-sm border-b border-zinc-200 dark:border-zinc-800 pb-3 text-zinc-900 dark:text-zinc-100">
                <PlusCircle className="w-4 h-4" />
                <span>NEW SKILLS ADDED IN V2 ({comparisonData.new_skills_added.length})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {comparisonData.new_skills_added.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs">
                    + {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Improvements */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 font-bold text-sm border-b border-zinc-200 dark:border-zinc-800 pb-3 text-zinc-900 dark:text-zinc-100">
                <Sparkles className="w-4 h-4" />
                <span>KEY IMPROVEMENTS HIGHLIGHTED</span>
              </div>

              <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                {comparisonData.key_improvements.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
