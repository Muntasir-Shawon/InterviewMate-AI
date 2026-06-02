from fastapi import FastAPI

from app.routes.cv import router as cv_router
from app.routes.interview import router as interview_router

app = FastAPI(
    title="InterviewMate AI"
)

app.include_router(
    cv_router,
    prefix="/api"
)

app.include_router(
    interview_router,
    prefix="/api"
)

@app.get("/")
def root():
    return {
        "message": "InterviewMate AI Backend Running"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }