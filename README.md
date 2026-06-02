# 🎯 InterviewMate AI

An AI-powered interview preparation platform designed to help job seekers improve their resumes and prepare for technical interviews.

## 🚀 Features

### 📄 AI CV Analyzer
- Upload a CV in PDF format
- Analyze resume content using AI
- Identify strengths and weaknesses
- Receive personalized improvement suggestions

### 🎤 AI Interview Question Generator
- Generate role-specific interview questions
- Supports Entry, Mid, and Senior level positions
- Technical and behavioral questions
- AI-powered question generation using Gemini

### 🌐 Modern Web Interface
- Responsive UI built with Next.js
- FastAPI backend
- RESTful API architecture
- Easy-to-use dashboard

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- FastAPI
- Python
- Pydantic

### AI Integration
- Google Gemini API

### Version Control
- Git
- GitHub

---

## 📁 Project Structure

```text
InterviewMate-AI/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── schemas/
│   │   └── models/
│
├── frontend/
│   ├── src/
│   ├── public/
│
├── docs/
├── docker/
├── requirements.txt
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Muntasir-Shawon/InterviewMate-AI.git
cd InterviewMate-AI
```

### Backend Setup

```bash
cd backend

python -m venv .venv

# Windows
.venv\Scripts\activate

pip install -r ../requirements.txt

uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## API Documentation

After running the backend:

```text
http://127.0.0.1:8000/docs
```

Swagger UI provides interactive API testing.

---

## Future Improvements

- Mock interview simulation
- Voice-based interview practice
- Bangla + English multilingual support
- AI interview feedback system
- Resume scoring system
- User authentication and profile management

---

## Author

**Muntasir Shawon**

Computer Science & Engineering Graduate

GitHub: https://github.com/Muntasir-Shawon

---

## License

This project is developed for educational and portfolio purposes.