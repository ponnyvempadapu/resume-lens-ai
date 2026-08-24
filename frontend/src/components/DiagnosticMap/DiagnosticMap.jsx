import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { HealthIndexNode } from './HealthIndexNode';
import { StructureMapNode } from './StructureMapNode';
import { StrengthsWeaknessesNode } from './StrengthsWeaknessesNode';
import { RecruiterView30sNode } from './RecruiterView30sNode';
import { PersonalityNode } from './PersonalityNode';
import { ReadinessChecklistNode } from './ReadinessChecklistNode';
import { ATSRiskScanCard } from '../ATSRiskScan/ATSRiskScanCard';
import { KeywordSignalGrid } from '../KeywordSignal/KeywordSignalGrid';
import { Activity, ArrowRight } from 'lucide-react';

export const DiagnosticMap = () => {
  const { analysisData, setActiveTab } = useResume();

  if (!analysisData) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center font-sans space-y-4">
        <Activity className="w-12 h-12 text-indigo-400 mx-auto animate-pulse" />
        <h2 className="text-xl font-bold text-zinc-100">NO ACTIVE DIAGNOSTIC SESSION</h2>
        <p className="text-zinc-400 text-sm">Please upload or paste a resume in the Scanner Station to view telemetry insights.</p>
        <button
          onClick={() => setActiveTab('scanner')}
          className="px-6 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-500/25 transition-all"
        >
          Go to Scanner Station
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 space-y-8 font-sans">
      
      {/* Canvas Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-indigo-400 font-semibold uppercase tracking-wider">
            <span>Diagnostic Telemetry Canvas</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400 font-mono text-[11px]">FILE: {analysisData.file_name}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-zinc-100 mt-1">
            Resume Diagnostic Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('jobmatch')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 transition-all"
          >
            <span>Match Job Description</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* NODE 1: Health Index Score Ring & Radar */}
      <HealthIndexNode scores={analysisData.scores} />

      {/* NODE 2: ATS Risk Scan Radar */}
      <ATSRiskScanCard risks={analysisData.ats_risks} />

      {/* NODE 3: Keyword Signal Grid */}
      <KeywordSignalGrid signals={analysisData.skill_signals} />

      {/* NODE 4: Structure Map */}
      <StructureMapNode sections={analysisData.sections} />

      {/* NODE 5: Strengths & Weaknesses */}
      <StrengthsWeaknessesNode strengths={analysisData.strengths} weaknesses={analysisData.weaknesses} />

      {/* NODE 6: 30-Second Recruiter View */}
      <RecruiterView30sNode recruiterView={analysisData.recruiter_view} />

      {/* NODE 7: Personality Profile & Power Verbs */}
      <PersonalityNode
        personality={analysisData.personality}
        description={analysisData.personality_description}
        powerWords={analysisData.power_words}
        powerWordRatio={analysisData.power_word_ratio}
        weakPhrases={analysisData.weak_phrases}
      />

      {/* NODE 8: Interactive Readiness Checklist */}
      <ReadinessChecklistNode checklist={analysisData.readiness_checklist} />

    </div>
  );
};
