from fastapi import APIRouter, UploadFile, File
from app.services.cv_analyzer import analyze_cv

router = APIRouter()


@router.post("/analyze-cv")
async def analyze(file: UploadFile = File(...)):
    content = await file.read()

    text = content.decode(errors="ignore")

    result = analyze_cv(text)

    return result