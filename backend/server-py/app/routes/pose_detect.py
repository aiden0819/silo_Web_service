from io import BytesIO

from fastapi import APIRouter, File, UploadFile
from fastapi.responses import JSONResponse
import mediapipe as mp
import numpy as np
from PIL import Image

from src.pose_detector.load import load_model

router = APIRouter()
recognizer = load_model()


@router.post("/pose_detector")
async def pose_detector(file: UploadFile = File(...)):
    """
    이미지 파일을 입력받아 포즈(제스처) 인식 결과와 확률 리스트를 반환합니다.
    """
    if recognizer is None:
        return JSONResponse(
            status_code=503,
            content={"error": "Gesture Recognizer 모델이 로드되지 않아 서비스를 이용할 수 없습니다."},
        )

    # STEP 1: 업로드된 이미지 파일 읽기
    try:
        image_bytes = await file.read()
        if not image_bytes:
            return JSONResponse(
                status_code=400,
                content={"error": "업로드된 파일이 비어 있습니다."},
            )

        # STEP 2: 업로드된 이미지를 NumPy 배열로 변환 후 MediaPipe Image 객체 생성
        pil_image = Image.open(BytesIO(image_bytes)).convert("RGB")
        np_image = np.array(pil_image)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=np_image)

        # STEP 3: 제스처 인식 수행
        recognition_result = recognizer.recognize(mp_image)

        # STEP 4: 결과 처리 및 확률 리스트 추출
        pose_probabilities = []
        if recognition_result.gestures:
            # 인식된 제스처 목록을 반복 처리
            for hand_gestures in recognition_result.gestures:
                for gesture in hand_gestures:
                    pose_probabilities.append(
                        {
                            "pose_name": gesture.category_name,
                            "probability": gesture.score,
                        }
                    )

        if not pose_probabilities:
            # 인식 결과가 없는 경우
            return {"message": "이미지에서 인식된 제스처가 없습니다.", "results": []}

        # STEP 5: 응답 반환
        return {"results": pose_probabilities}

    except Exception as e:  # pylint: disable=broad-except
        return JSONResponse(
            status_code=500, content={"error": f"파일 처리 중 에러 발생: {e}"}
        )
