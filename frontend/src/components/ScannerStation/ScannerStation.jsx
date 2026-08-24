import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { uploadResumeFile } from '../../services/api';
import { ScanningBeam } from './ScanningBeam';
import { ScanningStageList } from './ScanningStageList';
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  AlertCircle,
  Type,
  ArrowRight
} from 'lucide-react';

export const ScannerStation = () => {
  const { 
    triggerDiagnosticScan, 
    loadDemoResume, 
    isScanning, 
    scanStageIndex, 
    SCAN_STAGES,
    errorMsg,
    setErrorMsg 
  } = useResume();

  const [dragActive, setDragActive] = useState(false);
  const [pastedText, setPastedText] = useState('');
  const [inputMode, setInputMode] = useState('file');

  const handleFileUpload = async (file) => {
    if (!file) return;
    const name = file.name.toLowerCase();
    if (!name.endsWith('.pdf') && !name.endsWith('.docx') && !name.endsWith('.txt')) {
      setErrorMsg("Supported file formats are PDF, DOCX, and TXT.");
      return;
    }
    setErrorMsg(null);
    try {
      const uploadRes = await uploadResumeFile(file);
      await triggerDiagnosticScan(uploadRes.extracted_text, uploadRes.file_name);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.detail || "Failed to process resume file.");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleTextSubmit = () => {
    if (!pastedText || pastedText.trim().length < 20) {
      setErrorMsg("Please paste at least 20 characters of resume text.");
      return;
    }
    triggerDiagnosticScan(pastedText, "Pasted_Resume_Text.txt");
  };

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      
      {/* Editorial Hero */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full text-xs font-mono font-bold bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 uppercase tracking-widest">
          <Layers className="w-3.5 h-3.5" />
          <span>Diagnostic Scanner Station</span>
        </div>
        
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-sans text-gradient-mono">
          See what your resume is <span className="underline decoration-zinc-500 underline-offset-8">really saying.</span>
        </h1>
        
        <p className="text-zinc-500 dark:text-zinc-400 text-base max-w-xl mx-auto font-sans leading-relaxed">
          Intelligent ATS alignment, skill signal heatmaps, and impact scores in a clean B&W editorial workspace.
        </p>
      </div>

      {/* Mode Selector Pill */}
      <div className="flex justify-center mb-8">
        <div className="bg-zinc-100 dark:bg-obsidian-900 border border-zinc-200 dark:border-zinc-800 rounded-full p-1.5 flex space-x-2 text-xs font-semibold">
          <button
            onClick={() => setInputMode('file')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full transition-all ${
              inputMode === 'file'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Document</span>
          </button>
          <button
            onClick={() => setInputMode('text')}
            className={`flex items-center gap-2 px-5 py-2 rounded-full transition-all ${
              inputMode === 'text'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-md'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <Type className="w-4 h-4" />
            <span>Paste Raw Text</span>
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {errorMsg && (
        <div className="mb-6 p-4 rounded-2xl bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-mono flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Glass Card Workspace */}
      <div className="glass-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        
        {isScanning ? (
          <div className="py-12 text-center space-y-8 relative">
            <ScanningBeam />
            
            {/* Document Silhouette Wireframe */}
            <div className="w-44 h-60 mx-auto border-2 border-zinc-400 dark:border-zinc-600 rounded-2xl bg-zinc-900/90 dark:bg-zinc-950 p-4 relative flex flex-col justify-between shadow-silver-glow">
              <div className="space-y-2 opacity-60">
                <div className="h-3 bg-zinc-100 rounded w-3/4"></div>
                <div className="h-2 bg-zinc-600 rounded w-1/2"></div>
                <div className="h-2 bg-zinc-600 rounded w-full"></div>
                <div className="h-2 bg-zinc-600 rounded w-5/6"></div>
              </div>
              <div className="space-y-2 opacity-60">
                <div className="h-2.5 bg-zinc-300 rounded w-2/3"></div>
                <div className="h-2 bg-zinc-600 rounded w-full"></div>
              </div>
              
              <div className="absolute top-3 right-3 font-mono text-[10px] text-zinc-100 font-bold animate-pulse">
                DECODING
              </div>
            </div>

            {/* Stage Progress List */}
            <ScanningStageList stages={SCAN_STAGES} currentStageIndex={scanStageIndex} />
          </div>
        ) : inputMode === 'file' ? (
          /* File Dropzone */
          <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-10 sm:p-16 text-center transition-all duration-300 relative group cursor-pointer ${
              dragActive
                ? 'border-zinc-900 dark:border-zinc-100 bg-zinc-200/50 dark:bg-zinc-800/50'
                : 'border-zinc-300 dark:border-zinc-800 hover:border-zinc-500 dark:hover:border-zinc-600'
            }`}
          >
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
              <UploadCloud className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-1 font-sans">
              Drag & Drop your resume here
            </h3>
            
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
              Supports <span className="font-bold text-zinc-900 dark:text-zinc-100">PDF</span> or <span className="font-bold text-zinc-900 dark:text-zinc-100">DOCX</span> files
            </p>

            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-bold hover:opacity-90 transition-all shadow-md">
              <FileText className="w-4 h-4" />
              <span>Browse Local File</span>
            </div>
          </div>
        ) : (
          /* Raw Text Paste */
          <div className="space-y-4">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Paste your raw resume text:
            </label>
            <textarea
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste full resume text here (Contact info, Summary, Work Experience, Technical Skills, Education...)"
              className="w-full h-64 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-100 font-mono"
            />
            <div className="flex justify-end">
              <button
                onClick={handleTextSubmit}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-bold text-xs hover:opacity-90 transition-all shadow-md"
              >
                <span>Decode Resume Content</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Footer Features & Demo Button */}
        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400 font-medium">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" /> PDF & DOCX Parser</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-zinc-900 dark:text-zinc-100" /> 100% Local & Secure</span>
          </div>

          <button
            onClick={loadDemoResume}
            disabled={isScanning}
            className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 hover:underline font-bold transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Try Demo Resume (1-Click)</span>
          </button>
        </div>

      </div>

    </div>
  );
};
