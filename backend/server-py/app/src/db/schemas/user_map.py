from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from sqlalchemy import Column, Integer, ForeignKey
from typing import Optional, Dict, List, Any
from .base import Base, TimestampMixin
from .user import User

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
class Store:
    """포인트와 보석 정보"""
    point: int
    gems: int

    def __init__(self, data: Dict):
        self.point = data.get("point", 0)
        self.gems = data.get("gems", 0)

# --- Diagnosis ---

class Diagnosis:
    """진단 정보"""
    stroke: bool
    disease_name: str
    occurrence: str
    objective: int
    score: int
    gyoan_level: int
    intensity: str

    def __init__(self, data: Dict):
        self.stroke = data.get("stroke", False)
        self.disease_name = data.get("disease_name", "")
        self.occurrence = data.get("occurrence", "")
        self.objective = data.get("objective", 0)
        self.score = data.get("score", 0)
        self.gyoan_level = data.get("gyoan_level", 0)
        self.intensity = data.get("intensity", "")


# --- Week Activity ---

class WeekActivity:
    """주차별 활동 기록 (예: week_1)"""
    texts: Dict[str, Dict[str, Any]] # text_img, text_link 구조
    images: Dict[str, List[str]] # source 리스트
    link: Dict[str, List[str]] # source 리스트

    def __init__(self, data: Dict):
        # texts: {text_img: {...}, text_link: {...}}
        self.texts = data.get("texts", {})
        # images: {source: [...]}
        self.images = data.get("images", {})
        # link: {source: [...]}
        self.link = data.get("link", {})


# --- Main UserMapData ---

class UserMapData:
    """UserMap 테이블의 'data' 필드 내부 구조를 담는 메인 클래스"""
    # user1, user2 등의 사용자 정보 (동적 키 처리)
    users: Dict[str, Dict[str, Any]] 
    store: Store
    badge: List[str]
    diagnosis: Optional[Diagnosis]
    upload_weeks: Dict[str, WeekActivity] # 'upload' 내의 'week_X' 구조

    def __init__(self, raw_data: Dict):
        self.users = {}
        self.upload_weeks = {}
        
        # Store, Badge 추출
        self.store = Store(raw_data.get('store', {}))
        self.badge = raw_data.get('badge', [])
        
        # Diagnosis 추출
        diagnosis_data = raw_data.get('diagnosis')
        if diagnosis_data:
            self.diagnosis = Diagnosis(diagnosis_data)
        else:
            self.diagnosis = None
        
        # user1, user2 등 동적 사용자 정보 추출
        for key, value in raw_data.items():
            if key.startswith('user') and isinstance(value, dict):
                self.users[key] = value
                
        # Upload Data 처리 (week_X 구조)
        upload_data = raw_data.get('upload', {})
        
        # Dynamic week_X 키 처리
        for key, value in upload_data.items():
            if key.startswith('week_') and isinstance(value, dict):
                self.upload_weeks[key] = WeekActivity(value)
