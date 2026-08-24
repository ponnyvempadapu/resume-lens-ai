import React, { useState } from 'react';
import { shortlistCandidates, fetchSampleCandidates } from '../../services/api';
import { UserCheck, Award, CheckCircle2, XCircle, Loader2, Sparkles, Plus, Trash2, ArrowRight } from 'lucide-react';

export const CandidateScreener = () => {
  const [jobDescription, setJobDescription] = useState(`Senior Full-Stack Software Engineer
Requirements:
- 4+ years professional experience building applications with React, TypeScript, Python, and FastAPI/Django.
- Strong proficiency in SQL, PostgreSQL, Redis, Docker, and AWS cloud infrastructure.
- Experience with microservices, CI/CD pipelines, and clean architecture principles.`);

  const [targetRole, setTargetRole] = useState("Senior Full-Stack Engineer");
  const [candidates, setCandidates] = useState([
    {
      candidate_name: "Alexander Morgan",
      candidate_email: "alex.morgan@email.com",
      resume_text: `ALEXANDER R. MORGAN
San Francisco, CA | alex.morgan@email.com | github.com/alexmorgan

SUMMARY
Senior Full-Stack Engineer with 5+ years of experience building Python FastAPI, React, TypeScript, and AWS cloud applications.

TECHNICAL SKILLS
Languages: Python, JavaScript, TypeScript, SQL
Frontend: React, Redux, Tailwind CSS
Backend: FastAPI, Django, PostgreSQL, Redis, Docker, AWS (EC2, S3)`
    },
    {
      candidate_name: "Jordan Taylor",
      candidate_email: "jordan.t@email.com",
      resume_text: `JORDAN TAYLOR
Austin, TX | jordan.t@email.com

SUMMARY
Principal Cloud Engineer focused on Go, Terraform, Kubernetes, and EKS cloud infrastructure.

SKILLS
Go, Terraform, Kubernetes, Docker, Python, AWS`
    }
  ]);

  const [shortlistResults, setShortlistResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const handleAddCandidate = () => {
    setCandidates([
      ...candidates,
      {
        candidate_name: `Candidate ${candidates.length + 1}`,
        candidate_email: `candidate${candidates.length + 1}@email.com`,
        resume_text: ""
      }
    ]);
  };

  const handleRemoveCandidate = (index) => {
    setCandidates(candidates.filter((_, idx) => idx !== index));
  };

  const handleCandidateChange = (index, field, value) => {
    const updated = [...candidates];
    updated[index][field] = value;
    setCandidates(updated);
  };

  const handleLoadSampleCandidates = async () => {
    setLoading(true);
    try {
      const res = await fetchSampleCandidates();
      const samples = res.sample_candidates.map(c => ({
        candidate_name: c.candidate_name,
        candidate_email: c.candidate_email,
        resume_text: c.resume_text
      }));
      setCandidates(samples);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleScreenShortlist = async () => {
    const validCandidates = candidates.filter(c => c.resume_text && c.resume_text.trim().length >= 15);
    if (!validCandidates.length) {
      setErrorMsg("Please provide text for at least 1 candidate resume.");
      return;
    }
    if (!jobDescription || jobDescription.trim().length < 15) {
      setErrorMsg("Please provide a valid target job description.");
      return;
    }

    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await shortlistCandidates(jobDescription, validCandidates, targetRole);
      setShortlistResults(res);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to complete candidate shortlisting evaluation.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    if (status === 'SHORTLISTED') return 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-extrabold';
    if (status === 'POTENTIAL FIT') return 'bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 font-bold';
    return 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400 font-normal';
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 space-y-8 font-sans">
      
      {/* Header */}
      <div className="border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
          <UserCheck className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
          <span>Smart Candidate Screener & 1–10 LLM Shortlisting Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-gradient-mono mt-1">
          Candidate Shortlist Leaderboard
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
          Parse multiple candidate resumes against a job description. Rate fit on a 1–10 scale with explicit justification and hiring recommendations.
        </p>
      </div>

      {/* Inputs Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Target Job Description */}
        <div className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
              1. TARGET JOB POSTING
            </span>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Target Role Title"
              className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus:outline-none"
            />
          </div>

          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste Job Description requirements and responsibilities..."
            className="w-full h-80 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono leading-relaxed"
          />
        </div>

        {/* Right Column: Candidate Stack */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 uppercase tracking-wide">
              2. CANDIDATE RESUME STACK ({candidates.length})
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleLoadSampleCandidates}
                className="text-xs text-zinc-900 dark:text-zinc-100 font-bold underline flex items-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Load 3 Samples</span>
              </button>
              <button
                onClick={handleAddCandidate}
                className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Candidate</span>
              </button>
            </div>
          </div>

          {/* Candidate Editors */}
          <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
            {candidates.map((cand, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={cand.candidate_name}
                    onChange={(e) => handleCandidateChange(idx, 'candidate_name', e.target.value)}
                    placeholder="Candidate Name"
                    className="font-bold text-xs bg-transparent border-b border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none"
                  />
                  {candidates.length > 1 && (
                    <button
                      onClick={() => handleRemoveCandidate(idx)}
                      className="text-zinc-400 hover:text-rose-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <textarea
                  value={cand.resume_text}
                  onChange={(e) => handleCandidateChange(idx, 'resume_text', e.target.value)}
                  placeholder="Paste Candidate Resume text here..."
                  className="w-full h-24 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none font-mono"
                />
              </div>
            ))}
          </div>

          {errorMsg && <p className="text-zinc-900 dark:text-zinc-100 text-xs font-mono">{errorMsg}</p>}

          <div className="flex justify-end pt-2">
            <button
              onClick={handleScreenShortlist}
              disabled={loading}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all shadow-md"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Award className="w-4 h-4" />}
              <span>Screen & Shortlist Candidates</span>
            </button>
          </div>

        </div>

      </div>

      {/* Candidate Shortlist Leaderboard */}
      {shortlistResults && (
        <div className="space-y-6">
          
          {/* Leaderboard Summary Banner */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs text-zinc-500 font-mono font-bold uppercase">
                SHORTLIST SUMMARY FOR {shortlistResults.job_title.toUpperCase()}
              </div>
              <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100">
                Shortlisted <span className="underline">{shortlistResults.shortlisted_count}</span> of {shortlistResults.total_candidates_screened} candidates.
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs font-bold">
              <span className="px-3.5 py-1.5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                1–10 FIT SCALED
              </span>
            </div>
          </div>

          {/* Candidate Results Stack */}
          <div className="space-y-4">
            {shortlistResults.candidates.map((result, idx) => (
              <div key={idx} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
                
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-extrabold text-sm flex items-center justify-center font-mono">
                      #{idx + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        {result.candidate_name}
                      </h3>
                      {result.candidate_email && (
                        <p className="text-xs text-zinc-500 font-mono">{result.candidate_email}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-100 font-sans">
                        {result.fit_rating_10} <span className="text-xs text-zinc-500 font-normal">/ 10 FIT</span>
                      </div>
                    </div>

                    <span className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase ${getStatusBadgeClass(result.shortlist_status)}`}>
                      [ {result.shortlist_status} ]
                    </span>
                  </div>
                </div>

                {/* Justification Box */}
                <div className="p-4 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 font-mono uppercase">
                    LLM SEMANTIC FIT JUSTIFICATION:
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
                    {result.justification}
                  </p>
                </div>

                {/* Strengths & Red Flags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  
                  {/* Strengths */}
                  <div className="space-y-2 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>KEY QUALIFICATIONS & STRENGTHS</span>
                    </div>
                    <ul className="space-y-1 text-zinc-700 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      {result.key_strengths.map((str, sIdx) => (
                        <li key={sIdx}>{str}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Red Flags */}
                  <div className="space-y-2 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                      <XCircle className="w-4 h-4" />
                      <span>MISSING REQUIREMENTS & RED FLAGS</span>
                    </div>
                    <ul className="space-y-1 text-zinc-700 dark:text-zinc-300 list-disc list-inside leading-relaxed">
                      {result.red_flags.map((rf, rIdx) => (
                        <li key={rIdx}>{rf}</li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Executive Recommendation */}
                <div className="pt-2 text-xs font-mono font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-[11px]">
                    EXECUTIVE RECOMMENDATION
                  </span>
                  <span>{result.recommendation}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
