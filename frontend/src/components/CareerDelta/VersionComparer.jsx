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
      <div className="border-b border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider">
          <GitCompare className="w-4 h-4" />
          <span>Career Delta – Version Comparison</span>
        </div>
        <h1 className="text-3xl font-extrabold text-zinc-100 mt-1">
          Differential Score & Skill Matrix
        </h1>
        <p className="text-zinc-400 text-sm mt-1">
          Compare two resume versions side-by-side to measure overall score gains, ATS improvements, and newly added skills.
        </p>
      </div>

      {/* Side by Side Glass Split View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Version 1 */}
        <div className="glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-200">
            <span>VERSION 1 (ORIGINAL)</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">
              BEFORE
            </span>
          </div>
          <textarea
            value={v1Text}
            onChange={(e) => setV1Text(e.target.value)}
            placeholder="Paste Resume V1 raw text..."
            className="w-full h-44 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Version 2 */}
        <div className="glass-card rounded-3xl p-6 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-zinc-200">
            <span>VERSION 2 (REVISED)</span>
            <button
              onClick={() => setV2Text(sampleV2)}
              className="text-[11px] text-emerald-400 font-semibold underline"
            >
              Load Sample V2
            </button>
          </div>
          <textarea
            value={v2Text}
            onChange={(e) => setV2Text(e.target.value)}
            placeholder="Paste Resume V2 updated text..."
            className="w-full h-44 bg-zinc-900/90 border border-zinc-800 rounded-2xl p-4 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
          />
        </div>

      </div>

      {errorMsg && <p className="text-rose-400 text-xs">{errorMsg}</p>}

      <div className="flex justify-center">
        <button
          onClick={handleCompare}
          disabled={loading}
          className="flex items-center gap-2 px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 transition-all"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitCompare className="w-4 h-4" />}
          <span>Compare Versions & Compute Delta</span>
        </button>
      </div>

      {/* Comparison Telemetry Results */}
      {comparisonData && (
        <div className="space-y-8">
          
          {/* Metrics Banner */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-800/80 pb-4 text-xs font-bold text-zinc-200">
              <span className="flex items-center gap-2 text-indigo-400">
                <TrendingUp className="w-4 h-4" />
                <span>VERSION DELTA RESULTS</span>
              </span>
              <span className="text-emerald-400 font-extrabold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                {comparisonData.overall_delta >= 0 ? `+${comparisonData.overall_delta}` : comparisonData.overall_delta} Score Shift
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-xs">
              
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-400">OVERALL HEALTH</div>
                <div className="text-lg font-bold text-indigo-400">
                  {comparisonData.v1_score} → {comparisonData.v2_score}
                </div>
                <div className="text-[11px] text-emerald-400 font-bold">
                  {comparisonData.overall_delta >= 0 ? `+${comparisonData.overall_delta}` : comparisonData.overall_delta} pts
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-400">ATS ALIGNMENT</div>
                <div className="text-lg font-bold text-emerald-400">
                  {comparisonData.ats_delta >= 0 ? `+${comparisonData.ats_delta}` : comparisonData.ats_delta}
                </div>
                <div className="text-[11px] text-zinc-400">Points Gain</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-400">KEYWORD SIGNAL</div>
                <div className="text-lg font-bold text-amber-400">
                  {comparisonData.keyword_delta_pct >= 0 ? `+${comparisonData.keyword_delta_pct}%` : `${comparisonData.keyword_delta_pct}%`}
                </div>
                <div className="text-[11px] text-zinc-400">Density Shift</div>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-1">
                <div className="text-[11px] text-zinc-400">NEW SKILLS ADDED</div>
                <div className="text-lg font-bold text-sky-400">
                  +{comparisonData.new_skills_added.length}
                </div>
                <div className="text-[11px] text-zinc-400">Technologies</div>
              </div>

            </div>

            <p className="text-xs text-zinc-300 pt-2 border-t border-zinc-800/80 leading-relaxed">
              {comparisonData.delta_summary}
            </p>
          </div>

          {/* Added Skills & Key Improvements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            {/* Added Skills */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm border-b border-zinc-800 pb-3">
                <PlusCircle className="w-4 h-4" />
                <span>NEW SKILLS ADDED IN V2 ({comparisonData.new_skills_added.length})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {comparisonData.new_skills_added.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                    + {skill}
                  </span>
                ))}
                {comparisonData.new_skills_added.length === 0 && (
                  <p className="text-zinc-500 italic">No new skills added in V2.</p>
                )}
              </div>
            </div>

            {/* Key Improvements */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm border-b border-zinc-800 pb-3">
                <Sparkles className="w-4 h-4" />
                <span>KEY IMPROVEMENTS HIGHLIGHTED</span>
              </div>

              <ul className="space-y-2 text-zinc-300 list-disc list-inside leading-relaxed">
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
