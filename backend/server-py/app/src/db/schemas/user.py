from sqlalchemy.orm import relationship, Mapped, mapped_column
import sqlalchemy as sa
from typing import Optional, Dict, Any
from .base import Base, TimestampMixin

# TypeORM의 enum을 Python 리스트로 정의
USER_TYPE_ENUM = ['patient', 'caregiver', 'therapist']

class User(Base, TimestampMixin):
    __tablename__ = 'user'

    id: Mapped[int] = mapped_column(sa.Integer, primary_key=True, autoincrement=True)
    
    # user_id: 고유한 로그인 ID
    user_id: Mapped[str] = mapped_column(sa.String(64), unique=True, nullable=False)
    
    password: Mapped[str] = mapped_column(sa.String(128), nullable=False)
    
    # type: 사용자 역할 (patient, caregiver, therapist)
    type: Mapped[str] = mapped_column(
        sa.Enum(*USER_TYPE_ENUM, name='user_type_enum', create_type=False),
        nullable=False
    )
    
    # data: UserData 구조를 담는 JSON 타입 (추가 정보: 이름, 전화번호, 생년월일 등)
    data: Mapped[Optional[Dict]] = mapped_column(sa.JSON, nullable=True)
    
    # 다른 모델에서의 역참조(backref)는 자동으로 생성됩니다.
    # 예: UserMap 모델에서 user1, user2 등으로 참조될 수 있습니다.

class UserData:
    """User 테이블의 'data' 필드 내부 구조 (개인 정보)"""
    user_name: str
    phone: Any 
    birth: int
    gender: str

    def __init__(self, data: Dict):
        # JavaScript constructor에서 가져온 필드들
        self.user_name = data.get("user_name", "")
        # 전화번호는 숫자일 수도, 문자열일 수도 있어 Any 타입 유지
        self.phone = data.get("phone") 
        self.birth = data.get("birth", 0)
        self.gender = data.get("gender", "")
