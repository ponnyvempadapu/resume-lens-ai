import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeResume, fetchDemoData, matchJobDescription } from '../services/api';

const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const [currentResume, setCurrentResume] = useState(null);
  const [analysisData, setAnalysisData] = useState(null);
  const [activeTab, setActiveTab] = useState('scanner'); // scanner, diagnostic, jobmatch, rewriter, compare
  const [isScanning, setIsScanning] = useState(false);
  const [scanStageIndex, setScanStageIndex] = useState(0);
  const [jobMatchData, setJobMatchData] = useState(null);
  const [comparisonData, setComparisonData] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  // Light / Dark Mode state management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('resumelens_theme') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('resumelens_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const SCAN_STAGES = [
    "Document Detected",
    "Extracting Content & Syntax",
    "Identifying Technical Skills",
    "Checking ATS Structure Rules",
    "Comparing Keyword Density",
    "Generating Career Insights"
  ];

  const triggerDiagnosticScan = async (resumeText, fileName = "Resume.pdf") => {
    setIsScanning(true);
    setScanStageIndex(0);
    setErrorMsg(null);

    // Simulate animated scanning stage progression
    for (let i = 0; i < SCAN_STAGES.length; i++) {
      setScanStageIndex(i);
      await new Promise(res => setTimeout(res, 400));
    }

    try {
      const data = await analyzeResume(resumeText, fileName);
      setAnalysisData(data);
      setCurrentResume({
        text: resumeText,
        fileName: fileName,
        wordCount: data.word_count,
        pageCount: data.page_count
      });
      setIsScanning(false);
      setActiveTab('diagnostic');
    } catch (err) {
      console.error("Diagnostic scan error:", err);
      setErrorMsg("Failed to complete diagnostic scan. Please check backend connection.");
      setIsScanning(false);
    }
  };

  const loadDemoResume = async () => {
    setIsScanning(true);
    setErrorMsg(null);
    try {
      const demoRes = await fetchDemoData();
      const demoText = demoRes.demo_resume.extracted_text;
      const demoName = demoRes.demo_resume.file_name;
      
      await triggerDiagnosticScan(demoText, demoName);
    } catch (err) {
      console.error("Demo load error:", err);
      setErrorMsg("Could not load demo sample.");
      setIsScanning(false);
    }
  };

  return (
    <ResumeContext.Provider value={{
      currentResume,
      setCurrentResume,
      analysisData,
      setAnalysisData,
      activeTab,
      setActiveTab,
      isScanning,
      scanStageIndex,
      SCAN_STAGES,
      jobMatchData,
      setJobMatchData,
      comparisonData,
      setComparisonData,
      triggerDiagnosticScan,
      loadDemoResume,
      errorMsg,
      setErrorMsg,
      theme,
      toggleTheme
    }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
