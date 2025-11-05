from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from typing import Optional, Dict
from .base import Base, TimestampMixin
from .user_map import UserMap
from .progress_log import ProgressLog
from pydantic import BaseModel, Field
from typing import Dict, Optional, Any
from datetime import datetime

class UserMapFeedBack(Base, TimestampMixin):
    """
    UserMap(환자-보호자 관계) 활동에 대한 피드백, 평가 점수, AI 피드백 등을 저장하는 모델.
    """
    __tablename__ = 'user_map_feedback'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    # 외래 키: UserMap ID (어떤 관계에 대한 피드백인지 참조)
    usermap_id: Mapped[int] = mapped_column(sa.Integer, sa.ForeignKey('user_map.id'), nullable=False, index=True)
    
    # 외래 키: ProgressLog ID (선택 사항 - 특정 진단/활동 로그에 대한 피드백일 경우 참조)
    progress_log_id: Mapped[Optional[int]] = mapped_column(sa.Integer, sa.ForeignKey('progress_log.id'), nullable=True, index=True)
    
    # data: 평가 점수, AI 피드백 등 복합 데이터를 담는 JSON 타입
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
    
    # N:1 관계: UserMap
    usermap: Mapped['UserMap'] = relationship('UserMap', backref='feedbacks')
    
    # N:1 관계: ProgressLog (optional)
    progress_log: Mapped[Optional['ProgressLog']] = relationship('ProgressLog', backref='usermap_feedbacks')


# --- 1. EvaluationScores (평가 점수 구조) ---
class EvaluationScores(BaseModel):
    """평가 점수 상세 항목"""
    overall: float
    ddaram: float
    ssro: float
    aladg: float
    ermdg: float
    active_score: Optional[float] = None

# --- 2. UserMapFeedBackData (메인 데이터 구조) ---
class UserMapFeedBackData(BaseModel):
    """UserMapFeedBack 테이블의 'data' 필드 내부 구조"""
    user_id: int
    is_evaluation: bool = Field(..., alias="is_diagnosis") # is_diagnosis로 받아서 is_evaluation으로 매핑
    time_stamp: str
    ai_feedback: str
    evaluation: EvaluationScores = Field(..., alias="scores") # scores로 받아서 evaluation으로 매핑
    diagnosis: Optional[dict] = None # 'detail' 필드를 대체하며, raw dict 형태로 진단 정보 저장
    # pydantic V2에서는 field alias를 사용하여 초기화 시 데이터 매핑을 처리합니다.

    model_config = {"arbitrary_types_allowed": True}
