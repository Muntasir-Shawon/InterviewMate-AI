import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_questions(role: str, level: str):

    prompt = f"""
    Generate 10 interview questions for:

    Role: {role}
    Experience Level: {level}

    Include:
    - Technical Questions
    - Problem Solving Questions
    - Behavioral Questions

    Return the questions as a numbered list.
    """

    response = model.generate_content(prompt)

    return response.text