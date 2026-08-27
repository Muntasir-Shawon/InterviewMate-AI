"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { analyzeCV } from "../../lib/api";
import { CVAnalysisResult } from "../../lib/types";
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  Target, 
  ArrowRight, 
  TrendingUp, 
  Layers, 
  BookOpen, 
  FileCheck,
  RotateCcw,
  Zap
} from "lucide-react";

export default function UploadCVPage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [rawText, setRawText] = useState("");
  const [inputType, setInputType] = useState<"file" | "text">("file");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CVAnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (inputType === "file" && !file) return;
    if (inputType === "text" && !rawText.trim()) return;

    setLoading(true);
    try {
      const data = await analyzeCV(file || undefined, rawText || undefined);
      setResult(data);
    } catch (error) {
      console.error("CV Analysis Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const startTailoredInterview = () => {
    if (!result) return;
    const targetRole = encodeURIComponent(result.detected_role || "Software Engineer");
    const cvSnippet = encodeURIComponent(
      `Detected Role: ${result.detected_role}. Key Strengths: ${result.strengths.slice(0, 2).join(", ")}. Missing Skills to test: ${result.missing_skills.join(", ")}`
    );
    router.push(`/interview?role=${targetRole}&cv=${cvSnippet}`);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400 border-emerald-500/40 bg-emerald-500/10";
    if (score >= 70) return "text-blue-400 border-blue-500/40 bg-blue-500/10";
    if (score >= 55) return "text-amber-400 border-amber-500/40 bg-amber-500/10";
    return "text-rose-400 border-rose-500/40 bg-rose-500/10";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-4">
            <FileText className="h-3.5 w-3.5" />
            <span>AI ATS Resume Audit & Interview Generator</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Analyze Your CV & Generate{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Custom Mock Interviews
            </span>
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Upload your resume to get ATS compatibility scoring, skill-gap analysis, 
            and jump straight into an AI interview tailored directly to your projects.
          </p>
        </div>

        {!result ? (
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
            {/* Input Mode Switcher */}
            <div className="flex items-center gap-2 p-1 bg-slate-950 border border-slate-800 rounded-xl w-fit mb-6">
              <button
                onClick={() => setInputType("file")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  inputType === "file"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Upload PDF / Document
              </button>
              <button
                onClick={() => setInputType("text")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  inputType === "text"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Paste Resume Text
              </button>
            </div>

            {inputType === "file" ? (
              <div className="border-2 border-dashed border-slate-700 hover:border-cyan-400 rounded-2xl p-8 sm:p-12 text-center transition-all bg-slate-950/50">
                <input
                  type="file"
                  id="cv-upload"
                  accept=".pdf,.txt,.doc,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label
                  htmlFor="cv-upload"
                  className="cursor-pointer flex flex-col items-center justify-center space-y-3"
                >
                  <div className="h-16 w-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <UploadCloud className="h-8 w-8 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-base font-semibold text-white block">
                      {file ? file.name : "Click to upload resume or drag and drop"}
                    </span>
                    <span className="text-xs text-slate-400 mt-1 block">
                      Supports PDF, DOCX, TXT (Max 10MB)
                    </span>
                  </div>
                </label>
              </div>
            ) : (
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Paste Resume or LinkedIn Summary:
                </label>
                <textarea
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Paste your resume contents, technical skills, projects, and work experience here..."
                  rows={8}
                  className="w-full p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading || (inputType === "file" ? !file : !rawText.trim())}
              className="mt-6 w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Sparkles className="h-4 w-4 animate-spin" />
                  <span>Analyzing Resume with AI ATS Engine...</span>
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 fill-white" />
                  <span>Analyze CV & Generate Insights</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* ================= ANALYSIS RESULTS VIEW ================= */
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Top Score Banner */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              
              <div className="flex items-center gap-6">
                <div className={`h-24 w-24 rounded-2xl border-2 flex flex-col items-center justify-center ${getScoreColor(result.ats_score)}`}>
                  <span className="text-3xl font-extrabold">{result.ats_score}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider">ATS Score</span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold text-white">
                      {result.detected_role || "Software Engineer"}
                    </h2>
                    {result.experience_level && (
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 border border-blue-500/30">
                        {result.experience_level}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 max-w-xl mt-1.5 leading-relaxed">
                    {result.summary}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={startTailoredInterview}
                className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                <Sparkles className="h-4 w-4" />
                <span>Practice Tailored Interview</span>
                <ArrowRight className="h-4 w-4" />
              </button>

            </div>

            {/* Strengths & Missing Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-emerald-950/20 border border-emerald-800/40">
                <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-4 w-4" />
                  Key Strengths Detected
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {result.strengths.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-amber-950/20 border border-amber-800/40">
                <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-4">
                  <AlertTriangle className="h-4 w-4" />
                  Missing Skills & Industry Gaps
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {result.missing_skills.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bullet Suggestions (Google X-Y-Z formula) */}
            {result.bullet_suggestions && result.bullet_suggestions.length > 0 && (
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2 mb-3">
                  <TrendingUp className="h-4 w-4" />
                  Impact Metric Recommendations (Google X-Y-Z Formula)
                </h3>
                <div className="space-y-3">
                  {result.bullet_suggestions.map((sug, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                      {sug}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Interview Topics */}
            {result.recommended_interview_topics && (
              <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                    Topics Prepared For Your Next Mock Interview
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {result.recommended_interview_topics.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-blue-500/10 text-cyan-300 border border-blue-500/20 text-xs font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setResult(null);
                      setFile(null);
                      setRawText("");
                    }}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Upload Another CV</span>
                  </button>

                  <button
                    onClick={startTailoredInterview}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-1.5"
                  >
                    <span>Start Practice</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
