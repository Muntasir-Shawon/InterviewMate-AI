import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("gemini-1.5-flash")


def analyze_cv(cv_text: str):
    try:
        prompt = f"""
        Analyze the following CV.

        Return ONLY valid JSON.

        {{
          "ats_score": 0,
          "strengths": [],
          "weaknesses": [],
          "missing_skills": [],
          "suggestions": []
        }}

        CV:
        {cv_text}
        """

        response = model.generate_content(prompt)

        text = response.text.strip()

        # Remove markdown code blocks if Gemini adds them
        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()

        return json.loads(text)

    except Exception as e:
        return {
            "error": str(e)
        }