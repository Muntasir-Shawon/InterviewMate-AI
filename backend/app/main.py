from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.cv import router as cv_router
from app.routes.interview import router as interview_router

app = FastAPI(
    title="InterviewMate AI",
    description="Interactive AI Mock Interview Engine with Chat, Voice, and CV Analysis",
    version="2.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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
        "message": "InterviewMate AI Backend Running",
        "version": "2.0.0",
        "endpoints": [
            "/api/interview/start",
            "/api/interview/chat",
            "/api/interview/evaluate",
            "/api/generate-questions",
            "/api/analyze-cv"
        ]
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }
