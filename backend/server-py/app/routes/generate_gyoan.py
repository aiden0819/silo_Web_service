from fastapi import APIRouter, Query
from fastapi.responses import FileResponse
from src.tts_generator import TTSGenerator
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()

@router.get("/generate_gyoan")
def generate_gyoan(subject: str = Query(...), user_id: str = Query(...)):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        return {"error": "GEMINI_API_KEY environment variable not set"}
    tts_gen = TTSGenerator(api_key=api_key)
    file_path = tts_gen.generate(subject, user_id)
    return FileResponse(path=file_path, filename=os.path.basename(file_path), media_type='audio/wav')
