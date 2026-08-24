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
        <Activity className="w-12 h-12 text-zinc-900 dark:text-zinc-100 mx-auto animate-pulse" />
        <h2 className="text-xl font-extrabold text-zinc-900 dark:text-zinc-100">NO DIAGNOSTIC SESSION ACTIVE</h2>
        <p className="text-zinc-500 text-sm">Upload or paste a resume in the Scanner Station to view editorial telemetry map nodes.</p>
        <button
          onClick={() => setActiveTab('scanner')}
          className="px-6 py-2.5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs shadow-md transition-all"
        >
          Go to Scanner Station
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 space-y-8 font-sans">
      
      {/* Canvas Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-semibold uppercase tracking-widest font-mono">
            <span>Diagnostic Telemetry Canvas</span>
            <span>•</span>
            <span>FILE: {analysisData.file_name}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-gradient-mono mt-1">
            Resume Diagnostic Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('jobmatch')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold shadow-md hover:opacity-90 transition-all"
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
