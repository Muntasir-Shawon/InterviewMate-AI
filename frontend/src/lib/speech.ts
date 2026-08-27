export interface SpeechOptions {
  lang?: string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: any) => void;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === "undefined") return false;
  return "webkitSpeechRecognition" in window || "SpeechRecognition" in window;
}

// Global active utterance tracking
let currentUtterance: SpeechSynthesisUtterance | null = null;

export function stopSpeech(): void {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

export function speakText(text: string, options: SpeechOptions = {}): void {
  if (!isSpeechSynthesisSupported()) {
    console.warn("Speech synthesis is not supported in this browser.");
    options.onEnd?.();
    return;
  }

  stopSpeech();

  // Clean text from markdown code blocks or asterisks before speaking
  const cleanText = text
    .replace(/```[\s\S]*?```/g, "Code block omitted.")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~#]/g, "")
    .trim();

  if (!cleanText) {
    options.onEnd?.();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = options.rate ?? 1.0;
  utterance.pitch = options.pitch ?? 1.0;

  const isBengali = options.lang?.includes("bn") || /[\u0980-\u09FF]/.test(cleanText);
  utterance.lang = isBengali ? "bn-BD" : (options.lang ?? "en-US");

  // Pick suitable voice if available
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    if (isBengali) {
      const bnVoice = voices.find(v => v.lang.startsWith("bn"));
      if (bnVoice) utterance.voice = bnVoice;
    } else {
      const enVoice = voices.find(v => (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Neural")) && v.lang.startsWith("en"));
      if (enVoice) utterance.voice = enVoice;
    }
  }

  utterance.onstart = () => {
    options.onStart?.();
  };

  utterance.onend = () => {
    currentUtterance = null;
    options.onEnd?.();
  };

  utterance.onerror = (e) => {
    console.warn("Speech synthesis error:", e);
    currentUtterance = null;
    options.onError?.(e);
  };

  currentUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

export interface RecognitionCallbacks {
  onResult: (transcript: string, isFinal: boolean) => void;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (error: string) => void;
}

export function createSpeechRecognizer(lang: string = "en-US", callbacks: RecognitionCallbacks) {
  if (!isSpeechRecognitionSupported()) {
    callbacks.onError?.("Speech recognition is not supported in this browser. Please use Chrome, Edge, or text input.");
    return null;
  }

  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  const recognition = new SpeechRecognition();

  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = lang.includes("বাংলা") || lang.includes("Bengali") || lang.includes("bn") ? "bn-BD" : "en-US";

  let finalTranscript = "";

  recognition.onstart = () => {
    finalTranscript = "";
    callbacks.onStart?.();
  };

  recognition.onresult = (event: any) => {
    let interimTranscript = "";
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      if (event.results[i].isFinal) {
        finalTranscript += event.results[i][0].transcript + " ";
      } else {
        interimTranscript += event.results[i][0].transcript;
      }
    }
    const fullText = (finalTranscript + interimTranscript).trim();
    callbacks.onResult(fullText, interimTranscript.length === 0);
  };

  recognition.onerror = (event: any) => {
    console.warn("Speech recognition error:", event.error);
    let message = "Speech recognition error.";
    if (event.error === "not-allowed") {
      message = "Microphone access denied. Please allow microphone permissions in your browser.";
    } else if (event.error === "no-speech") {
      message = "No speech detected. Please speak into your microphone.";
    }
    callbacks.onError?.(message);
  };

  recognition.onend = () => {
    callbacks.onEnd?.();
  };

  return recognition;
}
