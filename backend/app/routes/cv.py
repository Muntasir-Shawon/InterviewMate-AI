from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from app.services.cv_analyzer import analyze_cv, extract_text_from_file

router = APIRouter()

@router.post("/analyze-cv")
async def analyze(
    file: Optional[UploadFile] = File(None),
    raw_text: Optional[str] = Form(None)
):
    try:
        cv_text = ""
        if file and file.filename:
            content = await file.read()
            cv_text = extract_text_from_file(content, file.filename)
        elif raw_text:
            cv_text = raw_text.strip()
        else:
            raise HTTPException(status_code=400, detail="Please provide a CV file or raw resume text.")

        if not cv_text:
            raise HTTPException(status_code=400, detail="Could not extract text from the provided file.")

        result = analyze_cv(cv_text)
        return result
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
