import os
import io
import json
import re
from typing import Dict, Any
from dotenv import load_dotenv

load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

genai_client = None
if GEMINI_API_KEY:
    try:
        import google.generativeai as genai
        genai.configure(api_key=GEMINI_API_KEY)
        genai_client = genai
    except Exception as e:
        print(f"Failed to configure Gemini for CV analyzer: {e}")

def get_gemini_model():
    if not genai_client:
        return None
    for model_name in ["gemini-2.5-flash", "gemini-1.5-flash", "gemini-pro"]:
        try:
            return genai_client.GenerativeModel(model_name)
        except Exception:
            continue
    return None

def clean_json_response(text: str) -> str:
    text = text.strip()
    match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', text)
    if match:
        return match.group(1).strip()
    return text

def extract_text_from_file(file_bytes: bytes, filename: str = "") -> str:
    """Extract text from uploaded file (PDF, TXT, etc.)."""
    if filename.lower().endswith(".pdf") or file_bytes.startswith(b"%PDF"):
        try:
            from pypdf import PdfReader
            reader = PdfReader(io.BytesIO(file_bytes))
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            if text.strip():
                return text.strip()
        except Exception as e:
            print(f"Error parsing PDF with pypdf: {e}")

    # Fallback to text decoding
    try:
        return file_bytes.decode("utf-8")
    except UnicodeDecodeError:
        try:
            return file_bytes.decode("latin-1", errors="ignore")
        except Exception:
            return str(file_bytes[:2000])

def analyze_cv(cv_text: str) -> Dict[str, Any]:
    model = get_gemini_model()
    if model and cv_text.strip():
        try:
            prompt = f"""
            You are an expert Technical Recruiter and ATS (Applicant Tracking System) Specialist.
            Analyze the following resume/CV text thoroughly:

            RESUME TEXT:
            \"\"\"{cv_text[:6000]}\"\"\"

            Provide a rigorous, structured assessment. Return ONLY a valid JSON object matching this schema:
            {{
                "ats_score": 78,
                "candidate_name": "Detected Name or Candidate",
                "detected_role": "Detected Primary Role (e.g. Full Stack Developer)",
                "experience_level": "Entry / Mid / Senior",
                "summary": "2-3 sentence executive summary of candidate profile.",
                "strengths": [
                    "Strong hands-on experience with React and TypeScript.",
                    "Demonstrated project delivery with modern API architectures."
                ],
                "weaknesses": [
                    "Lacks quantitative impact metrics on major projects.",
                    "Limited mention of automated testing or CI/CD pipelines."
                ],
                "missing_skills": [
                    "Docker / Containerization",
                    "Unit & Integration Testing (Jest/Pytest)",
                    "Cloud Services (AWS/GCP)"
                ],
                "bullet_suggestions": [
                    "Rewrite 'Worked on dashboard' to 'Engineered real-time analytics dashboard with Next.js, cutting query latency by 35%.'",
                    "Add quantifiable metrics to key achievements using Google's X-Y-Z formula."
                ],
                "recommended_interview_topics": [
                    "State management and React rendering optimization",
                    "RESTful API design and database query optimization",
                    "CI/CD and deployment workflows"
                ]
            }}
            """
            response = model.generate_content(prompt)
            clean_text = clean_json_response(response.text)
            data = json.loads(clean_text)
            return data
        except Exception as e:
            print(f"Gemini API error during CV analysis: {e}")

    # Fallback heuristic analysis
    return get_fallback_cv_analysis(cv_text)

def get_fallback_cv_analysis(cv_text: str) -> Dict[str, Any]:
    length = len(cv_text)
    has_skills = any(w in cv_text.lower() for w in ["skills", "technologies", "experience", "education"])
    
    score = 75 if has_skills else 60
    if length > 500:
        score += 10
    score = min(score, 92)

    return {
        "ats_score": score,
        "candidate_name": "Applicant",
        "detected_role": "Software Engineer",
        "experience_level": "Mid-Level",
        "summary": "Solid technical background with relevant experience in modern software engineering principles and web technologies.",
        "strengths": [
            "Good presentation of core technical skills and tools.",
            "Relevant project and educational background.",
            "Clear role definitions and project experience."
        ],
        "weaknesses": [
            "Could include more measurable performance indicators and metrics.",
            "Action verbs can be strengthened across bullet points."
        ],
        "missing_skills": [
            "Automated Testing (CI/CD, Jest, PyTest)",
            "Cloud Infrastructure (AWS/GCP, Docker)",
            "System Architecture & Scaling"
        ],
        "bullet_suggestions": [
            "Quantify results: Specify user growth, performance improvements, or response times.",
            "Highlight leadership, cross-functional collaboration, and technical decision making."
        ],
        "recommended_interview_topics": [
            "System Design and High Availability",
            "Modern Framework Architecture & State Management",
            "Database Schema Design & Query Performance"
        ]
    }
