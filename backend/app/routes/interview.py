from fastapi import APIRouter, HTTPException
from app.schemas.interview import (
    InterviewRequest,
    InterviewStartRequest,
    InterviewStartResponse,
    InterviewChatRequest,
    InterviewChatResponse,
    InterviewEvaluationRequest,
    InterviewEvaluationResponse
)
from app.services.interview_generator import (
    start_interview,
    handle_interview_turn,
    evaluate_interview,
    generate_questions
)

router = APIRouter()

@router.post("/interview/start", response_model=InterviewStartResponse)
async def start_session(request: InterviewStartRequest):
    try:
        result = start_interview(
            role=request.role,
            category=request.category or "General",
            level=request.level or "Mid-Level",
            language=request.language or "English",
            cv_context=request.cv_context,
            question_count=request.question_count or 5
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/interview/chat", response_model=InterviewChatResponse)
async def chat_turn(request: InterviewChatRequest):
    try:
        result = handle_interview_turn(
            messages=request.messages,
            current_answer=request.current_answer,
            role=request.role,
            level=request.level or "Mid-Level",
            language=request.language or "English",
            question_index=request.question_index,
            total_questions=request.total_questions,
            category=request.category or "General"
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/interview/evaluate", response_model=InterviewEvaluationResponse)
async def get_evaluation(request: InterviewEvaluationRequest):
    try:
        result = evaluate_interview(
            role=request.role,
            level=request.level or "Mid-Level",
            language=request.language or "English",
            category=request.category or "General",
            transcript=request.transcript
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/generate-questions")
async def generate(request: InterviewRequest):
    try:
        result = generate_questions(
            role=request.role,
            level=request.level,
            category=request.category or "General",
            language=request.language or "English"
        )
        return {
            "questions": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
