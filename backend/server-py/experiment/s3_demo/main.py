import os
from dotenv import load_dotenv
from fastapi import FastAPI, File, UploadFile, HTTPException, status
from s3_service import upload_file_to_s3

# .env 환경변수 로드
load_dotenv()

S3_BUCKET_NAME = os.getenv("S3_BUCKET_NAME")

app = FastAPI(title="FastAPI S3 Image Upload Service")

@app.get("/")
def health_check():
    """서비스 상태 확인용 엔드포인트"""
    return {"status": "ok", "bucket": S3_BUCKET_NAME}


@app.post("/upload/image")
async def upload_image(file: UploadFile = File(...)):
    """
    클라이언트로부터 이미지를 받아 S3 'silosiro/' 경로에 업로드합니다.
    """
    
    # 1. 파일 타입 검증
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="이미지 파일만 업로드할 수 있습니다."
        )
        
    # 2. S3 서비스 호출: 파일 타입(접두사)을 'silosiro'로 지정
    # 이로 인해 파일은 s3://silosiro-s3/silosiro/ 경로에 저장됩니다.
    s3_url = await upload_file_to_s3(file, file_type="silosiro")

    if s3_url is None:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="파일 업로드에 실패했습니다. S3 설정 또는 권한을 확인해주세요."
        )

    # 3. 결과 반환
    return {
        "filename": file.filename,
        "s3_url": s3_url
    }

# 실행 명령어 (터미널에서)
# uvicorn main:app --reload
