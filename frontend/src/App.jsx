import React from 'react';
import { ResumeProvider, useResume } from './context/ResumeContext';
import { DiagnosticHeader } from './components/common/DiagnosticHeader';
import { ScannerStation } from './components/ScannerStation/ScannerStation';
import { DiagnosticMap } from './components/DiagnosticMap/DiagnosticMap';
import { JobMatchPanel } from './components/JobMatcher/JobMatchPanel';
import { ImpactRewriterTool } from './components/ImpactRewriter/ImpactRewriterTool';
import { VersionComparer } from './components/CareerDelta/VersionComparer';

const AppContent = () => {
  const { activeTab } = useResume();

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Top Header */}
      <DiagnosticHeader />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'scanner' && <ScannerStation />}
        {activeTab === 'diagnostic' && <DiagnosticMap />}
        {activeTab === 'jobmatch' && <JobMatchPanel />}
        {activeTab === 'rewriter' && <ImpactRewriterTool />}
        {activeTab === 'compare' && <VersionComparer />}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-5 px-6 text-center font-sans text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="font-medium text-zinc-400">ResumeLens AI – Intelligent Career Diagnostic Engine</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-mono text-zinc-400">SYSTEM ONLINE</span>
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
