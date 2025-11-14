from pydantic import BaseModel, Field
from datetime import datetime
from ..schemas.user_map_feedback import EvaluationScores
from ..schemas.user_map import Diagnosis


class ReportRequestDTO(BaseModel):
    """
    /report endpoint의 요청 DTO
    진단평가 점수와 진단 정보를 포함합니다.
    """
    user_id: int = Field(..., description="사용자 ID")
    evaluation_scores: EvaluationScores = Field(..., description="진단평가 점수")
    diagnosis: Diagnosis = Field(..., description="진단 정보")


class ReportResponseDTO(BaseModel):
    ai_feedback: str
    diagnosis: Diagnosis = Field(..., description="진단 정보")
    evaluation_scores: EvaluationScores = Field(..., description="진단평가 점수")
    time_stamp: datetime