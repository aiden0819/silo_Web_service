from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from sqlalchemy import Column, Integer, ForeignKey
from datetime import datetime
from typing import Optional, List
from .base import Base, TimestampMixin
from .user import User

class Badge(Base, TimestampMixin):
    __tablename__ = 'badge'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    user_id = Column(Integer, ForeignKey("user.id"), nullable=False)
    
    badge: Mapped[Optional[List[str]]] = mapped_column(sa.JSON, nullable=True)
    
    user: Mapped['User'] = relationship('User', backref='badges')