export interface JobCategory {
  id: string;
  name: string;
  category: string;
  icon: string;
  description: string;
  commonTopics: string[];
  popularCompanies?: string[];
}

export const JOB_CATEGORIES: JobCategory[] = [
  {
    id: "frontend",
    name: "Frontend Developer",
    category: "Software Engineering",
    icon: "Layout",
    description: "React, Next.js, TypeScript, State Management, CSS/Tailwind, Web Performance, and Browser APIs.",
    commonTopics: ["React 19 & Hooks", "DOM & Event Loop", "State & Context", "SSR vs CSR", "Web Vitals (LCP/CLS)"],
    popularCompanies: ["Brain Station 23", "BJIT", "ShopUp", "Chaldal"]
  },
  {
    id: "backend",
    name: "Backend Developer",
    category: "Software Engineering",
    icon: "Server",
    description: "FastAPI, Python, Node.js, Go, Database Optimization, Microservices, REST & gRPC.",
    commonTopics: ["API Design & Security", "SQL & NoSQL Indexing", "Caching & Redis", "Async & Concurrency", "System Resilience"],
    popularCompanies: ["TigerIT", "Enosis Solutions", "Optimizely", "SELISE"]
  },
  {
    id: "fullstack",
    name: "Full Stack Developer",
    category: "Software Engineering",
    icon: "Layers",
    description: "End-to-end web architecture, frontend interfaces, backend services, and database scaling.",
    commonTopics: ["Full-Stack Architecture", "Authentication & JWT", "Real-time WebSockets", "CI/CD Deployment", "Data Consistency"],
    popularCompanies: ["Pathao", "bKash", "Therap", "Cefalo"]
  },
  {
    id: "datascience",
    name: "Data Scientist / ML Engineer",
    category: "Data & AI",
    icon: "Brain",
    description: "Python, PyTorch, Scikit-learn, LLMs, Feature Engineering, Model Training, and Deployment.",
    commonTopics: ["ML Algorithms & Loss", "LLM Prompting & RAG", "Data Cleaning & Pandas", "Overfitting vs Underfitting", "Model Metrics (F1/AUC)"],
    popularCompanies: ["Kite Games", "Augmedix", "Dynamic Solution Innovators"]
  },
  {
    id: "devops",
    name: "DevOps & Cloud Engineer",
    category: "Infrastructure",
    icon: "Cloud",
    description: "Docker, Kubernetes, AWS/GCP, Terraform, CI/CD pipelines, and Site Reliability Engineering.",
    commonTopics: ["Container Orchestration", "Infrastructure as Code", "Zero-Downtime Deployment", "Observability (Prometheus)", "Security Hardening"],
    popularCompanies: ["ReliableScore", "Samsung R&D", "Kona Software Lab"]
  },
  {
    id: "mobile",
    name: "Mobile App Developer",
    category: "Mobile",
    icon: "Smartphone",
    description: "Flutter, React Native, iOS (Swift), Android (Kotlin), Offline storage, and App Store guidelines.",
    commonTopics: ["Cross-Platform Architecture", "State Management (Bloc/Riverpod)", "Native Interop", "Memory & Battery Optimization", "Offline Sync"],
    popularCompanies: ["Portonics", "Shikho", "Appscode"]
  },
  {
    id: "security",
    name: "Cyber Security Analyst",
    category: "Security",
    icon: "ShieldCheck",
    description: "Application security, OWASP Top 10, penetration testing, network defense, and compliance.",
    commonTopics: ["OWASP Vulnerabilities", "Authentication & OAuth2", "Cryptography & TLS", "Incident Response", "Threat Modeling"],
    popularCompanies: ["bKash", "Nagad", "LeadSoft"]
  },
  {
    id: "qa",
    name: "QA & Test Automation",
    category: "Quality Assurance",
    icon: "CheckCircle",
    description: "Selenium, Cypress, Playwright, API Testing (Postman/Pytest), Test Strategy, and Performance testing.",
    commonTopics: ["E2E & Integration Testing", "Test Automation Frameworks", "Load & Stress Testing", "Bug Lifecycle", "CI Test Integration"],
    popularCompanies: ["Enosis", "BJIT", "Brain Station 23"]
  },
  {
    id: "product",
    name: "Product Manager",
    category: "Product & Strategy",
    icon: "Briefcase",
    description: "Product roadmap, user story mapping, feature prioritization, metrics tracking, and stakeholder communication.",
    commonTopics: ["Product Sense & PRD", "A/B Testing & Metrics", "Prioritization (RICE)", "User Journey Mapping", "Go-To-Market Strategy"],
    popularCompanies: ["Pathao", "ShopUp", "10 Minute School"]
  },
  {
    id: "behavioral",
    name: "HR & Behavioral (STAR)",
    category: "General",
    icon: "Users",
    description: "Leadership, teamwork, conflict resolution, cultural fit, and behavioral STAR methodology questions.",
    commonTopics: ["Situation-Task-Action-Result", "Conflict Management", "Failure & Learnings", "Career Ambitions", "Salary & Expectations"],
    popularCompanies: ["All Companies"]
  },
  {
    id: "custom",
    name: "Custom Role / Job Description",
    category: "Custom",
    icon: "Sparkles",
    description: "Paste a custom job title, requirements, or job post to generate tailored interview questions.",
    commonTopics: ["Customized to your exact requirements and job description"],
    popularCompanies: ["Custom"]
  }
];

export type ExperienceLevel = "Entry / Junior (0-2 Yrs)" | "Mid-Level (2-5 Yrs)" | "Senior (5+ Yrs)" | "Lead / Staff (8+ Yrs)";
export type InterviewLanguage = "English" | "Bengali (বাংলা)";
export type InterviewMode = "voice" | "chat";

export interface InterviewConfig {
  role: string;
  category: string;
  level: ExperienceLevel;
  language: InterviewLanguage;
  mode: InterviewMode;
  questionCount: number;
  cvContext?: string;
  companyTarget?: string;
}

export interface ChatMessage {
  id: string;
  role: "interviewer" | "candidate" | "system";
  content: string;
  timestamp: string;
  audioDuration?: number;
  feedback?: string;
  score?: number;
}

export interface ScoresBreakdown {
  technical_accuracy: number;
  problem_solving: number;
  communication: number;
  confidence_structure: number;
}

export interface QuestionEvaluation {
  question_number: number;
  question: string;
  candidate_answer: string;
  score: number;
  feedback: string;
  ideal_answer: string;
  key_points_covered: string[];
  key_points_missed: string[];
}

export interface EvaluationResult {
  overall_score: number;
  grade: string;
  summary: string;
  scores_breakdown: ScoresBreakdown;
  strengths: string[];
  areas_for_improvement: string[];
  question_evaluations: QuestionEvaluation[];
  recommended_topics: string[];
  readiness_status: string;
}

export interface CVAnalysisResult {
  ats_score: number;
  candidate_name?: string;
  detected_role?: string;
  experience_level?: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  missing_skills: string[];
  bullet_suggestions: string[];
  recommended_interview_topics: string[];
}

export interface SavedInterviewSession {
  id: string;
  date: string;
  role: string;
  level: string;
  mode: InterviewMode;
  language: InterviewLanguage;
  overallScore: number;
  grade: string;
  questionCount: number;
  summary: string;
  evaluation: EvaluationResult;
}
