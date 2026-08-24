import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { matchJobDescription } from '../../services/api';
import { SkillGapPath } from './SkillGapPath';
import { Target, CheckCircle2, XCircle, Loader2, ArrowRight } from 'lucide-react';

export const JobMatchPanel = () => {
  const { currentResume, analysisData, jobMatchData, setJobMatchData } = useResume();
  const [jobText, setJobText] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const sampleJDs = {
    swe: `Senior Full-Stack Software Engineer
Requirements:
- 4+ years building web applications with React, TypeScript, Python, and FastAPI/Django.
- Strong proficiency in SQL, PostgreSQL, Redis, Docker, and AWS cloud infrastructure.
- Experience building RESTful APIs, CI/CD pipelines, and microservice architectures.`,
    data: `Senior Data Analyst & Analytics Specialist
Requirements:
- Strong experience in SQL query optimization, Python (Pandas, NumPy, Scikit-Learn), and PostgreSQL.
- Experience with data visualization dashboards (Tableau, Recharts) and A/B test statistical analysis.
- Experience in building automated ETL pipelines.`
  };

  const handleMatch = async (jdToUse = jobText) => {
    if (!jdToUse || jdToUse.trim().length < 15) {
      setErrorMsg("Please paste a valid Job Description.");
      return;
    }
    setErrorMsg(null);
    setLoading(true);

    const resumeText = currentResume?.text || analysisData?.extracted_text || "";
    try {
      const result = await matchJobDescription(resumeText, jdToUse);
      setJobMatchData(result);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to run job matching analysis.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8 font-sans">
      
      {/* Header */}
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
          <Target className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          <span>Job Description Alignment Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gradient-mono mt-1">
          Target Role Alignment & Skill Gaps
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          Compute TF-IDF cosine similarity match % and generate gap-closing learning paths.
        </p>
      </div>

      {/* Input Workspace */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <label className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
            Target Job Description Text:
          </label>

          {/* Quick Presets */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-zinc-500 font-mono text-[11px]">Presets:</span>
            <button
              onClick={() => { setJobText(sampleJDs.swe); handleMatch(sampleJDs.swe); }}
              className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all"
            >
              Software Engineer JD
            </button>
            <button
              onClick={() => { setJobText(sampleJDs.data); handleMatch(sampleJDs.data); }}
              className="px-3 py-1 rounded-full bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100 font-bold text-xs hover:opacity-90 transition-all"
            >
              Data Analyst JD
            </button>
          </div>
        </div>

        <textarea
          value={jobText}
          onChange={(e) => setJobText(e.target.value)}
          placeholder="Paste Job Description requirements, qualifications, and key duties..."
          className="w-full h-44 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono"
        />

        {errorMsg && <p className="text-zinc-900 dark:text-zinc-100 text-xs font-mono">{errorMsg}</p>}

        <div className="flex justify-end">
          <button
            onClick={() => handleMatch()}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all shadow-md"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
            <span>Calculate Job Match %</span>
          </button>
        </div>

      </div>

      {/* Results */}
      {jobMatchData && (
        <div className="space-y-8">
          
          {/* Match Score */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="text-xs text-zinc-500 font-mono font-bold uppercase">
                TF-IDF COSINE SIMILARITY RESULT
              </div>
              <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
                Your resume matches <span className="underline">{jobMatchData.match_percentage}%</span> of this job profile.
              </h2>
              <p className="text-xs text-zinc-500 font-mono">
                Cosine Similarity Score: {jobMatchData.similarity_score}
              </p>
            </div>

            <div className="w-full md:w-64 space-y-2 text-xs font-mono">
              <div className="flex justify-between font-bold">
                <span>Match Score</span>
                <span>{jobMatchData.match_percentage}%</span>
              </div>
              <div className="w-full h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full transition-all duration-1000"
                  style={{ width: `${jobMatchData.match_percentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* Matched / Missing Skills Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Matched */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3 font-bold text-sm text-zinc-900 dark:text-zinc-100">
                <CheckCircle2 className="w-5 h-5" />
                <span>MATCHED SKILLS ({jobMatchData.matched_skills.length})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {jobMatchData.matched_skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs">
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Missing */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3 font-bold text-sm text-zinc-900 dark:text-zinc-100">
                <XCircle className="w-5 h-5" />
                <span>MISSING SKILLS ({jobMatchData.missing_skills.length})</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {jobMatchData.missing_skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 font-bold text-xs border border-zinc-300 dark:border-zinc-700">
                    ✗ {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Skill Gap Roadmap */}
          <SkillGapPath roadmap={jobMatchData.skill_gap_roadmap} />

        </div>
      )}

    </div>
  );
};
