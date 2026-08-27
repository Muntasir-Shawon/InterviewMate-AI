"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { 
  Trophy, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  Download, 
  Copy, 
  Check, 
  RotateCcw, 
  X, 
  TrendingUp, 
  Layers, 
  Award,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { EvaluationResult, InterviewConfig } from "../lib/types";

interface EvaluationModalProps {
  isOpen: boolean;
  onClose: () => void;
  evaluation: EvaluationResult | null;
  config: InterviewConfig;
  onRestart: () => void;
}

export function EvaluationModal({
  isOpen,
  onClose,
  evaluation,
  config,
  onRestart,
}: EvaluationModalProps) {
  const [copied, setCopied] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState<number | null>(1);

  useEffect(() => {
    if (isOpen && evaluation) {
      if (evaluation.overall_score >= 75) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  }, [isOpen, evaluation]);

  if (!isOpen || !evaluation) return null;

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
    if (score >= 70) return "text-blue-400 border-blue-500/30 bg-blue-500/10";
    if (score >= 55) return "text-amber-400 border-amber-500/30 bg-amber-500/10";
    return "text-rose-400 border-rose-500/30 bg-rose-500/10";
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 85) return "bg-gradient-to-r from-emerald-500 to-teal-400";
    if (score >= 70) return "bg-gradient-to-r from-blue-500 to-cyan-400";
    if (score >= 55) return "bg-gradient-to-r from-amber-500 to-yellow-400";
    return "bg-gradient-to-r from-rose-500 to-pink-400";
  };

  const copyReport = () => {
    const reportText = `
=== InterviewMate AI Performance Report ===
Role: ${config.role} (${config.level})
Overall Score: ${evaluation.overall_score}/100 (Grade: ${evaluation.grade})
Readiness Status: ${evaluation.readiness_status}

Summary:
${evaluation.summary}

Scores Breakdown:
- Technical Accuracy: ${evaluation.scores_breakdown.technical_accuracy}/100
- Problem Solving: ${evaluation.scores_breakdown.problem_solving}/100
- Communication: ${evaluation.scores_breakdown.communication}/100
- Confidence & Structure: ${evaluation.scores_breakdown.confidence_structure}/100

Key Strengths:
${evaluation.strengths.map(s => `- ${s}`).join("\n")}

Areas for Improvement:
${evaluation.areas_for_improvement.map(a => `- ${a}`).join("\n")}

Recommended Topics:
${evaluation.recommended_topics.map(t => `- ${t}`).join("\n")}
    `.trim();

    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadReport = () => {
    const reportContent = `
# 🎯 InterviewMate AI - Performance Evaluation Report
**Role:** ${config.role}  
**Level:** ${config.level}  
**Date:** ${new Date().toLocaleDateString()}  
**Overall Score:** ${evaluation.overall_score}/100  
**Grade:** ${evaluation.grade}  
**Status:** ${evaluation.readiness_status}  

---

## 📌 Executive Summary
${evaluation.summary}

## 📊 Score Breakdown
| Competency | Score |
| :--- | :--- |
| **Technical Accuracy** | ${evaluation.scores_breakdown.technical_accuracy}/100 |
| **Problem Solving & Scenarios** | ${evaluation.scores_breakdown.problem_solving}/100 |
| **Communication & Clarity** | ${evaluation.scores_breakdown.communication}/100 |
| **Confidence & Structure** | ${evaluation.scores_breakdown.confidence_structure}/100 |

## 🌟 Key Strengths
${evaluation.strengths.map(s => `- ${s}`).join("\n")}

## ⚠️ Areas for Improvement
${evaluation.areas_for_improvement.map(a => `- ${a}`).join("\n")}

## 📚 Recommended Topics to Review
${evaluation.recommended_topics.map(t => `- ${t}`).join("\n")}

---

## 📝 Question-by-Question Deep Dive
${evaluation.question_evaluations.map(q => `
### Question ${q.question_number} (Score: ${q.score}/100)
**Question:** ${q.question}  
**Your Answer:** ${q.candidate_answer}  
**Feedback:** ${q.feedback}  
**Ideal Answer:** ${q.ideal_answer}  
`).join("\n")}
    `.trim();

    const blob = new Blob([reportContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `InterviewMate-${config.role.replace(/\s+/g, "_")}-Evaluation.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-white">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-[2px] shadow-lg shadow-blue-500/20">
              <div className="h-full w-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Trophy className="h-6 w-6 text-cyan-400" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Interview Performance Scorecard
              </h2>
              <p className="text-sm text-slate-400">
                {config.role} • {config.level} • {config.language}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Overall Score & Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
          
          {/* Main Score Gauge */}
          <div className="flex flex-col items-center justify-center p-6 rounded-xl bg-gradient-to-b from-slate-950 to-slate-900 border border-slate-800 text-center">
            <div className="relative flex items-center justify-center mb-3">
              <div className="h-28 w-28 rounded-full border-4 border-slate-800 flex items-center justify-center">
                <span className="text-4xl font-extrabold text-white">
                  {evaluation.overall_score}
                </span>
                <span className="text-xs text-slate-400 font-semibold absolute bottom-5">/100</span>
              </div>
            </div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm text-slate-400">Grade:</span>
              <span className={`px-2 py-0.5 rounded font-bold text-sm border ${getScoreColor(evaluation.overall_score)}`}>
                {evaluation.grade}
              </span>
            </div>
            <span className="text-xs font-medium text-cyan-400 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 mt-2">
              {evaluation.readiness_status}
            </span>
          </div>

          {/* Breakdown Bars */}
          <div className="md:col-span-2 p-6 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-300 mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-cyan-400" />
                Competency Breakdown
              </h3>
              
              <div className="space-y-3.5">
                {[
                  { label: "Technical Accuracy", score: evaluation.scores_breakdown.technical_accuracy },
                  { label: "Problem Solving & Scenarios", score: evaluation.scores_breakdown.problem_solving },
                  { label: "Communication & Articulation", score: evaluation.scores_breakdown.communication },
                  { label: "Confidence & Answer Structure", score: evaluation.scores_breakdown.confidence_structure },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-xs font-medium mb-1">
                      <span className="text-slate-300">{item.label}</span>
                      <span className="text-cyan-400 font-bold">{item.score}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${getScoreBarColor(item.score)}`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 italic mt-4 pt-3 border-t border-slate-800/80">
              {evaluation.summary}
            </p>
          </div>

        </div>

        {/* Strengths & Improvements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-800/40">
            <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-3">
              <CheckCircle2 className="h-4 w-4" />
              Key Strengths Identified
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {evaluation.strengths.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-xl bg-amber-950/20 border border-amber-800/40">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
              <AlertTriangle className="h-4 w-4" />
              Areas for Improvement
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {evaluation.areas_for_improvement.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Question-by-Question Deep Dive Accordion */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-slate-200 mb-3 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-cyan-400" />
            Detailed Question Review & Model Answers
          </h3>

          <div className="space-y-3">
            {evaluation.question_evaluations.map((q) => {
              const isExpanded = expandedQuestion === q.question_number;
              return (
                <div
                  key={q.question_number}
                  className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedQuestion(isExpanded ? null : q.question_number)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-900/60 transition-colors"
                  >
                    <div className="flex items-center gap-3 pr-4">
                      <span className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold flex items-center justify-center border border-blue-500/30">
                        {q.question_number}
                      </span>
                      <span className="text-sm font-medium text-slate-200 line-clamp-1">
                        {q.question}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className={`text-xs px-2 py-0.5 rounded font-bold border ${getScoreColor(q.score)}`}>
                        {q.score}%
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="p-4 pt-0 border-t border-slate-800/60 space-y-3 text-xs">
                      <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                        <span className="font-semibold text-slate-400 block mb-1">Your Answer:</span>
                        <p className="text-slate-200">{q.candidate_answer}</p>
                      </div>

                      <div className="bg-blue-950/20 p-3 rounded-lg border border-blue-800/30">
                        <span className="font-semibold text-cyan-400 block mb-1">Interviewer Feedback:</span>
                        <p className="text-slate-300">{q.feedback}</p>
                      </div>

                      <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-800/30">
                        <span className="font-semibold text-emerald-400 block mb-1">Ideal Model Response:</span>
                        <p className="text-slate-300">{q.ideal_answer}</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended Topics */}
        {evaluation.recommended_topics && evaluation.recommended_topics.length > 0 && (
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 mb-6">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Recommended Study Topics
            </h4>
            <div className="flex flex-wrap gap-2">
              {evaluation.recommended_topics.map((topic, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-md bg-blue-500/10 text-cyan-300 border border-blue-500/20 text-xs font-medium"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Actions Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-2">
            <button
              onClick={copyReport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied!" : "Copy Report"}</span>
            </button>

            <button
              onClick={downloadReport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download Markdown</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20 transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Practice Another Session</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
