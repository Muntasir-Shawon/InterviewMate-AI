"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  JOB_CATEGORIES, 
  JobCategory, 
  InterviewConfig, 
  ChatMessage, 
  EvaluationResult, 
  ExperienceLevel, 
  InterviewLanguage, 
  InterviewMode 
} from "../../lib/types";
import { 
  startInterviewSession, 
  sendInterviewAnswer, 
  evaluateInterviewSession 
} from "../../lib/api";
import { 
  speakText, 
  stopSpeech, 
  createSpeechRecognizer, 
  isSpeechRecognitionSupported, 
  isSpeechSynthesisSupported 
} from "../../lib/speech";
import { VoiceVisualizer } from "../../components/VoiceVisualizer";
import { EvaluationModal } from "../../components/EvaluationModal";
import { 
  Mic, 
  Send, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  Bot, 
  User, 
  Play, 
  FileCheck, 
  Sliders, 
  Award 
} from "lucide-react";

export default function InterviewPage() {
  const [selectedCategory, setSelectedCategory] = useState<JobCategory>(JOB_CATEGORIES[0]);
  const [customRoleTitle, setCustomRoleTitle] = useState("");
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel>("Mid-Level (2-5 Yrs)");
  const [language, setLanguage] = useState<InterviewLanguage>("English");
  const [mode, setMode] = useState<InterviewMode>("voice");
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [cvContext, setCvContext] = useState<string>("");

  const [sessionActive, setSessionActive] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [evaluating, setEvaluating] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<string>("");
  const [questionIndex, setQuestionIndex] = useState<number>(1);
  const [totalQuestions, setTotalQuestions] = useState<number>(5);
  const [currentQuestionText, setCurrentQuestionText] = useState<string>("");
  const [sessionTips, setSessionTips] = useState<string[]>([]);
  const [hintText, setHintText] = useState<string | null>(null);

  const [visualizerState, setVisualizerState] = useState<"idle" | "listening" | "speaking" | "thinking">("idle");
  const [isListening, setIsListening] = useState<boolean>(false);
  const [autoPlayAudio, setAutoPlayAudio] = useState<boolean>(true);
  const [speechSpeed] = useState<number>(1.0);
  const recognizerRef = useRef<any>(null);

  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [showEvaluationModal, setShowEvaluationModal] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const cvRole = urlParams.get("role");
      const cvData = urlParams.get("cv");
      if (cvRole) {
        setCustomRoleTitle(cvRole);
        const match = JOB_CATEGORIES.find(c => c.name.toLowerCase().includes(cvRole.toLowerCase()));
        if (match) setSelectedCategory(match);
      }
      if (cvData) {
        setCvContext(cvData);
      }
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    let interval: any = null;
    if (sessionActive && !evaluating && !showEvaluationModal) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [sessionActive, evaluating, showEvaluationModal]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const handleStartInterview = async () => {
    setLoading(true);
    stopSpeech();

    const roleName = selectedCategory.id === "custom" && customRoleTitle.trim()
      ? customRoleTitle.trim()
      : selectedCategory.name;

    const config: InterviewConfig = {
      role: roleName,
      category: selectedCategory.category,
      level: experienceLevel,
      language: language,
      mode: mode,
      questionCount: questionCount,
      cvContext: cvContext,
    };

    try {
      const startData = await startInterviewSession(config);

      const firstQuestion = startData.question;
      const initialMessage: ChatMessage = {
        id: "msg-" + Date.now(),
        role: "interviewer",
        content: firstQuestion,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages([initialMessage]);
      setCurrentQuestionText(firstQuestion);
      setQuestionIndex(1);
      setTotalQuestions(startData.total_questions || questionCount);
      setSessionTips(startData.tips || []);
      setSessionActive(true);
      setElapsedSeconds(0);
      setHintText(null);

      if (mode === "voice" || autoPlayAudio) {
        speakQuestion(firstQuestion);
      }
    } catch (error) {
      console.error("Error starting interview:", error);
    } finally {
      setLoading(false);
    }
  };

  const speakQuestion = (text: string) => {
    if (!isSpeechSynthesisSupported()) return;
    setVisualizerState("speaking");
    speakText(text, {
      rate: speechSpeed,
      lang: language.includes("বাংলা") || language.includes("Bengali") ? "bn-BD" : "en-US",
      onStart: () => setVisualizerState("speaking"),
      onEnd: () => setVisualizerState("idle"),
      onError: () => setVisualizerState("idle"),
    });
  };

  const toggleListening = () => {
    if (isListening) {
      if (recognizerRef.current) {
        recognizerRef.current.stop();
        recognizerRef.current = null;
      }
      setIsListening(false);
      setVisualizerState("idle");
    } else {
      stopSpeech();

      if (!isSpeechRecognitionSupported()) {
        alert("Speech recognition is not supported in your browser. Please use Google Chrome or Edge, or type your answer.");
        return;
      }

      const recognizer = createSpeechRecognizer(language, {
        onStart: () => {
          setIsListening(true);
          setVisualizerState("listening");
        },
        onResult: (transcript) => {
          setCurrentAnswer(transcript);
        },
        onError: (err) => {
          console.warn("Speech recognition error:", err);
          setIsListening(false);
          setVisualizerState("idle");
        },
        onEnd: () => {
          setIsListening(false);
          setVisualizerState("idle");
        },
      });

      if (recognizer) {
        recognizerRef.current = recognizer;
        try {
          recognizer.start();
        } catch (e) {
          console.error("Recognizer start error:", e);
        }
      }
    }
  };

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim() || loading) return;

    if (isListening) {
      toggleListening();
    }
    stopSpeech();

    const candidateMsg: ChatMessage = {
      id: "cand-" + Date.now(),
      role: "candidate",
      content: currentAnswer.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedMessages = [...messages, candidateMsg];
    setMessages(updatedMessages);
    const submittedText = currentAnswer.trim();
    setCurrentAnswer("");
    setHintText(null);
    setLoading(true);
    setVisualizerState("thinking");

    const roleName = selectedCategory.id === "custom" && customRoleTitle.trim()
      ? customRoleTitle.trim()
      : selectedCategory.name;

    try {
      const chatRes = await sendInterviewAnswer({
        messages: updatedMessages,
        currentAnswer: submittedText,
        role: roleName,
        level: experienceLevel,
        language: language,
        questionIndex: questionIndex,
        totalQuestions: totalQuestions,
        category: selectedCategory.category,
      });

      if (chatRes.is_finished || !chatRes.next_question) {
        const endMsg: ChatMessage = {
          id: "sys-end-" + Date.now(),
          role: "interviewer",
          content: chatRes.feedback || "Thank you! That concludes our interview questions. Generating your evaluation scorecard...",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages([...updatedMessages, endMsg]);
        setVisualizerState("idle");
        await handleFinishEvaluation([...updatedMessages, endMsg]);
      } else {
        const nextMsg: ChatMessage = {
          id: "interv-" + Date.now(),
          role: "interviewer",
          content: chatRes.next_question,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          feedback: chatRes.feedback,
        };

        setMessages([...updatedMessages, nextMsg]);
        setCurrentQuestionText(chatRes.next_question);
        setQuestionIndex(chatRes.question_index);

        if (mode === "voice" || autoPlayAudio) {
          speakQuestion(chatRes.next_question);
        } else {
          setVisualizerState("idle");
        }
      }
    } catch (error) {
      console.error("Error submitting interview answer:", error);
      setVisualizerState("idle");
    } finally {
      setLoading(false);
    }
  };

  const handleFinishEvaluation = async (customTranscript?: ChatMessage[]) => {
    setEvaluating(true);
    stopSpeech();
    setVisualizerState("thinking");

    const transcriptToUse = customTranscript || messages;
    const roleName = selectedCategory.id === "custom" && customRoleTitle.trim()
      ? customRoleTitle.trim()
      : selectedCategory.name;

    try {
      const evalResult = await evaluateInterviewSession({
        role: roleName,
        level: experienceLevel,
        language: language,
        category: selectedCategory.category,
        transcript: transcriptToUse,
      });

      setEvaluation(evalResult);
      setShowEvaluationModal(true);
      setVisualizerState("idle");

      if (typeof window !== "undefined") {
        const savedList = JSON.parse(localStorage.getItem("interviewmate_sessions") || "[]");
        const newRecord = {
          id: "session-" + Date.now(),
          date: new Date().toISOString(),
          role: roleName,
          level: experienceLevel,
          mode: mode,
          language: language,
          overallScore: evalResult.overall_score,
          grade: evalResult.grade,
          questionCount: questionIndex,
          summary: evalResult.summary,
          evaluation: evalResult,
        };
        localStorage.setItem("interviewmate_sessions", JSON.stringify([newRecord, ...savedList]));
      }
    } catch (error) {
      console.error("Error evaluating interview session:", error);
    } finally {
      setEvaluating(false);
    }
  };

  const handleRequestHint = () => {
    if (hintText) {
      setHintText(null);
      return;
    }
    const hints = [
      "Structure your response with STAR (Situation, Task, Action, Result) if behavioral.",
      "Mention modern tools, architecture trade-offs, and scalability implications.",
      "Explain the 'why' behind your technical decisions, not just the 'what'.",
      "Mention automated testing, edge-case handling, and quantifiable metrics.",
    ];
    setHintText(hints[Math.floor(Math.random() * hints.length)]);
  };

  const handleResetSession = () => {
    stopSpeech();
    if (isListening) toggleListening();
    setSessionActive(false);
    setMessages([]);
    setCurrentAnswer("");
    setQuestionIndex(1);
    setEvaluation(null);
    setShowEvaluationModal(false);
    setVisualizerState("idle");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {!sessionActive ? (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 w-full">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-cyan-400 text-xs font-semibold mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tailored AI Interview Studio</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Prepare for Your Dream Job with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">
                Interactive AI
              </span>
            </h1>
            <p className="text-slate-400 text-base sm:text-lg mt-3">
              Practice real-time technical and behavioral interviews via voice or chat. 
              Get instant coaching feedback, answer scores, and model answers.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Bot className="h-5 w-5 text-cyan-400" />
                      1. Select Job Category & Role
                    </h2>
                    <p className="text-xs text-slate-400">
                      Choose from popular tech domains or specify a custom role.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">
                    {selectedCategory.name}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {JOB_CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory.id === cat.id;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat)}
                        className={`p-3.5 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between ${
                          isSelected
                            ? "bg-blue-600/15 border-cyan-400 text-white shadow-lg shadow-blue-500/10 ring-1 ring-cyan-400/50"
                            : "bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-cyan-400">
                              {cat.category}
                            </span>
                            {isSelected && <CheckCircle2 className="h-4 w-4 text-cyan-400" />}
                          </div>
                          <h3 className="font-semibold text-sm text-white mb-1 line-clamp-1">
                            {cat.name}
                          </h3>
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                          {cat.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {selectedCategory.id === "custom" && (
                  <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 animate-in fade-in">
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Target Role Title or Job Description:
                    </label>
                    <input
                      type="text"
                      value={customRoleTitle}
                      onChange={(e) => setCustomRoleTitle(e.target.value)}
                      placeholder="e.g. Senior Golang Backend Architect / Flutter Lead"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm text-white focus:outline-none focus:border-cyan-400"
                    />
                  </div>
                )}
              </div>

              {cvContext && (
                <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-800/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileCheck className="h-5 w-5 text-cyan-400" />
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        CV Context Attached
                      </h4>
                      <p className="text-xs text-slate-400">
                        Interview questions will be tailored to projects and gaps found in your resume.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setCvContext("")}
                    className="text-xs text-rose-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="h-5 w-5 text-cyan-400" />
                  2. Configure Session
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Experience Level:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Entry / Junior (0-2 Yrs)",
                      "Mid-Level (2-5 Yrs)",
                      "Senior (5+ Yrs)",
                      "Lead / Principal",
                    ].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setExperienceLevel(lvl as ExperienceLevel)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${
                          experienceLevel === lvl
                            ? "bg-blue-600 text-white border-blue-500 shadow-md"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {lvl.split(" ")[0]} ({lvl.includes("0-2") ? "0-2y" : lvl.includes("2-5") ? "2-5y" : lvl.includes("5+") ? "5+y" : "Lead"})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Interview Mode:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setMode("voice")}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                        mode === "voice"
                          ? "bg-gradient-to-r from-emerald-600/30 to-teal-600/30 border-emerald-500 text-emerald-300 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-400/30"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Mic className="h-4 w-4 text-emerald-400" />
                      <span>Voice Mode</span>
                    </button>

                    <button
                      onClick={() => setMode("chat")}
                      className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-semibold transition-all ${
                        mode === "chat"
                          ? "bg-gradient-to-r from-blue-600/30 to-indigo-600/30 border-blue-500 text-cyan-300 shadow-lg shadow-blue-500/10 ring-1 ring-blue-400/30"
                          : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      <Send className="h-4 w-4 text-cyan-400" />
                      <span>Chat Mode</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Interview Language:
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {["English", "Bengali (বাংলা)"].map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setLanguage(lang as InterviewLanguage)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border text-center transition-all ${
                          language === lang
                            ? "bg-blue-600/20 border-cyan-400 text-cyan-300"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs font-semibold text-slate-300 mb-2">
                    <span>Number of Questions:</span>
                    <span className="text-cyan-400 font-bold">{questionCount} Questions</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[3, 5, 8, 10].map((num) => (
                      <button
                        key={num}
                        onClick={() => setQuestionCount(num)}
                        className={`py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          questionCount === num
                            ? "bg-blue-600 text-white border-blue-500"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {num} Qs
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleStartInterview}
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Sparkles className="h-4 w-4 animate-spin" />
                      <span>Initializing AI Interviewer...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-white" />
                      <span>Start Mock Interview</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 text-xs text-slate-400 space-y-2">
                <div className="flex items-center gap-2 text-slate-200 font-semibold">
                  <Award className="h-4 w-4 text-cyan-400" />
                  <span>How it Works:</span>
                </div>
                <p>• The AI asks real-world, progressive questions based on your level.</p>
                <p>• Speak directly into your mic or type responses.</p>
                <p>• Receive full evaluation scorecard, scores, and ideal answers at the end.</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col max-w-7xl mx-auto px-4 sm:px-6 py-6 w-full h-[calc(100vh-4rem)]">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl mb-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                <Bot className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-white text-sm sm:text-base">
                    {selectedCategory.id === "custom" && customRoleTitle ? customRoleTitle : selectedCategory.name}
                  </h2>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-cyan-300 border border-blue-500/30 font-medium">
                    {experienceLevel.split(" ")[0]}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-slate-500" />
                    {formatTime(elapsedSeconds)}
                  </span>
                  <span>•</span>
                  <span>{language}</span>
                  <span>•</span>
                  <span className="capitalize">{mode} Mode</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-xs font-semibold text-slate-300">
                  Question {questionIndex} of {totalQuestions}
                </span>
                <div className="w-32 h-2 bg-slate-800 rounded-full mt-1 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                    style={{ width: `${(questionIndex / totalQuestions) * 100}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => handleFinishEvaluation()}
                disabled={evaluating || loading}
                className="px-3.5 py-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <Award className="h-3.5 w-3.5" />
                <span>Finish & Score</span>
              </button>

              <button
                onClick={handleResetSession}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Restart Session"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
            <div className="lg:col-span-4 flex flex-col gap-4 overflow-y-auto">
              <VoiceVisualizer
                state={visualizerState}
                onMicClick={toggleListening}
                showMicButton={mode === "voice"}
                label={
                  visualizerState === "speaking"
                    ? "Interviewer is speaking..."
                    : isListening
                    ? "Listening to your answer..."
                    : visualizerState === "thinking"
                    ? "Evaluating response..."
                    : "Ready for your answer"
                }
              />

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <Volume2 className="h-4 w-4 text-cyan-400" />
                    Speech Controls
                  </span>

                  <button
                    onClick={() => setAutoPlayAudio(!autoPlayAudio)}
                    className={`px-2 py-0.5 rounded text-[11px] border font-medium ${
                      autoPlayAudio
                        ? "bg-blue-500/20 text-cyan-300 border-blue-500/30"
                        : "bg-slate-800 text-slate-400 border-slate-700"
                    }`}
                  >
                    Auto-read: {autoPlayAudio ? "ON" : "OFF"}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/60">
                  <button
                    onClick={() => speakQuestion(currentQuestionText)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium flex items-center justify-center gap-1.5"
                  >
                    <Play className="h-3 w-3 fill-slate-200" />
                    <span>Replay Question</span>
                  </button>

                  <button
                    onClick={() => stopSpeech()}
                    className="py-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Stop Audio"
                  >
                    <VolumeX className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {sessionTips && sessionTips.length > 0 && (
                <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs space-y-2">
                  <span className="font-semibold text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                    Interviewer Tips:
                  </span>
                  <ul className="space-y-1.5 text-slate-400">
                    {sessionTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-cyan-400">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="lg:col-span-8 flex flex-col bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
                {messages.map((msg) => {
                  const isInterviewer = msg.role === "interviewer";
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isInterviewer ? "justify-start" : "justify-end"}`}
                    >
                      {isInterviewer && (
                        <div className="h-8 w-8 rounded-full bg-blue-600/20 border border-blue-500/40 flex-shrink-0 flex items-center justify-center">
                          <Bot className="h-4 w-4 text-cyan-400" />
                        </div>
                      )}

                      <div
                        className={`max-w-[85%] rounded-2xl p-4 text-sm shadow-md ${
                          isInterviewer
                            ? "bg-slate-950 border border-slate-800 text-slate-100 rounded-tl-none"
                            : "bg-blue-600 text-white rounded-tr-none shadow-blue-600/20"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 mb-1 text-[11px] opacity-70">
                          <span className="font-semibold">
                            {isInterviewer ? "AI Interviewer" : "You (Candidate)"}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>

                        <p className="whitespace-pre-wrap leading-relaxed">
                          {msg.content}
                        </p>

                        {msg.feedback && (
                          <div className="mt-3 pt-2.5 border-t border-slate-800/80 text-xs text-cyan-300/90 bg-cyan-950/30 p-2.5 rounded-lg border border-cyan-800/30">
                            <span className="font-semibold block mb-0.5">Quick Coaching Tip:</span>
                            {msg.feedback}
                          </div>
                        )}
                      </div>

                      {!isInterviewer && (
                        <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex-shrink-0 flex items-center justify-center">
                          <User className="h-4 w-4 text-slate-300" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex gap-3 justify-start">
                    <div className="h-8 w-8 rounded-full bg-blue-600/20 border border-blue-500/40 flex-shrink-0 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-cyan-400" />
                    </div>
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl rounded-tl-none p-4 text-xs text-slate-400 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 animate-spin text-cyan-400" />
                      <span>AI Interviewer is analyzing your response and formulating the next question...</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {hintText && (
                <div className="mx-4 p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 text-xs text-amber-300 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-amber-400 flex-shrink-0" />
                    <span>{hintText}</span>
                  </div>
                  <button
                    onClick={() => setHintText(null)}
                    className="text-amber-400 hover:text-white ml-2 text-xs"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <div className="p-4 border-t border-slate-800 bg-slate-950/80">
                <div className="flex items-center justify-between mb-2 text-xs text-slate-400">
                  <div className="flex items-center gap-2">
                    {mode === "voice" && (
                      <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className={`h-2 w-2 rounded-full ${isListening ? "bg-emerald-400 animate-ping" : "bg-emerald-500"}`} />
                        {isListening ? "Microphone Active (Speaking...)" : "Mic Ready"}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleRequestHint}
                      className="hover:text-cyan-400 flex items-center gap-1 text-[11px] transition-colors"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      <span>Get Answer Tip</span>
                    </button>
                  </div>
                </div>

                <div className="relative flex items-end gap-2 bg-slate-900 border border-slate-800 rounded-xl p-2 focus-within:border-cyan-400 transition-colors">
                  <button
                    onClick={toggleListening}
                    type="button"
                    className={`p-2.5 rounded-lg transition-all ${
                      isListening
                        ? "bg-emerald-500 text-white animate-pulse shadow-lg shadow-emerald-500/30"
                        : "bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700"
                    }`}
                    title={isListening ? "Stop Recording" : "Speak Answer via Mic"}
                  >
                    <Mic className={`h-5 w-5 ${isListening ? "animate-bounce" : "text-cyan-400"}`} />
                  </button>

                  <textarea
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                        e.preventDefault();
                        handleSubmitAnswer();
                      }
                    }}
                    placeholder={
                      isListening
                        ? "Listening... Your speech will appear here in real-time."
                        : "Type your answer or speak using the mic... (Press Ctrl+Enter to submit)"
                    }
                    rows={2}
                    className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 resize-none focus:outline-none py-1 px-2"
                  />

                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!currentAnswer.trim() || loading}
                    className="p-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-medium shadow-md shadow-blue-600/20 transition-all"
                    title="Send Answer"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <EvaluationModal
        isOpen={showEvaluationModal}
        onClose={() => setShowEvaluationModal(false)}
        evaluation={evaluation}
        config={{
          role: selectedCategory.id === "custom" && customRoleTitle ? customRoleTitle : selectedCategory.name,
          category: selectedCategory.category,
          level: experienceLevel,
          language: language,
          mode: mode,
          questionCount: totalQuestions,
        }}
        onRestart={handleResetSession}
      />
    </div>
  );
}
