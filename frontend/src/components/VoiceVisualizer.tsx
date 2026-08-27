"use client";

import React from "react";
import { Mic, Volume2, Sparkles, Radio } from "lucide-react";

interface VoiceVisualizerProps {
  state: "idle" | "listening" | "speaking" | "thinking";
  volumeLevel?: number;
  label?: string;
  onMicClick?: () => void;
  showMicButton?: boolean;
}

export function VoiceVisualizer({
  state,
  volumeLevel = 0.5,
  label,
  onMicClick,
  showMicButton = false,
}: VoiceVisualizerProps) {
  const isListening = state === "listening";
  const isSpeaking = state === "speaking";
  const isThinking = state === "thinking";

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800 shadow-xl relative overflow-hidden">
      
      {/* Background radial ambient glow */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
          isSpeaking
            ? "bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.18)_0%,transparent_70%)] opacity-100"
            : isListening
            ? "bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.2)_0%,transparent_70%)] opacity-100"
            : isThinking
            ? "bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18)_0%,transparent_70%)] opacity-100"
            : "opacity-0"
        }`}
      />

      {/* Main Avatar Center Circle */}
      <div className="relative flex items-center justify-center mb-5">
        
        {/* Pulsing Outer Rings */}
        {(isSpeaking || isListening) && (
          <>
            <div
              className={`absolute h-28 w-28 rounded-full animate-ping opacity-25 ${
                isListening ? "bg-emerald-500" : "bg-blue-500"
              }`}
            />
            <div
              className={`absolute h-24 w-24 rounded-full animate-pulse opacity-40 ${
                isListening ? "bg-emerald-400" : "bg-cyan-400"
              }`}
            />
          </>
        )}

        {/* Center Orb */}
        <div
          onClick={showMicButton ? onMicClick : undefined}
          className={`relative z-10 h-20 w-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl ${
            showMicButton ? "cursor-pointer hover:scale-105 active:scale-95" : ""
          } ${
            isListening
              ? "bg-gradient-to-tr from-emerald-600 to-teal-400 text-white shadow-emerald-500/50 scale-105"
              : isSpeaking
              ? "bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 text-white shadow-blue-500/50 scale-105"
              : isThinking
              ? "bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-purple-500/50 animate-pulse"
              : "bg-slate-800 text-slate-400 border border-slate-700"
          }`}
        >
          {isListening ? (
            <Mic className="h-9 w-9 animate-bounce" />
          ) : isSpeaking ? (
            <Volume2 className="h-9 w-9 animate-pulse" />
          ) : isThinking ? (
            <Sparkles className="h-8 w-8 animate-spin" />
          ) : (
            <Radio className="h-8 w-8" />
          )}
        </div>
      </div>

      {/* Audio Wave Frequency Bars */}
      <div className="flex items-center justify-center gap-1.5 h-10 mb-3 px-4">
        {[
          "animate-wave-1",
          "animate-wave-2",
          "animate-wave-3",
          "animate-wave-4",
          "animate-wave-5",
          "animate-wave-2",
          "animate-wave-4",
        ].map((animClass, idx) => (
          <div
            key={idx}
            className={`w-1.5 rounded-full transition-all duration-300 ${
              isSpeaking
                ? `bg-cyan-400 ${animClass}`
                : isListening
                ? `bg-emerald-400 ${animClass}`
                : isThinking
                ? "bg-purple-400 h-2 animate-pulse"
                : "bg-slate-700 h-1.5"
            }`}
          />
        ))}
      </div>

      {/* Status Label */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isListening
                ? "bg-emerald-400 animate-ping"
                : isSpeaking
                ? "bg-cyan-400 animate-pulse"
                : isThinking
                ? "bg-purple-400 animate-spin"
                : "bg-slate-600"
            }`}
          />
          <span className="text-sm font-semibold text-slate-200">
            {label || (
              isListening
                ? "Listening to your answer..."
                : isSpeaking
                ? "Interviewer is speaking..."
                : isThinking
                ? "AI is evaluating..."
                : "Voice Mode Ready"
            )}
          </span>
        </div>
        
        {showMicButton && isListening && (
          <p className="text-xs text-emerald-400/90 mt-1.5">
            Click orb or stop button when finished speaking
          </p>
        )}
      </div>

    </div>
  );
}
