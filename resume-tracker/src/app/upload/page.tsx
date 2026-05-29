'use client';

import { useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  FileText, Upload, Sparkles, X, File, CheckCircle2,
  Loader2, ArrowRight, ArrowLeft, AlertCircle,
} from 'lucide-react';
import StepIndicator from '@/components/StepIndicator';
import FileUploadZone from '@/components/FileUpload';

const steps = [
  { title: 'Job Description', description: 'Enter or upload the JD' },
  { title: 'Upload Resumes', description: 'Add candidate resumes' },
  { title: 'Analyze', description: 'Review and start analysis' },
];

type AnalysisStage = 'idle' | 'saving-jd' | 'uploading-resumes' | 'analyzing' | 'done';

export default function UploadPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  // Step 1 state
  const [jdTitle, setJdTitle] = useState('');
  const [jdContent, setJdContent] = useState('');
  const [jdFile, setJdFile] = useState<File | null>(null);

  // Step 2 state
  const [resumeFiles, setResumeFiles] = useState<File[]>([]);

  // Step 3 state
  const [analysisStage, setAnalysisStage] = useState<AnalysisStage>('idle');
  const [error, setError] = useState('');

  const handleJdFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setJdFile(file);
      setJdContent('');
    }
  }, []);

  const handleResumesSelected = useCallback((files: File[]) => {
    setResumeFiles((prev) => {
      const existingNames = new Set(prev.map(f => f.name));
      const newFiles = files.filter(f => !existingNames.has(f.name));
      return [...prev, ...newFiles];
    });
  }, []);

  const removeResume = (index: number) => {
    setResumeFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const canProceedStep0 = jdTitle.trim() && (jdContent.trim() || jdFile);
  const canProceedStep1 = resumeFiles.length > 0;

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleAnalyze = async () => {
    setError('');
    try {
      // Stage 1: Save JD
      setAnalysisStage('saving-jd');
      const jdFormData = new FormData();
      jdFormData.append('title', jdTitle);
      if (jdFile) {
        jdFormData.append('file', jdFile);
      } else {
        jdFormData.append('content', jdContent);
      }

      const jdRes = await fetch('/api/job-descriptions', { method: 'POST', body: jdFormData });
      if (!jdRes.ok) throw new Error('Failed to save job description');
      const jd = await jdRes.json();

      // Stage 2: Upload resumes
      setAnalysisStage('uploading-resumes');
      const resumeFormData = new FormData();
      resumeFormData.append('jobDescriptionId', jd.id);
      resumeFiles.forEach((file) => {
        resumeFormData.append('files', file);
      });

      const resumeRes = await fetch('/api/resumes', { method: 'POST', body: resumeFormData });
      if (!resumeRes.ok) throw new Error('Failed to upload resumes');

      // Stage 3: Analyze
      setAnalysisStage('analyzing');
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescriptionId: jd.id }),
      });
      if (!analyzeRes.ok) throw new Error('Failed to analyze resumes');

      setAnalysisStage('done');
      setTimeout(() => {
        router.push(`/dashboard?jdId=${jd.id}`);
      }, 800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setAnalysisStage('idle');
    }
  };

  const stageLabels: Record<AnalysisStage, string> = {
    idle: '',
    'saving-jd': 'Saving job description...',
    'uploading-resumes': 'Uploading & parsing resumes...',
    analyzing: 'Running AI analysis...',
    done: 'Analysis complete! Redirecting...',
  };

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div className="orb w-[400px] h-[400px] bg-brand-600 top-[10%] right-[-100px]" />
      <div className="orb w-[300px] h-[300px] bg-purple-600 bottom-[10%] left-[-100px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="gradient-text">Screen Candidates</span>
          </h1>
          <p className="text-surface-400 text-lg">
            Upload your job description and resumes to get started
          </p>
        </div>

        {/* Step Indicator */}
        <div className="mb-10">
          <StepIndicator currentStep={currentStep} steps={steps} />
        </div>

        {/* Step Content */}
        <div className="glass-card p-6 sm:p-8">
          {/* ===== STEP 0: JOB DESCRIPTION ===== */}
          {currentStep === 0 && (
            <div className="animate-fade-in space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Job Description</h2>
                  <p className="text-sm text-surface-400">Enter the role details or upload a JD document</p>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">
                  Job Title <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={jdTitle}
                  onChange={(e) => setJdTitle(e.target.value)}
                  placeholder="e.g., Senior Full-Stack Developer"
                  className="input-field"
                />
              </div>

              {/* JD Content or File */}
              <div>
                <label className="block text-sm font-medium text-surface-300 mb-2">
                  Job Description <span className="text-rose-400">*</span>
                </label>

                {jdFile ? (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-800/60 border border-surface-600">
                    <File className="h-8 w-8 text-brand-400" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{jdFile.name}</p>
                      <p className="text-xs text-surface-400">{formatFileSize(jdFile.size)}</p>
                    </div>
                    <button
                      onClick={() => setJdFile(null)}
                      className="p-1.5 rounded-lg text-surface-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <textarea
                      value={jdContent}
                      onChange={(e) => setJdContent(e.target.value)}
                      placeholder="Paste the full job description here including required skills, experience, education requirements..."
                      rows={8}
                      className="input-field resize-none"
                    />
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-px flex-1 bg-surface-700" />
                      <span className="text-xs text-surface-500 uppercase tracking-wider">or</span>
                      <div className="h-px flex-1 bg-surface-700" />
                    </div>
                    <label className="mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-surface-600 text-surface-400 hover:border-brand-500/50 hover:text-brand-400 cursor-pointer transition-all duration-200">
                      <Upload className="h-4 w-4" />
                      <span className="text-sm font-medium">Upload JD Document</span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={handleJdFileUpload}
                        className="hidden"
                      />
                    </label>
                  </>
                )}
              </div>

              {/* Next button */}
              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  disabled={!canProceedStep0}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Next: Upload Resumes
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ===== STEP 1: UPLOAD RESUMES ===== */}
          {currentStep === 1 && (
            <div className="animate-fade-in space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Upload className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Upload Resumes</h2>
                  <p className="text-sm text-surface-400">Add candidate resumes in PDF, DOC, or DOCX format</p>
                </div>
              </div>

              <FileUploadZone
                onFilesSelected={handleResumesSelected}
                acceptedTypes=".pdf,.doc,.docx"
                maxFiles={100}
              />

              {/* Uploaded files list */}
              {resumeFiles.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-surface-300 mb-3">
                    {resumeFiles.length} resume{resumeFiles.length > 1 ? 's' : ''} ready
                  </p>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {resumeFiles.map((file, i) => (
                      <div
                        key={`${file.name}-${i}`}
                        className="flex items-center gap-3 p-3 rounded-xl bg-surface-800/40 border border-surface-700/30"
                      >
                        <File className="h-5 w-5 text-brand-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white truncate">{file.name}</p>
                          <p className="text-xs text-surface-500">{formatFileSize(file.size)}</p>
                        </div>
                        <button
                          onClick={() => removeResume(i)}
                          className="p-1 rounded-lg text-surface-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-2">
                <button onClick={() => setCurrentStep(0)} className="btn-secondary inline-flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  onClick={() => setCurrentStep(2)}
                  disabled={!canProceedStep1}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Next: Review
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ===== STEP 2: ANALYZE ===== */}
          {currentStep === 2 && (
            <div className="animate-fade-in space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Review & Analyze</h2>
                  <p className="text-sm text-surface-400">Confirm details and start screening</p>
                </div>
              </div>

              {/* Summary cards */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-800/40 border border-surface-700/30">
                  <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">Job Title</p>
                  <p className="text-white font-semibold">{jdTitle}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-800/40 border border-surface-700/30">
                  <p className="text-xs text-surface-400 uppercase tracking-wider mb-1">Resumes</p>
                  <p className="text-white font-semibold">{resumeFiles.length} file{resumeFiles.length > 1 ? 's' : ''}</p>
                </div>
              </div>

              {jdContent && (
                <div className="p-4 rounded-xl bg-surface-800/40 border border-surface-700/30">
                  <p className="text-xs text-surface-400 uppercase tracking-wider mb-2">JD Preview</p>
                  <p className="text-sm text-surface-300 line-clamp-4 whitespace-pre-wrap">{jdContent}</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
                  <AlertCircle className="h-5 w-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-rose-300">Analysis Failed</p>
                    <p className="text-sm text-rose-400/80 mt-0.5">{error}</p>
                  </div>
                </div>
              )}

              {/* Analysis Progress */}
              {analysisStage !== 'idle' && (
                <div className="p-5 rounded-xl bg-surface-800/60 border border-brand-500/20 space-y-3">
                  <div className="flex items-center gap-3">
                    {analysisStage === 'done' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    ) : (
                      <Loader2 className="h-5 w-5 text-brand-400 animate-spin" />
                    )}
                    <span className="text-sm font-medium text-white">{stageLabels[analysisStage]}</span>
                  </div>

                  {/* Progress steps */}
                  <div className="space-y-2">
                    {(['saving-jd', 'uploading-resumes', 'analyzing'] as AnalysisStage[]).map((stage, i) => {
                      const stages: AnalysisStage[] = ['saving-jd', 'uploading-resumes', 'analyzing', 'done'];
                      const currentIdx = stages.indexOf(analysisStage);
                      const stageIdx = i;
                      const isDone = currentIdx > stageIdx;
                      const isCurrent = currentIdx === stageIdx;

                      return (
                        <div key={stage} className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full ${isDone ? 'bg-emerald-400' : isCurrent ? 'bg-brand-400 animate-pulse' : 'bg-surface-600'}`} />
                          <span className={`text-xs ${isDone ? 'text-emerald-400' : isCurrent ? 'text-brand-300' : 'text-surface-500'}`}>
                            {stageLabels[stage]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-2">
                <button
                  onClick={() => setCurrentStep(1)}
                  disabled={analysisStage !== 'idle'}
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={analysisStage !== 'idle'}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  {analysisStage === 'idle' ? (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Start Analysis
                    </>
                  ) : (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
