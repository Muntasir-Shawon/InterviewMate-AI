from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class InterviewRequest(BaseModel):
    role: str
    level: str
    category: Optional[str] = "General"
    language: Optional[str] = "English"

class InterviewStartRequest(BaseModel):
    role: str
    category: Optional[str] = "Software Engineering"
    level: Optional[str] = "Mid-Level"
    language: Optional[str] = "English"
    cv_context: Optional[str] = None
    question_count: Optional[int] = 5

class InterviewStartResponse(BaseModel):
    session_id: str
    role: str
    level: str
    language: str
    question_number: int
    total_questions: int
    question: str
    category: str
    tips: List[str] = []

class ChatMessage(BaseModel):
    role: str # "interviewer" or "candidate" or "system"
    content: str
    timestamp: Optional[str] = None

class InterviewChatRequest(BaseModel):
    messages: List[ChatMessage]
    current_answer: str
    role: str
    level: Optional[str] = "Mid-Level"
    language: Optional[str] = "English"
    question_index: int = 1
    total_questions: int = 5
    category: Optional[str] = "General"

class InterviewChatResponse(BaseModel):
    next_question: Optional[str] = None
    is_finished: bool = False
    question_index: int
    total_questions: int
    feedback: Optional[str] = None
    suggested_keywords: List[str] = []
    model_guidance: Optional[str] = None

class QuestionEvaluation(BaseModel):
    question_number: int
    question: str
    candidate_answer: str
    score: int # 0-100
    feedback: str
    ideal_answer: str
    key_points_covered: List[str] = []
    key_points_missed: List[str] = []

class ScoresBreakdown(BaseModel):
    technical_accuracy: int
    problem_solving: int
    communication: int
    confidence_structure: int

class InterviewEvaluationRequest(BaseModel):
    role: str
    level: Optional[str] = "Mid-Level"
    language: Optional[str] = "English"
    category: Optional[str] = "General"
    transcript: List[ChatMessage]

class InterviewEvaluationResponse(BaseModel):
    overall_score: int
    grade: str # "A+", "A", "B", "C", "Needs Practice"
    summary: str
    scores_breakdown: ScoresBreakdown
    strengths: List[str]
    areas_for_improvement: List[str]
    question_evaluations: List[QuestionEvaluation]
    recommended_topics: List[str]
    readiness_status: str # "Interview Ready", "Nearly Ready", "Needs Work"

class CVAnalysisResponse(BaseModel):
    ats_score: int
    candidate_name: Optional[str] = "Candidate"
    detected_role: Optional[str] = None
    experience_level: Optional[str] = None
    summary: str
    strengths: List[str]
    weaknesses: List[str]
    missing_skills: List[str]
    bullet_suggestions: List[str]
    recommended_interview_topics: List[str]
