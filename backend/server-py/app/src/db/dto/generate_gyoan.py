from typing import List, Dict
from pydantic import BaseModel

class ImageFileItem(BaseModel):
    word: str
    file: str # 실제로는 FastAPI에서는 UploadFile이 올 수 있음

class GenerateGyoanDTO(BaseModel):
    user_id: str
    words: List[str]
    image_files: List[ImageFileItem]

    def create_gyoan_entity(self) -> dict:
        # 교안 엔티티 생성 (DB 저장은 service 레이어에서 처리)
        return {
            "user_id": self.user_id,
            "words": self.words,
            "type": "같은글자",
            "difficulty": 1
        }

    # 실제로는 service 레이어에서 처리
    async def save_images_to_s3(self, s3_client) -> List[Dict]:
        result = []
        for image_item in self.image_files:
            file_name = f"{self.user_id}_{image_item.word}.jpg"
            # s3 업로드 (pseudo code)
            s3_client.upload_file(image_item.file, file_name)
            url = f"https://<your_bucket>.s3.amazonaws.com/{file_name}"
            result.append({"word": image_item.word, "url": url})
        return result