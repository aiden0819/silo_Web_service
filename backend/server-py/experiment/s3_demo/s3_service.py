import os
from dotenv import load_dotenv
import boto3
from fastapi import UploadFile
from botocore.exceptions import ClientError
import uuid

# .env 파일의 환경변수 로드
load_dotenv()

# 환경변수로부터 S3 관련 정보 추출
AWS_ACCESS_KEY_ID = os.getenv("AWS_ACCESS_KEY_ID")
AWS_SECRET_ACCESS_KEY = os.getenv("AWS_SECRET_ACCESS_KEY")
S3_REGION = os.getenv("S3_REGION")
S3_BUCKET_NAME = os.getenv("S3_BUCKET_NAME")

# boto3 S3 클라이언트 초기화 (환경 변수 사용)
s3_client = boto3.client(
    "s3",
    aws_access_key_id=AWS_ACCESS_KEY_ID,
    aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
    region_name=S3_REGION
)

async def upload_file_to_s3(file: UploadFile, file_type: str) -> str | None:
    """
    FastAPI의 UploadFile 객체를 받아 S3에 업로드하고, S3 URL을 반환합니다.
    
    file_type 인수가 S3 버킷 내의 경로(접두사)로 사용됩니다.
    예: file_type이 "silosiro"이면, 경로는 silosiro/uuid.jpg가 됩니다.
    """
    try:
        # 파일 이름 충돌 방지를 위해 UUID를 사용하고 원본 확장자를 유지
        file_extension = file.filename.split(".")[-1]
        unique_filename = f"{uuid.uuid4()}.{file_extension}"
        
        # S3에 저장될 경로 및 파일명 (예: silosiro/a1b2c3d4.jpg)
        s3_key = f"{file_type}/{unique_filename}"
        
        # 파일 내용을 메모리에서 S3로 직접 업로드
        s3_client.upload_fileobj(
            file.file,                       # 업로드할 파일 객체
            S3_BUCKET_NAME,                  # 대상 버킷 이름
            s3_key,                          # S3 내 파일 경로/이름
            ExtraArgs={
                "ContentType": file.content_type  # Content-Type 설정
            }
        )
        
        # 업로드된 파일의 공개 URL을 생성하여 반환
        s3_url = f"https://{S3_BUCKET_NAME}.s3.{S3_REGION}.amazonaws.com/{s3_key}"
        return s3_url
        
    except ClientError as e:
        print(f"S3 Upload Error: {e}")
        return None
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return None
