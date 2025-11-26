from datetime import datetime
from typing import Any, Dict, List, Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.user import User
from src.db.service.user import UserService

router = APIRouter(prefix="/users", tags=["users"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


UserTypeLiteral = Literal["patient", "caregiver", "therapist"]


class UserCreateRequest(BaseModel):
    user_id: str = Field(..., description="고유 사용자 로그인 ID")
    password: str = Field(..., description="사용자 비밀번호(해시 적용 여부는 호출 측 책임)")
    type: UserTypeLiteral = Field(..., description="사용자 유형")
    data: Optional[Dict[str, Any]] = Field(None, description="추가 사용자 정보 JSON")


class UserUpdateRequest(BaseModel):
    password: Optional[str] = Field(None, description="새 비밀번호")
    type: Optional[UserTypeLiteral] = Field(None, description="사용자 유형")
    data: Optional[Dict[str, Any]] = Field(None, description="추가 사용자 정보 JSON")


class UserResponse(BaseModel):
    id: int
    user_id: str
    type: UserTypeLiteral
    data: Optional[Dict[str, Any]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, user: User) -> "UserResponse":
        return cls(
            id=user.id,
            user_id=user.user_id,
            type=user.type,  # type: ignore[arg-type]
            data=user.data,
            created_at=user.created_at,
            updated_at=user.updated_at,
        )


@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def create_user(request: UserCreateRequest, db_session: Session = Depends(get_db)):
    user_service = UserService(db_session)
    user_model = User(
        user_id=request.user_id,
        password=request.password,
        type=request.type,  # type: ignore[arg-type]
        data=request.data,
    )
    created_user = user_service.create_user(user_model)
    return UserResponse.from_model(created_user)


@router.get("/idx/{user_idx}", response_model=UserResponse)
def get_user_id_by_idx(user_idx: str, db_session: Session = Depends(get_db)):
    """user_idx(str)를 받아 user_id를 반환"""
   
    user_service = UserService(db_session)
    user = user_service.get_user_by_userid(user_idx)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse.from_model(user)


@router.get("/{user_id}", response_model=UserResponse)
def get_user(user_id: int, db_session: Session = Depends(get_db)):
    user_service = UserService(db_session)
    user = user_service.get_user(user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse.from_model(user)


@router.get("/", response_model=List[UserResponse])
def list_users(db_session: Session = Depends(get_db)):
    user_service = UserService(db_session)
    users = user_service.get_all_users()
    return [UserResponse.from_model(user) for user in users]


@router.put("/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    request: UserUpdateRequest,
    db_session: Session = Depends(get_db),
):
    user_service = UserService(db_session)
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated_user = user_service.update_user(user_id, update_payload)
    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")
    return UserResponse.from_model(updated_user)


@router.delete("/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user(user_id: int, db_session: Session = Depends(get_db)):
    user_service = UserService(db_session)
    deleted = user_service.delete_user(user_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User not found")
    return None

