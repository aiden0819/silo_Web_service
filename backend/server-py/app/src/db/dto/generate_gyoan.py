from typing import List, Dict
from pydantic import BaseModel
from fastapi import UploadFile # Import UploadFile
from app.src.utils.s3 import get_s3_client, BUCKET_NAME # Import S3 client

class ImageFileItem(BaseModel):
    word: str
    file: UploadFile # Change type to UploadFile

class GenerateGyoanDTO(BaseModel):
    user_id: str
    words: List[str]
    image_files: List[ImageFileItem]

    # This will be called by the service layer to create the Gyoan entity
    def create_gyoan_entity(self, s3_image_urls: List[Dict]) -> dict: # s3_image_urls를 인자로 받도록 수정
        # GYOAN_TYPE_ENUM=그림보고이름, LEVEL_ENUM=1, EVALUATION_TYPE_ENUM=이름대기
        gyoan_type = "그림보고이름"
        level = "1"
        evaluation_type = "이름대기"
        is_user_created = True
        
        # 교안 제목 생성 (예: "그림보고이름 교안 - [단어1, 단어2...]")
        title = gyoan_type

        # words 필드 구성
        gyoan_words_list = []
        # S3 URL과 단어를 매칭
        s3_url_map = {item["word"]: item["url"] for item in s3_image_urls}

        for word in self.words:
            image_url = s3_url_map.get(word, "") # 해당 단어에 매칭되는 S3 URL
            gyoan_words_list.append({
                "word": word,
                "image": image_url,
                "sound": {"path": "", "start": 0, "end": 0}, # 사운드 정보는 현재 없으므로 빈 값
                "data": {
                    "word": word,
                    "option": [], # 그림보고이름은 선택지가 없을 수 있음
                    "a_idx": 0    # 그림보고이름은 정답 인덱스가 없을 수 있음
                }
            })
        
        # GyoanWords 구조
        gyoan_words_data = {
            "base_path": {"img": f"https://{BUCKET_NAME}.s3.amazonaws.com/{self.user_id}/images/", 
                        "sound": f"https://{BUCKET_NAME}.s3.amazonaws.com/{self.user_id}/sounds/"}, # TODO: 실제 S3 base path로 변경
            "words": gyoan_words_list
        }

        # GyoanData 구조 (그림보고이름 유형에서는 간단하게 구성)
        gyoan_data_desc = []
        for word in self.words:
            gyoan_data_desc.append({
                "word": word,
                "sound": {"path": "", "start": 0, "end": 0} # 사운드 정보는 현재 없으므로 빈 값
            })
        gyoan_data = {"desc": gyoan_data_desc}


        return {
            "title": title,
            "is_user_created": is_user_created,
            "type": gyoan_type,
            "level": level,
            "evaluation_type": evaluation_type,
            "data": gyoan_data,
            "words": gyoan_words_data
        }

    async def save_images_to_s3(self) -> List[Dict]: # s3_client 인자 제거
        s3_client = get_s3_client() # S3 클라이언트 가져오기
        result = []
        for image_item in self.image_files:
            # Generate a unique file name, e.g., user_id/word.jpg
            file_name = f"{self.user_id}/images/{image_item.word}.{image_item.file.filename.split('.')[-1]}"
            
            try:
                # Upload the file to S3
                # The file-like object is accessible via image_item.file.file
                s3_client.upload_fileobj(image_item.file.file, BUCKET_NAME, file_name)
                url = f"https://{BUCKET_NAME}.s3.amazonaws.com/{file_name}"
                result.append({"word": image_item.word, "url": url})
            except Exception as e:
                print(f"Error uploading {file_name} to S3: {e}")
                # Optionally, handle error more gracefully, e.g., return a default URL or raise an exception
                result.append({"word": image_item.word, "url": ""}) # Empty URL on failure
        return result