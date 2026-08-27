import os
import json
import uuid
import re
from typing import List, Dict, Any, Optional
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
        print(f"Warning: Failed to initialize Google Generative AI client: {e}")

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
    """Extract and sanitize JSON string from AI response."""
    text = text.strip()
    match = re.search(r'```(?:json)?\s*([\s\S]*?)\s*```', text)
    if match:
        return match.group(1).strip()
    return text

# --- Core Interview Functions ---

def start_interview(
    role: str,
    category: str = "General",
    level: str = "Mid-Level",
    language: str = "English",
    cv_context: Optional[str] = None,
    question_count: int = 5
) -> Dict[str, Any]:
    session_id = str(uuid.uuid4())
    is_bangla = "bangla" in language.lower() or "bengali" in language.lower()

    model = get_gemini_model()
    if model:
        try:
            cv_snippet = f"Candidate Resume Context: {cv_context}" if cv_context else ""
            prompt = f"""
            You are an expert technical interviewer conducting a mock interview.
            Role: {role}
            Category: {category}
            Experience Level: {level}
            Language: {language}
            {cv_snippet}

            Task:
            1. Welcome the candidate warmly in 1 short sentence.
            2. Ask the FIRST interview question tailored to this role and level. The first question should be an introductory or conceptual question relevant to {role}.
            3. Provide 2-3 brief tips for the candidate.

            Return ONLY a valid JSON object matching this structure:
            {{
                "greeting_and_question": "Hello and welcome to your {role} mock interview! To begin, could you explain...",
                "tips": ["Structure your answer clearly", "Mention relevant tools and frameworks", "Give concrete examples"]
            }}
            """
            response = model.generate_content(prompt)
            clean_text = clean_json_response(response.text)
            data = json.loads(clean_text)
            return {
                "session_id": session_id,
                "role": role,
                "level": level,
                "language": language,
                "question_number": 1,
                "total_questions": question_count,
                "question": data.get("greeting_and_question", f"Welcome! To get started with your {role} interview, could you walk me through your core background and how you approach key challenges in {role}?"),
                "category": category,
                "tips": data.get("tips", ["Use the STAR method for behavioral parts", "Highlight real-world experience"])
            }
        except Exception as e:
            print(f"Gemini API error during start_interview: {e}")

    # Resilient fallback questions based on role
    fallback_q = get_fallback_first_question(role, level, is_bangla)
    return {
        "session_id": session_id,
        "role": role,
        "level": level,
        "language": language,
        "question_number": 1,
        "total_questions": question_count,
        "question": fallback_q["question"],
        "category": category,
        "tips": fallback_q["tips"]
    }

def handle_interview_turn(
    messages: List[Any],
    current_answer: str,
    role: str,
    level: str = "Mid-Level",
    language: str = "English",
    question_index: int = 1,
    total_questions: int = 5,
    category: str = "General"
) -> Dict[str, Any]:
    is_last_question = question_index >= total_questions
    is_bangla = "bangla" in language.lower() or "bengali" in language.lower()
    next_index = question_index + 1

    model = get_gemini_model()
    if model:
        try:
            history_lines = []
            for msg in messages[-6:]:
                r = msg.role if hasattr(msg, 'role') else msg.get('role', 'user')
                c = msg.content if hasattr(msg, 'content') else msg.get('content', '')
                history_lines.append(f"{r}: {c}")
            formatted_history = "\n".join(history_lines)

            next_q_example = "null" if is_last_question else '"Now, let\'s discuss scenario-based problem solving: How would you handle..."'

            prompt = f"""
            You are an expert AI interviewer for the role: {role} ({level}).
            Language: {language}
            Current Question Index: {question_index} of {total_questions}.
            Is this the final question of the interview? {is_last_question}

            Interview Transcript So Far:
            {formatted_history}

            Candidate's Latest Answer:
            "{current_answer}"

            Task:
            1. Provide a concise, constructive micro-feedback (1-2 sentences) acknowledging their response and highlighting 1 strong point or quick suggestion.
            2. If is_last_question is FALSE, formulate the NEXT question (Question #{next_index}). Progress logically (e.g. from fundamentals -> problem-solving -> architecture / scenario-based -> behavioral).
            3. If is_last_question is TRUE, set next_question to null and conclude the session politely.

            Return ONLY valid JSON:
            {{
                "feedback": "Great explanation on state management. You clearly articulated the difference between local and global state.",
                "next_question": {next_q_example},
                "suggested_keywords": ["Performance", "Scalability", "Optimization"],
                "model_guidance": "Focus on trade-offs and edge cases."
            }}
            """
            response = model.generate_content(prompt)
            clean_text = clean_json_response(response.text)
            data = json.loads(clean_text)

            return {
                "next_question": data.get("next_question"),
                "is_finished": is_last_question or (data.get("next_question") is None),
                "question_index": next_index if not is_last_question else total_questions,
                "total_questions": total_questions,
                "feedback": data.get("feedback", "Good response! You addressed the core principles effectively."),
                "suggested_keywords": data.get("suggested_keywords", ["Best Practices", "Design Patterns"]),
                "model_guidance": data.get("model_guidance", "Explain your reasoning step-by-step.")
            }
        except Exception as e:
            print(f"Gemini API error during handle_interview_turn: {e}")

    # Offline/Fallback response
    fallback_next = get_fallback_next_question(role, level, question_index, is_last_question, is_bangla)
    return {
        "next_question": fallback_next["next_question"],
        "is_finished": is_last_question,
        "question_index": next_index if not is_last_question else total_questions,
        "total_questions": total_questions,
        "feedback": fallback_next["feedback"],
        "suggested_keywords": ["Architecture", "Maintainability", "Performance"],
        "model_guidance": "Try referencing concrete production scenarios you have encountered."
    }

def evaluate_interview(
    role: str,
    level: str = "Mid-Level",
    language: str = "English",
    category: str = "General",
    transcript: List[Any] = []
) -> Dict[str, Any]:
    model = get_gemini_model()
    if model and transcript:
        try:
            formatted_transcript = []
            for item in transcript:
                r = item.role if hasattr(item, 'role') else item.get('role', 'user')
                c = item.content if hasattr(item, 'content') else item.get('content', '')
                formatted_transcript.append(f"{r.upper()}: {c}")
            transcript_text = "\n\n".join(formatted_transcript)

            prompt = f"""
            You are a Principal Hiring Manager evaluating a completed mock interview.
            Role: {role}
            Experience Level: {level}
            Category: {category}
            Language: {language}

            Full Interview Transcript:
            {transcript_text}

            Provide a comprehensive, objective performance evaluation.
            Return ONLY a valid JSON object matching this schema:
            {{
                "overall_score": 82,
                "grade": "A-",
                "summary": "Overall solid performance demonstrating good conceptual grasp of core technologies and clear communication.",
                "scores_breakdown": {{
                    "technical_accuracy": 85,
                    "problem_solving": 80,
                    "communication": 82,
                    "confidence_structure": 81
                }},
                "strengths": [
                    "Clear articulation of technical concepts and trade-offs.",
                    "Structured approach to problem breakdown."
                ],
                "areas_for_improvement": [
                    "Include more quantitative metrics when discussing project outcomes.",
                    "Deepen understanding of distributed systems edge cases."
                ],
                "question_evaluations": [
                    {{
                        "question_number": 1,
                        "question": "Question text...",
                        "candidate_answer": "Candidate answer text...",
                        "score": 85,
                        "feedback": "Clear explanation of core principles.",
                        "ideal_answer": "An ideal answer should include...",
                        "key_points_covered": ["Covered X", "Explained Y"],
                        "key_points_missed": ["Could mention Z"]
                    }}
                ],
                "recommended_topics": ["System Design", "Concurrency", "Cache Strategies"],
                "readiness_status": "Interview Ready"
            }}
            """
            response = model.generate_content(prompt)
            clean_text = clean_json_response(response.text)
            data = json.loads(clean_text)
            return data
        except Exception as e:
            print(f"Gemini API error during evaluate_interview: {e}")

    # Fallback Evaluation
    return get_fallback_evaluation(role, level, transcript)

def generate_questions(role: str, level: str, category: str = "General", language: str = "English") -> str:
    model = get_gemini_model()
    if model:
        try:
            prompt = f"""
            Generate 10 comprehensive interview questions for:
            Role: {role}
            Category: {category}
            Experience Level: {level}
            Language: {language}

            Include:
            - 4 Technical Deep-Dive Questions
            - 3 Problem Solving / System Scenario Questions
            - 3 Behavioral (STAR method) & Culture Questions

            Format nicely as a clean structured list with sample evaluation focus.
            """
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            print(f"Gemini API error in generate_questions: {e}")

    return f"""
    ### 10 Mock Interview Questions for {role} ({level})

    **Technical Questions:**
    1. What are the key architecture design patterns you frequently use in {role}, and why?
    2. How do you approach error handling, logging, and performance profiling in production systems?
    3. Can you explain how memory management and concurrency are handled in your preferred stack?
    4. How do you ensure high test coverage and reliability (Unit, Integration, E2E)?

    **Problem Solving & Scenario:**
    5. Imagine your application suddenly experiences a 10x traffic spike and latency degrades. What steps do you take to diagnose and mitigate?
    6. How would you design a robust caching layer to reduce database load?
    7. Describe a situation where you had to refactor a legacy codebase under tight deadlines.

    **Behavioral & Teamwork:**
    8. Describe a technical disagreement you had with a teammate and how you reached consensus.
    9. Tell me about a critical bug that made it to production and what you learned from the post-mortem.
    10. How do you stay updated with emerging tools and best practices in {role}?
    """

# --- Helper Fallback Data ---

def get_fallback_first_question(role: str, level: str, is_bangla: bool) -> Dict[str, Any]:
    if is_bangla:
        return {
            "question": f"স্বাগতম! আপনার {role} ({level}) মক ইন্টারভিউতে। শুরুতেই, আপনার ব্যাকগ্রাউন্ড এবং {role} হিসেবে কাজ করার মূল অভিজ্ঞতা সম্পর্কে সংক্ষেপে বলুন।",
            "tips": ["আপনার মূল দক্ষতা ও প্রজেক্টের কথা উল্লেখ করুন", "স্পষ্ট ও আত্মবিশ্বাসের সাথে উত্তর দিন"]
        }
    
    role_lower = role.lower()
    if "frontend" in role_lower or "react" in role_lower or "web" in role_lower:
        q = f"Welcome to your {role} mock interview! To start off, could you walk me through your experience with modern frontend architecture, state management, and how you optimize web rendering performance?"
    elif "backend" in role_lower or "python" in role_lower or "node" in role_lower:
        q = f"Welcome! To begin our {role} interview, could you describe how you design resilient backend REST/GraphQL APIs, manage database transactions, and handle asynchronous tasks?"
    elif "data" in role_lower or "ml" in role_lower or "ai" in role_lower:
        q = f"Welcome! To start our session, could you describe your typical end-to-end data/ML pipeline workflow, from data preprocessing to model evaluation and deployment?"
    else:
        q = f"Welcome to your {role} ({level}) interview! To start, please introduce yourself and walk me through a major project you built, highlighting your core technical decisions."
    
    return {
        "question": q,
        "tips": ["Structure your answer with clear context and outcomes", "Highlight technologies and decision rationale", "Keep it concise (1-2 minutes)"]
    }

def get_fallback_next_question(role: str, level: str, current_q: int, is_last: bool, is_bangla: bool) -> Dict[str, Any]:
    if is_last:
        return {
            "next_question": None,
            "feedback": "ধন্যবাদ! ইন্টারভিউ শেষ হয়েছে।" if is_bangla else "Thank you! You have completed all the questions for this interview session."
        }

    questions_bank = [
        "How do you handle performance bottlenecks and optimize latency when system throughput spikes?",
        "Can you describe a complex bug you diagnosed in production? What debugging tools and methodologies did you use?",
        "How do you approach writing clean, testable code and managing CI/CD automated deployment pipelines?",
        "Tell me about a time you had to balance technical debt with delivering a high-priority product feature."
    ]

    q_text = questions_bank[(current_q - 1) % len(questions_bank)]
    if is_bangla:
        q_text = f"পরবর্তী প্রশ্ন (প্রশ্ন #{current_q + 1}): আপনার প্রজেক্টে পারফরম্যান্স অপটিমাইজেশন এবং এরর হ্যান্ডলিং কীভাবে ম্যানেজ করেন?"

    return {
        "next_question": f"Question {current_q + 1}: {q_text}",
        "feedback": "Solid answer! You demonstrated practical domain knowledge and clear problem structure."
    }

def get_fallback_evaluation(role: str, level: str, transcript: List[Any]) -> Dict[str, Any]:
    q_evals = []
    q_num = 1
    for i in range(0, len(transcript), 2):
        q = transcript[i]
        a = transcript[i+1] if i+1 < len(transcript) else None
        q_content = q.content if hasattr(q, 'content') else (q.get('content') if isinstance(q, dict) else str(q))
        a_content = (a.content if hasattr(a, 'content') else (a.get('content') if isinstance(a, dict) else str(a))) if a else "No answer provided."
        
        q_evals.append({
            "question_number": q_num,
            "question": q_content[:150] + ("..." if len(q_content) > 150 else ""),
            "candidate_answer": a_content[:200] + ("..." if len(a_content) > 200 else ""),
            "score": 82,
            "feedback": "Answer demonstrates relevant practical understanding.",
            "ideal_answer": "A comprehensive answer details the architecture, trade-offs, edge cases, and measurable impact.",
            "key_points_covered": ["Relevant framework knowledge", "Logical workflow"],
            "key_points_missed": ["Could add specific performance metrics"]
        })
        q_num += 1

    return {
        "overall_score": 84,
        "grade": "A",
        "summary": f"Good performance for a {level} {role}. You communicated effectively and demonstrated foundational technical competencies.",
        "scores_breakdown": {
            "technical_accuracy": 85,
            "problem_solving": 82,
            "communication": 86,
            "confidence_structure": 83
        },
        "strengths": [
            "Clear and confident communication style.",
            "Strong grasp of core engineering principles.",
            "Good logical sequencing of thoughts."
        ],
        "areas_for_improvement": [
            "Include concrete examples with quantifiable impact (e.g., reduced latency by 30%).",
            "Discuss security and edge-case handling more proactively."
        ],
        "question_evaluations": q_evals if q_evals else [
            {
                "question_number": 1,
                "question": f"Overview of {role} experience and architecture approach.",
                "candidate_answer": "Demonstrated solid technical foundation.",
                "score": 84,
                "feedback": "Well-structured response.",
                "ideal_answer": "Clear explanation covering architecture, scalability, and maintainability.",
                "key_points_covered": ["Core tools", "Design choices"],
                "key_points_missed": ["Quantitative results"]
            }
        ],
        "recommended_topics": ["System Scalability", "Performance Profiling", "Security Best Practices"],
        "readiness_status": "Interview Ready"
    }
