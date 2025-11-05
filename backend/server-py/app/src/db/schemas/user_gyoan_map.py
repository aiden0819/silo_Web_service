from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from sqlalchemy import Column, Integer, ForeignKey
from typing import Optional, Dict
from .base import Base, TimestampMixin
from .user import User
from .gyoan import Gyoan

class UserGyoanMap(Base, TimestampMixin):
    """
    사용자(User)와 교안(Gyoan) 간의 매핑 및 활동 기록을 저장하는 모델.
    """
    __tablename__ = 'user_gyoan_map'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    # 외래 키: 사용자 ID (User 테이블 참조)
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    
    # 외래 키: 교안 ID (Gyoan 테이블 참조)
    gyoan_id = Column(Integer, ForeignKey("gyoan.id"), nullable=False)
    
    # data: 매핑 관련 추가 정보 (예: 최종 점수, 진행률 등)를 담는 JSON 타입
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
    
    # N:1 관계: User
    user: Mapped['User'] = relationship('User', backref='user_gyoan_maps')
    
    # N:1 관계: Gyoan
    gyoan: Mapped['Gyoan'] = relationship('Gyoan', backref='user_gyoan_maps')
