"""
Database schemas package
모든 스키마 모델을 import하여 SQLAlchemy Base에 등록되도록 함
"""
from .base import Base, TimestampMixin

# 모든 모델을 import하여 Base.metadata에 등록
from . import user
from . import gyoan
from . import user_map
from . import progress_log
from . import badge
from . import user_gyoan_map
from . import user_map_feedback

__all__ = [
    "Base",
    "TimestampMixin",
    "user",
    "gyoan",
    "user_map",
    "progress_log",
    "badge",
    "user_gyoan_map",
    "user_map_feedback",
]

