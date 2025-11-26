"""
MediaPipe Gesture Recognizer 로더.

앱 시작 시 한 번만 모델을 메모리에 올려서 재사용하기 위한 헬퍼입니다.
"""

from functools import lru_cache
from pathlib import Path
from typing import Optional

from mediapipe.tasks import python
from mediapipe.tasks.python import vision

MODEL_PATH = Path(__file__).with_name("gesture_recognizer.task")


@lru_cache(maxsize=1)
def load_model() -> Optional[vision.GestureRecognizer]:
    """
    MediaPipe Gesture Recognizer 모델을 로드하고 재사용할 수 있도록 반환한다.

    Returns:
        GestureRecognizer 인스턴스 또는 로드에 실패한 경우 None.
    """

    # Gesture Recognizer 모델 로드 (앱 시작 시 한 번만 로드)
    try:
        with open(MODEL_PATH, "rb") as f:
            model_bytes = f.read()

        # MediaPipe 모델 초기화 옵션 설정
        # max_num_hands를 1로 설정하여 하나의 이미지에서 가장 높은 점수의 제스처 1개만 처리
        base_options = python.BaseOptions(model_asset_buffer=model_bytes)
        options = vision.GestureRecognizerOptions(
            base_options=base_options,
            running_mode=vision.RunningMode.IMAGE,
            num_hands=1,  # 단일 제스처만 처리하도록 설정
        )
        recognizer = vision.GestureRecognizer.create_from_options(options)
        print("MediaPipe Gesture Recognizer 모델 로드 성공.")
        return recognizer
    except FileNotFoundError:
        print(
            f"에러: '{MODEL_PATH}' 모델 파일을 찾을 수 없습니다. 엔드포인트가 작동하지 않습니다."
        )
    except Exception as e:  # pylint: disable=broad-except
        print(f"MediaPipe 모델 로드 중 예기치 않은 에러 발생: {e}")

    return None
