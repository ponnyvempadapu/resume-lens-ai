import React from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { DiagnosticHeader } from './components/common/DiagnosticHeader';
import { ScannerStation } from './components/ScannerStation/ScannerStation';
import { DiagnosticMap } from './components/DiagnosticMap/DiagnosticMap';
import { CandidateScreener } from './components/CandidateScreener/CandidateScreener';
import { JobMatchPanel } from './components/JobMatcher/JobMatchPanel';
import { ImpactRewriterTool } from './components/ImpactRewriter/ImpactRewriterTool';
import { VersionComparer } from './components/CareerDelta/VersionComparer';

const AppContent = () => {
  const { activeTab } = useResume();

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-obsidian-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-900 transition-colors duration-300">
      
      {/* Header */}
      <DiagnosticHeader />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'scanner' && <ScannerStation />}
        {activeTab === 'diagnostic' && <DiagnosticMap />}
        {activeTab === 'screener' && <CandidateScreener />}
        {activeTab === 'jobmatch' && <JobMatchPanel />}
        {activeTab === 'rewriter' && <ImpactRewriterTool />}
        {activeTab === 'compare' && <VersionComparer />}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-900 bg-white/80 dark:bg-obsidian-950/80 py-5 px-6 text-center font-sans text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-medium text-zinc-600 dark:text-zinc-400">
            ResumeLens AI – Smart Resume Screener & Career Diagnostic Platform
          </span>
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-zinc-900 dark:bg-zinc-100 animate-pulse"></span>
            <span>SYSTEM ONLINE</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default function App() {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
}
