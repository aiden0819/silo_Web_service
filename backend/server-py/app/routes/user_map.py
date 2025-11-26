from datetime import datetime
from typing import Any, Dict, List, Literal, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from src.db.db import Database
from src.db.schemas.user_map import UserMap
from src.db.service.user_map import UserMapService

router = APIRouter(prefix="/user-maps", tags=["user_maps"])
db = Database()


def get_db():
    with db.session() as session:
        yield session


RelationLiteral = Literal["caregiver", "therapist"]


class UserMapCreateRequest(BaseModel):
    user1_id: int = Field(..., description="환자 사용자 ID")
    user2_id: int = Field(..., description="연결된 사용자 ID")
    relation: RelationLiteral = Field(..., description="사용자 관계 유형")
    is_uploaded: bool = Field(False, description="업로드 여부")
    data: Optional[Dict[str, Any]] = Field(None, description="추가 매핑 데이터 JSON")


class UserMapUpdateRequest(BaseModel):
    user1_id: Optional[int] = Field(None, description="환자 사용자 ID")
    user2_id: Optional[int] = Field(None, description="연결된 사용자 ID")
    relation: Optional[RelationLiteral] = Field(None, description="사용자 관계 유형")
    is_uploaded: Optional[bool] = Field(None, description="업로드 여부")
    data: Optional[Dict[str, Any]] = Field(None, description="추가 매핑 데이터 JSON")


class UserMapResponse(BaseModel):
    id: int
    user1_id: int
    user2_id: int
    relation: RelationLiteral
    is_uploaded: bool
    data: Optional[Dict[str, Any]]
    created_at: datetime
    updated_at: datetime

    @classmethod
    def from_model(cls, user_map: UserMap) -> "UserMapResponse":
        return cls(
            id=user_map.id,
            user1_id=user_map.user1_id,
            user2_id=user_map.user2_id,
            relation=user_map.relation,  # type: ignore[arg-type]
            is_uploaded=user_map.is_uploaded,
            data=user_map.data,
            created_at=user_map.created_at,
            updated_at=user_map.updated_at,
        )


@router.post("/", response_model=UserMapResponse, status_code=status.HTTP_201_CREATED)
def create_user_map(request: UserMapCreateRequest, db_session: Session = Depends(get_db)):
    user_map_service = UserMapService(db_session)
    user_map_model = UserMap(
        user1_id=request.user1_id,
        user2_id=request.user2_id,
        relation=request.relation,  # type: ignore[arg-type]
        is_uploaded=request.is_uploaded,
        data=request.data,
    )
    created_user_map = user_map_service.create_user_map(user_map_model)
    return UserMapResponse.from_model(created_user_map)


@router.get("/{user_id}", response_model=UserMapResponse)
def get_user_map(user_id: int, db_session: Session = Depends(get_db)):
    user_map_service = UserMapService(db_session)
    user_map = user_map_service.get_user_map_by_user_id(user_id)
    if not user_map:
        raise HTTPException(status_code=404, detail="User map not found")
    return UserMapResponse.from_model(user_map)


@router.get("/", response_model=List[UserMapResponse])
def list_user_maps(
    user_id: int = Query(..., description="조회할 사용자 ID"),
    db_session: Session = Depends(get_db),
):
    user_map_service = UserMapService(db_session)
    user_maps = user_map_service.get_user_maps_by_user_id(user_id)
    return [UserMapResponse.from_model(user_map) for user_map in user_maps]


@router.put("/{user_map_id}", response_model=UserMapResponse)
def update_user_map(
    user_map_id: int,
    request: UserMapUpdateRequest,
    db_session: Session = Depends(get_db),
):
    user_map_service = UserMapService(db_session)
    update_payload = request.model_dump(exclude_unset=True)
    if not update_payload:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    updated_user_map = user_map_service.update_user_map(user_map_id, update_payload)
    if not updated_user_map:
        raise HTTPException(status_code=404, detail="User map not found")
    return UserMapResponse.from_model(updated_user_map)


@router.delete("/{user_map_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_user_map(user_map_id: int, db_session: Session = Depends(get_db)):
    user_map_service = UserMapService(db_session)
    deleted = user_map_service.delete_user_map(user_map_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="User map not found")
    return None

