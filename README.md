# 🎯 InterviewMate AI

[![Live Demo](https://img.shields.io/badge/Live_Demo-muntasir--shawon.github.io%2FInterviewMate--AI-00f2fe?style=for-the-badge&logo=googlechrome&logoColor=white)](https://muntasir-shawon.github.io/InterviewMate-AI/)
[![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-Automated_Deploy-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/Muntasir-Shawon/InterviewMate-AI/actions)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

An advanced, interactive **AI-powered Mock Interview Platform** built to help job seekers ace technical and behavioral interviews through **real-time voice conversation**, **interactive chat**, role-specific adaptive questions, and **ATS resume analysis**.

Designed for software engineers, data scientists, product managers, and tech professionals preparing for top companies (Brain Station 23, BJIT, Pathao, bKash, TigerIT, Therap, SELISE, Enosis, and global remote engineering roles).

---

## 🌐 Live Links

| Feature | Live URL |
| :--- | :--- |
| 🚀 **Live Production App** | [https://muntasir-shawon.github.io/InterviewMate-AI/](https://muntasir-shawon.github.io/InterviewMate-AI/) |
| 🎙️ **Live Mock Interview Studio** | [https://muntasir-shawon.github.io/InterviewMate-AI/interview/](https://muntasir-shawon.github.io/InterviewMate-AI/interview/) |
| 📄 **Live ATS CV Analyzer** | [https://muntasir-shawon.github.io/InterviewMate-AI/upload-cv/](https://muntasir-shawon.github.io/InterviewMate-AI/upload-cv/) |
| 📊 **Live Candidate Dashboard** | [https://muntasir-shawon.github.io/InterviewMate-AI/dashboard/](https://muntasir-shawon.github.io/InterviewMate-AI/dashboard/) |

---

## 🚀 Key Features

### 🎙️ 1. Interactive Voice & Chat Mock Interviews
- **Voice Mode**: Speak directly into your microphone with real-time Speech-to-Text (`SpeechRecognition`), visual animated audio wave frequencies, and natural AI Text-to-Speech (`SpeechSynthesis`) audio questions.
- **Chat Mode**: Fast, focused typing interface with inline hints, code formatting, and quick tips.
- **Bilingual Support**: Full support for both **English** and **Bengali (বাংলা)** interviews.

### 🧠 2. Deep Job Category & Seniority Intelligence
- **10+ Pre-Configured Specialized Tech Tracks**:
  - **Frontend Developer** (React 19, Next.js, Web Vitals, State Management, DOM & CSS)
  - **Backend Developer** (FastAPI, Python, Node.js, Go, SQL/NoSQL, Caching & Resilience)
  - **Full Stack Developer** (End-to-end architecture, Auth, Microservices, CI/CD)
  - **Data Scientist & ML Engineer** (LLMs, RAG, PyTorch, Model Metrics, Pipelines)
  - **DevOps & Cloud Engineer** (Docker, Kubernetes, AWS/GCP, Terraform, SRE)
  - **Mobile Developer** (Flutter, React Native, iOS, Android, Offline Sync)
  - **Cyber Security Analyst** (OWASP Top 10, Auth Protocols, Threat Modeling)
  - **QA & Test Automation** (Playwright, Cypress, Selenium, API Testing)
  - **Product Manager** (Product Sense, PRD, RICE Prioritization, Metrics)
  - **HR & Behavioral (STAR Method)** (Leadership, Conflict Resolution, Teamwork)
  - **Custom Role / Job Description**: Paste any specific job title or description to generate personalized questions.
- **Seniority Levels**: Entry/Junior (0-2 Yrs), Mid-Level (2-5 Yrs), Senior (5+ Yrs), Lead/Staff.

### 📊 3. Objective Evaluation & Scorecard
- **0–100 Overall Score & Letter Grade** (A+, A, B, C, Needs Practice).
- **Competency Breakdown**: Technical Accuracy, Problem Solving, Communication, and Confidence/Structure.
- **Question-by-Question Deep Dive**: Side-by-side review of your answer, AI critique, and **Ideal Model Answers**.
- **Actionable Growth Plan**: Curated study topics and 7-day preparation suggestions.
- **Export & Share**: Download full evaluation report as Markdown or copy to clipboard.

### 📄 4. AI CV & ATS Resume Analyzer
- Upload PDF, DOCX, or TXT resumes.
- Automated text extraction with `pypdf`.
- ATS compatibility score (0–100), key strengths, and missing industry skills.
- Google X-Y-Z formula bullet rewrite suggestions.
- **1-Click Tailored Interview**: Generates mock interview questions directly based on your resume projects and detected gaps!

### 📈 5. Candidate Analytics Dashboard
- Persistent practice session tracking via local storage and API.
- Readiness benchmark tracker over time.
- Review past scorecards and retake weak areas.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (React 19, TypeScript)
- **Styling**: Tailwind CSS v4, Custom Audio Wave Animations, Dark Tech Theme
- **Icons & Effects**: `lucide-react`, `canvas-confetti`
- **Speech Technologies**: Web Speech Recognition API + Web Speech Synthesis API

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Validation**: Pydantic v2
- **PDF Extraction**: `pypdf`
- **AI Integration**: Google Gemini API (`gemini-2.5-flash` / `gemini-1.5-flash`) with resilient client/server fallback simulation

---

## 📁 Project Structure

```text
InterviewMate-AI/
├── .github/
│   └── workflows/
│       └── deploy.yml               # Automated GitHub Pages CI/CD workflow
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI server with CORS & routes
│   │   ├── routes/
│   │   │   ├── interview.py         # Start, Chat turn, and Evaluate endpoints
│   │   │   └── cv.py                # Multi-part PDF CV upload & ATS analysis
│   │   ├── services/
│   │   │   ├── interview_generator.py # Gemini prompt engine & fallback data
│   │   │   └── cv_analyzer.py       # PDF parser & ATS scoring engine
│   │   └── schemas/
│   │       └── interview.py         # Pydantic data models
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx             # Landing page with role selector
│   │   │   ├── interview/page.tsx   # Live Mock Interview Studio (Voice & Chat)
│   │   │   ├── upload-cv/page.tsx   # ATS Resume Analysis & Tailored Practice
│   │   │   ├── dashboard/page.tsx   # Performance Dashboard & History
│   │   │   └── layout.tsx           # Global layout with Navbar
│   │   ├── components/
│   │   │   ├── Navbar.tsx           # Navigation bar
│   │   │   ├── VoiceVisualizer.tsx  # Animated audio waveform & mic ring
│   │   │   └── EvaluationModal.tsx  # Scorecard modal with model answers
│   │   └── lib/
│   │       ├── api.ts               # Type-safe API client with offline fallback
│   │       ├── speech.ts            # Web Speech API recognition & synthesis
│   │       └── types.ts             # TypeScript definitions & job categories
│   └── package.json
│
├── vercel.json                      # Zero-config Vercel deployment
├── requirements.txt
└── README.md
```

---

## ⚙️ Quickstart & Local Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Muntasir-Shawon/InterviewMate-AI.git
cd InterviewMate-AI
```

### 2. Backend Setup

```bash
cd backend

# Create and activate virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# (Optional) Create .env with your Gemini API key:
# GEMINI_API_KEY=your_gemini_api_key_here

# Run FastAPI backend
uvicorn app.main:app --reload --port 8000
```

Backend will be live at: `http://127.0.0.1:8000`  
Swagger Interactive Docs: `http://127.0.0.1:8000/docs`

### 3. Frontend Setup

```bash
cd frontend

# Install packages
npm install

# Run Next.js development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 📡 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/interview/start` | Initialize interview session, select role/level/CV context, and generate 1st question |
| `POST` | `/api/interview/chat` | Process candidate answer, give coaching feedback, and generate next question |
| `POST` | `/api/interview/evaluate` | Analyze full interview transcript to output 0–100 score, breakdown, and model answers |
| `POST` | `/api/generate-questions` | Generate a curated bank of 10 technical, scenario, and behavioral questions |
| `POST` | `/api/analyze-cv` | Parse PDF/text CV and return ATS score, strengths, gaps, and tailored interview topics |

---

## 👨‍💻 Author

**Muntasir Shawon**  
Computer Science & Engineering Graduate  
GitHub: [https://github.com/Muntasir-Shawon](https://github.com/Muntasir-Shawon)  
Live Site: [https://muntasir-shawon.github.io/InterviewMate-AI/](https://muntasir-shawon.github.io/InterviewMate-AI/)

---

## 📄 License

This project is open-source and developed for educational, recruitment preparation, and portfolio purposes.
