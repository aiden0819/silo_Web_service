from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from typing import Optional, Dict
from .base import Base, TimestampMixin
from .user_map import UserMap
from .progress_log import ProgressLog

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


from typing import Dict, Optional, Any

# --- 1. EvaluationScores (평가 점수 구조) ---
class EvaluationScores:
    """평가 점수 상세 항목"""
    overall: float
    ddaram: float
    ssro: float
    aladg: float
    ermdg: float
    active_score: Optional[float]

    def __init__(self, data: Dict):
        self.overall = data.get("overall", 0.0)
        self.ddaram = data.get("ddaram", 0.0)
        self.ssro = data.get("ssro", 0.0)
        self.aladg = data.get("aladg", 0.0)
        self.ermdg = data.get("ermdg", 0.0)
        # 로드맵(roadmap) 평가에만 active_score가 있을 수 있음
        self.active_score = data.get("active_score") 

# --- 2. UserMapFeedBackData (메인 데이터 구조) ---
class UserMapFeedBackData:
    """UserMapFeedBack 테이블의 'data' 필드 내부 구조"""
    user_id: int
    is_diagnosis: bool
    time_stamp: str
    ai_feedback: str
    scores: EvaluationScores
    detail: Optional[Dict] # evaluation 또는 roadmap의 상세 내용

    def __init__(self, raw_data: Dict):
        self.user_id = raw_data.get("user_id")
        self.is_diagnosis = raw_data.get("is_evaluation", False)
        self.ai_feedback = raw_data.get("ai_feedback", "")
        
        # 'evaluation' 또는 'roadmap' 키를 사용하여 점수 및 상세 내용 추출
        detail_key = "evaluation" if self.is_diagnosis else "roadmap"
        self.detail = raw_data.get(detail_key, {})

        # 점수 정보는 detail 내부의 evaluation 키에서 가져옴
        scores_data = self.detail.get("evaluation") if self.detail.get("evaluation") else self.detail
        self.scores = EvaluationScores(scores_data)
        
        # time_stamp는 detail 객체 안에 있다고 가정
        self.time_stamp = self.detail.get("time_stamp", "")
