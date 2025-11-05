from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from sqlalchemy import Column, Integer, ForeignKey
from typing import Optional, Dict, List, Any
from .base import Base, TimestampMixin
from .user import User
from pydantic import BaseModel, Field
from datetime import datetime

# TypeORM의 enum을 Python 리스트로 정의
USER_RELATION_ENUM = ['caregiver', 'therapist']

class UserMap(Base, TimestampMixin):
    __tablename__ = 'user_map'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    # Foreign Keys (User 테이블 참조)
    user1_id = Column(Integer, ForeignKey("user.id"), nullable=False) 
    user2_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    
    # Enum Type
    relation: Mapped[str] = mapped_column(
        sa.Enum(*USER_RELATION_ENUM, name='user_relation_enum', create_type=False),
        nullable=False
    )
    
    is_uploaded: Mapped[bool] = mapped_column(sa.Boolean, nullable=False, default=False)
    
    # data: UserMapData 구조를 담는 JSON 타입
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
    
    # Relationships (User 모델은 외부에서 정의되었다고 가정)
    user1: Mapped['User'] = relationship('User', foreign_keys=[user1_id], backref='maps_as_user1')
    user2: Mapped['User'] = relationship('User', foreign_keys=[user2_id], backref='maps_as_user2')


# --- Store ---
class Store(BaseModel):
    """포인트와 보석 정보"""
    point: int = 0
    gems: int = 0

# --- Diagnosis ---
class Diagnosis(BaseModel):
    """진단 정보"""
    stroke: bool = False
    disease_name: str = ""
    occurrence: str = ""
    objective: str = ""
    score: int = 0
    gyoan_level: int = 0
    intensity: str = ""

# --- Week Activity ---
class WeekActivity(BaseModel):
    """주차별 활동 기록 (예: week_1)"""
    texts: Dict[str, Dict[str, Any]] = Field(default_factory=dict)
    images: Dict[str, List[str]] = Field(default_factory=dict)
    link: Dict[str, List[str]] = Field(default_factory=dict)

# --- Main UserMapData ---
class UserMapData(BaseModel):
    """UserMap 테이블의 'data' 필드 내부 구조를 담는 메인 클래스"""
    users: Dict[str, Dict[str, Any]] = Field(default_factory=dict)
    store: Store = Field(default_factory=Store)
    badge: List[str] = Field(default_factory=list)
    diagnosis: Optional[Diagnosis] = None
    upload_weeks: Dict[str, WeekActivity] = Field(default_factory=dict)
