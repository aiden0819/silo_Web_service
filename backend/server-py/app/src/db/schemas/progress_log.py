from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from sqlalchemy import Column, Integer, ForeignKey
from datetime import datetime
from typing import Optional, Dict, List, Any
from .base import Base, TimestampMixin
from .user import User
# TypeORM의 enum을 Python 리스트로 정의
PROGRESS_LOG_TYPE_ENUM = ['roadmap', 'solo_training', 'hwasang_trainig']

class ProgressLog(Base, TimestampMixin):
    __tablename__ = 'progress_log'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    # 외래 키: user_id
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    
    # started_at: TypeORM 'timestamp'를 SQLAlchemy 'TIMESTAMP'로 매핑
    started_at: Mapped[datetime] = mapped_column(sa.TIMESTAMP(timezone=True), nullable=False)
    
    # type: TypeORM 'enum'을 SQLAlchemy 'Enum'으로 매핑
    type: Mapped[str] = mapped_column(
        sa.Enum(*PROGRESS_LOG_TYPE_ENUM, name='progress_log_type_enum', create_type=False),
        nullable=False
    )
    
    # data: TypeORM 'jsonb'를 SQLAlchemy 'JSON'으로 매핑 (ProgressLogData 구조 포함)
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
    
    # N:1 관계: user
    user: Mapped['User'] = relationship('User', backref='progress_logs')
    
    

class EvaluationScores:
    """JSON 필드 'data' 내부에 포함되는 평가 점수 구조"""
    overall: float
    ddaram: float
    ssro: float
    aladg: float
    ermdg: float
    active_score: Optional[int] = None

    def __init__(self, scores_data: Dict):
        self.overall = scores_data.get("overall", 0.0)
        self.ddaram = scores_data.get("ddaram", 0.0)
        self.ssro = scores_data.get("ssro", 0.0)
        self.aladg = scores_data.get("aladg", 0.0)
        self.ermdg = scores_data.get("ermdg", 0.0)
        self.active_score = scores_data.get("active_score")

class RoadmapEvaluation:
    """JSON 필드 'data' 내부에 포함되는 교안 평가 항목"""
    id: int
    type: str
    level: int
    evaluation_type: str
    active_score: Optional[int] = None
    score: float
    time_stamp: Optional[str] = None

    def __init__(self, gyoan_data: Dict):
        self.id = gyoan_data.get("id", 0)
        self.type = gyoan_data.get("type", "")
        self.level = gyoan_data.get("level", 0)
        self.evaluation_type = gyoan_data.get("evaluation_type", "")
        self.active_score = gyoan_data.get("active_score")
        self.score = gyoan_data.get("score", 0.0)
        self.time_stamp = gyoan_data.get("time_stamp", "")


class RoadmapData:
    """roadmap 데이터 구조"""
    name: str
    completed: bool
    gyoans: List[RoadmapEvaluation]
    evaluation: EvaluationScores

    def __init__(self, roadmap_data: Dict):
        self.name = roadmap_data.get("name", "")
        self.completed = roadmap_data.get("completed", False)
        self.gyoans = [RoadmapEvaluation(g) for g in roadmap_data.get("gyoans", [])]
        self.evaluation = EvaluationScores(roadmap_data.get("evaluation", {}))


class ProgressLogData:
    """ProgressLog 테이블의 'data' 필드 내부 구조를 담는 메인 클래스"""
    user_id: int
    is_diagnosis: bool
    roadmap: Optional[RoadmapData] = None
    evaluation: Optional[EvaluationScores] = None

    def __init__(self, raw_data: Dict):
        self.user_id = raw_data.get("user_id", 0)
        self.is_diagnosis = raw_data.get("is_diagnosis", False)
        
        if self.is_diagnosis:
            # 진단 데이터인 경우 evaluation 필드 처리
            evaluation_data = raw_data.get("evaluation", {})
            self.evaluation = EvaluationScores(evaluation_data)
            self.roadmap = None
        else:
            # 로드맵 데이터인 경우 roadmap 필드 처리
            roadmap_data = raw_data.get("roadmap", {})
            self.roadmap = RoadmapData(roadmap_data)
            self.evaluation = None
