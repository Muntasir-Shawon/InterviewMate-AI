"use client";

import React from "react";
import Link from "next/link";
import { 
  Bot, 
  Mic, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Brain, 
  Award,
  ChevronRight,
  Globe,
  Star,
  Users
} from "lucide-react";
import { JOB_CATEGORIES } from "../lib/types";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-cyan-400 text-xs font-semibold mb-8 shadow-inner">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>AI-Powered Technical & Behavioral Mock Interviews</span>
            <span className="text-slate-600">•</span>
            <span className="text-slate-300">Bangla + English</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            Ace Your Next Tech Interview with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">
              Interactive AI
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-xl max-w-2xl mx-auto mt-6 leading-relaxed">
            Practice realistic interviews in <strong>Voice</strong> or <strong>Chat</strong> mode. 
            Receive real-time coaching feedback, ATS resume analysis, and tailored question progression for top tech roles.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="/interview"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base shadow-2xl shadow-blue-600/30 flex items-center justify-center gap-2.5 transition-all hover:scale-105 active:scale-95"
            >
              <Mic className="h-5 w-5" />
              <span>Start Mock Interview</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/upload-cv"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 text-slate-200 font-semibold text-base transition-all hover:border-slate-700 flex items-center justify-center gap-2"
            >
              <FileText className="h-5 w-5 text-cyan-400" />
              <span>Upload CV & Tailor Interview</span>
            </Link>
          </div>

          {/* Key Trust Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16 pt-12 border-t border-slate-800/80 text-left">
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
              <span className="text-2xl font-black text-white block">10+</span>
              <span className="text-xs text-slate-400">Tech Domains & Roles</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
              <span className="text-2xl font-black text-cyan-400 block">Voice + Chat</span>
              <span className="text-xs text-slate-400">Zero-Latency Speech AI</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
              <span className="text-2xl font-black text-white block">ATS Audit</span>
              <span className="text-xs text-slate-400">Resume & Skill Gap Score</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60">
              <span className="text-2xl font-black text-emerald-400 block">EN + BN</span>
              <span className="text-xs text-slate-400">Bilingual Practice</span>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Role Quick-Launch */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                Targeted Interview Prep
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Choose Your Target Career Role
              </h2>
            </div>
            <Link
              href="/interview"
              className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 self-start md:self-auto"
            >
              <span>Explore all categories</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {JOB_CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/interview?role=${encodeURIComponent(cat.name)}`}
                className="group p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-400/50 hover:bg-slate-900 transition-all duration-300 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-500/10 text-cyan-400 border border-blue-500/20">
                      {cat.category}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                  <span>Includes {cat.commonTopics.slice(0, 2).join(", ")}</span>
                  <span className="text-cyan-400 font-medium group-hover:underline">Practice &rarr;</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* How it Works Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            Proven Interview Engine
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            How InterviewMate AI Prepares You
          </h2>
          <p className="text-slate-400 text-sm mt-3">
            Designed to simulate the exact hiring workflows used by top tech companies and startups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative">
            <div className="h-12 w-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center mb-6">
              <Bot className="h-6 w-6 text-cyan-400" />
            </div>
            <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Step 1</span>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Role & Level Customization</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Select your specific technical specialty (Frontend, Backend, ML, DevOps) and seniority level (Junior to Lead) or attach your CV for project-specific questions.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative">
            <div className="h-12 w-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center mb-6">
              <Mic className="h-6 w-6 text-emerald-400" />
            </div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Step 2</span>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Interactive Voice or Chat Turns</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Speak naturally via microphone or type your responses. The AI interviewer analyzes your answers in real time and probes deeper with context-aware follow-ups.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 relative">
            <div className="h-12 w-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center mb-6">
              <Award className="h-6 w-6 text-purple-400" />
            </div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">Step 3</span>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Comprehensive Evaluation & Model Answers</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Receive a detailed performance scorecard with score 0-100, competency breakdown (accuracy, clarity, confidence), identified strengths, and ideal model answers.
            </p>
          </div>

        </div>

      </section>

      {/* Target Companies Callout */}
      <section className="py-14 bg-slate-900/30 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6">
            Tailored for Interviews at Top Tech Companies & Global Remote Teams
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-70">
            {["Brain Station 23", "BJIT", "Pathao", "bKash", "TigerIT", "Therap", "ShopUp", "SELISE", "Enosis"].map((company, idx) => (
              <span key={idx} className="text-sm sm:text-base font-bold text-slate-300 tracking-wide hover:text-cyan-400 transition-colors">
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-slate-800 bg-slate-950 text-xs text-slate-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">InterviewMate AI</span>
            <span>•</span>
            <span>Developed by Muntasir Shawon</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/interview" className="hover:text-slate-300 transition-colors">
              Mock Interview
            </Link>
            <Link href="/upload-cv" className="hover:text-slate-300 transition-colors">
              CV Analyzer
            </Link>
            <Link href="/dashboard" className="hover:text-slate-300 transition-colors">
              Dashboard
            </Link>
            <a 
              href="https://github.com/Muntasir-Shawon/InterviewMate-AI" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub Repository
            </a>
          </div>
        </div>
      </footer>

    </main>
  );
}
