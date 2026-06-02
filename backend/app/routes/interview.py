from fastapi import APIRouter
from app.schemas.interview import InterviewRequest
from app.services.interview_generator import generate_questions

router = APIRouter()


@router.post("/generate-questions")
async def generate(request: InterviewRequest):

    result = generate_questions(
        request.role,
        request.level
    )

    return {
        "questions": result
    }