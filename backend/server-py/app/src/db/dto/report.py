from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
from ..schemas.user_map_feedback import EvaluationScores
from ..schemas.user_map import Diagnosis


class ReportRequestDTO(BaseModel):
    """
    /report_first endpoint의 요청 DTO
    진단평가 점수와 진단 정보를 포함합니다.
    """
    user_id: int = Field(..., description="사용자 ID")
    evaluation_scores: EvaluationScores = Field(..., description="진단평가 점수")
    diagnosis: Diagnosis = Field(..., description="진단 정보")

class ReportTrainRequestDTO(BaseModel):
    """
    /report_train endpoint의 요청 DTO
    각 평가 분야별로 더할 값들을 optional하게 받습니다.
    제공된 값은 기존 점수에 더해집니다.
    """
    user_id: int = Field(..., description="사용자 ID")
    ddaram: Optional[float] = Field(None, description="ddaram 에 더할 값 (optional)")
    ssro: Optional[float] = Field(None, description="ssro 에 더할 값 (optional)")
    aladg: Optional[float] = Field(None, description="aladg 에 더할 값 (optional)")
    ermdg: Optional[float] = Field(None, description="ermdg 에 더할 값 (optional)")
    active_score: Optional[float] = Field(None, description="active_score 에 더할 값 (optional)")


class ReportResponseDTO(BaseModel):
    ai_feedback: str
    diagnosis: Diagnosis = Field(..., description="진단 정보")
    evaluation_scores: EvaluationScores = Field(..., description="진단평가 점수")
    time_stamp: datetime

