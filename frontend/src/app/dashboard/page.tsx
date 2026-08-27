"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SavedInterviewSession } from "../../lib/types";
import { EvaluationModal } from "../../components/EvaluationModal";
import { 
  Trophy, 
  TrendingUp, 
  Calendar, 
  Clock, 
  Award, 
  Mic, 
  Send, 
  ArrowRight, 
  RotateCcw, 
  Trash2, 
  CheckCircle2, 
  Sparkles,
  LayoutDashboard,
  ExternalLink
} from "lucide-react";

export default function DashboardPage() {
  const [sessions, setSessions] = useState<SavedInterviewSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<SavedInterviewSession | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("interviewmate_sessions");
      if (stored) {
        try {
          setSessions(JSON.parse(stored));
        } catch (e) {
          console.error("Error parsing stored sessions:", e);
        }
      }
    }
  }, []);

  const clearHistory = () => {
    if (confirm("Are you sure you want to clear your interview practice history?")) {
      localStorage.removeItem("interviewmate_sessions");
      setSessions([]);
    }
  };

  const calculateStats = () => {
    if (sessions.length === 0) {
      return { total: 0, avgScore: 0, bestScore: 0, readiness: "Not Started" };
    }
    const total = sessions.length;
    const avgScore = Math.round(sessions.reduce((acc, s) => acc + s.overallScore, 0) / total);
    const bestScore = Math.max(...sessions.map(s => s.overallScore));
    const readiness = avgScore >= 80 ? "Interview Ready" : avgScore >= 65 ? "Nearly Ready" : "In Training";
    return { total, avgScore, bestScore, readiness };
  };

  const stats = calculateStats();

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-emerald-400 border-emerald-500/30 bg-emerald-500/10";
    if (score >= 70) return "text-blue-400 border-blue-500/30 bg-blue-500/10";
    if (score >= 55) return "text-amber-400 border-amber-500/30 bg-amber-500/10";
    return "text-rose-400 border-rose-500/30 bg-rose-500/10";
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-2">
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Performance Analytics</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Candidate Practice Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Track your interview readiness, score trends, and past evaluation breakdowns.
            </p>
          </div>

          <Link
            href="/interview"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/20 transition-all self-start sm:self-auto"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <span>New Mock Interview</span>
          </Link>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">Total Mock Sessions</span>
              <Award className="h-4 w-4 text-blue-400" />
            </div>
            <span className="text-3xl font-extrabold text-white">{stats.total}</span>
            <span className="text-[11px] text-slate-500 block mt-1">Interviews completed</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">Average Performance</span>
              <TrendingUp className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">{stats.avgScore}</span>
              <span className="text-xs text-slate-500">/100</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">Overall candidate benchmark</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">Personal Best Score</span>
              <Trophy className="h-4 w-4 text-amber-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-white">{stats.bestScore}</span>
              <span className="text-xs text-slate-500">/100</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">Highest recorded score</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-400">Hiring Readiness</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>
            <span className="text-xl font-bold text-cyan-400 block">{stats.readiness}</span>
            <span className="text-[11px] text-slate-500 block mt-1">Based on recent evaluations</span>
          </div>

        </div>

        {/* Past Sessions List */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                Recent Practice Sessions
              </h2>
              <p className="text-xs text-slate-400">
                Click any interview to review your complete score breakdown and model answers.
              </p>
            </div>

            {sessions.length > 0 && (
              <button
                onClick={clearHistory}
                className="inline-flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Clear History</span>
              </button>
            )}
          </div>

          {sessions.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="h-16 w-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto text-slate-500">
                <Clock className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">No Mock Interviews Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                  Start your first interview session to unlock comprehensive score breakdowns and actionable feedback!
                </p>
              </div>
              <Link
                href="/interview"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-600/20"
              >
                <Sparkles className="h-4 w-4" />
                <span>Start Your First Interview</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  onClick={() => {
                    setSelectedSession(session);
                    setShowModal(true);
                  }}
                  className="p-5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 hover:bg-slate-900/60 transition-all cursor-pointer flex flex-col justify-between group shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
                          {session.role}
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">
                          {session.level} • {session.language}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`text-xs px-2.5 py-1 rounded-lg font-bold border ${getScoreColor(session.overallScore)}`}>
                          {session.overallScore}/100 ({session.grade})
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-2 italic">
                      "{session.summary}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-4 mt-4 border-t border-slate-800/80">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(session.date).toLocaleDateString()}
                    </span>

                    <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-1 font-semibold">
                      <span>View Scorecard</span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Review Modal */}
      {selectedSession && (
        <EvaluationModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          evaluation={selectedSession.evaluation}
          config={{
            role: selectedSession.role,
            category: "General",
            level: selectedSession.level as any,
            language: selectedSession.language as any,
            mode: selectedSession.mode,
            questionCount: selectedSession.questionCount,
          }}
          onRestart={() => {
            setShowModal(false);
          }}
        />
      )}

    </div>
  );
}
